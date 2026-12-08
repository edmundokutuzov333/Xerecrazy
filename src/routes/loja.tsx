import { createFileRoute } from "@tanstack/react-router";
import { StorefrontPage } from "@/components/storefront";

export const Route = createFileRoute("/loja")({
  head: () => ({ meta: [{ title: "Inventário · Xerecrazy" }, { name: "description", content: "Explora o catálogo de produtos gaming da Xerecrazy." }] }),
  component: () => <StorefrontPage page="catalog" />,
});
