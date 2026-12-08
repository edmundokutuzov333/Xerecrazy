import { useEffect, useRef } from "react";
import * as THREE from "three";

type PcStageProps = {
  selectedParts: number;
  label?: string;
};

export function PcStage({ selectedParts, label = "Estação XGS em montagem" }: PcStageProps) {
  const host = useRef<HTMLDivElement | null>(null);
  const count = Math.max(0, Math.min(9, selectedParts));
  const countRef = useRef(count);
  useEffect(() => { countRef.current = count; }, [count]);

  useEffect(() => {
    const node = host.current;
    if (!node) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(4.4, 3.25, 7.4);
    camera.lookAt(0, 0.05, 0);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.className = "pc-stage__canvas";
    renderer.domElement.setAttribute("aria-hidden", "true");
    node.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0x9ebfff, 0x1a0d0a, 2.2));
    const key = new THREE.DirectionalLight(0xffc49e, 3.2);
    key.position.set(4, 6, 5);
    scene.add(key);
    const blueRim = new THREE.PointLight(0x1685ff, 12, 9);
    blueRim.position.set(-3, 1.5, -1.5);
    scene.add(blueRim);
    const warmRim = new THREE.PointLight(0xff4d24, 8, 8);
    warmRim.position.set(2, -1, 3);
    scene.add(warmRim);

    const rig = new THREE.Group();
    const tower = new THREE.Group();
    scene.add(rig);
    rig.add(tower);

    const material = (color: number, metalness = 0.35, roughness = 0.3, emissive = 0x000000) =>
      new THREE.MeshStandardMaterial({ color, metalness, roughness, emissive, emissiveIntensity: 0.35 });
    const black = material(0x151a22, 0.82, 0.26);
    const steel = material(0x303744, 0.9, 0.24);
    const glass = new THREE.MeshPhysicalMaterial({ color: 0x27364c, metalness: 0.3, roughness: 0.12, transmission: 0.38, transparent: true, opacity: 0.17, thickness: 0.4, depthWrite: false });
    const glowBlue = material(0x248cff, 0.4, 0.25, 0x0577ff);
    const glowAmber = material(0xf15a24, 0.4, 0.25, 0xb22408);
    const silver = material(0xb8c2d2, 0.86, 0.24);
    const partGroups: THREE.Group[] = [];

    const caseBody = new THREE.Mesh(new THREE.BoxGeometry(2.45, 3.65, 1.95), new THREE.MeshPhysicalMaterial({ color: 0x151a22, metalness: 0.6, roughness: 0.2, transparent: true, opacity: 0.12, depthWrite: false }));
    tower.add(caseBody);
    const front = new THREE.Mesh(new THREE.BoxGeometry(2.46, 3.66, 0.035), glass);
    front.position.set(0, 0, 0.98);
    tower.add(front);
    const top = new THREE.Mesh(new THREE.BoxGeometry(2.48, 0.055, 1.98), steel);
    top.position.y = 1.84;
    tower.add(top);
    const bottom = new THREE.Mesh(new THREE.BoxGeometry(2.48, 0.08, 1.98), steel);
    bottom.position.y = -1.84;
    tower.add(bottom);

    const boardGroup = new THREE.Group();
    boardGroup.position.set(-0.42, 0.08, 0.58);
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.35, 2.45, 0.09), material(0x19232a, 0.4, 0.46));
    boardGroup.add(board);
    const boardTrace = new THREE.Mesh(new THREE.BoxGeometry(0.035, 1.65, 0.025), glowBlue);
    boardTrace.position.set(0.48, 0, 0.06);
    boardGroup.add(boardTrace);
    tower.add(boardGroup);
    partGroups.push(boardGroup);

    const cpuGroup = new THREE.Group();
    const cpu = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.52, 0.16), silver);
    cpu.position.set(-0.33, 0.48, 0.72);
    cpuGroup.add(cpu);
    const cpuCore = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.27, 0.02), glowAmber);
    cpuCore.position.set(-0.33, 0.48, 0.82);
    cpuGroup.add(cpuCore);
    tower.add(cpuGroup);
    partGroups.push(cpuGroup);

    const ramGroup = new THREE.Group();
    for (let i = 0; i < 2; i += 1) {
      const ram = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.92, 0.09), i ? glowBlue : silver);
      ram.position.set(0.14 + i * 0.23, 0.54, 0.67);
      ramGroup.add(ram);
    }
    tower.add(ramGroup);
    partGroups.push(ramGroup);

    const gpuGroup = new THREE.Group();
    gpuGroup.position.set(0.07, -0.62, 0.79);
    const gpu = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.34, 0.48), steel);
    gpuGroup.add(gpu);
    const gpuStripe = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.035, 0.02), glowBlue);
    gpuStripe.position.set(0, 0.09, 0.25);
    gpuGroup.add(gpuStripe);
    tower.add(gpuGroup);
    partGroups.push(gpuGroup);

    const storageGroup = new THREE.Group();
    const storage = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.1, 0.19), silver);
    storage.position.set(0.45, 1.12, 0.67);
    storageGroup.add(storage);
    const storageLight = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.025, 0.02), glowAmber);
    storageLight.position.set(0.45, 1.12, 0.77);
    storageGroup.add(storageLight);
    tower.add(storageGroup);
    partGroups.push(storageGroup);

    const fanGroup = new THREE.Group();
    fanGroup.position.set(0.78, 1.13, 0.75);
    const rotor = new THREE.Group();
    fanGroup.add(rotor);
    const fanRing = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.045, 10, 48), glowBlue);
    rotor.add(fanRing);
    const fanHub = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.08, 32), silver);
    fanHub.rotation.x = Math.PI / 2;
    rotor.add(fanHub);
    for (let i = 0; i < 5; i += 1) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.31, 0.035), glowAmber);
      blade.position.y = 0.2;
      blade.rotation.z = (Math.PI * 2 * i) / 5;
      rotor.add(blade);
    }
    tower.add(fanGroup);
    partGroups.push(fanGroup);

    const coolerGroup = new THREE.Group();
    coolerGroup.position.set(-0.35, 0.48, 0.92);
    const pump = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.13, 40), black);
    pump.rotation.x = Math.PI / 2;
    coolerGroup.add(pump);
    const pumpRing = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.025, 8, 40), glowAmber);
    coolerGroup.add(pumpRing);
    tower.add(coolerGroup);
    partGroups.push(coolerGroup);

    const psuGroup = new THREE.Group();
    const psu = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.62, 1.3), black);
    psu.position.set(0, -1.39, 0.02);
    psuGroup.add(psu);
    const psuVent = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.022, 8, 32), silver);
    psuVent.position.set(0.45, -1.39, 0.69);
    psuGroup.add(psuVent);
    tower.add(psuGroup);
    partGroups.push(psuGroup);

    const extraGroup = new THREE.Group();
    const extraFan = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 8, 32), glowBlue);
    extraFan.position.set(-0.78, 1.12, 0.75);
    extraGroup.add(extraFan);
    tower.add(extraGroup);
    partGroups.push(extraGroup);

    const stand = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.16, 1), steel);
    stand.position.y = -1.99;
    tower.add(stand);
    const underGlow = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.025, 0.8), glowBlue);
    underGlow.position.y = -2.09;
    tower.add(underGlow);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(3.35, 64),
      new THREE.MeshBasicMaterial({ color: 0xf15a24, transparent: true, opacity: 0.055, side: THREE.DoubleSide }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.12;
    scene.add(floor);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh || object instanceof THREE.LineSegments) {
        geometries.push(object.geometry);
        const entry = object.material;
        if (Array.isArray(entry)) materials.push(...entry);
        else materials.push(entry);
      }
    });

    const resize = () => {
      const { width, height } = node.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(node);
    resize();

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    const down = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      renderer.domElement.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      if (!dragging) return;
      rig.rotation.y += (event.clientX - lastX) * 0.008;
      rig.rotation.x = THREE.MathUtils.clamp(rig.rotation.x + (event.clientY - lastY) * 0.004, -0.16, 0.16);
      lastX = event.clientX;
      lastY = event.clientY;
    };
    const up = () => { dragging = false; };
    renderer.domElement.addEventListener("pointerdown", down);
    renderer.domElement.addEventListener("pointermove", move);
    renderer.domElement.addEventListener("pointerup", up);
    renderer.domElement.addEventListener("pointercancel", up);

    let raf = 0;
    let start = performance.now();
    const render = (now: number) => {
      raf = 0;
      const elapsed = (now - start) / 1000;
      if (!dragging && !reduceMotion) rig.rotation.y += 0.0016;
      fanGroup.children[0]!.rotation.z = reduceMotion ? 0 : elapsed * 1.5;
      partGroups.forEach((group, index) => {
        const revealAt = [2, 1, 3, 5, 4, 6, 7, 8, 9][index] ?? 9;
        group.visible = countRef.current >= revealAt;
      });
      renderer.render(scene, camera);
      if (!document.hidden && !reduceMotion) raf = requestAnimationFrame(render);
    };
    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (!raf) {
        start = performance.now();
        raf = requestAnimationFrame(render);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    if (!document.hidden) raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("pointerdown", down);
      renderer.domElement.removeEventListener("pointermove", move);
      renderer.domElement.removeEventListener("pointerup", up);
      renderer.domElement.removeEventListener("pointercancel", up);
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((entry) => entry.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className="pc-stage" ref={host} role="img" aria-label={label + "; " + count + " peças selecionadas"}>
      <div className="pc-stage__caption"><span className="status-led" /> {count === 0 ? "Chassis pronto · arrasta para rodar" : count + " componentes integrados · arrasta para explorar"}</div>
      <span className="pc-stage__orbit pc-stage__orbit--one" aria-hidden="true" />
      <span className="pc-stage__orbit pc-stage__orbit--two" aria-hidden="true" />
    </div>
  );
}
