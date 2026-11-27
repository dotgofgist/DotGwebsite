import { adminPagesCopy as uiCopy } from "../../../content/copy/admin-pages.ts";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminLoginForm } from "@/features/auth/components/admin-login-form";
import { getSafeAdminReturnPath } from "@/features/auth/redirects";
import { getCurrentContentManager } from "@/features/auth/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata: Metadata = {
  title: uiCopy.loginPage.metadataTitle,
  description: uiCopy.loginPage.metadataDescription,
  robots: {
    index: false,
    follow: false,
  },
};

type AdminLoginPageProps = {
  searchParams: Promise<{
    next?: string;
    reason?: string;
  }>;
};

export default async function AdminLoginPage({
  searchParams,
}: AdminLoginPageProps) {
  const { next, reason } = await searchParams;
  const nextPath = getSafeAdminReturnPath(next);
  const configured = isSupabaseConfigured();
  let managerFound = false;

  if (configured) {
    try {
      const manager = await getCurrentContentManager();

      if (manager) {
        managerFound = true;
      }
    } catch {
      // The form explains configuration/profile setup issues without leaking internals.
    }
  }

  if (managerFound) {
    redirect(nextPath);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12 text-foreground">
      <Card className="w-full max-w-md">
        <CardHeader>
          <p className="text-sm font-semibold text-primary">{uiCopy.loginPage.description}</p>
          <CardTitle>{uiCopy.loginPage.title}</CardTitle>
          <p className="text-sm leading-6 text-neutral-600 dark:text-neutral-300">
            {uiCopy.loginPage.description2}
          </p>
        </CardHeader>
        <CardContent className="space-y-5">
          {reason === "not-configured" ? (
            <p className="rounded-md border border-border bg-surface p-3 text-sm text-neutral-600 dark:text-neutral-300">
              {uiCopy.loginPage.description3}
            </p>
          ) : null}
          <AdminLoginForm disabled={!configured} nextPath={nextPath} />
          <Link
            className="inline-flex rounded-md text-sm font-medium text-neutral-600 hover:text-foreground focus-visible:text-foreground dark:text-neutral-300"
            href="/"
          >
            {uiCopy.loginPage.link}
          </Link>
        </CardContent>
      </Card>
    </main>
  );
}
