import { publicPagesCopy as uiCopy } from "../../../content/copy/public-pages.ts";
import type { Metadata } from "next";
import { getAuthenticatedIdentity } from "@/features/auth/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { PlayerAuthForm } from "@/features/game-social/auth-form";
import { GamePortal } from "@/features/game-social/portal";
import { RoomList } from "@/features/game-social/room-list";
import styles from "@/features/game-social/portal.module.css";
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: uiCopy.playPage.metadataTitle, robots: { index: false, follow: false } };

export default async function PlayPage({ searchParams }: { searchParams: Promise<{ auth_error?: string; connect?: string }> }) {
  const configured = isSupabaseConfigured();
  const identity = configured ? await getAuthenticatedIdentity() : null;
  const query = await searchParams;
  return <div className={styles.portal}>
    <header className={styles.heading}><span>{uiCopy.playPage.label}</span><h1>{uiCopy.playPage.heading}</h1><p>{uiCopy.playPage.description}</p></header>
    {query.auth_error && <p role="alert" className={styles.notice}>{uiCopy.playPage.description2}</p>}
    {configured && <RoomList signedIn={Boolean(identity)} connectionCode={/^[A-F0-9]{8}$/.test(query.connect ?? "") ? query.connect : ""} />}
    {!configured ? <p className={styles.notice}>{uiCopy.playPage.description3}</p> : identity ? <GamePortal email={identity.email ?? ""} /> : <PlayerAuthForm returnTo={/^[A-F0-9]{8}$/.test(query.connect ?? "") ? `/play?connect=${query.connect}` : "/play"} />}
  </div>;
}
