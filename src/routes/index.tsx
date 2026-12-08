import { createFileRoute } from "@tanstack/react-router";
import { StorefrontPage } from "@/components/storefront";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Xerecrazy · O próximo nível é teu" }, { name: "description", content: "Gaming solutions, PC gamer 3D, componentes e procurement para Moçambique." }] }),
  component: () => <StorefrontPage page="home" />,
});
