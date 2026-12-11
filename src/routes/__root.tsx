import { useMatches as useImportedMatches } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { FlutedGlassBackground } from "@/components/fluted-glass-bg";
import { SiteDock } from "@/components/site-dock";
import appCss from "../styles.css?url";
import refreshCss from "../styles/refresh.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link to="/" className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">Something went wrong on our end. You can try refreshing or head back home.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">Try again</button>
          <a href="/" className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "XERECRAZY" },
      { name: "description", content: "Xerecrazy Gaming Store: PCs gamer forjados à medida, componentes e procurement África do Sul → Moçambique." },
      { name: "author", content: "Xerecrazy" },
      { property: "og:title", content: "XERECRAZY" },
      { property: "og:description", content: "Xerecrazy Gaming Store: PCs gamer forjados à medida, componentes e procurement África do Sul → Moçambique." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: refreshCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700;900&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

declare module "@tanstack/react-router" {
  interface StaticDataRouteOption {
    importedDocument?: {
      html?: import("react").HTMLAttributes<HTMLHtmlElement> & Record<`data-${string}`, string>;
      body?: import("react").HTMLAttributes<HTMLBodyElement> & Record<`data-${string}`, string>;
    };
  }
}

function RootShell({ children }: { children: ReactNode }) {
  const importedDocument = useImportedMatches({ select: matches => matches.at(-1)?.staticData.importedDocument });
  return (
    <html lang="pt-MZ" {...importedDocument?.html}>
      <head>
        <style href="site-import-inline" precedence="imported-inline">{"@layer imported-inline;"}</style>
        <HeadContent />
      </head>
      <body {...importedDocument?.body}>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function normalizeText(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-MZ");
}

function termsForCategory(label: string) {
  const key = normalizeText(label.trim());
  const terms: Record<string, string[]> = {
    "pcs gaming": ["gaming pc", "gaming computador", "pc gaming"],
    componentes: ["processor", "processador", "motherboard", "placa grafica", "memory", "memoria", "ssd", "nvme", "power supply", "case", "cooler", "fan"],
    perifericos: ["mouse", "rato", "keyboard", "teclado", "headset", "webcam", "monitor", "mousepad", "microphone", "speaker", "wheel", "volante", "controller"],
    "ups para pc": ["ups"],
    webcams: ["webcam"],
    processadores: ["processor", "processador", "ryzen", "core ultra"],
    motherboards: ["motherboard", "b550m", "b650", "b860", "x870", "z790", "z890"],
    "memoria ram": ["memory", "ram", "ddr4", "ddr5"],
    "placas graficas": ["gpu", "graphics card", "geforce", "radeon", "arc a"],
    armazenamento: ["ssd", "nvme", "storage"],
    "fontes de alimentacao": ["power supply", "psu"],
    caixas: ["case", "caixa"],
    coolers: ["cooler", "aio", "liquid"],
    ventoinhas: ["fan", "fans", "ventoinha"],
    monitores: ["monitor"],
    teclados: ["keyboard", "teclado"],
    ratos: ["mouse", "rato"],
    headsets: ["headset"],
    combos: ["combo", "bundle"],
    mousepads: ["mousepad"],
    microfones: ["microphone", "microfone"],
    colunas: ["speaker", "coluna"],
    volantes: ["wheel", "volante"],
    "cadeiras gaming": ["chair", "seat", "cadeira"],
    acessorios: ["support", "suporte", "hub", "cable", "cabo", "accessory"],
    laptops: ["laptop", "notebook"],
    "kits de upgrade": ["upgrade kit", "upgrade"],
  };
  return terms[key] ?? [key];
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    const root = document.documentElement;
    try {
      const savedTheme = window.localStorage.getItem("og-store-theme");
      if (savedTheme === "light" || savedTheme === "dark") root.dataset.theme = savedTheme;
    } catch { /* Optional preference only. */ }

    const syncThemeControls = () => {
      const isLight = root.dataset.theme !== "dark";
      document.querySelectorAll<HTMLButtonElement>('[aria-label="Tema claro"], [aria-label="Tema escuro"]').forEach(button => {
        button.setAttribute("aria-label", isLight ? "Tema escuro" : "Tema claro");
        button.setAttribute("title", isLight ? "Mudar para tema escuro" : "Mudar para tema claro");
      });
    };

    const revealObserver = "IntersectionObserver" in window
      ? new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            (entry.target as HTMLElement).classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          });
        }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" })
      : null;

    const revealTargets = new WeakSet<Element>();
    const prepareMotion = (scope: ParentNode) => {
      if (!revealObserver) return;
      const candidates = scope instanceof Element && scope.matches("main")
        ? [scope, ...Array.from(scope.querySelectorAll("section, article.card, .shop-head, .deals-hero-copy, .builder-grid, .reviews"))]
        : Array.from(scope.querySelectorAll("main section, main article.card, main .shop-head, main .deals-hero-copy, main .builder-grid, main .reviews"));
      let order = 0;
      candidates.forEach(element => {
        if (revealTargets.has(element) || element.closest(".header, [role=dialog]")) return;
        revealTargets.add(element);
        const node = element as HTMLElement;
        node.dataset.reveal = "true";
        node.style.setProperty("--reveal-delay", `${Math.min(order++ % 8, 7) * 38}ms`);
        revealObserver.observe(node);
      });
    };

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const themeButton = target.closest<HTMLButtonElement>('[aria-label="Tema claro"], [aria-label="Tema escuro"]');
      if (themeButton) {
        root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
        try { window.localStorage.setItem("og-store-theme", root.dataset.theme); } catch { /* Storage is optional. */ }
        syncThemeControls();
        return;
      }

      const chip = target.closest<HTMLButtonElement>(".toolbar .chip, .tabs-center [role=tab]");
      if (!chip) return;
      const container = chip.closest(".toolbar, .tabs-center");
      const page = chip.closest("main");
      const grid = container?.closest("section")?.querySelector<HTMLElement>(".grid") ?? page?.querySelector<HTMLElement>(".grid");
      if (!container || !grid) return;
      container.querySelectorAll(".chip, [role=tab]").forEach(item => item.classList.toggle("on", item === chip));
      container.querySelectorAll("[role=tab]").forEach(item => item.setAttribute("aria-selected", String(item === chip)));
      const category = normalizeText(chip.textContent ?? "Tudo");
      const terms = category === "tudo" ? [] : termsForCategory(category);
      const cards = Array.from(grid.children).filter((child): child is HTMLElement => child instanceof HTMLElement && child.matches("article.card"));
      cards.forEach(card => {
        const text = normalizeText(card.textContent ?? "");
        card.hidden = terms.length > 0 && !terms.some(term => text.includes(normalizeText(term)));
      });
      const count = page?.querySelector<HTMLElement>(".count");
      if (count) {
        const visible = cards.filter(card => !card.hidden).length;
        count.textContent = category === "tudo" ? `${visible} produtos apresentados` : `${visible} produtos · ${chip.textContent?.trim()}`;
        count.setAttribute("aria-live", "polite");
      }
    };

    const onChange = (event: Event) => {
      const target = event.target;
      if (!(target instanceof HTMLSelectElement || target instanceof HTMLInputElement)) return;
      if (!target.matches(".toolbar select, .toolbar input[type=checkbox]")) return;
      const main = target.closest("main");
      const grid = main?.querySelector<HTMLElement>(".grid");
      if (!grid) return;
      const cards = Array.from(grid.children).filter((child): child is HTMLElement => child instanceof HTMLElement && child.matches("article.card"));
      const availability = main?.querySelector<HTMLInputElement>('.toolbar input[type="checkbox"]');
      cards.forEach(card => {
        const supplier = normalizeText(card.textContent ?? "").includes("por encomenda");
        const categoryHidden = card.dataset.categoryHidden === "true";
        card.hidden = categoryHidden || Boolean(availability?.checked && supplier);
      });
      const sort = main?.querySelector<HTMLSelectElement>(".toolbar select")?.value;
      const rank = (card: HTMLElement) => {
        const text = normalizeText(card.textContent ?? "");
        const priceText = card.querySelector(".card-price strong")?.textContent ?? "";
        const price = Number(priceText.replace(/[^0-9]/g, "")) || 0;
        if (sort === "price_asc") return price;
        if (sort === "price_desc") return -price;
        if (sort === "title") return text;
        return Number(card.dataset.originalOrder ?? 0);
      };
      if (sort && sort !== "newest") cards.forEach((card, index) => { if (!card.dataset.originalOrder) card.dataset.originalOrder = String(index); });
      if (sort) cards.sort((a, b) => {
        const left = rank(a), right = rank(b);
        return typeof left === "number" && typeof right === "number" ? left - right : String(left).localeCompare(String(right), "pt");
      }).forEach(card => grid.appendChild(card));
      const count = main?.querySelector<HTMLElement>(".count");
      if (count) {
        const visible = cards.filter(card => !card.hidden).length;
        count.textContent = `${visible} produtos apresentados`;
        count.setAttribute("aria-live", "polite");
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const isSearchShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      if (!isSearchShortcut) return;
      const target = event.target;
      if (target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      const searchButton = document.querySelector<HTMLButtonElement>('[aria-label^="Procurar"]');
      if (searchButton) { event.preventDefault(); searchButton.click(); }
    };
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll-progress", String(scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0));
    };

    prepareMotion(document);
    if (revealObserver) root.classList.add("motion-ready");
    const mutationObserver = new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => {
      if (node instanceof Element) prepareMotion(node);
    })));
    mutationObserver.observe(document.body, { childList: true, subtree: true });
    syncThemeControls();
    document.addEventListener("click", onClick);
    document.addEventListener("change", onChange);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      revealObserver?.disconnect();
      mutationObserver.disconnect();
      document.removeEventListener("click", onClick);
      document.removeEventListener("change", onChange);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <FlutedGlassBackground />
      <Outlet />
      <SiteDock />
    </QueryClientProvider>
  );
}
