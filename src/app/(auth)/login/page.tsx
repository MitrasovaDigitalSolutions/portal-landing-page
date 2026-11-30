import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Container } from "@/components/layout/container";
import { PageLoader } from "@/components/shared/page-loader";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { LoginForm } from "@/features/auth/components/login-form";
import { getPortalSession } from "@/lib/auth/auth";

export const metadata: Metadata = {
  title: "Masuk Portal",
  description: "Akses manajemen konten multi-tenant Mitrasova",
};

export default async function LoginPage(): Promise<React.JSX.Element> {
  const session = await getPortalSession();
  if (session?.accessToken) {
    redirect("/");
  }

  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center py-10">
      <div className="fixed top-4 right-4 z-20">
        <ThemeToggle />
      </div>
      <Container size="narrow" className="flex items-center justify-center">
        <Suspense fallback={<PageLoader message="Menyiapkan form login..." />}>
          <LoginForm />
        </Suspense>
      </Container>
    </div>
  );
}
