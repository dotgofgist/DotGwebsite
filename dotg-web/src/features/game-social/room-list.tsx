"use client";

import { gameSocialCopy as uiCopy } from "../../content/copy/game-social.ts";

import { useCallback, useEffect, useState } from "react";
import type { ListedRoom } from "./rooms";
import styles from "./portal.module.css";

export function RoomList({ signedIn, connectionCode = "" }: { signedIn: boolean; connectionCode?: string }) {
  const [rooms, setRooms] = useState<ListedRoom[]>([]);
  const [loading, setLoading] = useState(true);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const refresh = useCallback((signal?: AbortSignal) => {
    return fetch("/api/game/rooms", { cache: "no-store", signal }).then(async response => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      return data;
    }).then(data => {
      if (signal?.aborted) return;
      setRooms(data.rooms); setError("");
    }).catch(e => { if (!signal?.aborted) { setRooms([]); setError(e instanceof Error ? e.message : uiCopy.roomList.error); } })
      .finally(() => { if (!signal?.aborted) setLoading(false); });
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    void refresh(controller.signal);
    const timer = setInterval(() => { if (!document.hidden) void refresh(controller.signal); }, 15000);
    return () => { controller.abort(); clearInterval(timer); };
  }, [refresh]);
  async function act(action: string, code: string) {
    setPending(true); setMessage("");
    try {
      const response = await fetch("/api/game/rooms", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, payload: { code } }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      if (action === "join") {
        const url = URL.createObjectURL(new Blob([JSON.stringify(data.session, null, 2)], { type: "application/json" }));
        const link = document.createElement("a"); link.href = url; link.download = "dotg-join.tsb-session.json"; link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        setMessage(uiCopy.roomList.message);
      } else setMessage(uiCopy.roomList.message2);
    } catch (e) { setMessage(e instanceof Error ? e.message : uiCopy.roomList.message3); }
    finally { setPending(false); }
  }
  return <section className={`${styles.card} ${styles.roomDirectory}`} id="rooms">
    <div className={styles.toolbar}><div><h2>{uiCopy.roomList.heading}</h2><p className={styles.muted}>{uiCopy.roomList.description}</p></div><button className={styles.secondary} disabled={pending} onClick={() => void refresh()}>{uiCopy.roomList.button}</button></div>
    {signedIn ? <details open={Boolean(connectionCode)}><summary>{uiCopy.roomList.summary}</summary><p className={styles.muted}>{uiCopy.roomList.description2}</p><form className={styles.row} action={data => act("link_approve", String(data.get("code")))}><label>{uiCopy.roomList.label}<input name="code" defaultValue={connectionCode} required maxLength={9} pattern="[a-fA-F0-9-]{8,9}" placeholder={uiCopy.roomList.codePlaceholder} autoComplete="off" /></label><button disabled={pending}>{uiCopy.roomList.button2}</button></form></details> : <p className={styles.notice}>{uiCopy.roomList.description3}</p>}
    <div role="status" aria-live="polite">{message && <p className={styles.notice}>{message}</p>}</div>
    {error ? <p role="alert" className={styles.notice}>{error}</p> : loading ? <p className={styles.empty}>{uiCopy.roomList.description4}</p> : rooms.length === 0 ? <p className={styles.empty}>{uiCopy.roomList.description5}</p> : <div className={styles.roomTableWrap}><table className={styles.roomTable}><caption className={styles.muted}>{uiCopy.roomList.caption}{rooms.length}{uiCopy.roomList.caption2}</caption><thead><tr><th scope="col">{uiCopy.roomList.column}</th><th scope="col">{uiCopy.roomList.column2}</th><th scope="col">{uiCopy.roomList.column3}</th><th scope="col">{uiCopy.roomList.column4}</th><th scope="col">{uiCopy.roomList.column5}</th><th scope="col">{uiCopy.roomList.column6}</th></tr></thead><tbody>{rooms.map(room => <tr key={room.code}><td><strong>{room.title}</strong><small>{room.host_name}</small></td><td>{room.map_id === "elf-city" ? uiCopy.roomList.text : uiCopy.roomList.text2}</td><td>{room.players}/{room.capacity}</td><td>{room.state === "waiting" ? uiCopy.roomList.text3 : room.state === "playing" ? uiCopy.roomList.text4 : uiCopy.roomList.text5}</td><td><code>{room.code}</code></td><td><button disabled={!signedIn || pending || room.players >= room.capacity} onClick={() => void act("join", room.code)}>{room.players >= room.capacity ? uiCopy.roomList.text6 : uiCopy.roomList.text7}</button></td></tr>)}</tbody></table></div>}
    {signedIn && <form className={styles.row} action={data => act("join", String(data.get("code")))}><label>{uiCopy.roomList.label2}<input name="code" required maxLength={9} placeholder={uiCopy.roomList.codePlaceholder2} autoComplete="off" /></label><button disabled={pending}>{uiCopy.roomList.button3}</button></form>}
  </section>;
}
