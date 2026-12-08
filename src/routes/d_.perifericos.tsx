import { createFileRoute } from "@tanstack/react-router";
import { StorefrontPage } from "@/components/storefront";

export const Route = createFileRoute("/d/perifericos")({
  head: () => ({ meta: [{ title: "Periféricos · Xerecrazy" }, { name: "description", content: "Teclados, ratos, headsets e periféricos para o teu setup." }] }),
  component: () => <StorefrontPage page="peripherals" />,
});
