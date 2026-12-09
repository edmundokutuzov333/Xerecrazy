import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { importedProducts } from "@/lib/imported-products";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/deals.css?raw";

export const Route = createFileRoute("/deals")({
  head: () => ({ meta: [{"title": "Promoções · XERECRAZY"}, {"name": "description", "content": "Promoções e equipamento disponível na XERECRAZY em Maputo."}, {"property": "og:title", "content": "Promoções · XERECRAZY"}, {"property": "og:description", "content": "Promoções e equipamento disponível na XERECRAZY em Maputo."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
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
          <div>
            <header className="deals-hero my-0 mx-auto max-w-(--max) pt-[30px] pr-(--gutter) pb-0 pl-(--gutter)">
              <div className="deals-hero-copy flex flex-col isolate justify-end min-h-[clamp(260px,30vw,420px)] overflow-hidden py-[48px] px-[clamp(24px,4vw,48px)]">
                <img className="h-full inset-0 object-cover absolute w-full -z-2 [object-position:right_center]" alt="" src="/site-assets/786c28cf989131af.webp" />
                <p className="eyebrow neon">Promoções da Xerecrazy</p>
                <div className="block overflow-hidden pb-[0.08em]">
                  <h1 className="text-[clamp(44px,7vw,96px)]" style={{ transform: "none" }}>Promoções</h1>
                </div>
                <p className="muted mt-[12px] mr-0 mb-0 ml-0">As promoções entram aqui assim que estiverem prontas.</p>
              </div>
            </header>
            <div className="my-0 mx-auto max-w-(--max) pt-[40px] pr-(--gutter) pb-[80px] pl-(--gutter)">
              <div className={"[&]:grid gap-[16px] justify-items-center py-[60px] px-0 text-center"}>
                <p>As promoções estão a ser preparadas. Fale connosco ou veja o que já temos em loja.</p>
                <a className={"btn btn-neon items-center inline-flex font-[family-name:var(--display)] text-[15px] font-semibold gap-[8px] justify-center tracking-[-0.01em] min-h-[50px] py-0 px-[26px] relative whitespace-nowrap [transition:transform_0.2s,box-shadow_0.3s,background_0.2s,border-color_0.2s] [&:disabled]:cursor-not-allowed [&:disabled]:opacity-40"} href="https://wa.me/258879151736?text=Ol%C3%A1%20Xerecrazy!%20Quero%20saber%20das%20promo%C3%A7%C3%B5es%20da%20Black%20November." rel="noreferrer" target="_blank">Avise-me no WhatsApp <svg className="h-[18px] transition-transform duration-250 w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
              </div>
              <div className={"\x67rid [&]:grid"}>
                <ImportedArticle />
                <ImportedArticle2 />
                <ImportedArticle3 />
                <ImportedArticle4 />
                <ImportedArticle5 />
                <ImportedArticle6 />
                <ImportedArticle7 />
                <ImportedArticle8 />
              </div>
              <div className={"[&]:grid gap-[16px] justify-items-center py-[60px] px-0 text-center"}>
                <a className={"btn btn-neon items-center inline-flex font-[family-name:var(--display)] text-[15px] font-semibold gap-[8px] justify-center tracking-[-0.01em] min-h-[50px] py-0 px-[26px] relative whitespace-nowrap [transition:transform_0.2s,box-shadow_0.3s,background_0.2s,border-color_0.2s] [&:disabled]:cursor-not-allowed [&:disabled]:opacity-40"} href="/loja">Ver a loja <svg className="h-[18px] transition-transform duration-250 w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
              </div>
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

function ImportedArticle() {
  return (
    <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
      <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/usb-hub-4-portas">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Hub USB 3.0 — 4 Portas" loading="lazy" decoding="async" src="/site-assets/d4aa974adc77d396.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Hub USB 3.0 — 4 Portas"><svg className="h-[16px] w-[16px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/usb-hub-4-portas">Hub USB 3.0 — 4 Portas</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">800 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Hub USB 3.0 — 4 Portas" tabIndex={0}>
            <svg className="h-[18px] w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle2() {
  return (
    <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
      <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/monitor-light-bar-44cm-rgb">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Monitor Light Bar 44cm RGB" loading="lazy" decoding="async" src="/site-assets/940166b3d107160b.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Monitor Light Bar 44cm RGB"><svg className="h-[16px] w-[16px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/monitor-light-bar-44cm-rgb">Monitor Light Bar 44cm RGB</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">1 200 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Monitor Light Bar 44cm RGB" tabIndex={0}>
            <svg className="h-[18px] w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle3() {
  return (
    <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
      <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/aula-f75-branco-teclado">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="AULA F75 Branco — Teclado" loading="lazy" decoding="async" src="/site-assets/df659eaa8b12034b.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de AULA F75 Branco — Teclado"><svg className="h-[16px] w-[16px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/aula-f75-branco-teclado">AULA F75 Branco — Teclado</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">4 500 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar AULA F75 Branco — Teclado" tabIndex={0}>
            <svg className="h-[18px] w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle4() {
  return (
    <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
      <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/aula-f75-preto-teclado">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="AULA F75 Preto — Teclado" loading="lazy" decoding="async" src="/site-assets/ad41544c8659c2b3.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de AULA F75 Preto — Teclado"><svg className="h-[16px] w-[16px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/aula-f75-preto-teclado">AULA F75 Preto — Teclado</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">4 500 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar AULA F75 Preto — Teclado" tabIndex={0}>
            <svg className="h-[18px] w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle5() {
  return (
    <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
      <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/coolmoon-suporte-gpu-branco">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Coolmoon — Suporte GPU Branco" loading="lazy" decoding="async" src="/site-assets/cf92fcb22c93903b.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Coolmoon — Suporte GPU Branco"><svg className="h-[16px] w-[16px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/coolmoon-suporte-gpu-branco">Coolmoon — Suporte GPU Branco</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">1 200 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Coolmoon — Suporte GPU Branco" tabIndex={0}>
            <svg className="h-[18px] w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle6() {
  return (
    <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
      <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/coolmoon-suporte-gpu-preto">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Coolmoon — Suporte GPU Preto" loading="lazy" decoding="async" src="/site-assets/803a6440c36ef296.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Coolmoon — Suporte GPU Preto"><svg className="h-[16px] w-[16px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/coolmoon-suporte-gpu-preto">Coolmoon — Suporte GPU Preto</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">1 200 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Coolmoon — Suporte GPU Preto" tabIndex={0}>
            <svg className="h-[18px] w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle7() {
  return (
    <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
      <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/amd-ryzen-5-5500-6-core-am4-processor">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="AMD Ryzen 5 5500 6-Core AM4 Processor" loading="lazy" decoding="async" src="/site-assets/8dc5860e603e5ce8.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de AMD Ryzen 5 5500 6-Core AM4 Processor"><svg className="h-[16px] w-[16px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <span className="card-brand text-[12px]">AMD</span>
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/amd-ryzen-5-5500-6-core-am4-processor">AMD Ryzen 5 5500 6-Core AM4 Processor</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">12 600 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar AMD Ryzen 5 5500 6-Core AM4 Processor" tabIndex={0}>
            <svg className="h-[18px] w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle8() {
  return (
    <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
      <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/amd-ryzen-7-5700x-8-core-am4-processor">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="AMD Ryzen 7 5700X 8-Core AM4 Processor" loading="lazy" decoding="async" src="/site-assets/2b4373e99a454365.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de AMD Ryzen 7 5700X 8-Core AM4 Processor"><svg className="h-[16px] w-[16px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <span className="card-brand text-[12px]">AMD</span>
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/amd-ryzen-7-5700x-8-core-am4-processor">AMD Ryzen 7 5700X 8-Core AM4 Processor</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">18 700 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar AMD Ryzen 7 5700X 8-Core AM4 Processor" tabIndex={0}>
            <svg className="h-[18px] w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}

function ImportedFooter() {
  return (
    <footer className="footer mt-[20px] overflow-hidden">
      <div className={"footer-in [&]:grid gap-[40px] my-0 mx-auto max-w-(--max) pt-[56px] pr-(--gutter) pb-[30px] pl-(--gutter)"}>
        <div className="footer-brand">
          <img className="logo h-auto w-[110px]" alt="XERECRAZY" width="320" height="286" src="/brand/xerecrazy-mark.svg" />
          <p className="mt-[14px] mr-0 mb-[20px] ml-0 max-w-[300px]">Equipamento gaming em Maputo. PCs, componentes e periféricos.</p>
          <a className={"btn btn-lime items-center inline-flex font-[family-name:var(--display)] text-[14px] font-semibold gap-[8px] justify-center tracking-[-0.01em] min-h-[40px] py-0 px-[18px] relative whitespace-nowrap [transition:transform_0.2s,box-shadow_0.3s,background_0.2s,border-color_0.2s] [&:disabled]:cursor-not-allowed [&:disabled]:opacity-40"} href="https://wa.me/258879151736?text=" rel="noreferrer" target="_blank">Falar no WhatsApp</a>
        </div>
        <div className={"footer-cols [&]:grid gap-[24px]"}>
          <div className="flex flex-col text-[14px] gap-[8px]">
            <h3 className="text-[14px]">Loja</h3>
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
            <h3 className="text-[14px]">Xerecrazy</h3>
            <a href="/monte-o-seu-pc">Monte o seu PC</a>
            <a href="#">Promoções</a>
            <a href="/marcas">Marcas</a>
            <a href="/contactos">Contactos</a>
          </div>
          <div className="flex flex-col text-[14px] gap-[8px]">
            <h3 className="text-[14px]">Contacto</h3>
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
