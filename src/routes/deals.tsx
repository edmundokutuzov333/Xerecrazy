import { createFileRoute } from "@tanstack/react-router";
import { StorefrontPage } from "@/components/storefront";

export const Route = createFileRoute("/deals")({
  head: () => ({ meta: [{ title: "Destaques · Xerecrazy" }, { name: "description", content: "Uma selecção em rotação de equipamento gaming Xerecrazy." }] }),
  component: () => <StorefrontPage page="deals" />,
});
