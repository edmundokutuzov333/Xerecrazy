import { useEffect, useRef, useState } from "react";
import { importedProducts } from "@/lib/imported-products";
import { builderSteps } from "@/lib/builder-data";
import { buildCount, buildTotal, buildMessage, formatMT, type BuilderChoice } from "@/lib/builder-logic";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/monte-o-seu-pc.css?raw";

export const Route = createFileRoute("/monte-o-seu-pc")({
  head: () => ({ meta: [{"title": "Monte o seu PC · XERECRAZY"}, {"name": "description", "content": "Configure o seu PC, escolha componentes e peça a confirmação do orçamento à XERECRAZY."}, {"property": "og:title", "content": "Monte o seu PC · XERECRAZY"}, {"property": "og:description", "content": "Configure o seu PC, escolha componentes e peça a confirmação do orçamento à XERECRAZY."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
  staticData: { importedDocument: { html: { "className": "lenis", "lang": "pt" }, body: {  } } },
  component: Index,
});

function Index() {
  useImportedLayout();
  const [step, setStep] = useState(0);
  const [choices, setChoices] = useState<BuilderChoice[]>(Array.from({ length: 9 }, () => null));
  const go = (next: number) => setStep(Math.max(0, Math.min(8, next)));
  const choose = (choice: BuilderChoice) => setChoices(previous => previous.map((item, index) => index === step ? choice : item));
  return (
    <>
      <style>{capturedCSS}</style>
      <div id="root">
        <div className="progress h-[2px] left-0 fixed right-0 top-0 z-80" style={{ transform: "scaleX(0)" }} />
        <ImportedHeader />
        <main className="[opacity:1]" style={{ transform: "none" }}>
          <div className="builder page-pad my-0 mx-auto max-w-(--max)">
            <header className="mb-[32px] max-w-[680px]">
              <span className="kicker lime">PC Builder 3D</span>
              <h1 className="font-[family-name:var(--display)] text-[clamp(34px,5vw,60px)] font-semibold tracking-[-0.03em] leading-[1.04] m-0 mb-[12px]!">Monte o seu PC</h1>
              <p className="muted [@media(width_<=_640px)]:text-[14px] [@media(width_<=_980px)]:hidden">Escolha uma peça por passo e veja o PC a ganhar forma. Peças do fornecedor chegam em 7 a 11 dias; antes de montar confirmamos consigo a compatibilidade e o preço final.</p>
            </header>
            <div className={"builder-grid items-start [&]:grid gap-[clamp(20px,4vw,48px)]"}>
              <ImportedAside choices={choices} step={step} go={go} clear={() => setChoices(Array.from({ length: 9 }, () => null))} />
              <ImportedSectionProcessador choices={choices} step={step} go={go} choose={choose} />
            </div>
            <div className="build-bar [@media(width_<=_980px)]:items-center [@media(width_<=_980px)]:bottom-[10px] [@media(width_<=_980px)]:gap-[8px] [@media(width_<=_980px)]:left-[10px] [@media(width_<=_980px)]:p-[8px] [@media(width_<=_980px)]:fixed [@media(width_<=_980px)]:right-[10px] [@media(width_<=_980px)]:z-45 [@media(width_<=_980px)]:[backdrop-filter:blur(18px)]">
              <button className="circle" disabled={step === 0} onClick={() => go(step - 1)} aria-label="Passo anterior">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15 6-6 6 6 6" />
                </svg>
              </button>
              <span className="[@media(width_<=_980px)]:grid [@media(width_<=_980px)]:flex-1 [@media(width_<=_980px)]:leading-[1.2] [@media(width_<=_980px)]:text-center">
                <small className="[@media(width_<=_980px)]:text-[11.5px]">Passo {step + 1}/9 · {builderSteps[step]?.name}</small>
                <strong className="[@media(width_<=_980px)]:font-[family-name:var(--display)] [@media(width_<=_980px)]:text-[20px]">{formatMT(buildTotal(choices))}</strong>
              </span>
              <button className={"btn btn-lime btn-sm items-center gap-[8px] justify-center tracking-[-0.01em] min-h-[40px] relative whitespace-nowrap [transition:transform_0.2s,box-shadow_0.3s,background_0.2s,border-color_0.2s] [&:disabled]:opacity-40"}>Próximo <svg className="transition-transform duration-250" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg></button>
            </div>
          </div>
        </main>
        <ImportedFooter />
      </div>
    </>
  );
}

function ImportedHeader() {
  const [panel, setPanel] = useState<"menu" | "search" | "cart" | null>(null);
  const [query, setQuery] = useState("");
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLElement | null>(null);
  const results = importedProducts.filter(product => product.title.toLocaleLowerCase().includes(query.toLocaleLowerCase())).slice(0, query ? 8 : 6);
  const closePanel = () => { setPanel(null); triggerRef.current?.focus(); };
  const openPanel = (next: "menu" | "search" | "cart", trigger: HTMLButtonElement) => { triggerRef.current = trigger; setPanel(next); };
  useEffect(() => {
    if (!panel) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const node = panelRef.current;
    const first = node?.querySelector<HTMLElement>("input,button,a");
    (first ?? node)?.focus();
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setPanel(null); triggerRef.current?.focus(); }
      if (event.key === "Tab" && node) {
        const focusable = Array.from(node.querySelectorAll<HTMLElement>("a[href],button,input"));
        const first = focusable.at(0), last = focusable.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener("keydown", keyboard);
    return () => { document.body.style.overflow = previous; document.removeEventListener("keydown", keyboard); };
  }, [panel]);

  return (
    <>
    <header className="header" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"solid\"],\"removed\":[],\"threshold\":648},\"mobile\":{\"added\":[\"solid\"],\"removed\":[],\"threshold\":633}}"}>
      <div className="header-bar">
        <button className="circle only-phone" aria-label="Abrir menu" aria-expanded={panel === "menu"} onClick={e => openPanel("menu", e.currentTarget)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 7h16M4 12h16M4 17h10" />
          </svg>
        </button>
        <a className="logo-circle" aria-label="XERECRAZY, início" href="/">
          <img className="logo" alt="XERECRAZY" width="320" height="286" src="/brand/xerecrazy-mark.svg" />
        </a>
        <nav className="nav-pills only-desk">
          <a className="nav-link" href="/loja">Loja</a>
          <a className="nav-link" href="/d/pcs-gaming">PCs Gaming</a>
          <a className="nav-link" href="/d/componentes">Componentes</a>
          <a className="nav-link" href="/d/perifericos">Periféricos</a>
          <a className="nav-link" href="/monte-o-seu-pc">Monte o seu PC</a>
          <a className="nav-link" href="/marcas">Marcas</a>
          <a className="nav-link" href="/deals">Promoções</a>
        </nav>
        <div className="header-right">
          <button className="circle" aria-label="Procurar (⌘K)" aria-expanded={panel === "search"} onClick={e => openPanel("search", e.currentTarget)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m20 20-4.8-4.8" />
            </svg>
          </button>
          <button className="circle only-desk" aria-label="Tema claro">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          </button>
          <span className="divider only-desk" />
          <button className="circle lime" aria-label="Carrinho" aria-expanded={panel === "cart"} onClick={e => openPanel("cart", e.currentTarget)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4.5 8.5h15V18a2.5 2.5 0 0 1-2.5 2.5H7A2.5 2.5 0 0 1 4.5 18V8.5Z" />
              <path d="M8.5 8.5V7a3.5 3.5 0 0 1 7 0v1.5" />
            </svg>
          </button>
        </div>
      </div>
    </header>
      {panel === "menu" && <div className="veil" onClick={closePanel}><aside className="sheet left" role="dialog" aria-modal="true" aria-label="Menu" ref={node => { panelRef.current = node; }} tabIndex={-1} onClick={e => e.stopPropagation()}>
        <div className="sheet-head"><img className="logo sheet-logo" alt="XERECRAZY" src="/brand/xerecrazy-mark.svg" width="320" height="286" /><button className="circle" aria-label="Fechar menu" onClick={closePanel}>×</button></div>
        <ul className="sheet-links"><li><a href="/loja">Loja</a></li><li><a href="/d/pcs-gaming">PCs Gaming</a></li><li><a href="/d/componentes">Componentes</a></li><li><a href="/d/perifericos">Periféricos</a></li><li><a href="/monte-o-seu-pc">Monte o seu PC</a></li><li><a href="/marcas">Marcas</a></li><li><a href="/deals">Promoções</a></li><li><a href="/d/laptops">Laptops</a></li><li><a href="/d/kits-upgrade">Kits de upgrade</a></li><li><a href="/d/monitores">Monitores</a></li><li><a href="/d/cadeiras">Cadeiras</a></li><li><a href="/d/acessorios">Acessórios</a></li><li><a href="/d/ups">UPS para PC</a></li><li><a href="/contactos">Contactos</a></li></ul>
      </aside></div>}
      {panel === "search" && <div className="veil top" onClick={closePanel}><div className="palette" role="dialog" aria-modal="true" aria-label="Pesquisa" ref={node => { panelRef.current = node; }} tabIndex={-1} onClick={e => e.stopPropagation()}>
        <label className="palette-input"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m20 20-4.8-4.8" /></svg><input aria-label="Procurar" placeholder="Procurar teclados, ratos, coolers…" value={query} onChange={e => setQuery(e.target.value)} /><button onClick={closePanel} aria-label="Fechar pesquisa"><kbd>Esc</kbd></button></label>
        <p className="palette-label">{query ? "Produtos" : "Sugestões"}</p><ul>{results.map((product, index) => <li key={product.href}><button className={index === 0 ? "on" : ""} onClick={() => { window.location.assign(product.href); }}><img src={product.image} alt="" /><span><strong>{product.title}</strong></span><em>{product.price}</em></button></li>)}</ul>
        {results.length === 0 && <p className="palette-label">Nenhum produto encontrado.</p>}
      </div></div>}
      {panel === "cart" && <div className="drawer-veil" onClick={closePanel}><aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Carrinho" ref={node => { panelRef.current = node; }} tabIndex={-1} onClick={e => e.stopPropagation()}><div className="cart-head"><h2>Carrinho</h2><button className="icon-btn" aria-label="Fechar carrinho" onClick={closePanel}>×</button></div><div className="cart-empty"><p>O carrinho está vazio.</p><a className="btn btn-neon" href="/loja">Ver a loja</a></div></aside></div>}

    </>
  );
}

function ImportedAside({ choices, step, go, clear }: { choices: BuilderChoice[]; step: number; go: (step: number) => void; clear: () => void }) {
  const [open, setOpen] = useState(true);
  const total = buildTotal(choices);
  const count = buildCount(choices);
  const whatsapp = `https://wa.me/258879151736?text=${encodeURIComponent(buildMessage(builderSteps.map(item => item.name), choices))}`;
  return (
    <aside className="rig grid gap-[14px] top-[100px]">
      <div className="scene overflow-hidden relative"><PcScene choices={choices} /><span className="scene-hint">Arraste para rodar</span></div>
      <div className="rig-meter items-center flex text-[13px] gap-[12px]"><span>{count}/8 peças</span><div className="meter flex-1 h-[6px] overflow-hidden"><span className="block h-full" style={{ width: `${count / 8 * 100}%` }} /></div></div>
      <div className="rig-head"><button className="rig-toggle" aria-expanded={open} onClick={() => setOpen(value => !value)}>As suas peças <span>{count}/8</span><svg className={open ? 'up' : ''} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg></button>{choices.some(Boolean) && <button className="text-link" onClick={clear}>Limpar tudo</button>}</div>
      <ul className={open ? 'rig-list open' : 'rig-list'}>{builderSteps.map((item, index) => {
        const choice = choices[index];
        return <li key={item.name} className={step === index ? 'cur' : ''}><button onClick={() => go(index)}><span className={choice ? 'rig-dot done' : 'rig-dot'}>{choice ? '✓' : ''}</span><span className="rig-name"><small>{item.name}</small>{choice === 'auto' ? 'A Xerecrazy escolhe' : choice?.title ?? '—'}</span><em>{choice && choice !== 'auto' ? formatMT(choice.price) : ''}</em></button></li>;
      })}</ul>
      <div className="rig-total"><span>Total das peças com preço</span><strong aria-live="polite">{formatMT(total)}</strong></div>
      <div className="rig-actions"><button className="btn btn-lime btn-block" disabled title="Aguardando a conexão da loja">Encomendar <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button><a className="btn btn-ghost btn-block" href={whatsapp} rel="noreferrer" target="_blank">Orçamento no WhatsApp</a></div>
    </aside>
  );
}

function PcScene({ choices }: { choices: BuilderChoice[] }) {
  const host = useRef<HTMLDivElement | null>(null);
  const api = useRef<ReturnType<typeof import('@/lib/pc-scene').createPcScene> | null>(null);
  const currentChoices = useRef(choices);
  currentChoices.current = choices;
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let cancelled = false;
    import('@/lib/pc-scene').then(({ createPcScene }) => {
      if (cancelled || !host.current) return;
      try { api.current = createPcScene(host.current); api.current.update(currentChoices.current.map(Boolean)); }
      catch { setFailed(true); }
    }).catch(() => setFailed(true));
    return () => { cancelled = true; api.current?.dispose(); api.current = null; };
  }, []);
  useEffect(() => { api.current?.update(choices.map(Boolean)); }, [choices]);
  return <><div className="pc-canvas restored-pc-scene" ref={host} role="img" aria-label={`PC 3D com ${buildCount(choices)} peças selecionadas`} />{failed && <p className="scene-failure">Visualização 3D indisponível neste dispositivo.</p>}<button className="scene-reset circle" aria-label="Repor vista 3D" onClick={() => api.current?.reset()}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 10a9 9 0 1 1 2 8M3 4v6h6" /></svg></button></>;
}

function ImportedSectionProcessador({ choices, step, go, choose }: { choices: BuilderChoice[]; step: number; go: (step: number) => void; choose: (choice: BuilderChoice) => void }) {
  const current = builderSteps[step];
  const pick = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (step > 0 && innerWidth <= 980) pick.current?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }, [step]);
  if (!current) return null;
  const selected = choices[step];
  return <section className="pick min-w-0 scroll-mt-[100px]" ref={pick}>
    <div className="step-pills flex flex-wrap gap-[6px] mb-[22px] p-[5px]">{builderSteps.map((item, index) => <button key={item.name} className={step === index ? 'on' : ''} aria-current={step === index ? 'step' : undefined} onClick={() => go(index)}><span>{String(index + 1).padStart(2, '0')}</span>{item.name}{choices[index] && <span className="step-complete">✓</span>}</button>)}</div>
    <div className="pick-panel grid gap-[14px]">
      <div className="pick-head"><div><span className="kicker">Passo {step + 1} de 9{step === 8 ? ' · opcional' : ''}</span><h2>{current.name}</h2><p className="muted">{current.description}</p></div><div className="pick-nav"><button className="circle" disabled={step === 0} aria-label="Passo anterior" onClick={() => go(step - 1)}>‹</button><button className="circle" disabled={step === 8} aria-label="Passo seguinte" onClick={() => go(step + 1)}>›</button></div></div>
      {[true, false].map(inStock => {
        const parts = current.parts.filter(part => part.inStock === inStock);
        return parts.length ? <div className="grid gap-[12px]" key={String(inStock)}><p className="pick-group">{inStock ? 'Em stock na loja' : <>Por encomenda<span> · chega em 7 a 11 dias</span></>}</p><div className="parts-grid grid">{parts.map(part => <button className={selected && selected !== 'auto' && selected.id === part.id ? 'part-card on' : 'part-card'} key={part.id} aria-pressed={Boolean(selected && selected !== 'auto' && selected.id === part.id)} onClick={() => choose(selected && selected !== 'auto' && selected.id === part.id ? null : part)}><span className="part-check">{selected && selected !== 'auto' && selected.id === part.id ? '✓' : ''}</span><span className="part-img">{part.image && <img src={part.image} alt="" loading="lazy" />}</span><strong>{part.title}</strong><small className={inStock ? 'stock-ok' : 'stock-supplier'}>{part.availability}</small><span className="part-price">{formatMT(part.price)}</span></button>)}</div></div> : null;
      })}
      <div className="pick-actions"><button className={selected === 'auto' ? 'btn btn-lime' : 'btn btn-ghost'} aria-pressed={selected === 'auto'} onClick={() => choose('auto')}>A Xerecrazy escolhe por mim</button>{selected && <button className="btn btn-ghost" onClick={() => choose(null)}>Limpar</button>}<button className="btn btn-ghost next-btn" disabled={step === 8} onClick={() => go(step + 1)}>Próximo passo →</button></div>
      <p className="muted small">Prefere um PC já montado? <a href="/d/pcs-gaming">Ver PCs Gaming</a></p>
    </div>
  </section>;
}

function ImportedFooter() {
  return (
    <footer className="footer mt-[20px] overflow-hidden">
      <div className={"footer-in [&]:grid gap-[40px] my-0 mx-auto max-w-(--max) pt-[56px] pr-(--gutter) pb-[30px] pl-(--gutter)"}>
        <div className="footer-brand">
          <img className="logo h-auto w-[110px]" alt="XERECRAZY" width="320" height="286" src="/brand/xerecrazy-mark.svg" />
          <p className="mt-[14px] mr-0 mb-[20px] ml-0 max-w-[300px]">Equipamento gaming em Maputo. PCs, componentes e periféricos.</p>
          <a className={"btn btn-lime btn-sm items-center gap-[8px] justify-center tracking-[-0.01em] min-h-[40px] relative whitespace-nowrap [transition:transform_0.2s,box-shadow_0.3s,background_0.2s,border-color_0.2s] [&:disabled]:opacity-40"} href="https://wa.me/258879151736?text=" rel="noreferrer" target="_blank">Falar no WhatsApp</a>
        </div>
        <div className={"footer-cols [&]:grid gap-[24px]"}>
          <div className="flex flex-col text-[14px] gap-[8px]">
            <h3 className="font-[family-name:var(--display)] text-[14px] font-semibold tracking-[-0.03em] leading-[1.04] m-0 mb-[4px]!">Loja</h3>
            <a href="/d/pcs-gaming">PCs Gaming</a>
            <a href="/d/componentes">Componentes</a>
            <a href="/d/perifericos">Periféricos</a>
            <a href="/d/laptops">Laptops</a>
            <a href="/d/kits-upgrade">Kits de upgrade</a>
            <a href="/d/monitores">Monitores</a>
            <a href="/d/cadeiras">Cadeiras</a>
            <a href="/d/acessorios">Acessórios</a>
            <a href="/d/ups">UPS para PC</a>
          </div>
          <div className="flex flex-col text-[14px] gap-[8px]">
            <h3 className="font-[family-name:var(--display)] text-[14px] font-semibold tracking-[-0.03em] leading-[1.04] m-0 mb-[4px]!">Xerecrazy</h3>
            <a href="#">Monte o seu PC</a>
            <a href="/deals">Promoções</a>
            <a href="/marcas">Marcas</a>
            <a href="/contactos">Contactos</a>
          </div>
          <div className="flex flex-col text-[14px] gap-[8px]">
            <h3 className="font-[family-name:var(--display)] text-[14px] font-semibold tracking-[-0.03em] leading-[1.04] m-0 mb-[4px]!">Contacto</h3>
            <span>Rua Samuel Magaia, Matola · Entregas em todo Moçambique</span>
            <a href="tel:+258879151736">+258 87 915 1736</a>
            <a href="mailto:xerecrazy.gaming.store@gmail.com">xerecrazy.gaming.store@gmail.com</a>
          </div>
        </div>
      </div>
      <div className="footer-word font-[family-name:var(--display)] text-[clamp(90px,21vw,320px)] font-bold tracking-[-0.04em] leading-[0.8] mt-[10px] text-center select-none" aria-hidden="true">XERECRAZY</div>
      <p className="footer-legal text-[12.5px] my-0 mx-auto max-w-(--max) pt-[18px] pr-(--gutter) pb-[30px] pl-(--gutter) text-center">© 2026 XERECRAZY · Maputo · Engenharia Xerecrazy</p>
    </footer>
  );
}


function useImportedLayout() {
  useEffect(() => {
    const scrollingAreas = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-root]"));
    const scrollTop = () =>
      scrollingAreas.find(
        (node) =>
          node.clientHeight > 0 &&
          node.scrollHeight > node.clientHeight &&
          /^(auto|scroll)$/.test(getComputedStyle(node).overflowY),
      )?.scrollTop ?? window.scrollY;
    const scrollHeaders = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-header]"))
      .slice(0, 128)
      .flatMap((node) => {
        try {
          const states = JSON.parse(node.dataset["siteImportScrollHeader"] || "{}");
          if (!states || typeof states !== "object") return [];
          for (const key of ["desktop", "mobile"]) {
            const state = states[key];
            if (
              !state ||
              !Array.isArray(state.added) ||
              !Array.isArray(state.removed) ||
              state.added.length + state.removed.length > 32
            )
              delete states[key];
          }
          return [
            {
              node,
              states,
              original: new Set(node.classList),
              originalFill: node.getAttribute("fill"),
              transform: node.style.getPropertyValue("transform"),
              priority: node.style.getPropertyPriority("transform"),
            },
          ];
        } catch {
          return [];
        }
      });
    function syncScrollHeaders(reset = false) {
      for (const { node, states, original, originalFill, transform, priority } of scrollHeaders) {
        if (!reset && node.getAttribute("data-import-menu-open") === "true") continue;
        const state = states[innerWidth < 768 ? "mobile" : "desktop"];
        if ([states.desktop, states.mobile].some((entry) => entry && Object.hasOwn(entry, "fill"))) {
          if (originalFill === null) node.removeAttribute("fill");
          else node.setAttribute("fill", originalFill);
        }
        if (states.desktop?.transform || states.mobile?.transform) {
          if (transform) node.style.setProperty("transform", transform, priority);
          else node.style.removeProperty("transform");
        }
        for (const value of [states.desktop, states.mobile].filter(Boolean) as {
          added: string[];
          removed: string[];
        }[]) {
          for (const token of [...(value.added || []), ...(value.removed || [])]) {
            if (typeof token !== "string" || !token || /\s/.test(token)) continue;
            node.classList.toggle(token, original.has(token));
          }
        }
        if (reset || !state || !Number.isFinite(state.threshold) || scrollTop() < state.threshold) continue;
        let until = state.until;
        if (
          typeof state.untilAnchor === "string" &&
          /^\d$/.test(state.untilAnchor) &&
          Number.isFinite(state.untilProgress) &&
          Math.abs(state.untilProgress) <= 2
        ) {
          const anchor = document.querySelector<HTMLElement>(
            '[data-site-import-header-end="' + state.untilAnchor + '"]',
          );
          if (anchor) until = anchor.getBoundingClientRect().top + scrollTop() + innerHeight * state.untilProgress;
        }
        if (Number.isFinite(until) && scrollTop() >= until) continue;
        if (state.fill === null) node.removeAttribute("fill");
        else if (typeof state.fill === "string" && state.fill.length <= 256 && !/url\(/i.test(state.fill))
          node.setAttribute("fill", state.fill);
        if (
          typeof state.transform === "string" &&
          state.transform.length <= 128 &&
          CSS.supports("transform", state.transform)
        )
          node.style.setProperty("transform", state.transform, "important");
        for (const token of state.added || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.add(token);
        for (const token of state.removed || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.remove(token);
      }
    }
    const handleScroll = () => {
      syncScrollHeaders();
    };
    function resizeSummaries() {
      syncScrollHeaders();
    }
    document.addEventListener("load", handleScroll, true);
    resizeSummaries();
    const parallaxFrame = requestAnimationFrame(handleScroll);
    window.addEventListener("resize", resizeSummaries);
    document.addEventListener("scroll", handleScroll, { passive: true, capture: true });
    return () => {
      cancelAnimationFrame(parallaxFrame);
      syncScrollHeaders(true);
      document.removeEventListener("load", handleScroll, true);
      window.removeEventListener("resize", resizeSummaries);
      document.removeEventListener("scroll", handleScroll, true);
    };
  }, []);
}
