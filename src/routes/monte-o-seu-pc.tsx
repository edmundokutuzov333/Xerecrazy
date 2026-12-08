import { useEffect, useRef, useState } from "react";
import { importedProducts } from "@/lib/imported-products";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/monte-o-seu-pc.css?raw";

export const Route = createFileRoute("/monte-o-seu-pc")({
  head: () => ({ meta: [{"title": "Monte o seu PC · OG STORE"}, {"name": "description", "content": "Configure o seu PC, escolha componentes e peça a confirmação do orçamento à OG STORE."}, {"property": "og:title", "content": "Monte o seu PC · OG STORE"}, {"property": "og:description", "content": "Configure o seu PC, escolha componentes e peça a confirmação do orçamento à OG STORE."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
  staticData: { importedDocument: { html: { "className": "lenis", "lang": "pt" }, body: {  } } },
  component: Index,
});

function Index() {
  useImportedLayout();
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
              <ImportedAside />
              <ImportedSectionProcessador />
            </div>
            <div className="build-bar [@media(width_<=_980px)]:items-center [@media(width_<=_980px)]:bottom-[10px] [@media(width_<=_980px)]:gap-[8px] [@media(width_<=_980px)]:left-[10px] [@media(width_<=_980px)]:p-[8px] [@media(width_<=_980px)]:fixed [@media(width_<=_980px)]:right-[10px] [@media(width_<=_980px)]:z-45 [@media(width_<=_980px)]:[backdrop-filter:blur(18px)]">
              <button className="circle" disabled aria-label="Passo anterior">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15 6-6 6 6 6" />
                </svg>
              </button>
              <span className="[@media(width_<=_980px)]:grid [@media(width_<=_980px)]:flex-1 [@media(width_<=_980px)]:leading-[1.2] [@media(width_<=_980px)]:text-center">
                <small className="[@media(width_<=_980px)]:text-[11.5px]">Passo 1/9 · Processador</small>
                <strong className="[@media(width_<=_980px)]:font-[family-name:var(--display)] [@media(width_<=_980px)]:text-[20px]">0 MT</strong>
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
        <a className="logo-circle" aria-label="OG STORE, início" href="/">
          <img className="logo" alt="OG STORE" width="320" height="286" src="/site-assets/893db211e07d6564.webp" />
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
        <div className="sheet-head"><img className="logo sheet-logo" alt="OG STORE" src="/site-assets/893db211e07d6564.webp" width="320" height="286" /><button className="circle" aria-label="Fechar menu" onClick={closePanel}>×</button></div>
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

function ImportedAside() {
  return (
    <aside className={"rig [&]:grid gap-[14px] top-[100px]"}>
      <div className="scene overflow-hidden relative">
        <div className="pc-canvas relative [overflow:hidden] pointer-events-auto touch-none" style={{ width: "100%", height: "100%" }}>
          <div className="[width:100%] [height:100%]">
            <picture className="contents">
              <source media="(max-width: 767px)" srcSet="data:image/webp;base64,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" />
              <img className="block touch-auto" style={{ width: "456px", height: "420px" }} width="456" height="420" data-site-import-responsive="42" src="data:image/webp;base64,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" data-site-import-static-fallback="canvas" alt="" />
            </picture>
          </div>
        </div>
        <span className="scene-hint bottom-[10px] text-[11.5px] left-0 pointer-events-none right-0 text-center">Arraste para rodar</span>
      </div>
      <div className="rig-meter items-center flex text-[13px] gap-[12px]">
        <span>0/8 peças</span>
        <div className="meter flex-1 h-[6px] overflow-hidden">
          <span className="block h-full [width:0px]" />
        </div>
      </div>
      <div className="items-center flex gap-[10px]">
        <button className="rig-toggle items-center flex flex-1 gap-[8px]" aria-expanded="true">As suas peças <span className="font-[family-name:var(--body)] text-[13px] font-medium">0/8</span><svg className="up ml-auto transition-transform duration-250" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button>
      </div>
      <ul className="rig-list open gap-[4px] list-none m-0 overflow-y-auto p-0">
        <li className="cur">
          <button className={"items-center [&]:grid gap-[10px] grid-cols-[24px_1fr_auto] text-left w-full [transition:background_0.2s]"}>
            <span className={"rig-dot [&]:grid h-[22px] place-items-center w-[22px]"} />
            <span className={"rig-name [&]:grid min-w-0 overflow-hidden text-ellipsis whitespace-nowrap"}><small className="text-[11px] tracking-[0.08em] uppercase">Processador</small>—</span>
            <em className="font-[family-name:var(--display)] text-[13px] not-italic font-semibold" />
          </button>
        </li>
        <li>
          <button className={"items-center [&]:grid gap-[10px] grid-cols-[24px_1fr_auto] text-left w-full [transition:background_0.2s]"}>
            <span className={"rig-dot [&]:grid h-[22px] place-items-center w-[22px]"} />
            <span className={"rig-name [&]:grid min-w-0 overflow-hidden text-ellipsis whitespace-nowrap"}><small className="text-[11px] tracking-[0.08em] uppercase">Motherboard</small>—</span>
            <em className="font-[family-name:var(--display)] text-[13px] not-italic font-semibold" />
          </button>
        </li>
        <li>
          <button className={"items-center [&]:grid gap-[10px] grid-cols-[24px_1fr_auto] text-left w-full [transition:background_0.2s]"}>
            <span className={"rig-dot [&]:grid h-[22px] place-items-center w-[22px]"} />
            <span className={"rig-name [&]:grid min-w-0 overflow-hidden text-ellipsis whitespace-nowrap"}><small className="text-[11px] tracking-[0.08em] uppercase">Memória RAM</small>—</span>
            <em className="font-[family-name:var(--display)] text-[13px] not-italic font-semibold" />
          </button>
        </li>
        <li>
          <button className={"items-center [&]:grid gap-[10px] grid-cols-[24px_1fr_auto] text-left w-full [transition:background_0.2s]"}>
            <span className={"rig-dot [&]:grid h-[22px] place-items-center w-[22px]"} />
            <span className={"rig-name [&]:grid min-w-0 overflow-hidden text-ellipsis whitespace-nowrap"}><small className="text-[11px] tracking-[0.08em] uppercase">Placa gráfica</small>—</span>
            <em className="font-[family-name:var(--display)] text-[13px] not-italic font-semibold" />
          </button>
        </li>
        <li>
          <button className={"items-center [&]:grid gap-[10px] grid-cols-[24px_1fr_auto] text-left w-full [transition:background_0.2s]"}>
            <span className={"rig-dot [&]:grid h-[22px] place-items-center w-[22px]"} />
            <span className={"rig-name [&]:grid min-w-0 overflow-hidden text-ellipsis whitespace-nowrap"}><small className="text-[11px] tracking-[0.08em] uppercase">Armazenamento</small>—</span>
            <em className="font-[family-name:var(--display)] text-[13px] not-italic font-semibold" />
          </button>
        </li>
        <li>
          <button className={"items-center [&]:grid gap-[10px] grid-cols-[24px_1fr_auto] text-left w-full [transition:background_0.2s]"}>
            <span className={"rig-dot [&]:grid h-[22px] place-items-center w-[22px]"} />
            <span className={"rig-name [&]:grid min-w-0 overflow-hidden text-ellipsis whitespace-nowrap"}><small className="text-[11px] tracking-[0.08em] uppercase">Fonte de alimentação</small>—</span>
            <em className="font-[family-name:var(--display)] text-[13px] not-italic font-semibold" />
          </button>
        </li>
        <li>
          <button className={"items-center [&]:grid gap-[10px] grid-cols-[24px_1fr_auto] text-left w-full [transition:background_0.2s]"}>
            <span className={"rig-dot [&]:grid h-[22px] place-items-center w-[22px]"} />
            <span className={"rig-name [&]:grid min-w-0 overflow-hidden text-ellipsis whitespace-nowrap"}><small className="text-[11px] tracking-[0.08em] uppercase">Caixa</small>—</span>
            <em className="font-[family-name:var(--display)] text-[13px] not-italic font-semibold" />
          </button>
        </li>
        <li>
          <button className={"items-center [&]:grid gap-[10px] grid-cols-[24px_1fr_auto] text-left w-full [transition:background_0.2s]"}>
            <span className={"rig-dot [&]:grid h-[22px] place-items-center w-[22px]"} />
            <span className={"rig-name [&]:grid min-w-0 overflow-hidden text-ellipsis whitespace-nowrap"}><small className="text-[11px] tracking-[0.08em] uppercase">Cooler do processador</small>—</span>
            <em className="font-[family-name:var(--display)] text-[13px] not-italic font-semibold" />
          </button>
        </li>
        <li>
          <button className={"items-center [&]:grid gap-[10px] grid-cols-[24px_1fr_auto] text-left w-full [transition:background_0.2s]"}>
            <span className={"rig-dot [&]:grid h-[22px] place-items-center w-[22px]"} />
            <span className={"rig-name [&]:grid min-w-0 overflow-hidden text-ellipsis whitespace-nowrap"}><small className="text-[11px] tracking-[0.08em] uppercase">Ventoinhas extra</small>—</span>
            <em className="font-[family-name:var(--display)] text-[13px] not-italic font-semibold" />
          </button>
        </li>
      </ul>
      <div className="rig-total items-baseline text-[13px] gap-[10px] justify-between pt-[12px]">
        <span>Total das peças com preço</span>
        <strong className="font-[family-name:var(--display)] text-[30px] tracking-[-0.03em] [opacity:1]" style={{ transform: "none" }}>0 MT</strong>
      </div>
      <div className="rig-actions gap-[8px]">
        <button className={"btn btn-lime items-center gap-[8px] justify-center tracking-[-0.01em] min-h-[50px] relative whitespace-nowrap w-full [transition:transform_0.2s,box-shadow_0.3s,background_0.2s,border-color_0.2s] [&:disabled]:opacity-40"} disabled>Encomendar <svg className="transition-transform duration-250" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
        <a className={"btn btn-ghost items-center gap-[8px] justify-center tracking-[-0.01em] min-h-[50px] relative whitespace-nowrap w-full [transition:transform_0.2s,box-shadow_0.3s,background_0.2s,border-color_0.2s] [&:disabled]:opacity-40"} href="https://wa.me/258879366463?text=Monte%20o%20seu%20PC%0A%0ATotal%20das%20pe%C3%A7as%20com%20pre%C3%A7o%3A%200%20MT%0APode%20confirmar%20a%20compatibilidade%20e%20o%20pre%C3%A7o%20final%3F" rel="noreferrer" target="_blank"><svg className="transition-transform duration-250" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19l1.3-3.9A7.5 7.5 0 1 1 8.6 18L4 19Z" /></svg> Orçamento no WhatsApp</a>
      </div>
    </aside>
  );
}

function ImportedSectionProcessador() {
  return (
    <section className="pick min-w-0 [scroll-margin-top:90px]">
      <div className="step-pills flex flex-wrap gap-[6px] mb-[22px] p-[5px] [@media(width_<=_640px)]:flex">
        <button className="on items-center inline-flex gap-[8px] whitespace-nowrap [transition:background_0.2s,color_0.2s]"><span className={"[&]:grid text-[11.5px] font-bold h-[26px] place-items-center w-[26px]"}>01</span>Processador</button>
        <button className="items-center inline-flex gap-[8px] whitespace-nowrap [transition:background_0.2s,color_0.2s]"><span className={"[&]:grid text-[11.5px] font-bold h-[26px] place-items-center w-[26px]"}>02</span>Motherboard</button>
        <button className="items-center inline-flex gap-[8px] whitespace-nowrap [transition:background_0.2s,color_0.2s]"><span className={"[&]:grid text-[11.5px] font-bold h-[26px] place-items-center w-[26px]"}>03</span>Memória RAM</button>
        <button className="items-center inline-flex gap-[8px] whitespace-nowrap [transition:background_0.2s,color_0.2s]"><span className={"[&]:grid text-[11.5px] font-bold h-[26px] place-items-center w-[26px]"}>04</span>Placa gráfica</button>
        <button className="items-center inline-flex gap-[8px] whitespace-nowrap [transition:background_0.2s,color_0.2s]"><span className={"[&]:grid text-[11.5px] font-bold h-[26px] place-items-center w-[26px]"}>05</span>Armazenamento</button>
        <button className="items-center inline-flex gap-[8px] whitespace-nowrap [transition:background_0.2s,color_0.2s]"><span className={"[&]:grid text-[11.5px] font-bold h-[26px] place-items-center w-[26px]"}>06</span>Fonte de alimentação</button>
        <button className="items-center inline-flex gap-[8px] whitespace-nowrap [transition:background_0.2s,color_0.2s]"><span className={"[&]:grid text-[11.5px] font-bold h-[26px] place-items-center w-[26px]"}>07</span>Caixa</button>
        <button className="items-center inline-flex gap-[8px] whitespace-nowrap [transition:background_0.2s,color_0.2s]"><span className={"[&]:grid text-[11.5px] font-bold h-[26px] place-items-center w-[26px]"}>08</span>Cooler do processador</button>
        <button className="items-center inline-flex gap-[8px] whitespace-nowrap [transition:background_0.2s,color_0.2s]"><span className={"[&]:grid text-[11.5px] font-bold h-[26px] place-items-center w-[26px]"}>09</span>Ventoinhas extra</button>
      </div>
      <div className={"[&]:grid gap-[14px] [opacity:1]"} style={{ transform: "none" }}>
        <div className="pick-head items-start flex gap-[16px] justify-between [@media(width_<=_640px)]:flex-col">
          <div>
            <span className="kicker">Passo 1 de 9</span>
            <h2 className="font-[family-name:var(--display)] font-semibold tracking-[-0.04em] leading-[1.04] m-0">Processador</h2>
            <p className="muted mt-[6px] mr-0 mb-0 ml-0">O cérebro do PC.</p>
          </div>
          <div className="pick-nav gap-[8px]">
            <button className="circle" disabled aria-label="Passo anterior">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 6-6 6 6 6" />
              </svg>
            </button>
            <button className="circle" aria-label="Passo seguinte">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 6 6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
        <div className={"[&]:grid gap-[12px]"}>
          <p className="pick-group font-[family-name:var(--display)] text-[16px] font-semibold mt-[8px] mr-0 mb-0 ml-0">Em stock na loja</p>
          <div className={"parts-grid [&]:grid"}>
            <button className={"part-card content-start [&]:grid relative text-left [transition:border-color_0.2s,transform_0.25s,box-shadow_0.25s] [@media(width_<=_640px)]:items-center [@media(width_<=_640px)]:grid-cols-[64px_1fr] [@media(width_<=_640px)]:grid-rows-[auto_auto_auto]"} aria-pressed="false" tabIndex={0}>
              <span className="part-check h-[26px] place-items-center w-[26px] z-1" />
              <span className={"part-img [&]:grid overflow-hidden place-items-center [@media(width_<=_640px)]:[grid-row:1/span_3]"}>
                <img className="h-full object-contain p-[6px] w-full" alt="" loading="lazy" src="/site-assets/8dc5860e603e5ce8.webp" />
              </span>
              <strong className="text-[13.5px] font-medium leading-[1.35] overflow-hidden [@media(width_<=_640px)]:text-[13.5px]">AMD Ryzen 5 5500 6-Core AM4 Processor</strong>
              <small className="stock-ok text-[11.5px]">Em stock na loja</small>
              <span className={"part-price [&]:grid font-[family-name:var(--display)] font-semibold justify-items-end"}>12 600 MT</span>
            </button>
            <button className={"part-card content-start [&]:grid relative text-left [transition:border-color_0.2s,transform_0.25s,box-shadow_0.25s] [@media(width_<=_640px)]:items-center [@media(width_<=_640px)]:grid-cols-[64px_1fr] [@media(width_<=_640px)]:grid-rows-[auto_auto_auto]"} aria-pressed="false" tabIndex={0}>
              <span className="part-check h-[26px] place-items-center w-[26px] z-1" />
              <span className={"part-img [&]:grid overflow-hidden place-items-center [@media(width_<=_640px)]:[grid-row:1/span_3]"}>
                <img className="h-full object-contain p-[6px] w-full" alt="" loading="lazy" src="/site-assets/2b4373e99a454365.webp" />
              </span>
              <strong className="text-[13.5px] font-medium leading-[1.35] overflow-hidden [@media(width_<=_640px)]:text-[13.5px]">AMD Ryzen 7 5700X 8-Core AM4 Processor</strong>
              <small className="stock-ok text-[11.5px]">Em stock na loja</small>
              <span className={"part-price [&]:grid font-[family-name:var(--display)] font-semibold justify-items-end"}>18 700 MT</span>
            </button>
          </div>
        </div>
        <div className={"[&]:grid gap-[12px]"}>
          <p className="pick-group font-[family-name:var(--display)] text-[16px] font-semibold mt-[8px] mr-0 mb-0 ml-0">Por encomenda<span className="font-[family-name:var(--body)] text-[13px] font-normal"> · chega em 7 a 11 dias</span></p>
          <div className={"parts-grid [&]:grid"}>
            <button className={"part-card content-start [&]:grid relative text-left [transition:border-color_0.2s,transform_0.25s,box-shadow_0.25s] [@media(width_<=_640px)]:items-center [@media(width_<=_640px)]:grid-cols-[64px_1fr] [@media(width_<=_640px)]:grid-rows-[auto_auto_auto]"} aria-pressed="false" tabIndex={0}>
              <span className="part-check h-[26px] place-items-center w-[26px] z-1" />
              <span className={"part-img [&]:grid overflow-hidden place-items-center [@media(width_<=_640px)]:[grid-row:1/span_3]"}>
                <img className="h-full object-contain p-[6px] w-full" alt="" loading="lazy" src="/site-assets/4f927725ef138a47.webp" />
              </span>
              <strong className="text-[13.5px] font-medium leading-[1.35] overflow-hidden [@media(width_<=_640px)]:text-[13.5px]">AMD Ryzen 5 3400G 4C/8T 3.7–4.2GHz APU with Vega 11</strong>
              <small className="stock-supplier text-[11.5px]">Por encomenda · 7 a 11 dias</small>
              <span className={"part-price [&]:grid font-[family-name:var(--display)] font-semibold justify-items-end"}>9 490 MT</span>
            </button>
            <button className={"part-card content-start [&]:grid relative text-left [transition:border-color_0.2s,transform_0.25s,box-shadow_0.25s] [@media(width_<=_640px)]:items-center [@media(width_<=_640px)]:grid-cols-[64px_1fr] [@media(width_<=_640px)]:grid-rows-[auto_auto_auto]"} aria-pressed="false" tabIndex={0}>
              <span className="part-check h-[26px] place-items-center w-[26px] z-1" />
              <span className={"part-img [&]:grid overflow-hidden place-items-center [@media(width_<=_640px)]:[grid-row:1/span_3]"}>
                <img className="h-full object-contain p-[6px] w-full" alt="" loading="lazy" src="/site-assets/ef3dde2eae572223.webp" />
              </span>
              <strong className="text-[13.5px] font-medium leading-[1.35] overflow-hidden [@media(width_<=_640px)]:text-[13.5px]">AMD Ryzen 5 7500X3D 6-Core AM5 Desktop Processor</strong>
              <small className="stock-supplier text-[11.5px]">Por encomenda · 7 a 11 dias</small>
              <span className={"part-price [&]:grid font-[family-name:var(--display)] font-semibold justify-items-end"}>32 990 MT</span>
            </button>
            <button className={"part-card content-start [&]:grid relative text-left [transition:border-color_0.2s,transform_0.25s,box-shadow_0.25s] [@media(width_<=_640px)]:items-center [@media(width_<=_640px)]:grid-cols-[64px_1fr] [@media(width_<=_640px)]:grid-rows-[auto_auto_auto]"} aria-pressed="false" tabIndex={0}>
              <span className="part-check h-[26px] place-items-center w-[26px] z-1" />
              <span className={"part-img [&]:grid overflow-hidden place-items-center [@media(width_<=_640px)]:[grid-row:1/span_3]"}>
                <img className="h-full object-contain p-[6px] w-full" alt="" loading="lazy" src="/site-assets/fa71d40b1be554ba.webp" />
              </span>
              <strong className="text-[13.5px] font-medium leading-[1.35] overflow-hidden [@media(width_<=_640px)]:text-[13.5px]">AMD Ryzen 7 9850X3D 8-Core AM5 CPU — 5.6GHz Boost</strong>
              <small className="stock-supplier text-[11.5px]">Por encomenda · 7 a 11 dias</small>
              <span className={"part-price [&]:grid font-[family-name:var(--display)] font-semibold justify-items-end"}>62 490 MT</span>
            </button>
            <button className={"part-card content-start [&]:grid relative text-left [transition:border-color_0.2s,transform_0.25s,box-shadow_0.25s] [@media(width_<=_640px)]:items-center [@media(width_<=_640px)]:grid-cols-[64px_1fr] [@media(width_<=_640px)]:grid-rows-[auto_auto_auto]"} aria-pressed="false" tabIndex={0}>
              <span className="part-check h-[26px] place-items-center w-[26px] z-1" />
              <span className={"part-img [&]:grid overflow-hidden place-items-center [@media(width_<=_640px)]:[grid-row:1/span_3]"}>
                <img className="h-full object-contain p-[6px] w-full" alt="" loading="lazy" src="/site-assets/e0b7026ef8d5eb39.webp" />
              </span>
              <strong className="text-[13.5px] font-medium leading-[1.35] overflow-hidden [@media(width_<=_640px)]:text-[13.5px]">AMD Ryzen 9 9900X 12-Core AM5 Desktop Processor 5.6GHz</strong>
              <small className="stock-supplier text-[11.5px]">Por encomenda · 7 a 11 dias</small>
              <span className={"part-price [&]:grid font-[family-name:var(--display)] font-semibold justify-items-end"}>47 990 MT</span>
            </button>
            <button className={"part-card content-start [&]:grid relative text-left [transition:border-color_0.2s,transform_0.25s,box-shadow_0.25s] [@media(width_<=_640px)]:items-center [@media(width_<=_640px)]:grid-cols-[64px_1fr] [@media(width_<=_640px)]:grid-rows-[auto_auto_auto]"} aria-pressed="false" tabIndex={0}>
              <span className="part-check h-[26px] place-items-center w-[26px] z-1" />
              <span className={"part-img [&]:grid overflow-hidden place-items-center [@media(width_<=_640px)]:[grid-row:1/span_3]"}>
                <img className="h-full object-contain p-[6px] w-full" alt="" loading="lazy" src="/site-assets/9587bc69e135a7d8.webp" />
              </span>
              <strong className="text-[13.5px] font-medium leading-[1.35] overflow-hidden [@media(width_<=_640px)]:text-[13.5px]">AMD Ryzen 9 9900X3D 12-Core CPU — Up to 5.5GHz</strong>
              <small className="stock-supplier text-[11.5px]">Por encomenda · 7 a 11 dias</small>
              <span className={"part-price [&]:grid font-[family-name:var(--display)] font-semibold justify-items-end"}>73 490 MT</span>
            </button>
            <button className={"part-card content-start [&]:grid relative text-left [transition:border-color_0.2s,transform_0.25s,box-shadow_0.25s] [@media(width_<=_640px)]:items-center [@media(width_<=_640px)]:grid-cols-[64px_1fr] [@media(width_<=_640px)]:grid-rows-[auto_auto_auto]"} aria-pressed="false" tabIndex={0}>
              <span className="part-check h-[26px] place-items-center w-[26px] z-1" />
              <span className={"part-img [&]:grid overflow-hidden place-items-center [@media(width_<=_640px)]:[grid-row:1/span_3]"}>
                <img className="h-full object-contain p-[6px] w-full" alt="" loading="lazy" src="/site-assets/2c05f180e98876f7.webp" />
              </span>
              <strong className="text-[13.5px] font-medium leading-[1.35] overflow-hidden [@media(width_<=_640px)]:text-[13.5px]">Intel Core Ultra 5 225F Processor — 10-Core AI Performance</strong>
              <small className="stock-supplier text-[11.5px]">Por encomenda · 7 a 11 dias</small>
              <span className={"part-price [&]:grid font-[family-name:var(--display)] font-semibold justify-items-end"}>20 990 MT</span>
            </button>
            <button className={"part-card content-start [&]:grid relative text-left [transition:border-color_0.2s,transform_0.25s,box-shadow_0.25s] [@media(width_<=_640px)]:items-center [@media(width_<=_640px)]:grid-cols-[64px_1fr] [@media(width_<=_640px)]:grid-rows-[auto_auto_auto]"} aria-pressed="false" tabIndex={0}>
              <span className="part-check h-[26px] place-items-center w-[26px] z-1" />
              <span className={"part-img [&]:grid overflow-hidden place-items-center [@media(width_<=_640px)]:[grid-row:1/span_3]"}>
                <img className="h-full object-contain p-[6px] w-full" alt="" loading="lazy" src="/site-assets/63273fec16bf60b9.webp" />
              </span>
              <strong className="text-[13.5px] font-medium leading-[1.35] overflow-hidden [@media(width_<=_640px)]:text-[13.5px]">AMD Ryzen 5 9600 6-Core CPU, Unlocked Multiplier, Socket AM5, 3.8GHz (5.2GHz Boost)</strong>
              <small className="stock-supplier text-[11.5px]">Por encomenda · 7 a 11 dias</small>
              <span className={"part-price [&]:grid font-[family-name:var(--display)] font-semibold justify-items-end"}>26 490 MT</span>
            </button>
            <button className={"part-card content-start [&]:grid relative text-left [transition:border-color_0.2s,transform_0.25s,box-shadow_0.25s] [@media(width_<=_640px)]:items-center [@media(width_<=_640px)]:grid-cols-[64px_1fr] [@media(width_<=_640px)]:grid-rows-[auto_auto_auto]"} aria-pressed="false" tabIndex={0}>
              <span className="part-check h-[26px] place-items-center w-[26px] z-1" />
              <span className={"part-img [&]:grid overflow-hidden place-items-center [@media(width_<=_640px)]:[grid-row:1/span_3]"}>
                <img className="h-full object-contain p-[6px] w-full" alt="" loading="lazy" src="/site-assets/f0b26906391e4863.webp" />
              </span>
              <strong className="text-[13.5px] font-medium leading-[1.35] overflow-hidden [@media(width_<=_640px)]:text-[13.5px]">AMD Ryzen 7 5800X3D 10th Anniversary 8-Core CPU, No Cooler, Socket AM4, 3.4GHz (4.5GHz Boost)</strong>
              <small className="stock-supplier text-[11.5px]">Por encomenda · 7 a 11 dias</small>
              <span className={"part-price [&]:grid font-[family-name:var(--display)] font-semibold justify-items-end"}>44 990 MT</span>
            </button>
            <button className={"part-card content-start [&]:grid relative text-left [transition:border-color_0.2s,transform_0.25s,box-shadow_0.25s] [@media(width_<=_640px)]:items-center [@media(width_<=_640px)]:grid-cols-[64px_1fr] [@media(width_<=_640px)]:grid-rows-[auto_auto_auto]"} aria-pressed="false" tabIndex={0}>
              <span className="part-check h-[26px] place-items-center w-[26px] z-1" />
              <span className={"part-img [&]:grid overflow-hidden place-items-center [@media(width_<=_640px)]:[grid-row:1/span_3]"}>
                <img className="h-full object-contain p-[6px] w-full" alt="" loading="lazy" src="/site-assets/2edc1ef8e34e0a3e.webp" />
              </span>
              <strong className="text-[13.5px] font-medium leading-[1.35] overflow-hidden [@media(width_<=_640px)]:text-[13.5px]">AMD Ryzen 9 9950X3D2 DUAL EDITION 16-Core CPU, No Cooler, Unlocked Multiplier, Socket AM5, 4.3GHz (5.6GHz Boost)</strong>
              <small className="stock-supplier text-[11.5px]">Por encomenda · 7 a 11 dias</small>
              <span className={"part-price [&]:grid font-[family-name:var(--display)] font-semibold justify-items-end"}>107 490 MT</span>
            </button>
            <button className={"part-card content-start [&]:grid relative text-left [transition:border-color_0.2s,transform_0.25s,box-shadow_0.25s] [@media(width_<=_640px)]:items-center [@media(width_<=_640px)]:grid-cols-[64px_1fr] [@media(width_<=_640px)]:grid-rows-[auto_auto_auto]"} aria-pressed="false" tabIndex={0}>
              <span className="part-check h-[26px] place-items-center w-[26px] z-1" />
              <span className={"part-img [&]:grid overflow-hidden place-items-center [@media(width_<=_640px)]:[grid-row:1/span_3]"}>
                <img className="h-full object-contain p-[6px] w-full" alt="" loading="lazy" src="/site-assets/f99601d6d060f0f2.webp" />
              </span>
              <strong className="text-[13.5px] font-medium leading-[1.35] overflow-hidden [@media(width_<=_640px)]:text-[13.5px]">Intel Core Ultra 5 250K PLUS 18 Core CPU, No Cooler, LGA1851, 4.2GHz (5.3GHz Turbo)</strong>
              <small className="stock-supplier text-[11.5px]">Por encomenda · 7 a 11 dias</small>
              <span className={"part-price [&]:grid font-[family-name:var(--display)] font-semibold justify-items-end"}>28 490 MT</span>
            </button>
            <button className={"part-card content-start [&]:grid relative text-left [transition:border-color_0.2s,transform_0.25s,box-shadow_0.25s] [@media(width_<=_640px)]:items-center [@media(width_<=_640px)]:grid-cols-[64px_1fr] [@media(width_<=_640px)]:grid-rows-[auto_auto_auto]"} aria-pressed="false" tabIndex={0}>
              <span className="part-check h-[26px] place-items-center w-[26px] z-1" />
              <span className={"part-img [&]:grid overflow-hidden place-items-center [@media(width_<=_640px)]:[grid-row:1/span_3]"}>
                <img className="h-full object-contain p-[6px] w-full" alt="" loading="lazy" src="/site-assets/87e375639edff9af.webp" />
              </span>
              <strong className="text-[13.5px] font-medium leading-[1.35] overflow-hidden [@media(width_<=_640px)]:text-[13.5px]">Intel Core Ultra 5 250KF PLUS 18 Core CPU, No Cooler, LGA1851, 4.2GHz (5.3GHz Turbo)</strong>
              <small className="stock-supplier text-[11.5px]">Por encomenda · 7 a 11 dias</small>
              <span className={"part-price [&]:grid font-[family-name:var(--display)] font-semibold justify-items-end"}>26 490 MT</span>
            </button>
            <button className={"part-card content-start [&]:grid relative text-left [transition:border-color_0.2s,transform_0.25s,box-shadow_0.25s] [@media(width_<=_640px)]:items-center [@media(width_<=_640px)]:grid-cols-[64px_1fr] [@media(width_<=_640px)]:grid-rows-[auto_auto_auto]"} aria-pressed="false" tabIndex={0}>
              <span className="part-check h-[26px] place-items-center w-[26px] z-1" />
              <span className={"part-img [&]:grid overflow-hidden place-items-center [@media(width_<=_640px)]:[grid-row:1/span_3]"}>
                <img className="h-full object-contain p-[6px] w-full" alt="" loading="lazy" src="/site-assets/62d5653ab591cb71.webp" />
              </span>
              <strong className="text-[13.5px] font-medium leading-[1.35] overflow-hidden [@media(width_<=_640px)]:text-[13.5px]">Intel Core Ultra 7 270K PLUS 24 Core CPU, No Cooler, LGA1851, 3.7GHz (5.5GHz Turbo)</strong>
              <small className="stock-supplier text-[11.5px]">Por encomenda · 7 a 11 dias</small>
              <span className={"part-price [&]:grid font-[family-name:var(--display)] font-semibold justify-items-end"}>46 990 MT</span>
            </button>
          </div>
        </div>
        <div className={"parts-grid [&]:grid"} />
        <div className="pick-actions items-center flex flex-wrap gap-[12px] mt-[8px]">
          <button className={"btn btn-ghost items-center gap-[8px] justify-center tracking-[-0.01em] min-h-[50px] relative whitespace-nowrap [transition:transform_0.2s,box-shadow_0.3s,background_0.2s,border-color_0.2s] [&:disabled]:opacity-40 [@media(width_<=_640px)]:w-full"}>A OG escolhe por mim</button>
          <a className={"btn btn-ghost wa-btn items-center gap-[8px] justify-center tracking-[-0.01em] min-h-[50px] relative whitespace-nowrap [transition:transform_0.2s,box-shadow_0.3s,background_0.2s,border-color_0.2s] [&:disabled]:opacity-40 [@media(width_<=_640px)]:w-full"} href="https://wa.me/258879366463?text=Monte%20o%20seu%20PC%0A%0ATotal%20das%20pe%C3%A7as%20com%20pre%C3%A7o%3A%200%20MT%0APode%20confirmar%20a%20compatibilidade%20e%20o%20pre%C3%A7o%20final%3F" rel="noreferrer" target="_blank"><svg className="transition-transform duration-250" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19l1.3-3.9A7.5 7.5 0 1 1 8.6 18L4 19Z" /></svg> Orçamento no WhatsApp</a>
          <button className={"btn btn-ghost next-btn items-center gap-[8px] justify-center tracking-[-0.01em] min-h-[50px] relative whitespace-nowrap [transition:transform_0.2s,box-shadow_0.3s,background_0.2s,border-color_0.2s] [&:disabled]:opacity-40 [@media(width_<=_640px)]:w-full"}>Próximo passo <svg className="transition-transform duration-250" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
        </div>
        <p className="muted text-[13px]">Prefere um PC já montado? <a href="/d/pcs-gaming">Ver PCs Gaming</a></p>
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer className="footer mt-[20px] overflow-hidden">
      <div className={"footer-in [&]:grid gap-[40px] my-0 mx-auto max-w-(--max) pt-[56px] pr-(--gutter) pb-[30px] pl-(--gutter)"}>
        <div className="footer-brand">
          <img className="logo h-auto w-[110px]" alt="OG STORE" width="320" height="286" src="/site-assets/893db211e07d6564.webp" />
          <p className="mt-[14px] mr-0 mb-[20px] ml-0 max-w-[300px]">Equipamento gaming em Maputo. PCs, componentes e periféricos.</p>
          <a className={"btn btn-lime btn-sm items-center gap-[8px] justify-center tracking-[-0.01em] min-h-[40px] relative whitespace-nowrap [transition:transform_0.2s,box-shadow_0.3s,background_0.2s,border-color_0.2s] [&:disabled]:opacity-40"} href="https://wa.me/258879366463?text=" rel="noreferrer" target="_blank">Falar no WhatsApp</a>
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
            <h3 className="font-[family-name:var(--display)] text-[14px] font-semibold tracking-[-0.03em] leading-[1.04] m-0 mb-[4px]!">OG</h3>
            <a href="#">Monte o seu PC</a>
            <a href="/deals">Promoções</a>
            <a href="/marcas">Marcas</a>
            <a href="/contactos">Contactos</a>
          </div>
          <div className="flex flex-col text-[14px] gap-[8px]">
            <h3 className="font-[family-name:var(--display)] text-[14px] font-semibold tracking-[-0.03em] leading-[1.04] m-0 mb-[4px]!">Contacto</h3>
            <span>Av. 24 de Julho Nr 1550, Centro Comercial Interfranca, Maputo</span>
            <a href="tel:+258879366463">+258 87 936 6463</a>
            <a href="mailto:og.store.mz@gmail.com">og.store.mz@gmail.com</a>
          </div>
        </div>
      </div>
      <div className="footer-word font-[family-name:var(--display)] text-[clamp(90px,21vw,320px)] font-bold tracking-[-0.04em] leading-[0.8] mt-[10px] text-center select-none" aria-hidden="true">OG STORE</div>
      <p className="footer-legal text-[12.5px] my-0 mx-auto max-w-(--max) pt-[18px] pr-(--gutter) pb-[30px] pl-(--gutter) text-center">© 2026 OG STORE · Maputo · Loja feita com Nexsory</p>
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
