"use client";

import { Menu } from "lucide-react";
import { PortalUserMenu } from "@/components/portal/portal-user-menu";
import { TenantSwitcher } from "@/components/portal/tenant-switcher";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { useSidebarStore } from "@/stores/sidebar-store";

interface PortalHeaderProps {
  userName: string;
  userEmail: string;
  isSuperadmin: boolean;
}

export function PortalHeader({
  userName,
  userEmail,
  isSuperadmin,
}: PortalHeaderProps): React.JSX.Element {
  const { toggleMobile } = useSidebarStore();

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 sm:gap-3 sm:px-6 lg:pl-7 dark:border-slate-800 dark:bg-card">
      <div className="flex min-w-0 items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          onClick={toggleMobile}
          aria-label="Menu Admin"
          className="size-9 rounded-lg border-slate-200 lg:hidden dark:border-slate-800"
        >
          <Menu className="size-4" />
        </Button>

        <TenantSwitcher />
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <ThemeToggle />
        <PortalUserMenu
          userName={userName}
          userEmail={userEmail}
          isSuperadmin={isSuperadmin}
        />
      </div>
    </header>
  );
}
