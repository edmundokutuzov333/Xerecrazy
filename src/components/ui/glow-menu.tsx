import * as React from "react";
import { motion, type Transition } from "framer-motion";
import { Link } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface GlowMenuItem {
  icon: LucideIcon;
  label: string;
  href: string;
  gradient: string;
  iconColor: string;
  external?: boolean;
}

interface MenuBarProps extends React.HTMLAttributes<HTMLElement> {
  items: GlowMenuItem[];
  activeItem?: string;
}

const itemVariants = { initial: { rotateX: 0, opacity: 1 }, hover: { rotateX: -90, opacity: 0 } };
const backVariants = { initial: { rotateX: 90, opacity: 0 }, hover: { rotateX: 0, opacity: 1 } };
const glowVariants = {
  initial: { opacity: 0, scale: 0.8 },
  hover: { opacity: 1, scale: 2, transition: { opacity: { duration: 0.5, ease: [0.4, 0, 0.2, 1] }, scale: { duration: 0.5, type: "spring", stiffness: 300, damping: 25 } } },
} as const;
const navGlowVariants = { initial: { opacity: 0 }, hover: { opacity: 1, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } } } as const;
const sharedTransition: Transition = { type: "spring", stiffness: 100, damping: 20, duration: 0.5 };

function Face({ item, active, back }: { item: GlowMenuItem; active: boolean; back?: boolean }) {
  const Icon = item.icon;
  return (
    <motion.div
      className={cn("flex items-center gap-2 px-3 py-2 sm:px-4 rounded-xl text-sm font-semibold", back && "absolute inset-0", active ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")}
      variants={back ? backVariants : itemVariants}
      transition={sharedTransition}
      style={{ transformStyle: "preserve-3d", transformOrigin: back ? "center top" : "center bottom", ...(back ? { rotateX: 90 } : {}) }}
    >
      <span className={cn("transition-colors duration-300", active ? item.iconColor : "text-foreground")}><Icon className="h-5 w-5" /></span>
      <span className="hidden md:inline">{item.label}</span>
    </motion.div>
  );
}

export const MenuBar = React.forwardRef<HTMLElement, MenuBarProps>(({ className, items, activeItem, ...props }, ref) => (
  <motion.nav ref={ref} aria-label="Navegação principal" className={cn("relative overflow-hidden rounded-2xl border border-border/40 bg-linear-to-b from-background/80 to-background/40 p-2 shadow-lg backdrop-blur-lg", className)} initial="initial" whileHover="hover" {...props}>
    <motion.div className="pointer-events-none absolute -inset-2 z-0 rounded-3xl bg-[radial-gradient(circle,transparent,var(--glow-1)_30%,var(--glow-2)_60%,var(--glow-3)_90%,transparent)]" variants={navGlowVariants} />
    <ul className="relative z-10 flex items-center gap-1 sm:gap-2">
      {items.map((item) => {
        const active = item.label === activeItem;
        const inner = (
          <motion.div className="group relative block rounded-xl" style={{ perspective: "600px" }} whileHover="hover" initial="initial">
            <motion.div className="pointer-events-none absolute inset-0 z-0" variants={glowVariants} animate={active ? "hover" : "initial"} style={{ background: item.gradient, opacity: active ? 1 : 0, borderRadius: 16 }} />
            <Face item={item} active={active} />
            <Face item={item} active={active} back />
          </motion.div>
        );
        return (
          <li key={item.label} className="relative">
            {item.external
              ? <a href={item.href} target="_blank" rel="noreferrer" aria-label={item.label} className="block">{inner}</a>
              : <Link to={item.href} aria-label={item.label} aria-current={active ? "page" : undefined} className="block">{inner}</Link>}
          </li>
        );
      })}
    </ul>
  </motion.nav>
));
MenuBar.displayName = "MenuBar";
