import { gameSocialCopy as uiCopy } from "../../content/copy/game-social.ts";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAuthenticatedIdentity } from "@/features/auth/server";
import { GamePortal } from "./portal";
import styles from "./portal.module.css";

export async function PlayerAccountPage({ view }: { view: "profile" | "friends" }) {
  const identity = await getAuthenticatedIdentity();
  if (!identity) redirect(`/login?next=${view === "profile" ? "/account" : "/friends"}`);
  return <div className={styles.portal}>
    <header className={styles.heading}><span>{uiCopy.accountPage.label}</span><h1>{view === "profile" ? uiCopy.accountPage.text : uiCopy.accountPage.text2}</h1><p>{view === "profile" ? uiCopy.accountPage.text3 : uiCopy.accountPage.text4}</p></header>
    <nav className={styles.tabs} aria-label={uiCopy.accountPage.ariaLabel}><Link href="/account" aria-current={view === "profile" ? "page" : undefined}>{uiCopy.accountPage.link}</Link><Link href="/friends" aria-current={view === "friends" ? "page" : undefined}>{uiCopy.accountPage.link2}</Link><Link href="/play">{uiCopy.accountPage.link3}</Link></nav>
    <GamePortal email={identity.email ?? ""} view={view} />
  </div>;
}
