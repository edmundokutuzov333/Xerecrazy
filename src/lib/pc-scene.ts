import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function createPcScene(host: HTMLElement, options: { autoRotate?: boolean } = {}) {
  const token = (name: string) => {
    const canvas = document.createElement('canvas'); canvas.width = 1; canvas.height = 1;
    const ctx = canvas.getContext('2d');
    if (!ctx) return new THREE.Color();
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(name).trim(); ctx.fillRect(0, 0, 1, 1);
    const pixel = ctx.getImageData(0, 0, 1, 1).data;
    return new THREE.Color().setRGB((pixel[0] ?? 0) / 255, (pixel[1] ?? 0) / 255, (pixel[2] ?? 0) / 255, THREE.SRGBColorSpace);
  };
  const accent = token('--pc-accent'), metal = token('--pc-metal'), ink = token('--pc-ink'), light = token('--pc-light');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, .1, 100); camera.position.set(5.8, 3.2, 8.2);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setClearAlpha(0); host.appendChild(renderer.domElement);
  renderer.domElement.setAttribute('aria-label', 'PC 3D');
  const controls = new OrbitControls(camera, renderer.domElement); controls.enableDamping = true; controls.enablePan = false; controls.minDistance = 6; controls.maxDistance = 14; controls.target.set(0, .1, 0);
  controls.autoRotate = Boolean(options.autoRotate); controls.autoRotateSpeed = 1.6;
  scene.add(new THREE.AmbientLight(light, 2));
  const key = new THREE.DirectionalLight(light, 5); key.position.set(4, 6, 5); scene.add(key);
  const glow = new THREE.PointLight(accent, 15, 10); glow.position.set(-1, -1.3, 1); scene.add(glow);
  const rig = new THREE.Group(); scene.add(rig);
  const groups = Array.from({ length: 9 }, () => new THREE.Group()); groups.forEach(g => rig.add(g));
  const body = new THREE.MeshStandardMaterial({ color: metal, metalness: .75, roughness: .3 });
  const dark = new THREE.MeshStandardMaterial({ color: ink, metalness: .5, roughness: .45 });
  const lit = new THREE.MeshStandardMaterial({ color: accent, emissive: accent, emissiveIntensity: .5, metalness: .5, roughness: .25 });
  const outline = new THREE.LineBasicMaterial({ color: accent, transparent: true, opacity: .22 });
  const glass = new THREE.MeshPhysicalMaterial({ color: metal, transparent: true, opacity: .12, roughness: .2, metalness: .2, side: THREE.DoubleSide, depthWrite: false });
  const box = (parent: THREE.Group, dims: [number, number, number], at: [number, number, number], material: THREE.Material) => {
    const geometry = new THREE.BoxGeometry(...dims); const mesh = new THREE.Mesh(geometry, material); mesh.position.set(...at); parent.add(mesh); return mesh;
  };
  const ghost = (dims: [number, number, number], at: [number, number, number]) => {
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(...dims)), outline); edges.position.set(...at); rig.add(edges);
  };
  ghost([2.6, 4, 2.5], [0, 0, 0]); ghost([2.12, 2.8, .08], [0, .38, -1.08]); ghost([1.8, .25, .6], [-.1, -.4, .05]);
  box(rig, [2.6, .15, 2.5], [0, -2, 0], dark);
  box(rig, [.06, 4, 2.5], [-1.3, 0, 0], glass); box(rig, [2.6, 4, .06], [0, 0, -1.25], glass);
  box(groups[0] ?? rig, [.52, .52, .2], [-.22, .9, -.9], lit);
  box(groups[1] ?? rig, [2.05, 2.8, .12], [0, .38, -1.04], body);
  for (const x of [.55, .75]) box(groups[2] ?? rig, [.08, 1.25, .25], [x, .76, -.82], lit);
  box(groups[3] ?? rig, [1.95, .32, .8], [-.08, -.45, .05], body);
  box(groups[4] ?? rig, [.3, .9, .09], [.67, -.5, -.8], lit);
  box(groups[5] ?? rig, [1.15, .6, 1.3], [-.55, -1.65, -.35], body);
  box(groups[6] ?? rig, [.13, 4, 2.5], [1.3, 0, 0], dark); box(groups[6] ?? rig, [2.6, .13, 2.5], [0, 2, 0], dark);
  box(groups[7] ?? rig, [.66, .66, .5], [-.22, .9, -.6], body);
  const fans: THREE.Mesh[] = [];
  for (const y of [-.75, .3, 1.35]) {
    const fan = new THREE.Mesh(new THREE.TorusGeometry(.4, .045, 12, 48), lit); fan.position.set(0, y, 1.1); (groups[8] ?? rig).add(fan); fans.push(fan);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(.17, .17, .08, 16), body); hub.rotation.x = Math.PI / 2; hub.position.copy(fan.position); (groups[8] ?? rig).add(hub);
    for (let i = 0; i < 5; i++) { const blade = box(groups[8] ?? rig, [.12, .24, .025], [Math.sin(i * Math.PI * 2 / 5) * .23, y + Math.cos(i * Math.PI * 2 / 5) * .23, 1.1], dark); blade.rotation.z = -i * Math.PI * 2 / 5 + .45; }
  }
  const resize = () => { const width = host.clientWidth, height = host.clientHeight; if (!width || !height) return; camera.aspect = width / height; camera.updateProjectionMatrix(); renderer.setSize(width, height); };
  const observer = new ResizeObserver(resize); observer.observe(host); resize();
  let frame = 0; const animate = () => { controls.update(); groups.forEach(g => { g.position.y += (0 - g.position.y) * .12; }); renderer.render(scene, camera); frame = requestAnimationFrame(animate); }; animate();
  return {
    update: (selected: boolean[]) => { groups.forEach((group, index) => { const on = Boolean(selected[index]); if (on && !group.visible) group.position.y = 2.6; group.visible = on; }); host.dataset['parts'] = String(selected.filter(Boolean).length); },
    reset: () => { camera.position.set(5.8, 3.2, 8.2); controls.target.set(0, .1, 0); controls.update(); },
    dispose: () => { cancelAnimationFrame(frame); observer.disconnect(); controls.dispose(); scene.traverse(object => { if (object instanceof THREE.Mesh || object instanceof THREE.LineSegments) object.geometry.dispose(); }); [body, dark, lit, outline, glass].forEach(m => m.dispose()); renderer.dispose(); renderer.domElement.remove(); },
  };
}
