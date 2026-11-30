"use client";

import {
  Briefcase,
  FileText,
  Images,
  Layers,
  LayoutDashboard,
  Menu,
  Network,
  Settings,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isTenantModuleActive } from "@/config/modules";
import { isNavItemActive } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { useTenant } from "@/providers/tenant-provider";
import { useSidebarStore } from "@/stores/sidebar-store";

interface BottomNavLink {
  label: string;
  href: string;
  Icon: LucideIcon;
}

export function PortalMobileBottomNav(): React.JSX.Element {
  const pathname = usePathname();
  const { activeSite, isSuperadmin, modules } = useTenant();
  const { isMobileOpen, toggleMobile } = useSidebarStore();

  const links: BottomNavLink[] = [
    { label: "Beranda", href: "/", Icon: LayoutDashboard },
  ];

  if (activeSite) {
    links.push({ label: "Halaman", href: "/pages", Icon: Layers });
    if (isTenantModuleActive(modules, "services")) {
      links.push({ label: "Produk", href: "/services", Icon: Briefcase });
    } else if (isTenantModuleActive(modules, "news")) {
      links.push({ label: "Berita", href: "/articles", Icon: FileText });
    } else {
      links.push({ label: "Setelan", href: "/settings", Icon: Settings });
    }
    links.push({ label: "Media", href: "/media", Icon: Images });
  } else if (isSuperadmin) {
    links.push({ label: "Tenant", href: "/users", Icon: Network });
  }

  return (
    <nav
      aria-label="Navigasi cepat mobile"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200/90 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden dark:border-slate-800 dark:bg-card/95"
    >
      <div className="mx-auto flex h-16 max-w-lg items-center justify-around gap-1 px-2">
        {links.map(({ label, href, Icon }) => {
          const active = isNavItemActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex min-h-11 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1.5 py-1 text-[10px] font-semibold transition-colors",
                active
                  ? "text-primary"
                  : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
              )}
            >
              <Icon className="size-4.5 shrink-0" />
              <span className="truncate">{label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={toggleMobile}
          aria-expanded={isMobileOpen}
          className="flex min-h-11 min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl px-1.5 py-1 text-[10px] font-semibold text-slate-500 transition-colors hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
        >
          <Menu className="size-4.5 shrink-0" />
          <span>Menu</span>
        </button>
      </div>
    </nav>
  );
}
