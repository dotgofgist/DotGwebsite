import { publicPagesCopy as uiCopy } from "../../../content/copy/public-pages.ts";
import type { Metadata } from "next";
import { PlayerAccountPage } from "@/features/game-social/account-page";
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: uiCopy.accountPage.metadataTitle, robots: { index: false, follow: false } };
export default function AccountPage() { return <PlayerAccountPage view="profile" />; }
