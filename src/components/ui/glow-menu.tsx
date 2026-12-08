import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import { useLocation } from "@tanstack/react-router";

export type MenuItem = {
  icon: LucideIcon;
  label: string;
  href: string;
  gradient: string;
  iconColor: string;
};

export function MenuBar({ items }: { items: MenuItem[] }) {
  const location = useLocation();
  const current = location.pathname;

  return (
    <nav className="glow-menu" aria-label="Navegação principal">
      <div className="glow-menu__rail">
        {items.map(({ icon: Icon, label, href, gradient, iconColor }) => {
          const active = current === href || (href !== "/" && current.startsWith(href));
          return (
            <a
              key={label}
              className={active ? "glow-menu__item is-active" : "glow-menu__item"}
              href={href}
              aria-current={active ? "page" : undefined}
              style={{ "--item-glow": gradient, "--item-color": iconColor } as CSSProperties}
            >
              <span className="glow-menu__face glow-menu__face--front">
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </span>
              <span className="glow-menu__face glow-menu__face--back" aria-hidden="true">
                <Icon />
                <span>{label}</span>
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
