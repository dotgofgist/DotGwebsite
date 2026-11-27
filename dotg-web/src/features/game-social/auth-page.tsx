import { gameSocialCopy as uiCopy } from "../../content/copy/game-social.ts";
import { redirect } from "next/navigation";
import { getAuthenticatedIdentity } from "@/features/auth/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { PlayerAuthForm } from "./auth-form";
import { safePlayerReturnPath } from "./validation";
import styles from "./portal.module.css";

export async function PlayerAuthPage({ mode, next }: { mode: "login" | "signup"; next?: string }) {
  const returnTo = safePlayerReturnPath(next ?? "/account");
  if (await getAuthenticatedIdentity()) redirect(returnTo);
  return <div className={`${styles.portal} ${styles.authPage}`}>
    <header className={styles.heading}><span>{uiCopy.authPage.label}</span><h1>{mode === "signup" ? uiCopy.authPage.text : uiCopy.authPage.text2}</h1><p>{uiCopy.authPage.description}</p></header>
    {isSupabaseConfigured() ? <PlayerAuthForm key={mode} initialMode={mode} returnTo={returnTo} standalone /> : <p className={styles.notice}>{uiCopy.authPage.description2}</p>}
  </div>;
}
