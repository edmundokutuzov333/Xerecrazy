import { createFileRoute } from "@tanstack/react-router";
import { StorefrontPage } from "@/components/storefront";

export const Route = createFileRoute("/d/componentes")({
  head: () => ({ meta: [{ title: "Componentes · Xerecrazy" }, { name: "description", content: "Gráficas, processadores, memória, armazenamento e arrefecimento." }] }),
  component: () => <StorefrontPage page="components" />,
});
