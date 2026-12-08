import { createFileRoute } from "@tanstack/react-router";
import { StorefrontPage } from "@/components/storefront";

export const Route = createFileRoute("/d/pcs-gaming")({
  head: () => ({ meta: [{ title: "PCs gamer · Xerecrazy" }, { name: "description", content: "PCs gamer, máquinas e caixas no inventário Xerecrazy." }] }),
  component: () => <StorefrontPage page="pcs" />,
});
