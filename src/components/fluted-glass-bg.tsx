// "Fluted Glass" background — adapted from Paper Shaders (https://shaders.paper.design/fluted-glass), Apache-2.0.
import { useEffect, useRef } from "react";
import { FLUTED_GLASS_FRAG } from "@/lib/fluted-glass-shader";

const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}";
const COLORS = [0.086, 0.043, 0.043, 0.537, 0.235, 0.086, 0.91, 0.031, 0, 0.886, 0.718, 0.443, 0.863, 0.655, 0.573, 0, 0, 0, 0, 0, 0, 0, 0, 0];

export function FlutedGlassBackground({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!canvas || !gl) return;
    const compile = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FLUTED_GLASS_FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    gl.uniform3fv(u("u_colors"), COLORS);
    gl.uniform4f(u("u_shape"), 2.36, 0.55, 0.66, 0);
    gl.uniform4f(u("u_surface"), 2.4, 1, 0, 1.1);
    gl.uniform4f(u("u_finish"), 0, 0.16, 0.004, 0.04);
    gl.uniform4f(u("u_transform"), 13, 0, 0.1, 0);
    gl.uniform4f(u("u_space"), 0.21, -0.22, 0, 0);
    gl.uniform4f(u("u_cursor"), 0, 2, 0.12, 0.21);
    const scene = u("u_scene");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(canvas.clientWidth * dpr)); canvas.height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const ro = new ResizeObserver(resize); ro.observe(canvas); resize();
    let raf = 0; const start = performance.now();
    const draw = () => {
      const t = reduced ? 4 : (performance.now() - start) / 1000;
      gl.uniform4f(scene, canvas.width, canvas.height, t * -0.57, 5);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.dataset["ready"] = "1";
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(draw); };
    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); document.removeEventListener("visibilitychange", onVis); gl.getExtension("WEBGL_lose_context")?.loseContext(); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" data-testid="fluted-glass" className={className ?? "pointer-events-none fixed inset-0 -z-10 h-full w-full"} />;
}
