import { createFileRoute } from "@tanstack/react-router";
import { StorefrontPage } from "@/components/storefront";

export const Route = createFileRoute("/marcas")({
  head: () => ({ meta: [{ title: "Marcas · Xerecrazy" }, { name: "description", content: "Marcas de componentes e produtos presentes no catálogo Xerecrazy." }] }),
  component: () => <StorefrontPage page="brands" />,
});
