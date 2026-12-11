import { useEffect, useRef, useState } from "react";

const PARTS = ["Processador", "Motherboard", "Memória", "Gráfica", "SSD", "Fonte", "Caixa", "Refrigeração", "Ventoinhas RGB"];

/** Live 3D gaming PC that assembles itself part by part, loops, and can be dragged. */
export function HeroRig() {
  const host = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  useEffect(() => {
    let disposed = false; let api: { update: (s: boolean[]) => void; dispose: () => void } | null = null; let timer = 0;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    import("@/lib/pc-scene").then(({ createPcScene }) => {
      if (disposed || !host.current) return;
      try { api = createPcScene(host.current, { autoRotate: !reduced }); } catch { return; }
      let n = reduced ? PARTS.length : 0;
      const tick = () => { api?.update(PARTS.map((_, i) => i < n)); setCount(n); n = n >= PARTS.length ? 0 : n + 1; };
      tick(); if (!reduced) timer = window.setInterval(() => { if (!document.hidden) tick(); }, 900);
    });
    return () => { disposed = true; clearInterval(timer); api?.dispose(); };
  }, []);
  const current = PARTS[Math.max(0, count - 1)];
  return (
    <div className="hero-rig relative h-full w-full min-h-[320px]">
      <div ref={host} className="absolute inset-0 cursor-grab active:cursor-grabbing" data-testid="hero-rig" />
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-border/50 bg-background/60 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] backdrop-blur" aria-live="off">
        <span className="text-primary">{String(count).padStart(2, "0")}/{PARTS.length}</span> · {count === 0 ? "A ligar a forja" : `A instalar ${current}`}
      </div>
    </div>
  );
}
