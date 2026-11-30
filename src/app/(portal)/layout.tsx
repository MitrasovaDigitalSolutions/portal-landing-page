import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { PortalHeader } from "@/components/portal/portal-header";
import { PortalMobileBottomNav } from "@/components/portal/portal-mobile-bottom-nav";
import { PortalSidebar } from "@/components/portal/portal-sidebar";
import { getTenantSettingsSummary } from "@/features/dashboard/repositories/dashboard.repository";
import { getPortalSession } from "@/lib/auth/auth";
import { resolveActiveSiteContext } from "@/lib/tenant/active-tenant";
import { TenantProvider } from "@/providers/tenant-provider";
import {
  generateBrandCssVariables,
  resolveSiteBrandColor,
} from "@/utils/color";

interface PortalLayoutProps {
  children: ReactNode;
}

export default async function PortalLayout({
  children,
}: PortalLayoutProps): Promise<React.JSX.Element> {
  const session = await getPortalSession();
  if (!session?.accessToken) {
    redirect("/login");
  }

  const siteContext = await resolveActiveSiteContext(session);
  const settings = siteContext.activeSiteKey
    ? await getTenantSettingsSummary(siteContext.activeSiteKey)
    : { modules: {}, rawSettings: {} };

  const brandVars = generateBrandCssVariables(
    resolveSiteBrandColor(settings.brandColor, siteContext.activeSite?.slug)
  );

  return (
    <TenantProvider
      value={{
        activeSite: siteContext.activeSite,
        availableSites: siteContext.availableSites,
        isSuperadmin: session.user.is_superadmin,
        modules: settings.modules,
        siteTitle: settings.siteTitle,
        logoUrl: settings.logoUrl,
        brandColor: settings.brandColor,
      }}
    >
      <div
        className="brand-theme-scope flex min-h-dvh w-full bg-background text-foreground"
        style={brandVars}
      >
        <PortalSidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          <PortalHeader
            userName={session.user.name}
            userEmail={session.user.email}
            isSuperadmin={session.user.is_superadmin}
          />
          <main className="mx-auto w-full max-w-7xl flex-1 p-4 pb-24 sm:p-6 lg:pb-6">
            {children}
          </main>
        </div>

        <PortalMobileBottomNav />
      </div>
    </TenantProvider>
  );
}
