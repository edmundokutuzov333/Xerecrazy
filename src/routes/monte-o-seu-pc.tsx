import { createFileRoute } from "@tanstack/react-router";
import { StorefrontPage } from "@/components/storefront";

export const Route = createFileRoute("/monte-o-seu-pc")({
  head: () => ({ meta: [{ title: "Constrói a tua máquina · Xerecrazy" }, { name: "description", content: "Escolhe os componentes no montador 3D Xerecrazy e pede uma cotação validada." }] }),
  component: () => <StorefrontPage page="builder" />,
});
