import { adminPagesCopy as uiCopy } from "../../../content/copy/admin-pages.ts";
import type { Metadata } from "next";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LogoutForm } from "@/features/auth/components/logout-form";

export const metadata: Metadata = {
  title: uiCopy.unauthorizedPage.metadataTitle,
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminUnauthorizedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12 text-foreground">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <p className="text-sm font-semibold text-primary">{uiCopy.unauthorizedPage.description}</p>
          <CardTitle>{uiCopy.unauthorizedPage.title}</CardTitle>
          <p className="text-sm leading-6 text-neutral-600 dark:text-neutral-300">
            {uiCopy.unauthorizedPage.description2}
          </p>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row">
          <Link className={buttonClasses({ variant: "secondary" })} href="/">
            {uiCopy.unauthorizedPage.link}
          </Link>
          <LogoutForm />
        </CardContent>
      </Card>
    </main>
  );
}
