import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { importedProducts } from "./lib/imported-products";
import { calculateQuote } from "./lib/commerce";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

function json(data: unknown, status = 200, headers: Record<string, string> = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...headers },
  });
}

async function commerceApi(request: Request): Promise<Response | null> {
  const { pathname } = new URL(request.url);
  if (pathname === "/api/catalog") {
    if (request.method !== "GET") return json({ error: "Método não permitido." }, 405, { allow: "GET" });
    return json({
      brand: {
        name: "Xerecrazy Gaming Store",
        tagline: "Gaming solutions, de Maputo para o teu próximo nível.",
        instagram: "https://www.instagram.com/xerecrazy.solutions.store/",
        whatsapp: "https://wa.me/message/QMMQMA3DGMSIF1",
        location: "Maputo · Matola",
        procurement: "Encomendas da África do Sul para Moçambique",
      },
      currency: "MZN",
      products: importedProducts,
    }, 200, { "cache-control": "public, max-age=60, stale-while-revalidate=300" });
  }

  if (pathname === "/api/quote") {
    if (request.method !== "POST") return json({ error: "Método não permitido." }, 405, { allow: "POST" });
    const body = await request.text();
    if (body.length > 24_000) return json({ error: "O pedido de orçamento é demasiado grande." }, 413);
    try {
      const payload: unknown = JSON.parse(body);
      return json({ quote: calculateQuote(payload) }, 200, { "cache-control": "no-store" });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Não foi possível validar o orçamento.";
      return json({ error: message }, 400, { "cache-control": "no-store" });
    }
  }
  return null;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;
  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;
  console.error(consumeLastCapturedError() ?? new Error("h3 swallowed an SSR error."));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Commerce endpoints run in the same Worker runtime as the rendered storefront.
export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const response = await commerceApi(request);
      if (response) return response;
      const handler = await getServerEntry();
      return await normalizeCatastrophicSsrResponse(await handler.fetch(request, env, ctx));
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
