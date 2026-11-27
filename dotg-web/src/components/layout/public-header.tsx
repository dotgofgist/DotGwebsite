import { layoutCopy as uiCopy } from "../../content/copy/layout.ts";
import { formatCopy } from "../../content/copy/format.ts";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { getPublicSiteSettings } from "@/features/settings/public-queries";
import { MobileMenu, PublicDesktopNavigation } from "./mobile-menu";
import { AccountMenu } from "@/features/game-social/account-menu";

export async function PublicHeader() {
  const siteSettings = await getPublicSiteSettings();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 text-foreground backdrop-blur">
      <Container><AccountMenu /></Container>
      <Container className="relative flex min-h-16 items-center justify-between gap-3 py-3">
        <Link
          aria-label={formatCopy(uiCopy.publicHeader.ariaLabel, { siteSettingsName: siteSettings.name })}
          className="inline-flex min-h-10 min-w-0 items-center gap-2 rounded-md text-xl font-semibold tracking-normal"
          href="/"
        >
          <Image
            alt={formatCopy(uiCopy.publicHeader.alt, { siteSettingsName: siteSettings.name })}
            className="h-11 w-11 object-contain"
            height={44}
            priority
            src="/dotg-logo.png"
            width={44}
          />
          <span>{siteSettings.name}</span>
        </Link>
        <PublicDesktopNavigation />
        <MobileMenu />
      </Container>
    </header>
  );
}
