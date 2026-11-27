"use client";

import { gameSocialCopy as uiCopy } from "../../content/copy/game-social.ts";
import { formatCopy } from "../../content/copy/format.ts";

import { useState } from "react";
import type { PlayerSearchResult, Relationship, SocialDashboard } from "./types";
import { PlayerAvatar } from "./avatar-image";
import styles from "./portal.module.css";

export type SocialAction = (action: string, payload: Record<string, string>, download?: boolean) => Promise<boolean>;

export function FriendsPanel({ data, pending, act }: { data: SocialDashboard; pending: boolean; act: SocialAction }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PlayerSearchResult[] | null>(null);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState("");
  const friends = data.relationships.filter(item => item.status === "accepted");
  const incoming = data.relationships.filter(item => item.status === "pending" && item.incoming);
  const outgoing = data.relationships.filter(item => item.status === "pending" && !item.incoming);
  async function search() {
    setSearching(true); setError(""); setResults(null);
    try {
      const response = await fetch("/api/game/social", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "search_players", payload: { query: query.trim() } }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? uiCopy.friendsPanel.error);
      setResults(result);
    } catch (error) { setError(error instanceof Error ? error.message : uiCopy.friendsPanel.error2); }
    finally { setSearching(false); }
  }
  function person(item: PlayerSearchResult | Relationship) {
    return <div className={styles.identity}><PlayerAvatar name={item.display_name} color={item.avatar} path={item.avatar_path} /><div><strong>{item.display_name}</strong><small>@{item.handle}</small></div></div>;
  }
  function requestList(items: Relationship[], received: boolean) {
    return <><h3>{received ? uiCopy.friendsPanel.text : uiCopy.friendsPanel.text2} <span className={styles.muted}>{items.length}</span></h3>{!items.length && <p className={styles.empty}>{received ? uiCopy.friendsPanel.text3 : uiCopy.friendsPanel.text4}</p>}<div className={styles.list}>{items.map(item => <div className={styles.item} key={item.id}>{person(item)}<div className={styles.actions}>{received ? <button disabled={pending} onClick={() => void act("accept_friend", { id: item.id })}>{uiCopy.friendsPanel.button}</button> : <span className={styles.muted}>{uiCopy.friendsPanel.label}</span>}<button className={styles.secondary} disabled={pending} onClick={() => void act("remove_friend", { id: item.id })}>{received ? uiCopy.friendsPanel.text5 : uiCopy.friendsPanel.text6}</button></div></div>)}</div></>;
  }
  return <>
    <section className={styles.card} id="friends"><h2>{uiCopy.friendsPanel.heading}</h2><p>{uiCopy.friendsPanel.description}</p>
      <form className={styles.row} onSubmit={event => { event.preventDefault(); void search(); }}><label>{uiCopy.friendsPanel.label2}<input value={query} onChange={event => setQuery(event.target.value)} required minLength={2} maxLength={32} placeholder={uiCopy.friendsPanel.placeholder} autoCapitalize="none" /></label><button disabled={pending || searching}>{searching ? uiCopy.friendsPanel.text7 : uiCopy.friendsPanel.text8}</button></form>
      <div role="status" aria-live="polite">{error || (results?.length === 0 ? uiCopy.friendsPanel.text9 : results ? formatCopy(uiCopy.friendsPanel.text10, { resultsLength: results.length }) : "")}</div>
      <div className={styles.list}>{results?.filter(item => !data.blocks.some(block => block.user_id === item.id)).map(item => {
        const relationship = data.relationships.find(friend => friend.user_id === item.id);
        return <div key={item.id} className={styles.item}>{person(item)}{item.bio && <p className={styles.muted}>{item.bio}</p>}<div className={styles.actions}>{relationship ? <span className={styles.muted}>{relationship.status === "accepted" ? uiCopy.friendsPanel.text11 : relationship.incoming ? uiCopy.friendsPanel.text12 : uiCopy.friendsPanel.text13}</span> : <button disabled={pending} onClick={() => void act("request_friend", { handle: item.handle })}>{uiCopy.friendsPanel.button2}</button>}</div></div>;
      })}</div>
    </section>
    <section className={styles.card}><h2>{uiCopy.friendsPanel.heading2}</h2>{requestList(incoming, true)}{requestList(outgoing, false)}</section>
    <section className={styles.card}><h2>{uiCopy.friendsPanel.heading3}<span className={styles.muted}>{friends.length}</span></h2>{!friends.length && <p className={styles.empty}>{uiCopy.friendsPanel.description2}</p>}<div className={styles.list}>{friends.map(item => <div className={styles.item} key={item.id}>{person(item)}{item.bio && <p className={styles.muted}>{item.bio}</p>}<div className={styles.actions}>{data.rooms[0] && <button disabled={pending} onClick={() => void act("invite_friend", { session_id: data.rooms[0].id, user_id: item.user_id })}>{uiCopy.friendsPanel.button3}</button>}<button className={styles.secondary} disabled={pending} onClick={() => void act("remove_friend", { id: item.id })}>{uiCopy.friendsPanel.button4}</button><button className={styles.secondary} disabled={pending} onClick={() => void act("block_user", { handle: item.handle })}>{uiCopy.friendsPanel.button5}</button></div></div>)}</div></section>
    <section className={styles.card}><h2>{uiCopy.friendsPanel.heading4}</h2><form className={styles.row} onSubmit={event => { event.preventDefault(); const form = new FormData(event.currentTarget); void act("block_user", { handle: String(form.get("handle") ?? "") }); }}><label>{uiCopy.friendsPanel.label3}<input name="handle" required minLength={3} maxLength={24} autoCapitalize="none" placeholder={uiCopy.friendsPanel.handlePlaceholder} /></label><button className={styles.secondary} disabled={pending}>{uiCopy.friendsPanel.button6}</button></form>{!data.blocks.length && <p className={styles.empty}>{uiCopy.friendsPanel.description3}</p>}<div className={styles.list}>{data.blocks.map(item => <div className={styles.item} key={item.user_id}><span>{item.display_name} · @{item.handle}</span><button className={styles.secondary} disabled={pending} onClick={() => void act("unblock_user", { user_id: item.user_id })}>{uiCopy.friendsPanel.button7}</button></div>)}</div></section>
  </>;
}
