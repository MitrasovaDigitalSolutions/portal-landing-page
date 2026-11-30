"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import type { TenantModulesState } from "@/config/modules";
import type { AuthSiteSummary } from "@/types/auth.types";
import {
  generateBrandCssVariables,
  resolveSiteBrandColor,
} from "@/utils/color";

export interface TenantContextValue {
  activeSite: AuthSiteSummary | null;
  availableSites: AuthSiteSummary[];
  isSuperadmin: boolean;
  modules: TenantModulesState;
  siteTitle?: string;
  logoUrl?: string;
  brandColor?: string;
}

const TenantContext = createContext<TenantContextValue>({
  activeSite: null,
  availableSites: [],
  isSuperadmin: false,
  modules: {},
});

interface TenantProviderProps {
  value: TenantContextValue;
  children: ReactNode;
}

export function TenantProvider({
  value,
  children,
}: TenantProviderProps): React.JSX.Element {
  const brandColor = value.brandColor;
  const activeSiteSlug = value.activeSite?.slug;

  useEffect(() => {
    const resolvedColor = resolveSiteBrandColor(brandColor, activeSiteSlug);
    const brandVars = generateBrandCssVariables(resolvedColor);
    const rootStyle = document.documentElement.style;
    const entries = Object.entries(brandVars) as [string, string][];

    for (const [key, val] of entries) {
      rootStyle.setProperty(key, val);
    }

    return () => {
      for (const [key] of entries) {
        rootStyle.removeProperty(key);
      }
    };
  }, [brandColor, activeSiteSlug]);

  const memoizedValue = useMemo<TenantContextValue>(() => value, [value]);
  return (
    <TenantContext.Provider value={memoizedValue}>
      {children}
    </TenantContext.Provider>
  );
}

export function useTenant(): TenantContextValue {
  return useContext(TenantContext);
}
