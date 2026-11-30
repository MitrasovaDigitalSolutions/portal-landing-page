import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { PortalToaster } from "@/components/shared/portal-toaster";
import { env } from "@/config/env";
import { buildThemeInitScript, THEME_STORAGE_KEY } from "@/lib/theme";
import { ProgressProvider } from "@/providers/progress-provider";
import { QueryProvider } from "@/providers/query-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: env.NEXT_PUBLIC_APP_NAME,
    template: `%s | ${env.NEXT_PUBLIC_APP_NAME}`,
  },
  description:
    "Portal Manajemen Multi-Tenant terpusat untuk mengelola website unit usaha Mitrasova.",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({
  children,
}: RootLayoutProps): React.JSX.Element {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={plusJakartaSans.variable}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: buildThemeInitScript(THEME_STORAGE_KEY),
          }}
        />
      </head>
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <ThemeProvider>
          <QueryProvider>
            <ProgressProvider>
              {children}
              <PortalToaster />
            </ProgressProvider>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
