import { useEffect, useRef, useState } from "react";
import { importedProducts } from "@/lib/imported-products";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/marcas.css?raw";

export const Route = createFileRoute("/marcas")({
  head: () => ({ meta: [{"title": "Marcas · XERECRAZY"}, {"name": "description", "content": "Explore as marcas de equipamento gaming representadas pela XERECRAZY."}, {"property": "og:title", "content": "Marcas · XERECRAZY"}, {"property": "og:description", "content": "Explore as marcas de equipamento gaming representadas pela XERECRAZY."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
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
          <div className="my-0 mx-auto max-w-(--max) pt-[40px] pr-(--gutter) pb-[80px] pl-(--gutter)">
            <p className="eyebrow neon items-center inline-flex text-[12px] font-semibold gap-[8px] tracking-[0.14em] uppercase">Marcas</p>
            <div className="block overflow-hidden pb-[0.08em]">
              <h1 className="page-title text-[clamp(34px,5vw,60px)]" style={{ transform: "none" }}>As marcas da Xerecrazy</h1>
            </div>
            <p className="kicker items-center inline-flex text-[12px] font-semibold gap-[8px] tracking-[0.14em] uppercase" style={{ marginTop: "28px" }}>Marcas que representamos</p>
            <div className={"[&]:grid gap-[12px] grid-cols-[repeat(auto-fill,minmax(150px,1fr))]"}>
              <a className={"logo-tile content-center [&]:grid gap-[8px] h-[124px] place-items-center"} href="/marcas/amd" title="Ver AMD">
                <img alt="AMD" loading="lazy" src="/site-assets/0cf2776f6d5effcd.webp" />
                <small className="text-[12px]">39 produtos</small>
              </a>
              <a className={"logo-tile content-center [&]:grid gap-[8px] h-[124px] place-items-center"} href="/marcas/aoc" title="Ver AOC">
                <img alt="AOC" loading="lazy" src="/site-assets/db3f3b28c1bc05f0.webp" />
                <small className="text-[12px]">3 produtos</small>
              </a>
              <a className={"logo-tile content-center [&]:grid gap-[8px] h-[124px] place-items-center"} href="/marcas/asus" title="Ver ASUS">
                <img alt="ASUS" loading="lazy" src="/site-assets/6eda141c48e1a65b.webp" />
                <small className="text-[12px]">31 produtos</small>
              </a>
              <a className={"logo-tile content-center [&]:grid gap-[8px] h-[124px] place-items-center"} href="/marcas/antec" title="Ver Antec">
                <img alt="Antec" loading="lazy" src="/site-assets/e3fe783b20b27326.webp" />
                <small className="text-[12px]">13 produtos</small>
              </a>
              <a className={"logo-tile content-center [&]:grid gap-[8px] h-[124px] place-items-center"} href="/marcas/cooler-master" title="Ver Cooler Master">
                <img alt="Cooler Master" loading="lazy" src="/site-assets/76ff9cba3c2c199f.webp" />
                <small className="text-[12px]">7 produtos</small>
              </a>
              <span className={"logo-tile content-center [&]:grid gap-[8px] h-[124px] place-items-center"} title="Dell">
                <img alt="Dell" loading="lazy" src="/site-assets/0c1e4064b1c2fa47.webp" />
              </span>
              <a className={"logo-tile content-center [&]:grid gap-[8px] h-[124px] place-items-center"} href="/marcas/gamdias" title="Ver Gamdias">
                <img alt="Gamdias" loading="lazy" src="/site-assets/5266b504805d0b2d.webp" />
                <small className="text-[12px]">49 produtos</small>
              </a>
              <a className={"logo-tile content-center [&]:grid gap-[8px] h-[124px] place-items-center"} href="/marcas/intel" title="Ver Intel">
                <img alt="Intel" loading="lazy" src="/site-assets/f4327ca9750420b5.webp" />
                <small className="text-[12px]">17 produtos</small>
              </a>
              <a className={"logo-tile content-center [&]:grid gap-[8px] h-[124px] place-items-center"} href="/marcas/klevv" title="Ver KLEVV">
                <img alt="KLEVV" loading="lazy" src="/site-assets/93fdf3697f6e52c9.webp" />
                <small className="text-[12px]">8 produtos</small>
              </a>
              <a className={"logo-tile content-center [&]:grid gap-[8px] h-[124px] place-items-center"} href="/marcas/msi" title="Ver MSI">
                <img alt="MSI" loading="lazy" src="/site-assets/5b2bef530b717f0c.webp" />
                <small className="text-[12px]">32 produtos</small>
              </a>
              <a className={"logo-tile content-center [&]:grid gap-[8px] h-[124px] place-items-center"} href="/marcas/marvo" title="Ver Marvo">
                <img alt="Marvo" loading="lazy" src="/site-assets/120a07b738db8d81.webp" />
                <small className="text-[12px]">56 produtos</small>
              </a>
              <a className={"logo-tile content-center [&]:grid gap-[8px] h-[124px] place-items-center"} href="/marcas/nvidia" title="Ver NVIDIA">
                <img alt="NVIDIA" loading="lazy" src="/site-assets/c26db64c8f34a3b4.webp" />
                <small className="text-[12px]">32 produtos</small>
              </a>
              <span className={"logo-tile content-center [&]:grid gap-[8px] h-[124px] place-items-center"} title="ViewSonic">
                <img alt="ViewSonic" loading="lazy" src="/site-assets/669b9e49d2e4563f.webp" />
              </span>
              <a className={"logo-tile content-center [&]:grid gap-[8px] h-[124px] place-items-center"} href="/marcas/xtrike-me" title="Ver Xtrike-Me">
                <img alt="Xtrike-Me" loading="lazy" src="/site-assets/eb06c73de9edf703.webp" />
                <small className="text-[12px]">23 produtos</small>
              </a>
            </div>
            <p className="kicker items-center inline-flex text-[12px] font-semibold gap-[8px] tracking-[0.14em] uppercase" style={{ marginTop: "36px" }}>Na loja agora</p>
            <div className={"[&]:grid gap-[14px] grid-cols-[repeat(auto-fill,minmax(210px,1fr))] mt-[26px]"}>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/marvo">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">Marvo</strong>
                  <small>56 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/gamdias">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">Gamdias</strong>
                  <small>49 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/asus">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">ASUS</strong>
                  <small>29 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/amd">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">AMD</strong>
                  <small>28 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/msi">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">MSI</strong>
                  <small>27 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/deepcool">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">DeepCool</strong>
                  <small>23 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/xtrike-me">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">Xtrike-Me</strong>
                  <small>23 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/corsair">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">Corsair</strong>
                  <small>21 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/antec">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">Antec</strong>
                  <small>13 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/intel">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">Intel</strong>
                  <small>9 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/klevv">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">KLEVV</strong>
                  <small>8 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/logitech">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">Logitech</strong>
                  <small>7 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/cooler-master">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">Cooler Master</strong>
                  <small>7 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/hp">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">HP</strong>
                  <small>6 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/lenovo">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">Lenovo</strong>
                  <small>5 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/gigabyte">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">Gigabyte</strong>
                  <small>4 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/verbatim">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">Verbatim</strong>
                  <small>4 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/asiahorse">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">ASIAHORSE</strong>
                  <small>4 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/asrock">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">ASRock</strong>
                  <small>3 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/aoc">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">AOC</strong>
                  <small>3 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/hiksemi">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">HikSemi</strong>
                  <small>3 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/arctic">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">Arctic</strong>
                  <small>2 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/sandisk">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">SanDisk</strong>
                  <small>2 produtos</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/fsp">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">FSP</strong>
                  <small>1 produto</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/geil">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">GeIL</strong>
                  <small>1 produto</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/patriot">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">Patriot</strong>
                  <small>1 produto</small>
                </a>
              </div>
              <div className="[opacity:1]" style={{ transform: "none" }}>
                <a className={"brand-tile [&]:grid gap-[4px] py-[28px] px-[22px] [transition:border-color_0.2s,transform_0.3s]"} href="/marcas/silicon-power">
                  <strong className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">Silicon Power</strong>
                  <small>1 produto</small>
                </a>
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
            <a href="/deals">Promoções</a>
            <a href="#">Marcas</a>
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
