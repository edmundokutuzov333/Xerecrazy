import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";

describe("Xerecrazy app routing", () => {
  it.each(["/", "/loja", "/monte-o-seu-pc", "/d/pcs-gaming", "/d/componentes", "/d/perifericos", "/deals", "/marcas"])(
    "matches the %s storefront route",
    (path) => {
      const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
      expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
    },
  );
});
