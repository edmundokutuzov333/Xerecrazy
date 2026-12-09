import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { importedProducts } from "@/lib/imported-products";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/d.componentes.css?raw";

export const Route = createFileRoute("/d_/componentes")({
  head: () => ({ meta: [{"title": "Componentes · XERECRAZY"}, {"name": "description", "content": "Processadores, memória, placas gráficas e componentes na XERECRAZY."}, {"property": "og:title", "content": "Componentes · XERECRAZY"}, {"property": "og:description", "content": "Processadores, memória, placas gráficas e componentes na XERECRAZY."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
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
            <header className="pt-[10px] pr-0 pb-[16px] pl-0">
              <p className="eyebrow [opacity:1]">Departamento</p>
              <div className="shop-title-mask overflow-hidden">
                <h1 className="text-[clamp(40px,6vw,76px)]" style={{ transform: "none" }}>Componentes</h1>
              </div>
              <p className="muted mt-[10px] mr-0 mb-0 ml-0">Processadores, placas, memória, coolers e tudo o que vai dentro da caixa.</p>
            </header>
            <div className="toolbar items-stretch flex flex-col gap-[16px] mt-[10px] mr-0 mb-0 ml-0 py-[14px] px-0 [@media(width_<=_640px)]:items-stretch [@media(width_<=_640px)]:flex-col">
              <div className="flex flex-wrap gap-[6px]" role="list">
                <button className="chip on relative whitespace-nowrap">
                  <span>Tudo</span>
                </button>
                <button className="chip relative whitespace-nowrap">
                  <span>Processadores</span>
                </button>
                <button className="chip relative whitespace-nowrap">
                  <span>Motherboards</span>
                </button>
                <button className="chip relative whitespace-nowrap">
                  <span>Memória RAM</span>
                </button>
                <button className="chip relative whitespace-nowrap">
                  <span>Placas gráficas</span>
                </button>
                <button className="chip relative whitespace-nowrap">
                  <span>Armazenamento</span>
                </button>
                <button className="chip relative whitespace-nowrap">
                  <span>Fontes de alimentação</span>
                </button>
                <button className="chip relative whitespace-nowrap">
                  <span>Caixas</span>
                </button>
                <button className="chip relative whitespace-nowrap">
                  <span>Coolers</span>
                </button>
                <button className="chip relative whitespace-nowrap">
                  <span>Ventoinhas</span>
                </button>
              </div>
              <div className="toolbar-right items-center flex flex-none flex-wrap gap-[14px]">
                <label className="check items-center flex text-[13.5px] gap-[8px] whitespace-nowrap"><input className="accent-(--lime)" type="checkbox" />Só disponíveis</label>
                <div>
                  <select aria-label="Ordenar" defaultValue="newest">
                    <option value="newest">Mais recentes</option>
                    <option value="price_asc">Preço: mais baixo</option>
                    <option value="price_desc">Preço: mais alto</option>
                    <option value="title">Nome</option>
                  </select>
                </div>
              </div>
            </div>
            <p className="muted text-[13.5px] my-[16px] mx-0">204 produtos</p>
            <div className={"\x67rid [&]:grid"}>
              <ImportedArticle />
              <ImportedArticle2 />
              <ImportedArticle3 />
              <ImportedArticle4 />
              <ImportedArticle5 />
              <ImportedArticle6 />
              <ImportedArticle7 />
              <ImportedArticle8 />
              <ImportedArticle9 />
              <ImportedArticle10 />
              <ImportedArticle11 />
              <ImportedArticle12 />
              <ImportedArticle13 />
              <ImportedArticle14 />
              <ImportedArticle15 />
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/zotac-gaming-geforce-rtx-2070-8gb">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Zotac Gaming GeForce RTX 2070 8GB" loading="lazy" decoding="async" src="/site-assets/d80fb8fb5ec7c74e.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Zotac Gaming GeForce RTX 2070 8GB"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/zotac-gaming-geforce-rtx-2070-8gb">Zotac Gaming GeForce RTX 2070 8GB</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">24 000 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Zotac Gaming GeForce RTX 2070 8GB" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/corsair-icue-link-titan-240-rx-lcd-240mm-aio-cooler">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Corsair iCUE LINK TITAN 240 RX LCD 240mm AIO Cooler" loading="lazy" decoding="async" src="/site-assets/83c5119f4c52a06b.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Corsair iCUE LINK TITAN 240 RX LCD 240mm AIO Cooler"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Corsair</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/corsair-icue-link-titan-240-rx-lcd-240mm-aio-cooler">Corsair iCUE LINK TITAN 240 RX LCD 240mm AIO Cooler</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">14 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Corsair iCUE LINK TITAN 240 RX LCD 240mm AIO Cooler" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/corsair-nautilus-360-rs-lcd-360mm-white-aio-cooler">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Corsair Nautilus 360 RS LCD — 360mm White AIO Cooler" loading="lazy" decoding="async" src="/site-assets/f580012aa33935c1.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Corsair Nautilus 360 RS LCD — 360mm White AIO Cooler"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Corsair</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/corsair-nautilus-360-rs-lcd-360mm-white-aio-cooler">Corsair Nautilus 360 RS LCD — 360mm White AIO Cooler</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">23 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Corsair Nautilus 360 RS LCD — 360mm White AIO Cooler" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/corsair-vengeance-32gb-ddr5-5600mhz-c40-memory">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Corsair Vengeance 32GB DDR5 5600MHz C40 Memory" loading="lazy" decoding="async" src="/site-assets/ebf870143e77b774.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Corsair Vengeance 32GB DDR5 5600MHz C40 Memory"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Corsair</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/corsair-vengeance-32gb-ddr5-5600mhz-c40-memory">Corsair Vengeance 32GB DDR5 5600MHz C40 Memory</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">55 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Corsair Vengeance 32GB DDR5 5600MHz C40 Memory" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/corsair-2800x-rs-r-argb-micro-atx-case-black">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Corsair 2800X RS-R ARGB Micro-ATX Case - Black" loading="lazy" decoding="async" src="/site-assets/ab2767633e72123b.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Corsair 2800X RS-R ARGB Micro-ATX Case - Black"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Corsair</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/corsair-2800x-rs-r-argb-micro-atx-case-black">Corsair 2800X RS-R ARGB Micro-ATX Case - Black</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">11 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Corsair 2800X RS-R ARGB Micro-ATX Case - Black" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/corsair-3200d-rs-argb-mid-tower-case-black">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Corsair 3200D RS ARGB Mid-Tower Case - Black" loading="lazy" decoding="async" src="/site-assets/964f9b2d1f825e8f.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Corsair 3200D RS ARGB Mid-Tower Case - Black"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Corsair</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/corsair-3200d-rs-argb-mid-tower-case-black">Corsair 3200D RS ARGB Mid-Tower Case - Black</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">11 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Corsair 3200D RS ARGB Mid-Tower Case - Black" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/corsair-3500x-argb-mid-tower-case-white-usb-c-360mm">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="CORSAIR 3500X ARGB Mid-Tower Case – White, USB-C, 360mm" loading="lazy" decoding="async" src="/site-assets/d01370735bf14d31.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de CORSAIR 3500X ARGB Mid-Tower Case – White, USB-C, 360mm"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Corsair</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/corsair-3500x-argb-mid-tower-case-white-usb-c-360mm">CORSAIR 3500X ARGB Mid-Tower Case – White, USB-C, 360mm</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">15 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar CORSAIR 3500X ARGB Mid-Tower Case – White, USB-C, 360mm" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/corsair-4000d-airflow-mid-tower-gaming-case">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Corsair 4000D Airflow Mid-Tower Gaming Case" loading="lazy" decoding="async" src="/site-assets/442ae4f0f13bc402.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Corsair 4000D Airflow Mid-Tower Gaming Case"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Corsair</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/corsair-4000d-airflow-mid-tower-gaming-case">Corsair 4000D Airflow Mid-Tower Gaming Case</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">16 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Corsair 4000D Airflow Mid-Tower Gaming Case" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/corsair-frame-4000d-rs-argb-mid-tower-case-white">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Corsair FRAME 4000D RS ARGB Mid-Tower Case (White)" loading="lazy" decoding="async" src="/site-assets/69e535b53a499c30.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Corsair FRAME 4000D RS ARGB Mid-Tower Case (White)"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Corsair</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/corsair-frame-4000d-rs-argb-mid-tower-case-white">Corsair FRAME 4000D RS ARGB Mid-Tower Case (White)</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">9 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Corsair FRAME 4000D RS ARGB Mid-Tower Case (White)" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/corsair-frame-4000x-rs-mid-tower-case-black">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Corsair FRAME 4000X RS Mid-Tower Case - Black" loading="lazy" decoding="async" src="/site-assets/dc6bf8a3752474da.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Corsair FRAME 4000X RS Mid-Tower Case - Black"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Corsair</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/corsair-frame-4000x-rs-mid-tower-case-black">Corsair FRAME 4000X RS Mid-Tower Case - Black</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">18 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Corsair FRAME 4000X RS Mid-Tower Case - Black" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/corsair-icue-2000d-rgb-airflow-mini-itx-case-white">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Corsair iCUE 2000D RGB Airflow Mini-ITX Case - White" loading="lazy" decoding="async" src="/site-assets/002e8e2fbdd76fa9.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Corsair iCUE 2000D RGB Airflow Mini-ITX Case - White"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Corsair</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/corsair-icue-2000d-rgb-airflow-mini-itx-case-white">Corsair iCUE 2000D RGB Airflow Mini-ITX Case - White</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">12 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Corsair iCUE 2000D RGB Airflow Mini-ITX Case - White" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/corsair-icue-5000t-rgb-white-e-atx-mid-tower-case">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="CORSAIR iCUE 5000T RGB White E-ATX Mid-Tower Case" loading="lazy" decoding="async" src="/site-assets/f087d1c3c3fa73a2.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de CORSAIR iCUE 5000T RGB White E-ATX Mid-Tower Case"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Corsair</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/corsair-icue-5000t-rgb-white-e-atx-mid-tower-case">CORSAIR iCUE 5000T RGB White E-ATX Mid-Tower Case</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">24 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar CORSAIR iCUE 5000T RGB White E-ATX Mid-Tower Case" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/corsair-icue-af140-rgb-elite-140mm-rgb-pwm-fan-white">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Corsair iCUE AF140 RGB Elite 140mm RGB PWM Fan — White" loading="lazy" decoding="async" src="/site-assets/6e5dac84585b7671.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Corsair iCUE AF140 RGB Elite 140mm RGB PWM Fan — White"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Corsair</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/corsair-icue-af140-rgb-elite-140mm-rgb-pwm-fan-white">Corsair iCUE AF140 RGB Elite 140mm RGB PWM Fan — White</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">5 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Corsair iCUE AF140 RGB Elite 140mm RGB PWM Fan — White" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/corsair-icue-h100i-elite-capellix-xt-240mm-liquid-cpu-cooler">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Corsair iCUE H100i Elite CAPELLIX XT 240mm Liquid CPU Cooler" loading="lazy" decoding="async" src="/site-assets/4b3af1dcf4e944d5.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Corsair iCUE H100i Elite CAPELLIX XT 240mm Liquid CPU Cooler"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Corsair</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/corsair-icue-h100i-elite-capellix-xt-240mm-liquid-cpu-cooler">Corsair iCUE H100i Elite CAPELLIX XT 240mm Liquid CPU Cooler</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">25 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Corsair iCUE H100i Elite CAPELLIX XT 240mm Liquid CPU Cooler" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/corsair-icue-h100i-elite-lcd-xt-240mm-liquid-cpu-cooler">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Corsair iCUE H100i Elite LCD XT 240mm Liquid CPU Cooler" loading="lazy" decoding="async" src="/site-assets/a4ea3889ca69d6eb.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Corsair iCUE H100i Elite LCD XT 240mm Liquid CPU Cooler"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Corsair</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/corsair-icue-h100i-elite-lcd-xt-240mm-liquid-cpu-cooler">Corsair iCUE H100i Elite LCD XT 240mm Liquid CPU Cooler</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">39 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Corsair iCUE H100i Elite LCD XT 240mm Liquid CPU Cooler" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/corsair-icue-link-h150i-lcd-360mm-aio-cpu-cooler">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="CORSAIR iCUE Link H150i LCD 360mm AIO CPU Cooler" loading="lazy" decoding="async" src="/site-assets/b7e5e4362e81bd33.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de CORSAIR iCUE Link H150i LCD 360mm AIO CPU Cooler"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Corsair</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/corsair-icue-link-h150i-lcd-360mm-aio-cpu-cooler">CORSAIR iCUE Link H150i LCD 360mm AIO CPU Cooler</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">49 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar CORSAIR iCUE Link H150i LCD 360mm AIO CPU Cooler" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/corsair-rs120-argb-120mm-pwm-fan-quiet-high-airflow">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Corsair RS120 ARGB 120mm PWM Fan — Quiet, High Airflow" loading="lazy" decoding="async" src="/site-assets/81f596e9559018c8.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Corsair RS120 ARGB 120mm PWM Fan — Quiet, High Airflow"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Corsair</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/corsair-rs120-argb-120mm-pwm-fan-quiet-high-airflow">Corsair RS120 ARGB 120mm PWM Fan — Quiet, High Airflow</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">2 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Corsair RS120 ARGB 120mm PWM Fan — Quiet, High Airflow" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/corsair-rs120-argb-120mm-pwm-fans-triple-pack-high-airflow">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Corsair RS120 ARGB 120mm PWM Fans - Triple Pack, High Airflow" loading="lazy" decoding="async" src="/site-assets/e99c5ee6fc8ae50a.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Corsair RS120 ARGB 120mm PWM Fans - Triple Pack, High Airflow"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Corsair</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/corsair-rs120-argb-120mm-pwm-fans-triple-pack-high-airflow">Corsair RS120 ARGB 120mm PWM Fans - Triple Pack, High Airflow</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">4 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Corsair RS120 ARGB 120mm PWM Fans - Triple Pack, High Airflow" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/corsair-rs120-r-argb-120mm-reverse-fans-3-pack">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Corsair RS120-R ARGB 120mm Reverse Fans - 3 Pack" loading="lazy" decoding="async" src="/site-assets/0662f7d2ec134b9a.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Corsair RS120-R ARGB 120mm Reverse Fans - 3 Pack"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Corsair</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/corsair-rs120-r-argb-120mm-reverse-fans-3-pack">Corsair RS120-R ARGB 120mm Reverse Fans - 3 Pack</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">5 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Corsair RS120-R ARGB 120mm Reverse Fans - 3 Pack" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/corsair-rs140-max-140mm-pwm-fan-1-600-rpm-airguide">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Corsair RS140 MAX 140mm PWM Fan — 1,600 RPM, Airguide" loading="lazy" decoding="async" src="/site-assets/f9642005df2b7b2f.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Corsair RS140 MAX 140mm PWM Fan — 1,600 RPM, Airguide"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Corsair</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/corsair-rs140-max-140mm-pwm-fan-1-600-rpm-airguide">Corsair RS140 MAX 140mm PWM Fan — 1,600 RPM, Airguide</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">7 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Corsair RS140 MAX 140mm PWM Fan — 1,600 RPM, Airguide" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/deepcool-cg580-white-atx-mid-tower-case-tempered-glass-360mm-radiator">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="DEEPCOOL CG580 White ATX Mid Tower Case — Tempered Glass, 360mm Radiator" loading="lazy" decoding="async" src="/site-assets/7d56f5135dc64533.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de DEEPCOOL CG580 White ATX Mid Tower Case — Tempered Glass, 360mm Radiator"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">DeepCool</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/deepcool-cg580-white-atx-mid-tower-case-tempered-glass-360mm-radiator">DEEPCOOL CG580 White ATX Mid Tower Case — Tempered Glass, 360mm Radiator</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">7 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar DEEPCOOL CG580 White ATX Mid Tower Case — Tempered Glass, 360mm Radiator" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/deepcool-ch170-plus-vertical-mid-tower-case-high-airflow-tempered-glass">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="DeepCool CH170 PLUS Vertical Mid-Tower Case — High-Airflow, Tempered Glass" loading="lazy" decoding="async" src="/site-assets/3a0ef98d93fd93ce.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de DeepCool CH170 PLUS Vertical Mid-Tower Case — High-Airflow, Tempered Glass"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">DeepCool</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/deepcool-ch170-plus-vertical-mid-tower-case-high-airflow-tempered-glass">DeepCool CH170 PLUS Vertical Mid-Tower Case — High-Airflow, Tempered Glass</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">9 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar DeepCool CH170 PLUS Vertical Mid-Tower Case — High-Airflow, Tempered Glass" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/deepcool-ch260-wh-high-airflow-itx-case-360mm-radiator-support">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="DeepCool CH260-WH High-Airflow ITX Case — 360mm Radiator Support" loading="lazy" decoding="async" src="/site-assets/8ad60de7baaa677f.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de DeepCool CH260-WH High-Airflow ITX Case — 360mm Radiator Support"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">DeepCool</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/deepcool-ch260-wh-high-airflow-itx-case-360mm-radiator-support">DeepCool CH260-WH High-Airflow ITX Case — 360mm Radiator Support</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">9 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar DeepCool CH260-WH High-Airflow ITX Case — 360mm Radiator Support" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/deepcool-ch360-digital-white-pc-case-argb-fans-320mm-gpu">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="DeepCool CH360 Digital White PC Case — ARGB Fans, 320mm GPU" loading="lazy" decoding="async" src="/site-assets/dbf015f2b0933534.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de DeepCool CH360 Digital White PC Case — ARGB Fans, 320mm GPU"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">DeepCool</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/deepcool-ch360-digital-white-pc-case-argb-fans-320mm-gpu">DeepCool CH360 Digital White PC Case — ARGB Fans, 320mm GPU</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">6 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar DeepCool CH360 Digital White PC Case — ARGB Fans, 320mm GPU" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/deepcool-ch510-zoria-mid-tower-case-360mm-tempered-glass">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="DeepCool CH510 ZORIA Mid-Tower Case — 360mm, Tempered Glass" loading="lazy" decoding="async" src="/site-assets/221381a3e2940f93.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de DeepCool CH510 ZORIA Mid-Tower Case — 360mm, Tempered Glass"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">DeepCool</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/deepcool-ch510-zoria-mid-tower-case-360mm-tempered-glass">DeepCool CH510 ZORIA Mid-Tower Case — 360mm, Tempered Glass</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">10 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar DeepCool CH510 ZORIA Mid-Tower Case — 360mm, Tempered Glass" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/deepcool-ch690-digital-white-pc-case-usb-3-0-type-c">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="DeepCool CH690 Digital White PC Case USB 3.0 Type-C" loading="lazy" decoding="async" src="/site-assets/9da8f9e0f1f8c2f8.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de DeepCool CH690 Digital White PC Case USB 3.0 Type-C"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">DeepCool</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/deepcool-ch690-digital-white-pc-case-usb-3-0-type-c">DeepCool CH690 Digital White PC Case USB 3.0 Type-C</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">13 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar DeepCool CH690 Digital White PC Case USB 3.0 Type-C" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/deepcool-ch780-panoramic-atx-case-tempered-glass-argb">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="DeepCool CH780 Panoramic ATX Case – Tempered Glass, ARGB" loading="lazy" decoding="async" src="/site-assets/c12a49955eefe1c2.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de DeepCool CH780 Panoramic ATX Case – Tempered Glass, ARGB"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">DeepCool</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/deepcool-ch780-panoramic-atx-case-tempered-glass-argb">DeepCool CH780 Panoramic ATX Case – Tempered Glass, ARGB</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">25 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar DeepCool CH780 Panoramic ATX Case – Tempered Glass, ARGB" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/deepcool-fd12-argb-wh-3in1-cooling-fans-quiet-vivid-lighting">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="DeepCool FD12 ARGB WH 3in1 Cooling Fans — Quiet, Vivid Lighting" loading="lazy" decoding="async" src="/site-assets/aa14bac4f70a4a1a.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de DeepCool FD12 ARGB WH 3in1 Cooling Fans — Quiet, Vivid Lighting"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">DeepCool</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/deepcool-fd12-argb-wh-3in1-cooling-fans-quiet-vivid-lighting">DeepCool FD12 ARGB WH 3in1 Cooling Fans — Quiet, Vivid Lighting</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">5 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar DeepCool FD12 ARGB WH 3in1 Cooling Fans — Quiet, Vivid Lighting" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/deepcool-fd14-wh-argb-3-in-1-pack-white-high-airflow-fans">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Deepcool FD14-WH ARGB 3-in-1 Pack — White High-Airflow Fans" loading="lazy" decoding="async" src="/site-assets/b47812ff0219c128.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Deepcool FD14-WH ARGB 3-in-1 Pack — White High-Airflow Fans"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">DeepCool</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/deepcool-fd14-wh-argb-3-in-1-pack-white-high-airflow-fans">Deepcool FD14-WH ARGB 3-in-1 Pack — White High-Airflow Fans</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">7 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Deepcool FD14-WH ARGB 3-in-1 Pack — White High-Airflow Fans" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/deepcool-fl12r-wh-3in1-white-rgb-case-fan-quiet-optimized-cooling">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="DeepCool FL12R WH 3IN1 White RGB Case Fan — Quiet, Optimized Cooling" loading="lazy" decoding="async" src="/site-assets/bd489e23f2df4066.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de DeepCool FL12R WH 3IN1 White RGB Case Fan — Quiet, Optimized Cooling"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">DeepCool</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/deepcool-fl12r-wh-3in1-white-rgb-case-fan-quiet-optimized-cooling">DeepCool FL12R WH 3IN1 White RGB Case Fan — Quiet, Optimized Cooling</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">10 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar DeepCool FL12R WH 3IN1 White RGB Case Fan — Quiet, Optimized Cooling" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/deepcool-ld360-wh-360mm-white-liquid-cpu-cooler">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="DeepCool LD360-WH 360mm White Liquid CPU Cooler" loading="lazy" decoding="async" src="/site-assets/24097e0dac2033d4.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de DeepCool LD360-WH 360mm White Liquid CPU Cooler"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">DeepCool</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/deepcool-ld360-wh-360mm-white-liquid-cpu-cooler">DeepCool LD360-WH 360mm White Liquid CPU Cooler</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">12 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar DeepCool LD360-WH 360mm White Liquid CPU Cooler" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/deepcool-lq360-360mm-liquid-cpu-cooler-argb-rotating-cover">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="DeepCool LQ360 360mm Liquid CPU Cooler – ARGB, Rotating Cover" loading="lazy" decoding="async" src="/site-assets/ada247e0dc2ffddf.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de DeepCool LQ360 360mm Liquid CPU Cooler – ARGB, Rotating Cover"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">DeepCool</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/deepcool-lq360-360mm-liquid-cpu-cooler-argb-rotating-cover">DeepCool LQ360 360mm Liquid CPU Cooler – ARGB, Rotating Cover</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">18 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar DeepCool LQ360 360mm Liquid CPU Cooler – ARGB, Rotating Cover" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/deepcool-ls520s-zero-dark-240mm-aio-liquid-cpu-cooler">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="DeepCool LS520S Zero Dark 240mm AIO Liquid CPU Cooler" loading="lazy" decoding="async" src="/site-assets/b51e26d4ba3ee5b2.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de DeepCool LS520S Zero Dark 240mm AIO Liquid CPU Cooler"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">DeepCool</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/deepcool-ls520s-zero-dark-240mm-aio-liquid-cpu-cooler">DeepCool LS520S Zero Dark 240mm AIO Liquid CPU Cooler</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">11 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar DeepCool LS520S Zero Dark 240mm AIO Liquid CPU Cooler" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/deepcool-mystique-240-argb-240mm-argb-aio-cooler">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="DeepCool MYSTIQUE-240-ARGB 240mm ARGB AIO Cooler" loading="lazy" decoding="async" src="/site-assets/78870f9eb04f5b56.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de DeepCool MYSTIQUE-240-ARGB 240mm ARGB AIO Cooler"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">DeepCool</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/deepcool-mystique-240-argb-240mm-argb-aio-cooler">DeepCool MYSTIQUE-240-ARGB 240mm ARGB AIO Cooler</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">20 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar DeepCool MYSTIQUE-240-ARGB 240mm ARGB AIO Cooler" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/deepcool-pf750-750w-80-plus-standard-power-supply">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Deepcool PF750 750W 80 Plus Standard Power Supply" loading="lazy" decoding="async" src="/site-assets/fc271c8197a282c1.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Deepcool PF750 750W 80 Plus Standard Power Supply"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">DeepCool</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/deepcool-pf750-750w-80-plus-standard-power-supply">Deepcool PF750 750W 80 Plus Standard Power Supply</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">9 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Deepcool PF750 750W 80 Plus Standard Power Supply" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/amd-ryzen-5-3400g-4c-8t-3-74-2ghz-apu-with-vega-11">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="AMD Ryzen 5 3400G 4C/8T 3.7–4.2GHz APU with Vega 11" loading="lazy" decoding="async" src="/site-assets/4f927725ef138a47.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de AMD Ryzen 5 3400G 4C/8T 3.7–4.2GHz APU with Vega 11"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">AMD</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/amd-ryzen-5-3400g-4c-8t-3-74-2ghz-apu-with-vega-11">AMD Ryzen 5 3400G 4C/8T 3.7–4.2GHz APU with Vega 11</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">9 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar AMD Ryzen 5 3400G 4C/8T 3.7–4.2GHz APU with Vega 11" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/amd-ryzen-5-7500x3d-6-core-am5-desktop-processor">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="AMD Ryzen 5 7500X3D 6-Core AM5 Desktop Processor" loading="lazy" decoding="async" src="/site-assets/ef3dde2eae572223.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de AMD Ryzen 5 7500X3D 6-Core AM5 Desktop Processor"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">AMD</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/amd-ryzen-5-7500x3d-6-core-am5-desktop-processor">AMD Ryzen 5 7500X3D 6-Core AM5 Desktop Processor</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">32 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar AMD Ryzen 5 7500X3D 6-Core AM5 Desktop Processor" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/amd-ryzen-7-9850x3d-8-core-am5-cpu-5-6ghz-boost">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="AMD Ryzen 7 9850X3D 8-Core AM5 CPU — 5.6GHz Boost" loading="lazy" decoding="async" src="/site-assets/fa71d40b1be554ba.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de AMD Ryzen 7 9850X3D 8-Core AM5 CPU — 5.6GHz Boost"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">AMD</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/amd-ryzen-7-9850x3d-8-core-am5-cpu-5-6ghz-boost">AMD Ryzen 7 9850X3D 8-Core AM5 CPU — 5.6GHz Boost</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">62 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar AMD Ryzen 7 9850X3D 8-Core AM5 CPU — 5.6GHz Boost" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/amd-ryzen-9-9900x-12-core-am5-desktop-processor-5-6ghz">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="AMD Ryzen 9 9900X 12-Core AM5 Desktop Processor 5.6GHz" loading="lazy" decoding="async" src="/site-assets/e0b7026ef8d5eb39.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de AMD Ryzen 9 9900X 12-Core AM5 Desktop Processor 5.6GHz"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">AMD</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/amd-ryzen-9-9900x-12-core-am5-desktop-processor-5-6ghz">AMD Ryzen 9 9900X 12-Core AM5 Desktop Processor 5.6GHz</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">47 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar AMD Ryzen 9 9900X 12-Core AM5 Desktop Processor 5.6GHz" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/amd-ryzen-9-9900x3d-12-core-cpu-up-to-5-5ghz">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="AMD Ryzen 9 9900X3D 12-Core CPU — Up to 5.5GHz" loading="lazy" decoding="async" src="/site-assets/9587bc69e135a7d8.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de AMD Ryzen 9 9900X3D 12-Core CPU — Up to 5.5GHz"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">AMD</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/amd-ryzen-9-9900x3d-12-core-cpu-up-to-5-5ghz">AMD Ryzen 9 9900X3D 12-Core CPU — Up to 5.5GHz</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">73 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar AMD Ryzen 9 9900X3D 12-Core CPU — Up to 5.5GHz" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/antec-cx60m-argb-mini-tower-case-270-panoramic-view">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Antec CX60M ARGB Mini Tower Case — 270° Panoramic View" loading="lazy" decoding="async" src="/site-assets/e38ae97a05a90873.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Antec CX60M ARGB Mini Tower Case — 270° Panoramic View"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Antec</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/antec-cx60m-argb-mini-tower-case-270-panoramic-view">Antec CX60M ARGB Mini Tower Case — 270° Panoramic View</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">8 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Antec CX60M ARGB Mini Tower Case — 270° Panoramic View" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/antec-f620-digital-pro-cpu-air-cooler-black">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Antec F620 Digital Pro CPU Air Cooler - Black" loading="lazy" decoding="async" src="/site-assets/b2bf506ffa2911a2.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Antec F620 Digital Pro CPU Air Cooler - Black"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Antec</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/antec-f620-digital-pro-cpu-air-cooler-black">Antec F620 Digital Pro CPU Air Cooler - Black</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">5 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Antec F620 Digital Pro CPU Air Cooler - Black" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/antec-flux-m-micro-atx-case-black-6-pwm-fans">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Antec Flux M Micro-ATX Case - Black | 6 PWM Fans" loading="lazy" decoding="async" src="/site-assets/99fe4b36943b85d6.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Antec Flux M Micro-ATX Case - Black | 6 PWM Fans"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Antec</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/antec-flux-m-micro-atx-case-black-6-pwm-fans">Antec Flux M Micro-ATX Case - Black | 6 PWM Fans</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">6 700 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Antec Flux M Micro-ATX Case - Black | 6 PWM Fans" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/antec-omni-matrix-240-argb-liquid-cooler-black">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Antec Omni Matrix 240 ARGB Liquid Cooler - Black" loading="lazy" decoding="async" src="/site-assets/99a7dfa6ae10925c.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Antec Omni Matrix 240 ARGB Liquid Cooler - Black"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Antec</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/antec-omni-matrix-240-argb-liquid-cooler-black">Antec Omni Matrix 240 ARGB Liquid Cooler - Black</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">5 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Antec Omni Matrix 240 ARGB Liquid Cooler - Black" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/antec-omni-matrix-360-argb-liquid-cooler-black">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Antec Omni Matrix 360 ARGB Liquid Cooler - Black" loading="lazy" decoding="async" src="/site-assets/ec14b8e52bfc8c36.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Antec Omni Matrix 360 ARGB Liquid Cooler - Black"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Antec</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/antec-omni-matrix-360-argb-liquid-cooler-black">Antec Omni Matrix 360 ARGB Liquid Cooler - Black</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">7 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Antec Omni Matrix 360 ARGB Liquid Cooler - Black" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
            </div>
            <div className="flex justify-center mt-[36px]">
              <button className={"btn btn-outline items-center inline-flex gap-[8px] justify-center tracking-[-0.01em] min-h-[50px] relative whitespace-nowrap [transition:transform_0.2s,box-shadow_0.3s,background_0.2s,border-color_0.2s] [&:disabled]:opacity-40"} tabIndex={0}>Ver mais (144)</button>
            </div>
          </div>
        </main>
        <footer className="footer mt-[20px] overflow-hidden">
          <div className={"footer-in [&]:grid gap-[40px] my-0 mx-auto max-w-(--max) pt-[56px] pr-(--gutter) pb-[30px] pl-(--gutter)"}>
            <div className="footer-brand">
              <img className="logo h-auto w-[110px]" alt="XERECRAZY" width="320" height="286" src="/brand/xerecrazy-mark.svg" />
              <p className="mt-[14px] mr-0 mb-[20px] ml-0 max-w-[300px]">Equipamento gaming em Maputo. PCs, componentes e periféricos.</p>
              <a className={"btn btn-lime btn-sm items-center inline-flex gap-[8px] justify-center tracking-[-0.01em] min-h-[40px] relative whitespace-nowrap [transition:transform_0.2s,box-shadow_0.3s,background_0.2s,border-color_0.2s] [&:disabled]:opacity-40"} href="https://wa.me/258879151736?text=" rel="noreferrer" target="_blank">Falar no WhatsApp</a>
            </div>
            <div className={"footer-cols [&]:grid gap-[24px]"}>
              <div className="flex flex-col text-[14px] gap-[8px]">
                <h3 className="text-[14px]">Loja</h3>
                <a href="/d/pcs-gaming">PCs Gaming</a>
                <a href="#">Componentes</a>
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
          <span className="nav-pill" style={{ width: "126px", transform: "translateX(183px)" }} data-site-import-responsive="9" />
          <a className="nav-link" href="/loja">Loja</a>
          <a className="nav-link" href="/d/pcs-gaming">PCs Gaming</a>
          <a className="nav-link active" aria-current="page" href="#">Componentes</a>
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
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/asus-tuf-rtx-5060-ti-16gb-oc-desktop-graphics-card-ev25412">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="ASUS TUF RTX 5060 Ti 16GB OC Desktop Graphics Card" loading="lazy" decoding="async" src="/site-assets/915746cb8ebdd02a.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
          <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
        </span>
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de ASUS TUF RTX 5060 Ti 16GB OC Desktop Graphics Card"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <span className="card-brand text-[12px]">ASUS</span>
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/asus-tuf-rtx-5060-ti-16gb-oc-desktop-graphics-card-ev25412">ASUS TUF RTX 5060 Ti 16GB OC Desktop Graphics Card</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">93 990 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar ASUS TUF RTX 5060 Ti 16GB OC Desktop Graphics Card" tabIndex={0}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/msi-geforce-gt-710-2gd3h-lp-2gb-ddr3-low-profile-gpu-ev11608">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="MSI GeForce GT 710 2GD3H LP 2GB DDR3 Low-Profile GPU" loading="lazy" decoding="async" src="/site-assets/b63917dd762ddbf7.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
          <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
        </span>
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de MSI GeForce GT 710 2GD3H LP 2GB DDR3 Low-Profile GPU"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <span className="card-brand text-[12px]">MSI</span>
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/msi-geforce-gt-710-2gd3h-lp-2gb-ddr3-low-profile-gpu-ev11608">MSI GeForce GT 710 2GD3H LP 2GB DDR3 Low-Profile GPU</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">6 490 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar MSI GeForce GT 710 2GD3H LP 2GB DDR3 Low-Profile GPU" tabIndex={0}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/palit-geforce-rtx-5060-infinity-2-oc-8gb-gddr7-gpu-ev24139">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Palit GeForce RTX 5060 Infinity 2 OC 8GB GDDR7 GPU" loading="lazy" decoding="async" src="/site-assets/1a7b25564e462913.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
          <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
        </span>
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Palit GeForce RTX 5060 Infinity 2 OC 8GB GDDR7 GPU"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/palit-geforce-rtx-5060-infinity-2-oc-8gb-gddr7-gpu-ev24139">Palit GeForce RTX 5060 Infinity 2 OC 8GB GDDR7 GPU</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">57 990 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Palit GeForce RTX 5060 Infinity 2 OC 8GB GDDR7 GPU" tabIndex={0}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/palit-geforce-rtx-5060-oc-8gb-gddr7-white-gpu-ev23359">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Palit GeForce RTX 5060 OC 8GB GDDR7 - White GPU" loading="lazy" decoding="async" src="/site-assets/f4205ae8f3c0e865.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
          <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
        </span>
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Palit GeForce RTX 5060 OC 8GB GDDR7 - White GPU"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/palit-geforce-rtx-5060-oc-8gb-gddr7-white-gpu-ev23359">Palit GeForce RTX 5060 OC 8GB GDDR7 - White GPU</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">59 490 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Palit GeForce RTX 5060 OC 8GB GDDR7 - White GPU" tabIndex={0}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/asrock-arc-a380-challenger-itx-6gb-oc-graphics-card-ev18766">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="ASRock Arc A380 Challenger ITX 6GB OC Graphics Card" loading="lazy" decoding="async" src="/site-assets/968815673469b1c7.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
          <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
        </span>
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de ASRock Arc A380 Challenger ITX 6GB OC Graphics Card"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <span className="card-brand text-[12px]">ASRock</span>
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/asrock-arc-a380-challenger-itx-6gb-oc-graphics-card-ev18766">ASRock Arc A380 Challenger ITX 6GB OC Graphics Card</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">23 490 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar ASRock Arc A380 Challenger ITX 6GB OC Graphics Card" tabIndex={0}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/palit-geforce-rtx-3050-stormx-6gb-gddr6-gaming-card-ev19983">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Palit GeForce RTX 3050 StormX 6GB GDDR6 Gaming Card" loading="lazy" decoding="async" src="/site-assets/ec2e3adbd10990ac.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
          <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
        </span>
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Palit GeForce RTX 3050 StormX 6GB GDDR6 Gaming Card"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/palit-geforce-rtx-3050-stormx-6gb-gddr6-gaming-card-ev19983">Palit GeForce RTX 3050 StormX 6GB GDDR6 Gaming Card</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">25 490 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Palit GeForce RTX 3050 StormX 6GB GDDR6 Gaming Card" tabIndex={0}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/klevv-cras-c925g-2tb-m-2-nvme-gen4-ssd-7400-6500-mb-s-ev24273">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="KLEVV CRAS C925G 2TB M.2 NVMe Gen4 SSD 7400/6500 MB/s" loading="lazy" decoding="async" src="/site-assets/d2f077278f4c36c9.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
          <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
        </span>
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de KLEVV CRAS C925G 2TB M.2 NVMe Gen4 SSD 7400/6500 MB/s"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <span className="card-brand text-[12px]">KLEVV</span>
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/klevv-cras-c925g-2tb-m-2-nvme-gen4-ssd-7400-6500-mb-s-ev24273">KLEVV CRAS C925G 2TB M.2 NVMe Gen4 SSD 7400/6500 MB/s</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">35 490 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar KLEVV CRAS C925G 2TB M.2 NVMe Gen4 SSD 7400/6500 MB/s" tabIndex={0}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/amd-ryzen-5-5500-6-core-am4-processor">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="AMD Ryzen 5 5500 6-Core AM4 Processor" loading="lazy" decoding="async" src="/site-assets/8dc5860e603e5ce8.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de AMD Ryzen 5 5500 6-Core AM4 Processor"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <span className="card-brand text-[12px]">AMD</span>
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/amd-ryzen-5-5500-6-core-am4-processor">AMD Ryzen 5 5500 6-Core AM4 Processor</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">12 600 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar AMD Ryzen 5 5500 6-Core AM4 Processor" tabIndex={0}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle9() {
  return (
    <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
      <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/amd-ryzen-7-5700x-8-core-am4-processor">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="AMD Ryzen 7 5700X 8-Core AM4 Processor" loading="lazy" decoding="async" src="/site-assets/2b4373e99a454365.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de AMD Ryzen 7 5700X 8-Core AM4 Processor"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <span className="card-brand text-[12px]">AMD</span>
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/amd-ryzen-7-5700x-8-core-am4-processor">AMD Ryzen 7 5700X 8-Core AM4 Processor</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">18 700 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar AMD Ryzen 7 5700X 8-Core AM4 Processor" tabIndex={0}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle10() {
  return (
    <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
      <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/galax-aurora-3-branca-caixa-gaming">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Galax Aurora 3 Branca — Caixa Gaming" loading="lazy" decoding="async" src="/site-assets/df5eec9a28d3d20f.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Galax Aurora 3 Branca — Caixa Gaming"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/galax-aurora-3-branca-caixa-gaming">Galax Aurora 3 Branca — Caixa Gaming</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">7 800 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Galax Aurora 3 Branca — Caixa Gaming" tabIndex={0}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle11() {
  return (
    <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
      <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/galax-aurora-3-preta-caixa-gaming">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Galax Aurora 3 Preta — Caixa Gaming" loading="lazy" decoding="async" src="/site-assets/10d66e749d66d2bf.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Galax Aurora 3 Preta — Caixa Gaming"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/galax-aurora-3-preta-caixa-gaming">Galax Aurora 3 Preta — Caixa Gaming</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">7 400 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Galax Aurora 3 Preta — Caixa Gaming" tabIndex={0}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle12() {
  return (
    <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
      <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/galax-muguang-360-branca-caixa-gaming">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Galax Muguang 360 MX Branca — Caixa Gaming" loading="lazy" decoding="async" src="/site-assets/1215da9690e13f8f.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Galax Muguang 360 MX Branca — Caixa Gaming"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/galax-muguang-360-branca-caixa-gaming">Galax Muguang 360 MX Branca — Caixa Gaming</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">7 300 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Galax Muguang 360 MX Branca — Caixa Gaming" tabIndex={0}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle13() {
  return (
    <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
      <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/galax-muguang-360-preta-caixa-gaming">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Galax Muguang 360 MX Preta — Caixa Gaming" loading="lazy" decoding="async" src="/site-assets/7c059130ee52e92c.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Galax Muguang 360 MX Preta — Caixa Gaming"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/galax-muguang-360-preta-caixa-gaming">Galax Muguang 360 MX Preta — Caixa Gaming</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">7 100 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Galax Muguang 360 MX Preta — Caixa Gaming" tabIndex={0}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle14() {
  return (
    <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
      <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/msi-b550m-pro-vdh-wifi-am4-micro-atx-motherboard-ddr4">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="MSI B550M PRO-VDH WIFI AM4 Micro-ATX Motherboard — DDR4" loading="lazy" decoding="async" src="/site-assets/60b20be8d2cdf6e3.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de MSI B550M PRO-VDH WIFI AM4 Micro-ATX Motherboard — DDR4"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <span className="card-brand text-[12px]">MSI</span>
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/msi-b550m-pro-vdh-wifi-am4-micro-atx-motherboard-ddr4">MSI B550M PRO-VDH WIFI AM4 Micro-ATX Motherboard — DDR4</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">14 800 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar MSI B550M PRO-VDH WIFI AM4 Micro-ATX Motherboard — DDR4" tabIndex={0}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle15() {
  return (
    <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
      <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/zotac-gaming-geforce-rtx-2060-super-8gb">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Zotac Gaming GeForce RTX 2060 Super 8GB" loading="lazy" decoding="async" src="/site-assets/d3894cd469d66ef7.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Zotac Gaming GeForce RTX 2060 Super 8GB"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/zotac-gaming-geforce-rtx-2060-super-8gb">Zotac Gaming GeForce RTX 2060 Super 8GB</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">21 000 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Zotac Gaming GeForce RTX 2060 Super 8GB" tabIndex={0}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>
    </article>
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
