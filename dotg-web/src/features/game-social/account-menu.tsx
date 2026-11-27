"use client";

import { gameSocialCopy as uiCopy } from "../../content/copy/game-social.ts";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export function AccountMenu() {
  const router = useRouter();
  const [signedIn, setSignedIn] = useState(false);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    const db = createBrowserSupabaseClient();
    const { data } = db.auth.onAuthStateChange((event, session) => {
      setSignedIn(Boolean(session));
      if (event === "SIGNED_OUT") router.refresh();
    });
    return () => data.subscription.unsubscribe();
  }, [router]);
  async function logout() {
    setPending(true); setMessage("");
    try {
      const { error } = await createBrowserSupabaseClient().auth.signOut({ scope: "local" });
      if (error) throw error;
      setSignedIn(false); router.replace("/login"); router.refresh();
    } catch { setMessage(uiCopy.accountMenu.message); }
    finally { setPending(false); }
  }
  const linkClass = "inline-flex min-h-10 items-center rounded-md px-3 text-sm hover:bg-surface focus-visible:bg-surface";
  return <nav aria-label={uiCopy.accountMenu.ariaLabel} className="flex flex-wrap items-center justify-end gap-1">
    {signedIn ? <><Link className={linkClass} href="/account">{uiCopy.accountMenu.link}</Link><Link className={linkClass} href="/friends">{uiCopy.accountMenu.link2}</Link><button type="button" className={linkClass} disabled={pending} onClick={() => void logout()}>{pending ? uiCopy.accountMenu.text : uiCopy.accountMenu.text2}</button></> : <><Link className={linkClass} href="/login">{uiCopy.accountMenu.link3}</Link><Link className={`${linkClass} font-semibold text-primary`} href="/signup">{uiCopy.accountMenu.link4}</Link></>}
    {message && <p role="alert" className="w-full text-right text-sm">{message}</p>}
  </nav>;
}
