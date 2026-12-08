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
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { BrandExperience } from "@/components/storefront";

function NotFoundComponent() {
  return (
    <div className="min-h-screen grid place-content-center px-5 text-center">
      <strong className="font-black text-7xl text-[#93d8ff]">404</strong>
      <h1 className="mt-4 text-2xl font-bold">Essa rota ainda não chegou.</h1>
      <p className="mt-2 max-w-sm text-sm text-white/60">Volta ao início e encontra o teu próximo upgrade.</p>
      <Link className="mt-6 inline-flex justify-center rounded border border-white/20 px-5 py-3 text-sm" to="/">Voltar ao Xerecrazy</Link>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "xerecrazy_root_error_component" });
  }, [error]);

  return (
    <div className="min-h-screen grid place-content-center px-5 text-center">
      <h1 className="text-2xl font-bold">A máquina perdeu o sinal.</h1>
      <p className="mt-2 max-w-sm text-sm text-white/60">Tenta carregar novamente ou regressa ao início.</p>
      <div className="mt-6 flex justify-center gap-3">
        <button className="rounded bg-red-600 px-4 py-2 text-sm font-bold" onClick={() => { router.invalidate(); reset(); }}>Tentar novamente</button>
        <a className="rounded border border-white/20 px-4 py-2 text-sm" href="/">Início</a>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Xerecrazy Gaming Store · Gaming solutions em Maputo" },
      { name: "description", content: "PCs gamer, componentes e periféricos originais. Monta o teu setup e pede uma cotação à Xerecrazy." },
      { name: "author", content: "Xerecrazy Gaming Store" },
      { property: "og:title", content: "Xerecrazy Gaming Store · O próximo nível é teu" },
      { property: "og:description", content: "Gaming solutions em Maputo e Matola. PC builder 3D, componentes e procurement da África do Sul." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/xerecrazy-xgs.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-MZ">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <BrandExperience><Outlet /></BrandExperience>
    </QueryClientProvider>
  );
}
