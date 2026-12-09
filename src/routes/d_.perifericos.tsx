import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { importedProducts } from "@/lib/imported-products";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/d.perifericos.css?raw";

export const Route = createFileRoute("/d_/perifericos")({
  head: () => ({ meta: [{"title": "Periféricos · XERECRAZY"}, {"name": "description", "content": "Teclados, ratos, headsets e periféricos gaming na XERECRAZY."}, {"property": "og:title", "content": "Periféricos · XERECRAZY"}, {"property": "og:description", "content": "Teclados, ratos, headsets e periféricos gaming na XERECRAZY."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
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
                <h1 className="text-[clamp(40px,6vw,76px)]" style={{ transform: "none" }}>Periféricos</h1>
              </div>
              <p className="muted mt-[10px] mr-0 mb-0 ml-0">Teclados, ratos, headsets e o resto do setup.</p>
            </header>
            <div className="toolbar items-stretch flex flex-col gap-[16px] mt-[10px] mr-0 mb-0 ml-0 py-[14px] px-0 [@media(width_<=_640px)]:items-stretch [@media(width_<=_640px)]:flex-col">
              <div className="flex flex-wrap gap-[6px]" role="list">
                <button className="chip on relative whitespace-nowrap">
                  <span>Tudo</span>
                </button>
                <button className="chip relative whitespace-nowrap">
                  <span>Webcams</span>
                </button>
                <button className="chip relative whitespace-nowrap">
                  <span>Monitores</span>
                </button>
                <button className="chip relative whitespace-nowrap">
                  <span>Teclados</span>
                </button>
                <button className="chip relative whitespace-nowrap">
                  <span>Ratos</span>
                </button>
                <button className="chip relative whitespace-nowrap">
                  <span>Headsets</span>
                </button>
                <button className="chip relative whitespace-nowrap">
                  <span>Combos</span>
                </button>
                <button className="chip relative whitespace-nowrap">
                  <span>Mousepads</span>
                </button>
                <button className="chip relative whitespace-nowrap">
                  <span>Microfones</span>
                </button>
                <button className="chip relative whitespace-nowrap">
                  <span>Colunas</span>
                </button>
                <button className="chip relative whitespace-nowrap">
                  <span>Volantes</span>
                </button>
                <button className="chip relative whitespace-nowrap">
                  <span>Acessórios</span>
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
            <p className="muted text-[13.5px] my-[16px] mx-0">135 produtos</p>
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
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/aoc-cq32g4e-32-qhd-curved-gaming-monitor-180hz-ev21762">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt={"AOC CQ32G4E 32\" QHD Curved Gaming Monitor — 180Hz"} loading="lazy" decoding="async" src="/site-assets/ff069a075c27884c.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label={"Vista rápida de AOC CQ32G4E 32\" QHD Curved Gaming Monitor — 180Hz"}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">AOC</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/aoc-cq32g4e-32-qhd-curved-gaming-monitor-180hz-ev21762">AOC CQ32G4E 32" QHD Curved Gaming Monitor — 180Hz</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">51 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label={"Adicionar AOC CQ32G4E 32\" QHD Curved Gaming Monitor — 180Hz"} tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/aoc-q27g4z-27-qhd-260hz-gaming-monitor-0-3ms-hdr-ev25197">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt={"AOC Q27G4Z 27\" QHD 260Hz Gaming Monitor — 0.3ms, HDR"} loading="lazy" decoding="async" src="/site-assets/44662133724938f1.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label={"Vista rápida de AOC Q27G4Z 27\" QHD 260Hz Gaming Monitor — 0.3ms, HDR"}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">AOC</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/aoc-q27g4z-27-qhd-260hz-gaming-monitor-0-3ms-hdr-ev25197">AOC Q27G4Z 27" QHD 260Hz Gaming Monitor — 0.3ms, HDR</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">34 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label={"Adicionar AOC Q27G4Z 27\" QHD 260Hz Gaming Monitor — 0.3ms, HDR"} tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/dahua-24-fhd-ips-monitor-ev22198">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt={"Dahua 24\" FHD IPS Monitor"} loading="lazy" decoding="async" src="/site-assets/9c5ffab12a1d04b2.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label={"Vista rápida de Dahua 24\" FHD IPS Monitor"}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/dahua-24-fhd-ips-monitor-ev22198">Dahua 24" FHD IPS Monitor</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">10 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label={"Adicionar Dahua 24\" FHD IPS Monitor"} tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/dahua-30-ultrawide-wfhd-200hz-1ms-gaming-monitor-ev22351">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt={"Dahua 30\" Ultrawide WFHD 200Hz 1ms Gaming Monitor"} loading="lazy" decoding="async" src="/site-assets/1364f461afaa56e5.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label={"Vista rápida de Dahua 30\" Ultrawide WFHD 200Hz 1ms Gaming Monitor"}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/dahua-30-ultrawide-wfhd-200hz-1ms-gaming-monitor-ev22351">Dahua 30" Ultrawide WFHD 200Hz 1ms Gaming Monitor</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">37 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label={"Adicionar Dahua 30\" Ultrawide WFHD 200Hz 1ms Gaming Monitor"} tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/dahua-lm22-a211y-22in-fhd-monitor-120hz-1ms-ev25951">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="DAHUA LM22-A211Y 22in FHD Monitor 120Hz 1ms" loading="lazy" decoding="async" src="/site-assets/73491a1f8b7859ec.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de DAHUA LM22-A211Y 22in FHD Monitor 120Hz 1ms"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/dahua-lm22-a211y-22in-fhd-monitor-120hz-1ms-ev25951">DAHUA LM22-A211Y 22in FHD Monitor 120Hz 1ms</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">12 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar DAHUA LM22-A211Y 22in FHD Monitor 120Hz 1ms" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/dahua-lm25-e231bn-24-5-full-hd-200hz-monitor-ev23283">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Dahua LM25-E231BN 24.5 Full HD 200Hz Monitor" loading="lazy" decoding="async" src="/site-assets/ef3d56bdb4825714.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Dahua LM25-E231BN 24.5 Full HD 200Hz Monitor"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/dahua-lm25-e231bn-24-5-full-hd-200hz-monitor-ev23283">Dahua LM25-E231BN 24.5 Full HD 200Hz Monitor</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">22 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Dahua LM25-E231BN 24.5 Full HD 200Hz Monitor" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/dahua-lm27-a221y-27-inch-fhd-144hz-ips-gaming-monitor-ev25745">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Dahua LM27-A221Y 27-inch FHD 144Hz IPS Gaming Monitor" loading="lazy" decoding="async" src="/site-assets/dda045e9aff868e7.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Dahua LM27-A221Y 27-inch FHD 144Hz IPS Gaming Monitor"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/dahua-lm27-a221y-27-inch-fhd-144hz-ips-gaming-monitor-ev25745">Dahua LM27-A221Y 27-inch FHD 144Hz IPS Gaming Monitor</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">19 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Dahua LM27-A221Y 27-inch FHD 144Hz IPS Gaming Monitor" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/dahua-lm27-e241b-27-fhd-240hz-gaming-monitor-ev24056">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt={"Dahua LM27-E241B 27\" FHD 240Hz Gaming Monitor"} loading="lazy" decoding="async" src="/site-assets/70bcd428c5908768.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label={"Vista rápida de Dahua LM27-E241B 27\" FHD 240Hz Gaming Monitor"}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/dahua-lm27-e241b-27-fhd-240hz-gaming-monitor-ev24056">Dahua LM27-E241B 27" FHD 240Hz Gaming Monitor</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">22 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label={"Adicionar Dahua LM27-E241B 27\" FHD 240Hz Gaming Monitor"} tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/dahua-lm34-e330ca-34-inch-200hz-wqhd-monitor-ev26477">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Dahua LM34-E330CA 34-inch 200Hz WQHD Monitor" loading="lazy" decoding="async" src="/site-assets/937d03b3f7f9a29b.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Dahua LM34-E330CA 34-inch 200Hz WQHD Monitor"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/dahua-lm34-e330ca-34-inch-200hz-wqhd-monitor-ev26477">Dahua LM34-E330CA 34-inch 200Hz WQHD Monitor</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">40 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Dahua LM34-E330CA 34-inch 200Hz WQHD Monitor" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/gamdias-hermes-e8-rgb-mechanical-keyboard-with-hot-swap-ev25635">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Gamdias Hermes E8 RGB Mechanical Keyboard with Hot-Swap" loading="lazy" decoding="async" src="/site-assets/d75644dc7859c177.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Gamdias Hermes E8 RGB Mechanical Keyboard with Hot-Swap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Gamdias</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/gamdias-hermes-e8-rgb-mechanical-keyboard-with-hot-swap-ev25635">Gamdias Hermes E8 RGB Mechanical Keyboard with Hot-Swap</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">1 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Gamdias Hermes E8 RGB Mechanical Keyboard with Hot-Swap" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/hp-524sh-g5-24-fhd-ips-gaming-monitor-eye-comfort-ev21222">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt={"HP 524SH G5 24\" FHD IPS Gaming Monitor - Eye Comfort"} loading="lazy" decoding="async" src="/site-assets/dc64f5f5b93b3c8c.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label={"Vista rápida de HP 524SH G5 24\" FHD IPS Gaming Monitor - Eye Comfort"}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">HP</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/hp-524sh-g5-24-fhd-ips-gaming-monitor-eye-comfort-ev21222">HP 524SH G5 24" FHD IPS Gaming Monitor - Eye Comfort</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">33 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label={"Adicionar HP 524SH G5 24\" FHD IPS Gaming Monitor - Eye Comfort"} tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/hp-z27q-g3-27-qhd-monitor-ergonomic-hdmi-dp-ev21923">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt={"HP Z27q G3 27\" QHD Monitor — Ergonomic, HDMI/DP"} loading="lazy" decoding="async" src="/site-assets/dc895f645756c20b.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label={"Vista rápida de HP Z27q G3 27\" QHD Monitor — Ergonomic, HDMI/DP"}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">HP</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/hp-z27q-g3-27-qhd-monitor-ergonomic-hdmi-dp-ev21923">HP Z27q G3 27" QHD Monitor — Ergonomic, HDMI/DP</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">84 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label={"Adicionar HP Z27q G3 27\" QHD Monitor — Ergonomic, HDMI/DP"} tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/lenovo-legion-27-2c-27-inch-fhd-280hz-curved-monitor-ev26464">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Lenovo Legion 27-2c 27-inch FHD 280Hz Curved Monitor" loading="lazy" decoding="async" src="/site-assets/90f0e40af91bda96.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Lenovo Legion 27-2c 27-inch FHD 280Hz Curved Monitor"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Lenovo</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/lenovo-legion-27-2c-27-inch-fhd-280hz-curved-monitor-ev26464">Lenovo Legion 27-2c 27-inch FHD 280Hz Curved Monitor</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">16 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Lenovo Legion 27-2c 27-inch FHD 280Hz Curved Monitor" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/logitech-g-pro-2-lightspeed-wireless-gaming-mouse-white-ev22491">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Logitech G PRO 2 LIGHTSPEED Wireless Gaming Mouse (White)" loading="lazy" decoding="async" src="/site-assets/ba7d1d86df1519e8.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Logitech G PRO 2 LIGHTSPEED Wireless Gaming Mouse (White)"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Logitech</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/logitech-g-pro-2-lightspeed-wireless-gaming-mouse-white-ev22491">Logitech G PRO 2 LIGHTSPEED Wireless Gaming Mouse (White)</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">22 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Logitech G PRO 2 LIGHTSPEED Wireless Gaming Mouse (White)" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/msi-mag-276cxf-27-fhd-curved-280hz-gaming-monitor-ev22384">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt={"MSI MAG 276CXF 27\" FHD Curved 280Hz Gaming Monitor"} loading="lazy" decoding="async" src="/site-assets/868745b1b19a78e3.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label={"Vista rápida de MSI MAG 276CXF 27\" FHD Curved 280Hz Gaming Monitor"}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">MSI</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/msi-mag-276cxf-27-fhd-curved-280hz-gaming-monitor-ev22384">MSI MAG 276CXF 27" FHD Curved 280Hz Gaming Monitor</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">40 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label={"Adicionar MSI MAG 276CXF 27\" FHD Curved 280Hz Gaming Monitor"} tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/steelseries-rival-3-gen-2-gaming-mouse-77g-1-1-tracking-ev23332">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="SteelSeries Rival 3 Gen 2 Gaming Mouse — 77g, 1:1 Tracking" loading="lazy" decoding="async" src="/site-assets/3320536a0df1c8d0.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de SteelSeries Rival 3 Gen 2 Gaming Mouse — 77g, 1:1 Tracking"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/steelseries-rival-3-gen-2-gaming-mouse-77g-1-1-tracking-ev23332">SteelSeries Rival 3 Gen 2 Gaming Mouse — 77g, 1:1 Tracking</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">11 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar SteelSeries Rival 3 Gen 2 Gaming Mouse — 77g, 1:1 Tracking" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/thrustmaster-ts-pc-racer-ferrari-488-challenge-racing-wheel-ev5200">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Thrustmaster TS-PC Racer Ferrari 488 Challenge Racing Wheel" loading="lazy" decoding="async" src="/site-assets/e16809f5b99c6de4.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Thrustmaster TS-PC Racer Ferrari 488 Challenge Racing Wheel"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/thrustmaster-ts-pc-racer-ferrari-488-challenge-racing-wheel-ev5200">Thrustmaster TS-PC Racer Ferrari 488 Challenge Racing Wheel</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">79 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Thrustmaster TS-PC Racer Ferrari 488 Challenge Racing Wheel" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/uperfect-13-3-inch-foldable-oled-touch-monitor-ev25695">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="UPERFECT 13.3-inch Foldable OLED Touch Monitor" loading="lazy" decoding="async" src="/site-assets/d67efc3f2c8d1ff8.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de UPERFECT 13.3-inch Foldable OLED Touch Monitor"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/uperfect-13-3-inch-foldable-oled-touch-monitor-ev25695">UPERFECT 13.3-inch Foldable OLED Touch Monitor</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">100 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar UPERFECT 13.3-inch Foldable OLED Touch Monitor" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Coolmoon — Suporte GPU Branco"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/coolmoon-suporte-gpu-branco">Coolmoon — Suporte GPU Branco</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">1 200 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Coolmoon — Suporte GPU Branco" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Coolmoon — Suporte GPU Preto"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/coolmoon-suporte-gpu-preto">Coolmoon — Suporte GPU Preto</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">1 200 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Coolmoon — Suporte GPU Preto" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de AULA GS8 Branca — Colunas Gaming"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/aula-gs8-branca-colunas-gaming">AULA GS8 Branca — Colunas Gaming</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">3 400 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar AULA GS8 Branca — Colunas Gaming" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de AULA GS8 Preta — Colunas Gaming"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/aula-gs8-preta-colunas-gaming">AULA GS8 Preta — Colunas Gaming</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">3 400 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar AULA GS8 Preta — Colunas Gaming" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de F36 Base de Arrefecimento para Portátil, 5 Ventoinhas"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/f36-base-de-arrefecimento-para-portatil-5-ventoinhas">F36 Base de Arrefecimento para Portátil, 5 Ventoinhas</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">1 400 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar F36 Base de Arrefecimento para Portátil, 5 Ventoinhas" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/msi-321cqf-32-wqhd-180hz-monitor-gaming">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt={"MSI 321CQF 32\" WQHD 180Hz Monitor Gaming"} loading="lazy" decoding="async" src="/site-assets/849f46b39dee9397.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label={"Vista rápida de MSI 321CQF 32\" WQHD 180Hz Monitor Gaming"}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">MSI</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/msi-321cqf-32-wqhd-180hz-monitor-gaming">MSI 321CQF 32" WQHD 180Hz Monitor Gaming</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">23 000 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label={"Adicionar MSI 321CQF 32\" WQHD 180Hz Monitor Gaming"} tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/suporte-de-monitor-1-braco">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Suporte de Monitor — 1 Braço" loading="lazy" decoding="async" src="/site-assets/4910e1eaabe18a4d.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Suporte de Monitor — 1 Braço"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/suporte-de-monitor-1-braco">Suporte de Monitor — 1 Braço</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">3 500 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Suporte de Monitor — 1 Braço" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/suporte-de-monitor-2-bracos">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Suporte de Monitor — 2 Braços" loading="lazy" decoding="async" src="/site-assets/803685198fb17dfb.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Suporte de Monitor — 2 Braços"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/suporte-de-monitor-2-bracos">Suporte de Monitor — 2 Braços</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">6 500 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Suporte de Monitor — 2 Braços" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/suporte-de-monitor-portatil">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Suporte de Monitor + Portátil" loading="lazy" decoding="async" src="/site-assets/5560835337dc69b5.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Suporte de Monitor + Portátil"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/suporte-de-monitor-portatil">Suporte de Monitor + Portátil</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">5 200 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Suporte de Monitor + Portátil" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/attack-shark-c01-pro-branco-cabo-espiral-usb-c-para-teclado">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="ATTACK SHARK C01 Pro Branco — Cabo Espiral USB-C para Teclado" loading="lazy" decoding="async" src="/site-assets/e4c7862e0064ff58.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de ATTACK SHARK C01 Pro Branco — Cabo Espiral USB-C para Teclado"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/attack-shark-c01-pro-branco-cabo-espiral-usb-c-para-teclado">ATTACK SHARK C01 Pro Branco — Cabo Espiral USB-C para Teclado</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">900 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar ATTACK SHARK C01 Pro Branco — Cabo Espiral USB-C para Teclado" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/attack-shark-c01-pro-preto-cabo-espiral-usb-c-para-teclado">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="ATTACK SHARK C01 Pro Preto — Cabo Espiral USB-C para Teclado" loading="lazy" decoding="async" src="/site-assets/10e72e66a5def0bc.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de ATTACK SHARK C01 Pro Preto — Cabo Espiral USB-C para Teclado"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/attack-shark-c01-pro-preto-cabo-espiral-usb-c-para-teclado">ATTACK SHARK C01 Pro Preto — Cabo Espiral USB-C para Teclado</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">900 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar ATTACK SHARK C01 Pro Preto — Cabo Espiral USB-C para Teclado" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/attack-shark-g800-branco-headset-gaming-sem-fios">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="ATTACK SHARK G800 Branco — Headset Gaming Sem Fios" loading="lazy" decoding="async" src="/site-assets/9d15f0daaa96f926.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de ATTACK SHARK G800 Branco — Headset Gaming Sem Fios"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/attack-shark-g800-branco-headset-gaming-sem-fios">ATTACK SHARK G800 Branco — Headset Gaming Sem Fios</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">3 200 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar ATTACK SHARK G800 Branco — Headset Gaming Sem Fios" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/attack-shark-g800-preto-headset-gaming-sem-fios">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="ATTACK SHARK G800 Preto — Headset Gaming Sem Fios" loading="lazy" decoding="async" src="/site-assets/0838d023b16c9c82.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de ATTACK SHARK G800 Preto — Headset Gaming Sem Fios"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/attack-shark-g800-preto-headset-gaming-sem-fios">ATTACK SHARK G800 Preto — Headset Gaming Sem Fios</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">3 200 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar ATTACK SHARK G800 Preto — Headset Gaming Sem Fios" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/attack-shark-x11-branco-rato-gaming-sem-fios-com-base-de-carga">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="ATTACK SHARK X11 Branco — Rato Gaming Sem Fios com Base de Carga" loading="lazy" decoding="async" src="/site-assets/0a8373dfdd55459d.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de ATTACK SHARK X11 Branco — Rato Gaming Sem Fios com Base de Carga"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/attack-shark-x11-branco-rato-gaming-sem-fios-com-base-de-carga">ATTACK SHARK X11 Branco — Rato Gaming Sem Fios com Base de Carga</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">2 600 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar ATTACK SHARK X11 Branco — Rato Gaming Sem Fios com Base de Carga" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/attack-shark-x11-preto-rato-gaming-sem-fios-com-base-de-carga">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="ATTACK SHARK X11 Preto — Rato Gaming Sem Fios com Base de Carga" loading="lazy" decoding="async" src="/site-assets/a304b4e2eccfebb9.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de ATTACK SHARK X11 Preto — Rato Gaming Sem Fios com Base de Carga"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/attack-shark-x11-preto-rato-gaming-sem-fios-com-base-de-carga">ATTACK SHARK X11 Preto — Rato Gaming Sem Fios com Base de Carga</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">2 600 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar ATTACK SHARK X11 Preto — Rato Gaming Sem Fios com Base de Carga" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/attack-shark-x68he-preto-teclado-magnetico-65-rapid-trigger">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="ATTACK SHARK X68HE Preto — Teclado Magnético 65% Rapid Trigger" loading="lazy" decoding="async" src="/site-assets/ff2f650b2dfe9b68.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de ATTACK SHARK X68HE Preto — Teclado Magnético 65% Rapid Trigger"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/attack-shark-x68he-preto-teclado-magnetico-65-rapid-trigger">ATTACK SHARK X68HE Preto — Teclado Magnético 65% Rapid Trigger</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">4 400 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar ATTACK SHARK X68HE Preto — Teclado Magnético 65% Rapid Trigger" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/attack-shark-x87-ultra-forged-carbon-teclado-mecanico-sem-fios-8k">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="ATTACK SHARK X87 Ultra Forged Carbon — Teclado Mecânico Sem Fios, 8K" loading="lazy" decoding="async" src="/site-assets/5d351aa25c2ab63a.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de ATTACK SHARK X87 Ultra Forged Carbon — Teclado Mecânico Sem Fios, 8K"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/attack-shark-x87-ultra-forged-carbon-teclado-mecanico-sem-fios-8k">ATTACK SHARK X87 Ultra Forged Carbon — Teclado Mecânico Sem Fios, 8K</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">5 100 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar ATTACK SHARK X87 Ultra Forged Carbon — Teclado Mecânico Sem Fios, 8K" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/marvo-akari-50-wired-rgb-gaming-headset-black">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Marvo Akari 50 Wired RGB Gaming Headset - Black" loading="lazy" decoding="async" src="/site-assets/c9a33d5b2c3668f4.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Marvo Akari 50 Wired RGB Gaming Headset - Black"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Marvo</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/marvo-akari-50-wired-rgb-gaming-headset-black">Marvo Akari 50 Wired RGB Gaming Headset - Black</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Marvo Akari 50 Wired RGB Gaming Headset - Black" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/marvo-akari-50-wired-rgb-gaming-headset-white">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Marvo Akari 50 Wired RGB Gaming Headset - White" loading="lazy" decoding="async" src="/site-assets/98e1c724aa5aca00.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Marvo Akari 50 Wired RGB Gaming Headset - White"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Marvo</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/marvo-akari-50-wired-rgb-gaming-headset-white">Marvo Akari 50 Wired RGB Gaming Headset - White</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Marvo Akari 50 Wired RGB Gaming Headset - White" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/marvo-arma-98-kg937-96-key-mechanical-rgb-keyboard">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Marvo Arma 98 KG937 96-Key Mechanical RGB Keyboard" loading="lazy" decoding="async" src="/site-assets/36dcf0d6fd5fd258.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Marvo Arma 98 KG937 96-Key Mechanical RGB Keyboard"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Marvo</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/marvo-arma-98-kg937-96-key-mechanical-rgb-keyboard">Marvo Arma 98 KG937 96-Key Mechanical RGB Keyboard</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">2 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Marvo Arma 98 KG937 96-Key Mechanical RGB Keyboard" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/marvo-duke-20-dual-mode-white-wireless-gaming-mouse-4800-dpi">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Marvo Duke 20 Dual-Mode White Wireless Gaming Mouse — 4800 DPI" loading="lazy" decoding="async" src="/site-assets/5daffb21590d55a9.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Marvo Duke 20 Dual-Mode White Wireless Gaming Mouse — 4800 DPI"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Marvo</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/marvo-duke-20-dual-mode-white-wireless-gaming-mouse-4800-dpi">Marvo Duke 20 Dual-Mode White Wireless Gaming Mouse — 4800 DPI</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">1 800 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Marvo Duke 20 Dual-Mode White Wireless Gaming Mouse — 4800 DPI" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/marvo-g37-extra-large-microfiber-mousepad-all-sensor-compatible">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Marvo G37 Extra Large Microfiber Mousepad — All-Sensor Compatible" loading="lazy" decoding="async" src="/site-assets/ed5f5be75e854343.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Marvo G37 Extra Large Microfiber Mousepad — All-Sensor Compatible"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Marvo</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/marvo-g37-extra-large-microfiber-mousepad-all-sensor-compatible">Marvo G37 Extra Large Microfiber Mousepad — All-Sensor Compatible</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">1 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Marvo G37 Extra Large Microfiber Mousepad — All-Sensor Compatible" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/marvo-g45-rgb-xl-gaming-mousepad-8003054-mm">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Marvo G45 RGB XL Gaming Mousepad 800×305×4 mm" loading="lazy" decoding="async" src="/site-assets/44b2433c60750763.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Marvo G45 RGB XL Gaming Mousepad 800×305×4 mm"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Marvo</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/marvo-g45-rgb-xl-gaming-mousepad-8003054-mm">Marvo G45 RGB XL Gaming Mousepad 800×305×4 mm</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">2 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Marvo G45 RGB XL Gaming Mousepad 800×305×4 mm" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/marvo-g950-niro-40-gaming-mouse-pmw3327-12k-dpi">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Marvo G950 Niro 40 Gaming Mouse — PMW3327, 12K DPI" loading="lazy" decoding="async" src="/site-assets/384befe07552b106.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Marvo G950 Niro 40 Gaming Mouse — PMW3327, 12K DPI"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Marvo</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/marvo-g950-niro-40-gaming-mouse-pmw3327-12k-dpi">Marvo G950 Niro 40 Gaming Mouse — PMW3327, 12K DPI</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">1 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Marvo G950 Niro 40 Gaming Mouse — PMW3327, 12K DPI" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/marvo-g964w-niro-60-wireless-gaming-mouse-pixart-3311">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Marvo G964W Niro 60 Wireless Gaming Mouse - Pixart 3311" loading="lazy" decoding="async" src="/site-assets/fe55ef9a0a0f21aa.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Marvo G964W Niro 60 Wireless Gaming Mouse - Pixart 3311"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Marvo</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/marvo-g964w-niro-60-wireless-gaming-mouse-pixart-3311">Marvo G964W Niro 60 Wireless Gaming Mouse - Pixart 3311</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">2 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Marvo G964W Niro 60 Wireless Gaming Mouse - Pixart 3311" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/marvo-g995w-guru-wireless-gaming-mouse-26000-dpi-rgb">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Marvo G995W-GURU Wireless Gaming Mouse – 26000 DPI RGB" loading="lazy" decoding="async" src="/site-assets/ad25db7cacf69e01.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Marvo G995W-GURU Wireless Gaming Mouse – 26000 DPI RGB"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Marvo</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/marvo-g995w-guru-wireless-gaming-mouse-26000-dpi-rgb">Marvo G995W-GURU Wireless Gaming Mouse – 26000 DPI RGB</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">3 990 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Marvo G995W-GURU Wireless Gaming Mouse – 26000 DPI RGB" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
              <article className="card flex flex-col [perspective:900px] [opacity:1]" style={{ transform: "none" }}>
                <div className="tilt relative" style={{ "--gx": "50%", "--gy": "50%", transform: "none" } as CSSProperties}>
                  <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/marvo-gt-903-onaga-30-racing-wheel-dual-vibration-multi-platform">
                    <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Marvo GT-903 Onaga 30 Racing Wheel – Dual Vibration, Multi-Platform" loading="lazy" decoding="async" src="/site-assets/1c5413a2671bee25.webp" />
                    <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
                  </a>
                  <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
                    <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
                  </span>
                  <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Marvo GT-903 Onaga 30 Racing Wheel – Dual Vibration, Multi-Platform"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
                </div>
                <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
                  <span className="card-brand text-[12px]">Marvo</span>
                  <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/marvo-gt-903-onaga-30-racing-wheel-dual-vibration-multi-platform">Marvo GT-903 Onaga 30 Racing Wheel – Dual Vibration, Multi-Platform</a>
                  <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
                    <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
                      <strong className="text-[18px] font-semibold tracking-[-0.02em]">5 490 MT</strong>
                    </span>
                    <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Marvo GT-903 Onaga 30 Racing Wheel – Dual Vibration, Multi-Platform" tabIndex={0}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
            </div>
            <div className="flex justify-center mt-[36px]">
              <button className={"btn btn-outline items-center inline-flex gap-[8px] justify-center tracking-[-0.01em] min-h-[50px] relative whitespace-nowrap [transition:transform_0.2s,box-shadow_0.3s,background_0.2s,border-color_0.2s] [&:disabled]:opacity-40"} tabIndex={0}>Ver mais (75)</button>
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
                <a href="/d/componentes">Componentes</a>
                <a href="#">Periféricos</a>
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
          <span className="nav-pill" style={{ width: "106px", transform: "translateX(311px)" }} data-site-import-responsive="9" />
          <a className="nav-link" href="/loja">Loja</a>
          <a className="nav-link" href="/d/pcs-gaming">PCs Gaming</a>
          <a className="nav-link" href="/d/componentes">Componentes</a>
          <a className="nav-link active" aria-current="page" href="#">Periféricos</a>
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
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Hub USB 3.0 — 4 Portas"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/usb-hub-4-portas">Hub USB 3.0 — 4 Portas</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">800 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Hub USB 3.0 — 4 Portas" tabIndex={0}>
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
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/logitech-g29-driving-force-racing-wheel">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Logitech G29 Driving Force — Volante e Pedais para PlayStation e PC" loading="lazy" decoding="async" src="/site-assets/40fe7c28df59387d.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
          <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
        </span>
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Logitech G29 Driving Force — Volante e Pedais para PlayStation e PC"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <span className="card-brand text-[12px]">Logitech</span>
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/logitech-g29-driving-force-racing-wheel">Logitech G29 Driving Force — Volante e Pedais para PlayStation e PC</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">32 490 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Logitech G29 Driving Force — Volante e Pedais para PlayStation e PC" tabIndex={0}>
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
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/logitech-g920-driving-force-racing-wheel">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Logitech G920 Driving Force — Volante e Pedais para Xbox e PC" loading="lazy" decoding="async" src="/site-assets/0619a6281d6de5d1.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
          <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
        </span>
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Logitech G920 Driving Force — Volante e Pedais para Xbox e PC"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <span className="card-brand text-[12px]">Logitech</span>
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/logitech-g920-driving-force-racing-wheel">Logitech G920 Driving Force — Volante e Pedais para Xbox e PC</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">32 490 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Logitech G920 Driving Force — Volante e Pedais para Xbox e PC" tabIndex={0}>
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
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/pxn-v9-gen-2-volante-pedais-mudancas">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="PXN V9 Gen 2 — Volante com 3 pedais e mudanças" loading="lazy" decoding="async" src="/site-assets/445d39fc418a5a71.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
          <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
        </span>
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de PXN V9 Gen 2 — Volante com 3 pedais e mudanças"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/pxn-v9-gen-2-volante-pedais-mudancas">PXN V9 Gen 2 — Volante com 3 pedais e mudanças</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">21 490 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar PXN V9 Gen 2 — Volante com 3 pedais e mudanças" tabIndex={0}>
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
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/logitech-c920-hd-pro-webcam-1080p-dual-mic-78-ev1028">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Logitech C920 HD Pro Webcam — 1080p, Dual-Mic, 78°" loading="lazy" decoding="async" src="/site-assets/114358dc098c6eed.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
          <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
        </span>
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Logitech C920 HD Pro Webcam — 1080p, Dual-Mic, 78°"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <span className="card-brand text-[12px]">Logitech</span>
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/logitech-c920-hd-pro-webcam-1080p-dual-mic-78-ev1028">Logitech C920 HD Pro Webcam — 1080p, Dual-Mic, 78°</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">11 990 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Logitech C920 HD Pro Webcam — 1080p, Dual-Mic, 78°" tabIndex={0}>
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
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/logitech-g-driving-force-shifter-for-g29-g920-ev3114">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Logitech G Driving Force Shifter for G29/G920" loading="lazy" decoding="async" src="/site-assets/1afcc32f9bcd4d8f.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
          <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
        </span>
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Logitech G Driving Force Shifter for G29/G920"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <span className="card-brand text-[12px]">Logitech</span>
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/logitech-g-driving-force-shifter-for-g29-g920-ev3114">Logitech G Driving Force Shifter for G29/G920</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">6 490 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Logitech G Driving Force Shifter for G29/G920" tabIndex={0}>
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
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/logitech-g923-trueforce-racing-wheel-for-ps-pc-ev9078">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt={"Logitech G923 TRUEFORCE Racing Wheel for PS & PC"} loading="lazy" decoding="async" src="/site-assets/aa46ae571fa7a018.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
          <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
        </span>
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label={"Vista rápida de Logitech G923 TRUEFORCE Racing Wheel for PS & PC"}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <span className="card-brand text-[12px]">Logitech</span>
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/logitech-g923-trueforce-racing-wheel-for-ps-pc-ev9078">Logitech G923 TRUEFORCE Racing Wheel for PS &amp; PC</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">55 490 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label={"Adicionar Logitech G923 TRUEFORCE Racing Wheel for PS & PC"} tabIndex={0}>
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
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/logitech-g923-trueforce-racing-wheel-for-xbox-pc-ev9077">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt={"Logitech G923 TRUEFORCE Racing Wheel for Xbox & PC"} loading="lazy" decoding="async" src="/site-assets/21636a56782aa738.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
          <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
        </span>
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label={"Vista rápida de Logitech G923 TRUEFORCE Racing Wheel for Xbox & PC"}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <span className="card-brand text-[12px]">Logitech</span>
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/logitech-g923-trueforce-racing-wheel-for-xbox-pc-ev9077">Logitech G923 TRUEFORCE Racing Wheel for Xbox &amp; PC</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">55 490 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label={"Adicionar Logitech G923 TRUEFORCE Racing Wheel for Xbox & PC"} tabIndex={0}>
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
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/marvo-gt-300-foldable-racing-wheel-stand-adjustable-durable-ev25246">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Marvo GT-300 Foldable Racing Wheel Stand – Adjustable, Durable" loading="lazy" decoding="async" src="/site-assets/ba557b6572c88f83.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
          <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
        </span>
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Marvo GT-300 Foldable Racing Wheel Stand – Adjustable, Durable"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <span className="card-brand text-[12px]">Marvo</span>
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/marvo-gt-300-foldable-racing-wheel-stand-adjustable-durable-ev25246">Marvo GT-300 Foldable Racing Wheel Stand – Adjustable, Durable</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">9 990 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Marvo GT-300 Foldable Racing Wheel Stand – Adjustable, Durable" tabIndex={0}>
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
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/playseat-challenge-actifit-rc-00312-foldable-racing-seat-ev20353">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Playseat Challenge Actifit RC.00312 Foldable Racing Seat" loading="lazy" decoding="async" src="/site-assets/f32e35bdb4517bac.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
          <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
        </span>
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Playseat Challenge Actifit RC.00312 Foldable Racing Seat"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/playseat-challenge-actifit-rc-00312-foldable-racing-seat-ev20353">Playseat Challenge Actifit RC.00312 Foldable Racing Seat</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">43 490 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Playseat Challenge Actifit RC.00312 Foldable Racing Seat" tabIndex={0}>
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
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/playseat-evolution-pro-actifit-racing-chair-adjustable-wheel-compatible-ev18752">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt={"Playseat Evolution Pro Actifit Racing Chair - Adjustable & Wheel Compatible"} loading="lazy" decoding="async" src="/site-assets/f76626639fc3bc8c.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
          <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
        </span>
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label={"Vista rápida de Playseat Evolution Pro Actifit Racing Chair - Adjustable & Wheel Compatible"}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/playseat-evolution-pro-actifit-racing-chair-adjustable-wheel-compatible-ev18752">Playseat Evolution Pro Actifit Racing Chair - Adjustable &amp; Wheel Compatible</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">54 990 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label={"Adicionar Playseat Evolution Pro Actifit Racing Chair - Adjustable & Wheel Compatible"} tabIndex={0}>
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
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/playseat-trophy-rap00314-racing-chair-pedal-optimized-adjustable-ev15628">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Playseat Trophy RAP00314 Racing Chair – Pedal-Optimized, Adjustable" loading="lazy" decoding="async" src="/site-assets/abf8fbd938c4b974.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
          <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
        </span>
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Playseat Trophy RAP00314 Racing Chair – Pedal-Optimized, Adjustable"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/playseat-trophy-rap00314-racing-chair-pedal-optimized-adjustable-ev15628">Playseat Trophy RAP00314 Racing Chair – Pedal-Optimized, Adjustable</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">72 490 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Playseat Trophy RAP00314 Racing Chair – Pedal-Optimized, Adjustable" tabIndex={0}>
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
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/winx-do-wx-av102-1080p-webcam-privacy-slider-clip-ev20238">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Winx Do WX-AV102 1080p Webcam — Privacy Slider, Clip" loading="lazy" decoding="async" src="/site-assets/b3505432aed2c38b.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
          <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
        </span>
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Winx Do WX-AV102 1080p Webcam — Privacy Slider, Clip"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/winx-do-wx-av102-1080p-webcam-privacy-slider-clip-ev20238">Winx Do WX-AV102 1080p Webcam — Privacy Slider, Clip</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">3 490 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Winx Do WX-AV102 1080p Webcam — Privacy Slider, Clip" tabIndex={0}>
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
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/monitor-light-bar-44cm-rgb">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="Monitor Light Bar 44cm RGB" loading="lazy" decoding="async" src="/site-assets/940166b3d107160b.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]" />
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de Monitor Light Bar 44cm RGB"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/monitor-light-bar-44cm-rgb">Monitor Light Bar 44cm RGB</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">1 200 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar Monitor Light Bar 44cm RGB" tabIndex={0}>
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
        <a className="card-media aspect-square block overflow-hidden relative" href="/produtos/hp-320-fhd-webcam-1080p-ambient-light-auto-adjust-plug-ev15409">
          <img className="h-full object-contain w-full [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1)]" alt="HP 320 FHD Webcam 1080P Ambient Light Auto-Adjust Plug" loading="lazy" decoding="async" src="/site-assets/8a18d23ea9b4fe74.webp" />
          <span className="card-shine inset-0 pointer-events-none transition-opacity duration-300 [mix-blend-mode:soft-light]" />
        </a>
        <span className="card-badges flex flex-wrap gap-[6px] left-[12px] top-[12px]">
          <span className="badge badge-supplier inline-block text-[11.5px] font-semibold py-[3px] px-[10px]">Por encomenda</span>
        </span>
        <button className="card-quick items-center bottom-[12px] gap-[6px] left-1/2 absolute [backdrop-filter:blur(8px)] [transition:opacity_0.25s,transform_0.25s]" aria-label="Vista rápida de HP 320 FHD Webcam 1080P Ambient Light Auto-Adjust Plug"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg> Vista rápida</button>
      </div>
      <div className="flex flex-1 flex-col gap-[3px] pt-[14px] pr-[4px] pb-0 pl-[4px]">
        <span className="card-brand text-[12px]">HP</span>
        <a className="card-title line-clamp-2 text-[15px] font-medium leading-[1.35] overflow-hidden" href="/produtos/hp-320-fhd-webcam-1080p-ambient-light-auto-adjust-plug-ev15409">HP 320 FHD Webcam 1080P Ambient Light Auto-Adjust Plug</a>
        <div className="items-center flex gap-[10px] justify-between mt-auto pt-[8px]">
          <span className="card-price items-baseline flex flex-wrap font-[family-name:var(--display)] gap-y-0 gap-x-[8px]">
            <strong className="text-[18px] font-semibold tracking-[-0.02em]">3 990 MT</strong>
          </span>
          <button className={"card-add [&]:grid flex-none h-[40px] place-items-center w-[40px] [transition:background_0.2s,color_0.2s]"} aria-label="Adicionar HP 320 FHD Webcam 1080P Ambient Light Auto-Adjust Plug" tabIndex={0}>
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
