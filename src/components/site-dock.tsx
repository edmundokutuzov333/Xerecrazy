import { useLocation } from "@tanstack/react-router";
import { Cpu, Flame, Home, MessageCircle, Store } from "lucide-react";
import { MenuBar, type GlowMenuItem } from "@/components/ui/glow-menu";

const glow = (rgb: string) => `radial-gradient(circle, rgba(${rgb},0.22) 0%, rgba(${rgb},0.08) 50%, rgba(${rgb},0) 100%)`;

export const dockItems: GlowMenuItem[] = [
  { icon: Home, label: "Base", href: "/", gradient: glow("232,8,0"), iconColor: "text-primary" },
  { icon: Store, label: "Arsenal", href: "/loja", gradient: glow("226,183,113"), iconColor: "text-[var(--brand-gold)]" },
  { icon: Cpu, label: "Forja o teu PC", href: "/monte-o-seu-pc", gradient: glow("232,8,0"), iconColor: "text-primary" },
  { icon: Flame, label: "Em chamas", href: "/deals", gradient: glow("137,60,22"), iconColor: "text-[var(--brand-rust)]" },
  { icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/258879151736?text=Ol%C3%A1%20Xerecrazy!", gradient: glow("220,167,146"), iconColor: "text-[var(--brand-rose)]", external: true },
];

export function activeDockLabel(pathname: string) {
  const match = dockItems.filter(i => !i.external && (i.href === "/" ? pathname === "/" : pathname.startsWith(i.href)));
  return match[0]?.label ?? (pathname.startsWith("/d/") ? "Arsenal" : undefined);
}

export function SiteDock() {
  const { pathname } = useLocation();
  const active = activeDockLabel(pathname);
  return (
    <div className="site-dock pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex justify-center px-3">
      <MenuBar items={dockItems} className="pointer-events-auto" {...(active ? { activeItem: active } : {})} />
    </div>
  );
}
