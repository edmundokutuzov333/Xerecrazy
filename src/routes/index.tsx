import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { carouselSlides } from "@/lib/carousel-data";
import { importedProducts } from "@/lib/imported-products";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/index.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{"title": "XERECRAZY · Gaming gear em Maputo"}, {"name": "description", "content": "Equipamento gaming em Maputo: PCs, componentes e periféricos."}, {"property": "og:title", "content": "XERECRAZY · Gaming gear em Maputo"}, {"property": "og:description", "content": "Equipamento gaming em Maputo: PCs, componentes e periféricos."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
  staticData: { importedDocument: { html: { "className": "lenis", "lang": "pt" }, body: { "data-site-import-responsive-incomplete": "class-range-budget" } } },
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
          <div className="home">
            <ImportedSectionRatoMarvoM803W />
            <ImportedSectionMarcasQueRepresentamos />
            <ImportedSectionMonteOSeuPC />
            <ImportedSectionEscolhaASuaCategoria />
            <ImportedSectionJogueSemLimites />
            <ImportedSectionEmStockNaLoja />
            <ImportedSection60HzVs144 />
            <section className="section my-0 mx-auto max-w-(--max) pt-[clamp(50px,7vw,96px)] pr-(--gutter) pb-0 pl-(--gutter)">
              <div className="reviews">
                <div className="head flex gap-[16px] justify-between mb-[26px] [@media(width_<=_640px)]:flex-col">
                  <div>
                    <span className="kicker">Avaliações</span>
                    <h2 className="font-[family-name:var(--display)] font-semibold tracking-[-0.03em]">O que dizem os clientes</h2>
                  </div>
                  <p className="muted text-[13px]"><span className="stars tracking-[2px]">★★★★★</span> 5.0 · 1 avaliação</p>
                </div>
                <div className={"[&]:grid gap-[14px] grid-cols-[repeat(auto-fill,minmax(260px,1fr))]"}>
                  <figure className="review flex flex-col gap-[10px] m-0 p-[22px]">
                    <span className="stars tracking-[2px]" aria-label="5 de 5">★★★★★<span className="off" /></span>
                    <strong>Excelente produto</strong>
                    <blockquote className="text-[16px] leading-normal m-0">Gostei muito do serviço e dos produtos!</blockquote>
                    <figcaption className="text-[13px] mt-auto">Cliente verificado · novembro de 2023</figcaption>
                  </figure>
                  <a className="review review-ask items-start flex flex-col gap-[10px] justify-center m-0 p-[22px]" href="https://wa.me/258879151736?text=Ol%C3%A1%20Xerecrazy!%20Quero%20deixar%20a%20minha%20avalia%C3%A7%C3%A3o%3A%20" rel="noreferrer" target="_blank">
                    <strong>Comprou na Xerecrazy?</strong>
                    <span>Conte como foi. A sua avaliação aparece aqui.</span>
                    <span className={"btn btn-lime items-center font-[family-name:var(--display)] text-[15px] font-semibold gap-[8px] justify-center tracking-[-0.01em] mt-[6px] min-h-[50px] whitespace-nowrap [transition:transform_0.2s,box-shadow_0.3s,background_0.2s,border-color_0.2s] [&:disabled]:cursor-not-allowed [&:disabled]:opacity-40"}>Deixar avaliação</span>
                  </a>
                </div>
              </div>
            </section>
            <ImportedSection />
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
    <header className="header on-hero" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"solid\"],\"removed\":[],\"threshold\":648},\"mobile\":{\"added\":[\"solid\"],\"removed\":[],\"threshold\":633}}"}>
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

function ImportedSectionRatoMarvoM803W() {
  const [viewport, carousel] = useEmblaCarousel({ loop: true, duration: 30 });
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const slide = carouselSlides[selected] ?? carouselSlides[0];
  useEffect(() => {
    if (!carousel) return;
    const sync = () => setSelected(carousel.selectedScrollSnap());
    sync(); carousel.on("select", sync); carousel.on("reInit", sync);
    return () => { carousel.off("select", sync); carousel.off("reInit", sync); };
  }, [carousel]);
  useEffect(() => {
    if (!carousel || paused || interacting || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => { if (!document.hidden) carousel.scrollNext(); }, 6500);
    return () => clearInterval(timer);
  }, [carousel, paused, interacting]);
  if (!slide) return null;
  return (
    <section aria-label="Produtos em destaque" aria-roledescription="carrossel" tabIndex={0}
      onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)}
      onFocusCapture={() => setInteracting(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setInteracting(false); }}
      onKeyDown={e => {
        if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
        e.preventDefault();
        if (e.key === "ArrowRight") carousel?.scrollNext();
        else if (e.key === "ArrowLeft") carousel?.scrollPrev();
        else carousel?.scrollTo(e.key === "Home" ? 0 : carouselSlides.length - 1);
      }} className="stage isolate overflow-hidden touch-pan-y [@media(width_<=_640px)]:aspect-[4/3] [@media(width_<=_640px)]:mt-[84px] [@media(width_<=_640px)]:mr-[12px] [@media(width_<=_640px)]:mb-0 [@media(width_<=_640px)]:ml-[12px]">
      <div className="stage-frame pointer-events-none absolute z-2 [@media(width_<=_640px)]:hidden" aria-hidden="true" />
      <div className="stage-glow inset-0 pointer-events-none absolute -z-1" aria-hidden="true" />
      <div className="side-label items-center text-[11px] font-bold gap-[16px] left-[clamp(28px,3.5vw,54px)] tracking-[0.32em] absolute top-1/2 whitespace-nowrap" aria-hidden="true"><span className="h-px w-[40px]" />XERECRAZY · MATOLA ⇄ JOBURG<span className="h-px w-[40px]" /></div>
      <div className="stage-word font-[family-name:var(--display)] font-bold left-0 tracking-[-0.06em] leading-[0.8] pointer-events-none absolute right-0 text-center uppercase whitespace-nowrap -z-1 [@media(width_<=_640px)]:hidden [opacity:1]" style={{ transform: "none" }} aria-hidden="true">{slide.word}</div>
      <div className="carousel-viewport" ref={viewport}><div className="carousel-track">{carouselSlides.map((item, position) => <div className="carousel-slide" key={item.label} role="group" aria-roledescription="slide" aria-label={`${position + 1} de ${carouselSlides.length}: ${item.label}`} aria-hidden={position !== selected} inert={position !== selected}>
      <div className={"stage-in items-center [&]:grid h-full my-0 mx-auto max-w-[1400px] [@media(width_<=_1100px)]:text-left [@media(width_<=_640px)]:items-center"}>
        <div className="stage-copy [@media(width_<=_640px)]:min-w-0">
          <div>
            <h2 className="carousel-title font-[family-name:var(--display)] font-semibold tracking-tighter [text-shadow:rgba(0,0,0,0.4)_0px_10px_40px] [opacity:1]" style={{ transform: "none" }}>{item.title.split("\n")[0]}<br />{item.title.split("\n")[1]}</h2>
            <p className="stage-price items-center flex font-[family-name:var(--display)] [@media(width_<=_640px)]:flex-wrap [opacity:1]" style={{ transform: "none" }}>
              <strong className="tracking-[-0.03em]">{item.price}</strong>
              <span className="dash h-[2px] w-[50px] [@media(width_<=_640px)]:hidden" />
            </p>
          </div>
        </div>
        <div className="stage-product place-items-center relative [@media(width_<=_640px)]:min-h-0">
          <img className="object-contain pointer-events-none [animation:6s_ease-in-out_0s_infinite_normal_none_running_float] [grid-area:1/1] [opacity:1]" style={{ filter: "blur(0px)", transform: "none" } as CSSProperties} alt={item.label} draggable="false" src={item.image ?? undefined} />
        </div>
      </div>
      </div>)}</div></div>
      <div className="stage-dots flex absolute z-3 [@media(width_<=_640px)]:right-[14px]">{carouselSlides.map((item, position) => <button key={item.label} className={selected === position ? "on" : ""} aria-label={item.label} aria-pressed={selected === position} onClick={() => carousel?.scrollTo(position)} />)}</div>
      <div className="stage-arrows flex-col gap-[14px] absolute right-[clamp(28px,4vw,64px)] top-1/2 z-3">
        <button className="circle big" aria-label="Seguinte" onClick={() => carousel?.scrollNext()}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 6 6 6-6 6" />
          </svg>
        </button>
        <button className="circle big" aria-label="Anterior" onClick={() => carousel?.scrollPrev()}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 6-6 6 6 6" />
          </svg>
        </button>
      </div>
      <span className="sr-only" aria-live={paused || interacting ? "polite" : "off"}>{slide.title}, {slide.price}, {selected + 1} de {carouselSlides.length}</span>
      <button className="carousel-pause circle" aria-label={paused ? "Retomar carrossel" : "Pausar carrossel"} aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="m8 5 11 7-11 7Z" /></svg> : <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z" /></svg>}</button>
      <div className={"stage-bottom items-center [&]:grid absolute z-3"}>
        <a className="stage-cta items-center inline-flex font-bold justify-self-start uppercase" href={slide.href}><span className={"circle big \x6futline"}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>Ver produto</a>
        <a className="stage-scroll justify-self-center [animation:2s_ease-in-out_0s_infinite_normal_none_running_bob] [@media(width_<=_640px)]:hidden" aria-label="Descer" href="#explorar">
          <svg className="h-[34px] w-[34px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 7 6 6 6-6M6 13l6 6 6-6" />
          </svg>
        </a>
        <div className="stage-progress items-center flex justify-self-end">
          <div className="bar h-[2px] overflow-hidden relative [@media(width_<=_640px)]:hidden">
            <span className="bottom-0 left-0 top-0" style={{ width: `${(selected + 1) / carouselSlides.length * 100}%` }} />
          </div>
          <button className="circle" aria-label="Adicionar ao carrinho" disabled>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4.5 8.5h15V18a2.5 2.5 0 0 1-2.5 2.5H7A2.5 2.5 0 0 1 4.5 18V8.5Z" />
              <path d="M8.5 8.5V7a3.5 3.5 0 0 1 7 0v1.5" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionMarcasQueRepresentamos() {
  return (
    <section className="brandstrip pt-[46px] pr-0 pb-[6px] pl-0 text-center" aria-label="Marcas que representamos">
      <a className="kicker" href="/marcas">Marcas que representamos →</a>
      <div className="brandstrip-mask overflow-hidden [mask-image:linear-gradient(90deg,rgba(0,0,0,0),rgb(0,0,0)_10%,rgb(0,0,0)_90%,rgba(0,0,0,0))]">
        <div className="brandstrip-track flex w-max">
          <div className="items-center flex" aria-hidden="false">
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/amd" tabIndex={0} title="Ver AMD">
              <img alt="AMD" width="320" height="77" loading="lazy" src="/site-assets/0cf2776f6d5effcd.webp" />
            </a>
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/aoc" tabIndex={0} title="Ver AOC">
              <img alt="AOC" width="187" height="120" loading="lazy" src="/site-assets/db3f3b28c1bc05f0.webp" />
            </a>
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/asus" tabIndex={0} title="Ver ASUS">
              <img alt="ASUS" width="320" height="69" loading="lazy" src="/site-assets/6eda141c48e1a65b.webp" />
            </a>
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/antec" tabIndex={0} title="Ver Antec">
              <img alt="Antec" width="181" height="120" loading="lazy" src="/site-assets/e3fe783b20b27326.webp" />
            </a>
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/cooler-master" tabIndex={0} title="Ver Cooler Master">
              <img alt="Cooler Master" width="152" height="120" loading="lazy" src="/site-assets/76ff9cba3c2c199f.webp" />
            </a>
            <span className={"brand-logo [&]:grid place-items-center"} title="Dell">
              <img alt="Dell" width="120" height="120" loading="lazy" src="/site-assets/0c1e4064b1c2fa47.webp" />
            </span>
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/gamdias" tabIndex={0} title="Ver Gamdias">
              <img alt="Gamdias" width="113" height="120" loading="lazy" src="/site-assets/5266b504805d0b2d.webp" />
            </a>
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/intel" tabIndex={0} title="Ver Intel">
              <img alt="Intel" width="181" height="120" loading="lazy" src="/site-assets/f4327ca9750420b5.webp" />
            </a>
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/klevv" tabIndex={0} title="Ver KLEVV">
              <img alt="KLEVV" width="320" height="119" loading="lazy" src="/site-assets/93fdf3697f6e52c9.webp" />
            </a>
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/msi" tabIndex={0} title="Ver MSI">
              <img alt="MSI" width="150" height="120" loading="lazy" src="/site-assets/5b2bef530b717f0c.webp" />
            </a>
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/marvo" tabIndex={0} title="Ver Marvo">
              <img alt="Marvo" width="93" height="120" loading="lazy" src="/site-assets/120a07b738db8d81.webp" />
            </a>
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/nvidia" tabIndex={0} title="Ver NVIDIA">
              <img alt="NVIDIA" width="161" height="120" loading="lazy" src="/site-assets/c26db64c8f34a3b4.webp" />
            </a>
            <span className={"brand-logo [&]:grid place-items-center"} title="ViewSonic">
              <img alt="ViewSonic" width="320" height="65" loading="lazy" src="/site-assets/669b9e49d2e4563f.webp" />
            </span>
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/xtrike-me" tabIndex={0} title="Ver Xtrike-Me">
              <img alt="Xtrike-Me" width="173" height="120" loading="lazy" src="/site-assets/eb06c73de9edf703.webp" />
            </a>
          </div>
          <div className="items-center flex" aria-hidden="true">
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/amd" tabIndex={-1} title="Ver AMD">
              <img alt="" width="320" height="77" loading="lazy" src="/site-assets/0cf2776f6d5effcd.webp" />
            </a>
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/aoc" tabIndex={-1} title="Ver AOC">
              <img alt="" width="187" height="120" loading="lazy" src="/site-assets/db3f3b28c1bc05f0.webp" />
            </a>
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/asus" tabIndex={-1} title="Ver ASUS">
              <img alt="" width="320" height="69" loading="lazy" src="/site-assets/6eda141c48e1a65b.webp" />
            </a>
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/antec" tabIndex={-1} title="Ver Antec">
              <img alt="" width="181" height="120" loading="lazy" src="/site-assets/e3fe783b20b27326.webp" />
            </a>
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/cooler-master" tabIndex={-1} title="Ver Cooler Master">
              <img alt="" width="152" height="120" loading="lazy" src="/site-assets/76ff9cba3c2c199f.webp" />
            </a>
            <span className={"brand-logo [&]:grid place-items-center"} title="Dell">
              <img alt="" width="120" height="120" loading="lazy" src="/site-assets/0c1e4064b1c2fa47.webp" />
            </span>
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/gamdias" tabIndex={-1} title="Ver Gamdias">
              <img alt="" width="113" height="120" loading="lazy" src="/site-assets/5266b504805d0b2d.webp" />
            </a>
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/intel" tabIndex={-1} title="Ver Intel">
              <img alt="" width="181" height="120" loading="lazy" src="/site-assets/f4327ca9750420b5.webp" />
            </a>
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/klevv" tabIndex={-1} title="Ver KLEVV">
              <img alt="" width="320" height="119" loading="lazy" src="/site-assets/93fdf3697f6e52c9.webp" />
            </a>
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/msi" tabIndex={-1} title="Ver MSI">
              <img alt="" width="150" height="120" loading="lazy" src="/site-assets/5b2bef530b717f0c.webp" />
            </a>
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/marvo" tabIndex={-1} title="Ver Marvo">
              <img alt="" width="93" height="120" loading="lazy" src="/site-assets/120a07b738db8d81.webp" />
            </a>
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/nvidia" tabIndex={-1} title="Ver NVIDIA">
              <img alt="" width="161" height="120" loading="lazy" src="/site-assets/c26db64c8f34a3b4.webp" />
            </a>
            <span className={"brand-logo [&]:grid place-items-center"} title="ViewSonic">
              <img alt="" width="320" height="65" loading="lazy" src="/site-assets/669b9e49d2e4563f.webp" />
            </span>
            <a className={"brand-logo [&]:grid place-items-center"} href="/marcas/xtrike-me" tabIndex={-1} title="Ver Xtrike-Me">
              <img alt="" width="173" height="120" loading="lazy" src="/site-assets/eb06c73de9edf703.webp" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionMonteOSeuPC() {
  return (
    <section className="section my-0 mx-auto max-w-(--max) pt-[clamp(50px,7vw,96px)] pr-(--gutter) pb-0 pl-(--gutter)" id="explorar">
      <div className={"bento [&]:grid gap-[14px]"}>
        <a className="tile tile-builder isolate overflow-hidden [transition:transform_0.35s_cubic-bezier(0.22,1,0.36,1),border-color_0.3s]" href="/monte-o-seu-pc">
          <img className="h-full inset-0 object-cover absolute w-full -z-2 [transition:transform_0.8s_cubic-bezier(0.22,1,0.36,1)]" alt="" loading="lazy" src="/site-assets/cb64ad061013c20e.webp" />
          <div className="tile-copy items-start flex flex-col h-full justify-end p-[28px] relative">
            <span className="kicker lime">PC Builder 3D</span>
            <h2 className="font-[family-name:var(--display)] text-[clamp(28px,3vw,40px)] font-semibold tracking-[-0.03em] max-w-[360px]">Monte o seu PC, peça a peça.</h2>
            <ul className="mini-steps flex flex-wrap gap-[6px] list-none mt-0 mr-0 mb-[20px] ml-0 p-0">
              <li className="inline-flex text-[13px] gap-[6px] py-[6px] px-[12px] [backdrop-filter:blur(6px)]"><span className="font-semibold">01</span>Processador</li>
              <li className="inline-flex text-[13px] gap-[6px] py-[6px] px-[12px] [backdrop-filter:blur(6px)]"><span className="font-semibold">02</span>Motherboard</li>
              <li className="inline-flex text-[13px] gap-[6px] py-[6px] px-[12px] [backdrop-filter:blur(6px)]"><span className="font-semibold">03</span>Memória RAM</li>
              <li className="inline-flex text-[13px] gap-[6px] py-[6px] px-[12px] [backdrop-filter:blur(6px)]"><span className="font-semibold">04</span>Placa gráfica</li>
              <li className="inline-flex text-[13px] gap-[6px] py-[6px] px-[12px] [backdrop-filter:blur(6px)]"><span className="font-semibold">05</span>Armazenamento</li>
            </ul>
            <span className={"btn btn-lime btn-sm items-center font-[family-name:var(--display)] text-[14px] font-semibold gap-[8px] justify-center tracking-[-0.01em] min-h-[40px] whitespace-nowrap [transition:transform_0.2s,box-shadow_0.3s,background_0.2s,border-color_0.2s] [&:disabled]:cursor-not-allowed [&:disabled]:opacity-40"}>Começar <svg className="h-[18px] transition-transform duration-250 w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
          </div>
        </a>
        <a className="tile tile-deals flex flex-col isolate justify-end overflow-hidden p-[26px] [transition:transform_0.35s_cubic-bezier(0.22,1,0.36,1),border-color_0.3s]" href="/deals">
          <img className="h-full inset-0 object-cover absolute w-full -z-2 [transition:transform_0.6s_cubic-bezier(0.22,1,0.36,1)]" alt="" loading="lazy" src="/site-assets/efacac6f7d1b82b1.webp" />
          <span className="kicker">Promoções</span>
          <h3 className="font-[family-name:var(--display)] text-[clamp(30px,3.6vw,48px)] font-semibold tracking-[-0.045em]">Promoções</h3>
          <p className="mt-[6px] mr-0 mb-0 ml-0">Preços especiais em breve</p>
          <span className={"tile-arrow [&]:grid h-[40px] place-items-center right-[16px] top-[16px] w-[40px] [backdrop-filter:blur(8px)] [transition:transform_0.3s,background_0.3s,color_0.3s]"}>
            <svg className="h-[17px] w-[17px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </a>
        <a className="tile tile-dept isolate overflow-hidden [transition:transform_0.35s_cubic-bezier(0.22,1,0.36,1),border-color_0.3s]" href="/d/pcs-gaming">
          <img className="h-full inset-0 object-cover absolute w-full -z-2 [transition:transform_0.8s_cubic-bezier(0.22,1,0.36,1)]" alt="" loading="lazy" src="/site-assets/6374b7680d78dbad.webp" />
          <div className="tile-copy flex flex-col h-full justify-end p-[22px] relative">
            <h3 className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">PCs Gaming</h3>
            <small>2 produtos</small>
          </div>
          <span className={"tile-arrow [&]:grid h-[40px] place-items-center right-[16px] top-[16px] w-[40px] [backdrop-filter:blur(8px)] [transition:transform_0.3s,background_0.3s,color_0.3s]"}>
            <svg className="h-[17px] w-[17px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </a>
        <a className="tile tile-dept isolate overflow-hidden [transition:transform_0.35s_cubic-bezier(0.22,1,0.36,1),border-color_0.3s]" href="/d/componentes">
          <img className="h-full inset-0 object-cover absolute w-full -z-2 [transition:transform_0.8s_cubic-bezier(0.22,1,0.36,1)]" alt="" loading="lazy" src="/site-assets/61b1a10ff2e61d25.webp" />
          <div className="tile-copy flex flex-col h-full justify-end p-[22px] relative">
            <h3 className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">Componentes</h3>
            <small>204 produtos</small>
          </div>
          <span className={"tile-arrow [&]:grid h-[40px] place-items-center right-[16px] top-[16px] w-[40px] [backdrop-filter:blur(8px)] [transition:transform_0.3s,background_0.3s,color_0.3s]"}>
            <svg className="h-[17px] w-[17px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </a>
        <a className="tile tile-dept wide isolate overflow-hidden [transition:transform_0.35s_cubic-bezier(0.22,1,0.36,1),border-color_0.3s]" href="/d/perifericos">
          <img className="h-full inset-0 object-cover absolute w-full -z-2 [transition:transform_0.8s_cubic-bezier(0.22,1,0.36,1)]" alt="" loading="lazy" src="/site-assets/ff3c1c30f9c86296.webp" />
          <div className="tile-copy flex flex-col h-full justify-end p-[22px] relative">
            <h3 className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">Periféricos</h3>
            <small>135 produtos</small>
          </div>
          <span className={"tile-arrow [&]:grid h-[40px] place-items-center right-[16px] top-[16px] w-[40px] [backdrop-filter:blur(8px)] [transition:transform_0.3s,background_0.3s,color_0.3s]"}>
            <svg className="h-[17px] w-[17px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </a>
        <a className="tile tile-dept wide isolate overflow-hidden [transition:transform_0.35s_cubic-bezier(0.22,1,0.36,1),border-color_0.3s]" href="/d/monitores">
          <img className="h-full inset-0 object-cover absolute w-full -z-2 [transition:transform_0.8s_cubic-bezier(0.22,1,0.36,1)]" alt="" loading="lazy" src="/site-assets/9faab2e9fea8dfcd.webp" />
          <div className="tile-copy flex flex-col h-full justify-end p-[22px] relative">
            <h3 className="font-[family-name:var(--display)] text-[24px] font-semibold tracking-[-0.03em]">Monitores</h3>
            <small>18 produtos</small>
          </div>
          <span className={"tile-arrow [&]:grid h-[40px] place-items-center right-[16px] top-[16px] w-[40px] [backdrop-filter:blur(8px)] [transition:transform_0.3s,background_0.3s,color_0.3s]"}>
            <svg className="h-[17px] w-[17px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </a>
      </div>
    </section>
  );
}

function ImportedSectionEscolhaASuaCategoria() {
  return (
    <section className="section my-0 mx-auto max-w-(--max) pt-[clamp(50px,7vw,96px)] pr-(--gutter) pb-0 pl-(--gutter)">
      <div className="head center flex flex-col gap-[16px] justify-between mb-[26px] text-center">
        <span className="kicker">Explorar</span>
        <h2 className="font-[family-name:var(--display)] font-semibold tracking-[-0.03em]">Escolha a sua categoria</h2>
      </div>
      <div className="tabs-center flex justify-center">
        <div className="tabs flex flex-wrap gap-[6px] justify-center mb-[26px] ml-auto mr-auto max-w-full overflow-visible p-[4px] relative w-fit [scrollbar-width:none]" role="tablist">
          <span className="tab-pill left-0 w-[70px] h-[42px]" style={{ top: "0px", bottom: "auto", transform: "translateX(4px) translateY(4px)" }} />
          <button className="on relative whitespace-nowrap [transition:color_0.2s]" role="tab" aria-selected="true">
            <span>Tudo</span>
          </button>
          <button className="relative whitespace-nowrap [transition:color_0.2s]" role="tab" aria-selected="false">
            <span>PCs Gaming</span>
          </button>
          <button className="relative whitespace-nowrap [transition:color_0.2s]" role="tab" aria-selected="false">
            <span>Componentes</span>
          </button>
          <button className="relative whitespace-nowrap [transition:color_0.2s]" role="tab" aria-selected="false">
            <span>Periféricos</span>
          </button>
          <button className="relative whitespace-nowrap [transition:color_0.2s]" role="tab" aria-selected="false">
            <span>Laptops</span>
          </button>
          <button className="relative whitespace-nowrap [transition:color_0.2s]" role="tab" aria-selected="false">
            <span>Kits de upgrade</span>
          </button>
          <button className="relative whitespace-nowrap [transition:color_0.2s]" role="tab" aria-selected="false">
            <span>Monitores</span>
          </button>
          <button className="relative whitespace-nowrap [transition:color_0.2s]" role="tab" aria-selected="false">
            <span>Cadeiras</span>
          </button>
          <button className="relative whitespace-nowrap [transition:color_0.2s]" role="tab" aria-selected="false">
            <span>Acessórios</span>
          </button>
          <button className="relative whitespace-nowrap [transition:color_0.2s]" role="tab" aria-selected="false">
            <span>UPS para PC</span>
          </button>
        </div>
      </div>
      <div className={"\x67rid [&]:grid"}>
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
        <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
          <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
            <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/logitech-g29-driving-force-racing-wheel">
              <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Logitech G29 Driving Force — Volante e Pedais para PlayStation e PC" loading="lazy" decoding="async" src="/site-assets/40fe7c28df59387d.webp" />
              <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
            </a>
            <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
              <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
            </span>
            <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Logitech G29 Driving Force — Volante e Pedais para PlayStation e PC"><svg className="h-[16px] w-[16px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
          </div>
          <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
            <span className="card-brand text-[12px]">Logitech</span>
            <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/logitech-g29-driving-force-racing-wheel">Logitech G29 Driving Force — Volante e Pedais para PlayStation e PC</a>
            <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
              <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                <strong className="text-[18px] font-semibold tracking-[-0.02em]">32 490 MT</strong>
              </span>
              <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Logitech G29 Driving Force — Volante e Pedais para PlayStation e PC" tabIndex={0}>
                <svg className="h-[18px] w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </div>
          </div>
        </article>
        <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
          <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
            <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/logitech-g920-driving-force-racing-wheel">
              <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Logitech G920 Driving Force — Volante e Pedais para Xbox e PC" loading="lazy" decoding="async" src="/site-assets/0619a6281d6de5d1.webp" />
              <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
            </a>
            <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
              <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
            </span>
            <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Logitech G920 Driving Force — Volante e Pedais para Xbox e PC"><svg className="h-[16px] w-[16px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
          </div>
          <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
            <span className="card-brand text-[12px]">Logitech</span>
            <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/logitech-g920-driving-force-racing-wheel">Logitech G920 Driving Force — Volante e Pedais para Xbox e PC</a>
            <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
              <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                <strong className="text-[18px] font-semibold tracking-[-0.02em]">32 490 MT</strong>
              </span>
              <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Logitech G920 Driving Force — Volante e Pedais para Xbox e PC" tabIndex={0}>
                <svg className="h-[18px] w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </div>
          </div>
        </article>
        <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
          <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
            <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/pxn-v9-gen-2-volante-pedais-mudancas">
              <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="PXN V9 Gen 2 — Volante com 3 pedais e mudanças" loading="lazy" decoding="async" src="/site-assets/445d39fc418a5a71.webp" />
              <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
            </a>
            <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
              <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
            </span>
            <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de PXN V9 Gen 2 — Volante com 3 pedais e mudanças"><svg className="h-[16px] w-[16px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
          </div>
          <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
            <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/pxn-v9-gen-2-volante-pedais-mudancas">PXN V9 Gen 2 — Volante com 3 pedais e mudanças</a>
            <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
              <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                <strong className="text-[18px] font-semibold tracking-[-0.02em]">21 490 MT</strong>
              </span>
              <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar PXN V9 Gen 2 — Volante com 3 pedais e mudanças" tabIndex={0}>
                <svg className="h-[18px] w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </div>
          </div>
        </article>
        <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
          <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
            <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/asus-tuf-rtx-5060-ti-16gb-oc-desktop-graphics-card-ev25412">
              <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="ASUS TUF RTX 5060 Ti 16GB OC Desktop Graphics Card" loading="lazy" decoding="async" src="/site-assets/915746cb8ebdd02a.webp" />
              <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
            </a>
            <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
              <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
            </span>
            <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de ASUS TUF RTX 5060 Ti 16GB OC Desktop Graphics Card"><svg className="h-[16px] w-[16px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
          </div>
          <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
            <span className="card-brand text-[12px]">ASUS</span>
            <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/asus-tuf-rtx-5060-ti-16gb-oc-desktop-graphics-card-ev25412">ASUS TUF RTX 5060 Ti 16GB OC Desktop Graphics Card</a>
            <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
              <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                <strong className="text-[18px] font-semibold tracking-[-0.02em]">93 990 MT</strong>
              </span>
              <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar ASUS TUF RTX 5060 Ti 16GB OC Desktop Graphics Card" tabIndex={0}>
                <svg className="h-[18px] w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </div>
          </div>
        </article>
        <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
          <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
            <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/logitech-c920-hd-pro-webcam-1080p-dual-mic-78-ev1028">
              <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Logitech C920 HD Pro Webcam — 1080p, Dual-Mic, 78°" loading="lazy" decoding="async" src="/site-assets/114358dc098c6eed.webp" />
              <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
            </a>
            <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
              <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
            </span>
            <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Logitech C920 HD Pro Webcam — 1080p, Dual-Mic, 78°"><svg className="h-[16px] w-[16px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
          </div>
          <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
            <span className="card-brand text-[12px]">Logitech</span>
            <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/logitech-c920-hd-pro-webcam-1080p-dual-mic-78-ev1028">Logitech C920 HD Pro Webcam — 1080p, Dual-Mic, 78°</a>
            <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
              <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                <strong className="text-[18px] font-semibold tracking-[-0.02em]">11 990 MT</strong>
              </span>
              <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Logitech C920 HD Pro Webcam — 1080p, Dual-Mic, 78°" tabIndex={0}>
                <svg className="h-[18px] w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </div>
          </div>
        </article>
        <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
          <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
            <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/logitech-g-driving-force-shifter-for-g29-g920-ev3114">
              <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Logitech G Driving Force Shifter for G29/G920" loading="lazy" decoding="async" src="/site-assets/1afcc32f9bcd4d8f.webp" />
              <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
            </a>
            <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
              <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
            </span>
            <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Logitech G Driving Force Shifter for G29/G920"><svg className="h-[16px] w-[16px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
          </div>
          <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
            <span className="card-brand text-[12px]">Logitech</span>
            <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/logitech-g-driving-force-shifter-for-g29-g920-ev3114">Logitech G Driving Force Shifter for G29/G920</a>
            <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
              <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                <strong className="text-[18px] font-semibold tracking-[-0.02em]">6 490 MT</strong>
              </span>
              <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Logitech G Driving Force Shifter for G29/G920" tabIndex={0}>
                <svg className="h-[18px] w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </div>
          </div>
        </article>
        <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
          <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
            <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/logitech-g923-trueforce-racing-wheel-for-ps-pc-ev9078">
              <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt={"Logitech G923 TRUEFORCE Racing Wheel for PS & PC"} loading="lazy" decoding="async" src="/site-assets/aa46ae571fa7a018.webp" />
              <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
            </a>
            <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
              <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
            </span>
            <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label={"Vista rápida de Logitech G923 TRUEFORCE Racing Wheel for PS & PC"}><svg className="h-[16px] w-[16px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
          </div>
          <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
            <span className="card-brand text-[12px]">Logitech</span>
            <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/logitech-g923-trueforce-racing-wheel-for-ps-pc-ev9078">Logitech G923 TRUEFORCE Racing Wheel for PS &amp; PC</a>
            <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
              <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                <strong className="text-[18px] font-semibold tracking-[-0.02em]">55 490 MT</strong>
              </span>
              <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label={"Adicionar Logitech G923 TRUEFORCE Racing Wheel for PS & PC"} tabIndex={0}>
                <svg className="h-[18px] w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </div>
          </div>
        </article>
      </div>
      <div className="flex justify-center mt-[36px]">
        <a className={"btn btn-ghost items-center font-[family-name:var(--display)] text-[15px] font-semibold gap-[8px] justify-center tracking-[-0.01em] min-h-[50px] whitespace-nowrap [backdrop-filter:blur(10px)] [transition:transform_0.2s,box-shadow_0.3s,background_0.2s,border-color_0.2s] [&:disabled]:cursor-not-allowed [&:disabled]:opacity-40"} href="/loja">Ver tudo <svg className="h-[18px] transition-transform duration-250 w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
      </div>
    </section>
  );
}

function ImportedSectionJogueSemLimites() {
  return (
    <section className="section my-0 mx-auto max-w-(--max) pt-[clamp(50px,7vw,96px)] pr-(--gutter) pb-0 pl-(--gutter)">
      <div className={"arena [&]:grid isolate overflow-hidden text-center"}>
        <img className="arena-bg h-full inset-0 object-cover absolute w-full -z-2 [@media(width_<=_640px)]:[object-position:center_center]" style={{ opacity: "1", transform: "scale(1.02172)" }} alt="" src="/site-assets/eafa9b7b8930eac8.webp" />
        <img className="arena-bg h-full inset-0 object-cover absolute w-full -z-2 [@media(width_<=_640px)]:[object-position:center_center]" style={{ opacity: "0", transform: "scale(1.10637)" }} alt="" src="/site-assets/d0bca25efe44ca71.webp" />
        <div className="arena-copy relative z-1">
          <div className="[opacity:0]" style={{ transform: "translateY(3.77948px)" }}>
            <span className="kicker lime">Shooter</span>
            <h2 className="font-[family-name:var(--display)] font-semibold tracking-tighter">Jogue sem <span className="hl">limites.</span></h2>
            <p className="[@media(width_<=_640px)]:text-[13px]">Teclado, rato, headset e mousepad no mesmo carrinho.</p>
            <span className="inline-block" style={{ transform: "none" }}>
              <a className={"btn btn-lime items-center font-[family-name:var(--display)] text-[15px] font-semibold gap-[8px] justify-center tracking-[-0.01em] min-h-[50px] whitespace-nowrap [transition:transform_0.2s,box-shadow_0.3s,background_0.2s,border-color_0.2s] [&:disabled]:cursor-not-allowed [&:disabled]:opacity-40"} href="/d/perifericos">Montar o setup <svg className="h-[18px] transition-transform duration-250 w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
            </span>
          </div>
        </div>
        <div className="arena-ticks flex gap-[8px] left-1/2 absolute z-2">
          <button className="h-[4px] overflow-hidden relative w-[26px]" aria-label="Mundo aberto" />
          <button className="h-[4px] overflow-hidden relative w-[26px]" aria-label="Battle royale" />
          <button className="h-[4px] overflow-hidden relative w-[26px]" aria-label="Futebol com carros" />
          <button className="on h-[4px] overflow-hidden relative w-[54px]" aria-label="Shooter">
            <span className="bottom-0 left-0 top-0 w-[16.1091%]" />
          </button>
          <button className="h-[4px] overflow-hidden relative w-[26px]" aria-label="Corridas" />
          <button className="h-[4px] overflow-hidden relative w-[26px]" aria-label="RPG" />
        </div>
      </div>
    </section>
  );
}

function ImportedSectionEmStockNaLoja() {
  return (
    <section className="section my-0 mx-auto max-w-(--max) pt-[clamp(50px,7vw,96px)] pr-(--gutter) pb-0 pl-(--gutter)">
      <div className="head flex gap-[16px] justify-between mb-[26px] [@media(width_<=_640px)]:flex-col">
        <div>
          <span className="kicker"><span className="live" /> Pronto a levar</span>
          <h2 className="font-[family-name:var(--display)] font-semibold tracking-[-0.03em]">Em stock na loja</h2>
        </div>
        <p className="muted only-desk text-[13px]">Deslize para ver mais →</p>
      </div>
      <div className={"rail [&]:grid gap-[16px] overflow-x-auto pb-[10px] [scroll-snap-type:x_mandatory] [scrollbar-color:var(--line-2)_transparent] [scrollbar-width:thin]"}>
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
        <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
          <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
            <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/aula-gs8-branca-colunas-gaming">
              <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="AULA GS8 Branca — Colunas Gaming" loading="lazy" decoding="async" src="/site-assets/a4d707489fd0d173.webp" />
              <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
            </a>
            <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
            <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de AULA GS8 Branca — Colunas Gaming"><svg className="h-[16px] w-[16px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
          </div>
          <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
            <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/aula-gs8-branca-colunas-gaming">AULA GS8 Branca — Colunas Gaming</a>
            <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
              <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                <strong className="text-[18px] font-semibold tracking-[-0.02em]">3 400 MT</strong>
              </span>
              <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar AULA GS8 Branca — Colunas Gaming" tabIndex={0}>
                <svg className="h-[18px] w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </div>
          </div>
        </article>
        <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
          <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
            <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/aula-gs8-preta-colunas-gaming">
              <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="AULA GS8 Preta — Colunas Gaming" loading="lazy" decoding="async" src="/site-assets/db2a96f2a2bd52ca.webp" />
              <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
            </a>
            <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
            <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de AULA GS8 Preta — Colunas Gaming"><svg className="h-[16px] w-[16px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
          </div>
          <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
            <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/aula-gs8-preta-colunas-gaming">AULA GS8 Preta — Colunas Gaming</a>
            <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
              <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                <strong className="text-[18px] font-semibold tracking-[-0.02em]">3 400 MT</strong>
              </span>
              <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar AULA GS8 Preta — Colunas Gaming" tabIndex={0}>
                <svg className="h-[18px] w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </div>
          </div>
        </article>
        <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
          <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
            <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/f36-base-de-arrefecimento-para-portatil-5-ventoinhas">
              <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="F36 Base de Arrefecimento para Portátil, 5 Ventoinhas" loading="lazy" decoding="async" src="/site-assets/96abb3e3c5ba7a91.webp" />
              <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
            </a>
            <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
            <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de F36 Base de Arrefecimento para Portátil, 5 Ventoinhas"><svg className="h-[16px] w-[16px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
          </div>
          <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
            <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/f36-base-de-arrefecimento-para-portatil-5-ventoinhas">F36 Base de Arrefecimento para Portátil, 5 Ventoinhas</a>
            <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
              <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                <strong className="text-[18px] font-semibold tracking-[-0.02em]">1 400 MT</strong>
              </span>
              <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar F36 Base de Arrefecimento para Portátil, 5 Ventoinhas" tabIndex={0}>
                <svg className="h-[18px] w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </div>
          </div>
        </article>
        <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
          <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
            <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/galax-aurora-3-branca-caixa-gaming">
              <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Galax Aurora 3 Branca — Caixa Gaming" loading="lazy" decoding="async" src="/site-assets/df5eec9a28d3d20f.webp" />
              <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
            </a>
            <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
            <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Galax Aurora 3 Branca — Caixa Gaming"><svg className="h-[16px] w-[16px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
          </div>
          <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
            <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/galax-aurora-3-branca-caixa-gaming">Galax Aurora 3 Branca — Caixa Gaming</a>
            <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
              <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                <strong className="text-[18px] font-semibold tracking-[-0.02em]">7 800 MT</strong>
              </span>
              <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Galax Aurora 3 Branca — Caixa Gaming" tabIndex={0}>
                <svg className="h-[18px] w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

function ImportedSection60HzVs144() {
  return (
    <section className="section my-0 mx-auto max-w-(--max) pt-[clamp(50px,7vw,96px)] pr-(--gutter) pb-0 pl-(--gutter)">
      <div className="hz">
        <div className="head flex gap-[16px] justify-between mb-[26px] [@media(width_<=_640px)]:flex-col">
          <div>
            <span className="kicker">Monitores</span>
            <h2 className="font-[family-name:var(--display)] font-semibold tracking-[-0.03em]">60 Hz <span className="muted">vs</span> <span className="hl">144 Hz</span></h2>
          </div>
          <a className={"btn btn-outline only-desk items-center font-[family-name:var(--display)] text-[15px] font-semibold gap-[8px] justify-center tracking-[-0.01em] min-h-[50px] whitespace-nowrap [backdrop-filter:blur(10px)] [transition:transform_0.2s,box-shadow_0.3s,background_0.2s,border-color_0.2s] [&:disabled]:cursor-not-allowed [&:disabled]:opacity-40"} href="/d/monitores">Ver monitores <svg className="h-[18px] transition-transform duration-250 w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
        </div>
        <div className="hz-box cursor-ew-resize overflow-hidden relative touch-pan-y select-none">
          <div className="inset-0 overflow-hidden absolute">
            <div className="hz-strip h-full left-0 absolute top-0 w-[400%] will-change-transform" style={{ transform: "translate3d(-474.439px, 0px, 0px)" }} />
          </div>
          <div className="inset-0 overflow-hidden absolute [clip-path:inset(0px_50%_0px_0px)]">
            <div className="hz-strip h-full left-0 absolute top-0 w-[400%] will-change-transform [filter:saturate(0.85)]" style={{ transform: "translate3d(-465.721px, 0px, 0px)" }} />
          </div>
          <span className="hz-tag left font-[family-name:var(--display)] text-[14px] font-semibold left-[16px] py-[6px] px-[12px] top-[16px] z-2 [backdrop-filter:blur(8px)]">60 Hz</span>
          <span className="hz-tag right font-[family-name:var(--display)] text-[14px] font-semibold py-[6px] px-[12px] right-[16px] top-[16px] z-2 [backdrop-filter:blur(8px)]">144 Hz</span>
          <div className="hz-bar bottom-0 -ml-px pointer-events-none absolute top-0 w-[2px] z-3 [left:50%]">
            <span className={"hz-knob [&]:grid text-[15px] font-bold h-[44px] left-1/2 tracking-[2px] place-items-center top-1/2 w-[44px]"} aria-hidden="true">‹ ›</span>
          </div>
        </div>
        <p className="muted text-[13px] mt-[14px] mr-0 mb-0 ml-0 max-w-[640px]">Arraste a barra. A 144 Hz o monitor mostra mais do dobro das imagens por segundo: o jogo corre mais suave e vê o adversário mais cedo. (Ilustração.)</p>
        <a className={"btn btn-outline only-mob items-center font-[family-name:var(--display)] text-[15px] font-semibold gap-[8px] justify-center tracking-[-0.01em] mt-[14px] min-h-[50px] whitespace-nowrap [backdrop-filter:blur(10px)] [transition:transform_0.2s,box-shadow_0.3s,background_0.2s,border-color_0.2s] [&:disabled]:cursor-not-allowed [&:disabled]:opacity-40"} href="/d/monitores">Ver monitores <svg className="h-[18px] transition-transform duration-250 w-[18px]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
      </div>
    </section>
  );
}

function ImportedSection() {
  return (
    <section className="section my-0 mx-auto max-w-(--max) pt-[clamp(50px,7vw,96px)] pr-(--gutter) pb-0 pl-(--gutter) pb-[90px]!">
      <section className={"[&]:grid gap-[14px] grid-cols-[repeat(auto-fit,minmax(230px,1fr))]"}>
        <div className="fact items-start flex gap-[14px] p-[22px]">
          <span className={"fact-icon [&]:grid flex-none h-[44px] place-items-center w-[44px] [opacity:1]"} style={{ transform: "none" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h11v10H3zM14 9h4l3 3v4h-7" />
              <circle cx="7" cy="17.5" r="1.5" />
              <circle cx="17" cy="17.5" r="1.5" />
            </svg>
          </span>
          <span>
            <strong className="block font-[family-name:var(--display)] font-semibold">Entrega</strong>
            <small>Entrega em Maputo e Matola, taxa combinada por telefone</small>
          </span>
        </div>
        <div className="fact items-start flex gap-[14px] p-[22px]">
          <span className={"fact-icon [&]:grid flex-none h-[44px] place-items-center w-[44px] [opacity:1]"} style={{ transform: "none" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 9h16l-1-4H5L4 9Zm0 0v11h16V9M9 20v-6h6v6" />
            </svg>
          </span>
          <span>
            <strong className="block font-[family-name:var(--display)] font-semibold">Levantamento</strong>
            <small>Levantamento na loja — Rua Samuel Magaia, Matola · Entregas em todo Moçambique</small>
          </span>
        </div>
        <div className="fact items-start flex gap-[14px] p-[22px]">
          <span className={"fact-icon [&]:grid flex-none h-[44px] place-items-center w-[44px] [opacity:1]"} style={{ transform: "none" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="6" width="18" height="13" rx="2" />
              <path d="M16 12.5h2M3 9h18" />
            </svg>
          </span>
          <span>
            <strong className="block font-[family-name:var(--display)] font-semibold">Pagamento</strong>
            <small>Entrega: pagamento antes da entrega, por M-Pesa, transferência bancária ou e-Mola. Levantamento: pagamento na loja</small>
          </span>
        </div>
        <div className="fact items-start flex gap-[14px] p-[22px]">
          <span className={"fact-icon [&]:grid flex-none h-[44px] place-items-center w-[44px] [opacity:1]"} style={{ transform: "none" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 19l1.3-3.9A7.5 7.5 0 1 1 8.6 18L4 19Z" />
            </svg>
          </span>
          <span>
            <strong className="block font-[family-name:var(--display)] font-semibold">Fale connosco</strong>
            <small>+258 87 915 1736</small>
          </span>
        </div>
      </section>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer className="footer mt-[20px] overflow-hidden">
      <div className={"footer-in [&]:grid gap-[40px] my-0 mx-auto max-w-(--max) pt-[56px] pr-(--gutter) pb-[30px] pl-(--gutter)"}>
        <div className="footer-brand">
          <img className="logo h-auto w-[110px]" alt="XERECRAZY" width="320" height="286" src="/brand/xerecrazy-mark.svg" />
          <p className="mt-[14px] mr-0 mb-[20px] ml-0 max-w-[300px]">Equipamento gaming em Maputo. PCs, componentes e periféricos.</p>
          <a className={"btn btn-lime btn-sm items-center font-[family-name:var(--display)] text-[14px] font-semibold gap-[8px] justify-center tracking-[-0.01em] min-h-[40px] whitespace-nowrap [transition:transform_0.2s,box-shadow_0.3s,background_0.2s,border-color_0.2s] [&:disabled]:cursor-not-allowed [&:disabled]:opacity-40"} href="https://wa.me/258879151736?text=" rel="noreferrer" target="_blank">Falar no WhatsApp</a>
        </div>
        <div className={"footer-cols [&]:grid gap-[24px]"}>
          <div className="flex flex-col text-[14px] gap-[8px]">
            <h3 className="font-[family-name:var(--display)] text-[14px] font-semibold tracking-[-0.03em]">Loja</h3>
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
            <h3 className="font-[family-name:var(--display)] text-[14px] font-semibold tracking-[-0.03em]">Xerecrazy</h3>
            <a href="/monte-o-seu-pc">Monte o seu PC</a>
            <a href="/deals">Promoções</a>
            <a href="/marcas">Marcas</a>
            <a href="/contactos">Contactos</a>
          </div>
          <div className="flex flex-col text-[14px] gap-[8px]">
            <h3 className="font-[family-name:var(--display)] text-[14px] font-semibold tracking-[-0.03em]">Contacto</h3>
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
