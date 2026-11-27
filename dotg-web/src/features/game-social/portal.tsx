"use client";

import { gameSocialCopy as uiCopy } from "../../content/copy/game-social.ts";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import type { SocialDashboard } from "./types";
import { ProfileSettings } from "./profile-settings";
import { FriendsPanel } from "./friends-panel";
import styles from "./portal.module.css";

function values(form: FormData): Record<string, string> {
  return Object.fromEntries([...form.entries()].map(([key, value]) => [key, String(value)]));
}

export function GamePortal({ email, view = "all" }: { email: string; view?: "all" | "profile" | "friends" }) {
  const router = useRouter();
  const [data, setData] = useState<SocialDashboard | null>(null);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const refreshSequence = useRef(0);
  const refresh = useCallback(async () => {
    const sequence = ++refreshSequence.current;
    const response = await fetch("/api/game/social", { cache: "no-store" });
    const result = await response.json();
    if (sequence !== refreshSequence.current) return;
    if (response.status === 401) { setData(null); router.refresh(); return; }
    if (!response.ok) throw new Error(result.error ?? uiCopy.portal.error);
    setData(result);
  }, [router]);
  useEffect(() => {
    let active = true;
    const reload = () => { if (document.visibilityState === "visible") void refresh().catch(error => { if (active) setMessage(error.message); }); };
    reload();
    const timer = setInterval(reload, 20000);
    window.addEventListener("focus", reload);
    return () => { active = false; clearInterval(timer); window.removeEventListener("focus", reload); };
  }, [refresh]);

  async function act(action: string, payload: Record<string, string>, download = false) {
    setPending(true); setMessage("");
    try {
      const response = await fetch("/api/game/social", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, payload }) });
      const result = await response.json();
      if (response.status === 401) router.refresh();
      if (!response.ok) throw new Error(result.error ?? uiCopy.portal.error2);
      if (download) {
        const url = URL.createObjectURL(new Blob([JSON.stringify(result, null, 2)], { type: "application/json" }));
        const anchor = document.createElement("a");
        anchor.href = url; anchor.download = `dotg-${result.mode}.tsb-session.json`;
        document.body.appendChild(anchor); anchor.click(); anchor.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        setMessage(result.mode === "join" ? uiCopy.portal.message : uiCopy.portal.message2);
      } else {
        const feedback: Record<string, string> = { save_profile: uiCopy.portal.feedbackSaveProfile, accept_friend: uiCopy.portal.feedbackAcceptFriend, remove_friend: uiCopy.portal.feedbackRemoveFriend, block_user: uiCopy.portal.feedbackBlockUser, unblock_user: uiCopy.portal.feedbackUnblockUser };
        const friendFeedback: Record<string, string> = { sent: uiCopy.portal.friendFeedbackSent, accepted: uiCopy.portal.friendFeedbackAccepted, incoming: uiCopy.portal.friendFeedbackIncoming, outgoing: uiCopy.portal.friendFeedbackOutgoing };
        setMessage(action === "request_friend" ? friendFeedback[result.friend_status] ?? uiCopy.portal.message3 : feedback[action] ?? uiCopy.portal.message4);
      }
      await refresh();
      return true;
    } catch (error) { setMessage(error instanceof Error ? error.message : uiCopy.portal.message5); return false; }
    finally { setPending(false); }
  }
  async function signOut() {
    setPending(true);
    try {
      const { error } = await createBrowserSupabaseClient().auth.signOut({ scope: "local" });
      if (error) throw error;
      setData(null); router.replace("/login"); router.refresh();
    } catch { setMessage(uiCopy.portal.message6); }
    finally { setPending(false); }
  }
  async function changePhoto(file: File | null): Promise<boolean> {
    setPending(true); setMessage("");
    try {
      const body = new FormData();
      if (file) body.set("photo", file);
      const response = await fetch("/api/game/avatar", { method: file ? "POST" : "DELETE", ...(file ? { body } : {}) });
      const result = await response.json();
      if (response.status === 401) router.refresh();
      if (!response.ok) throw new Error(result.error ?? uiCopy.portal.error3);
      await refresh();
      setMessage(result.cleanup_pending ? uiCopy.portal.message7 : file ? uiCopy.portal.message8 : uiCopy.portal.message9);
      return true;
    } catch (error) { setMessage(error instanceof Error ? error.message : uiCopy.portal.message10); return false; }
    finally { setPending(false); }
  }
  return <>
    <div className={styles.toolbar}><span className={styles.muted}>{email}</span><div className={styles.actions}><Link href="/play/password">{uiCopy.portal.link}</Link><button className={styles.secondary} disabled={pending} onClick={() => void signOut()}>{uiCopy.portal.button}</button></div></div>
    <div role="status" aria-live="polite">{message && <p className={styles.notice}>{message}</p>}</div>
    {!data ? <section className={styles.card}><p>{uiCopy.portal.description}</p><button className={styles.secondary} onClick={() => void refresh().catch(error => setMessage(error.message))}>{uiCopy.portal.button2}</button></section> : <div className={view === "all" ? styles.grid : styles.singleColumn}>
      {(view !== "friends" || !data.profile) && <aside className={styles.stack}>
        <ProfileSettings key={data.profile?.id ?? "new"} profile={data.profile} pending={pending} save={payload => act("save_profile", payload)} changePhoto={changePhoto} />
      </aside>}
      {view !== "profile" && <div className={styles.stack}>
        {!data.profile ? <section className={styles.card}><h2>{uiCopy.portal.heading}</h2><p>{uiCopy.portal.description2}</p></section> : <>
          <FriendsPanel data={data} pending={pending} act={act} />
          {view === "all" && <>
          <section className={styles.card}><h2>{uiCopy.portal.heading2}</h2><p>{uiCopy.portal.description3}</p>{data.invites.length === 0 && <p className={styles.empty}>{uiCopy.portal.description4}</p>}<div className={styles.list}>{data.invites.map(invite => <div className={styles.item} key={invite.id}><strong>{invite.title}</strong><p className={styles.muted}>{invite.host_name}{uiCopy.portal.description5}{new Date(invite.expires_at).toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" })}{uiCopy.portal.description6}</p><div className={styles.actions}>{invite.status === "pending" ? <button disabled={pending} onClick={() => void act("accept_invite", { id: invite.id })}>{uiCopy.portal.button3}</button> : <button disabled={pending} onClick={() => void act("join_bundle", { id: invite.id }, true)}>{uiCopy.portal.button4}</button>}<button className={styles.secondary} disabled={pending} onClick={() => void act("decline_invite", { id: invite.id })}>{uiCopy.portal.button5}</button></div></div>)}</div></section>
          <section className={styles.card}><h2>{uiCopy.portal.heading3}</h2><p className={styles.notice}>{uiCopy.portal.description7}</p>
            {data.rooms.length ? data.rooms.map(room => <div className={styles.item} key={room.id}><strong>{room.title}</strong><p className={styles.muted}>{room.endpoint}{uiCopy.portal.description8}</p><div className={styles.actions}><button disabled={pending} onClick={() => void act("host_bundle", { session_id: room.id }, true)}>{uiCopy.portal.button6}</button><button className={styles.secondary} disabled={pending} onClick={() => void act("close_room", { session_id: room.id })}>{uiCopy.portal.button7}</button></div><p className={styles.muted}>{uiCopy.portal.description9}</p></div>) : <form className={styles.form} action={async form => { await act("create_room", values(form)); }}><label>{uiCopy.portal.label}<input name="title" required maxLength={60} placeholder={uiCopy.portal.titlePlaceholder} /></label><label>{uiCopy.portal.label2}<input name="endpoint" required maxLength={260} placeholder={uiCopy.portal.endpointPlaceholder} /></label><button disabled={pending}>{uiCopy.portal.button8}</button></form>}
            <p className={styles.muted}>{uiCopy.portal.description10}</p>
          </section>
          </>}
        </>}
      </div>}
    </div>}
  </>;
}
