"use client";

import { gameSocialCopy as uiCopy } from "../../content/copy/game-social.ts";

import { useEffect, useRef, useState } from "react";
import type { PlayerProfile } from "./types";
import { PlayerAvatar } from "./avatar-image";
import { avatarFileError } from "./avatar";
import styles from "./portal.module.css";

export function ProfileSettings({ profile, pending, save, changePhoto }: {
  profile: PlayerProfile | null; pending: boolean;
  save: (values: Record<string, string>) => Promise<boolean>;
  changePhoto: (file: File | null) => Promise<boolean>;
}) {
  const [values, setValues] = useState({ handle: profile?.handle ?? "", real_name: profile?.real_name ?? "", display_name: profile?.display_name ?? "", bio: profile?.bio ?? "", avatar: profile?.avatar ?? "coral" });
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);
  function selectPhoto(next?: File) {
    setError("");
    if (!next) { setFile(null); setPreview(""); return; }
    const issue = avatarFileError(next);
    if (issue) { setError(issue); setFile(null); setPreview(""); if (fileInput.current) fileInput.current.value = ""; return; }
    setFile(next); setPreview(URL.createObjectURL(next));
  }
  async function submitPhoto(remove: boolean) {
    if (await changePhoto(remove ? null : file)) {
      setFile(null); setPreview("");
      if (fileInput.current) fileInput.current.value = "";
    }
  }
  return <section className={styles.card} id="profile">
    <h2>{profile ? uiCopy.profileSettings.text : uiCopy.profileSettings.text2}</h2>
    <div className={styles.profilePreview}><PlayerAvatar name={values.display_name} color={values.avatar} path={profile?.avatar_path} preview={preview} large /><div><strong>{values.display_name || uiCopy.profileSettings.text3}</strong><small className={styles.muted}>{values.handle ? `@${values.handle}` : uiCopy.profileSettings.text4}</small></div></div>
    {profile ? <form className={styles.photoForm} onSubmit={event => { event.preventDefault(); if (file) void submitPhoto(false); }}>
      <label>{uiCopy.profileSettings.label}<input ref={fileInput} type="file" accept="image/jpeg,image/png,image/webp" disabled={pending} onChange={event => selectPhoto(event.target.files?.[0])} /><small className={styles.muted}>{uiCopy.profileSettings.hint}</small></label>
      <div className={styles.actions}><button disabled={pending || !file}>{pending ? uiCopy.profileSettings.text5 : uiCopy.profileSettings.text6}</button>{file && <button type="button" className={styles.secondary} disabled={pending} onClick={() => { selectPhoto(); if (fileInput.current) fileInput.current.value = ""; }}>{uiCopy.profileSettings.button}</button>}{profile.avatar_path && <button type="button" className={styles.secondary} disabled={pending} onClick={() => void submitPhoto(true)}>{uiCopy.profileSettings.button2}</button>}</div>
      {error && <p role="alert">{error}</p>}
    </form> : <p className={styles.muted}>{uiCopy.profileSettings.description}</p>}
    <form className={styles.form} aria-busy={pending} onSubmit={event => { event.preventDefault(); void save(values); }}>
      <label>{uiCopy.profileSettings.label2}<input name="real_name" autoComplete="name" value={values.real_name} onChange={event => setValues({ ...values, real_name: event.target.value })} required maxLength={50} /><small className={styles.muted}>{uiCopy.profileSettings.hint2}</small></label>
      <label>{uiCopy.profileSettings.label3}<input name="display_name" autoComplete="nickname" value={values.display_name} onChange={event => setValues({ ...values, display_name: event.target.value })} required maxLength={32} placeholder={uiCopy.profileSettings.displayNamePlaceholder} /></label>
      <label>{uiCopy.profileSettings.label4}<input name="handle" value={values.handle} onChange={event => setValues({ ...values, handle: event.target.value.toLowerCase() })} required pattern="[a-z0-9_]{3,24}" minLength={3} maxLength={24} autoCapitalize="none" spellCheck={false} placeholder={uiCopy.profileSettings.handlePlaceholder} /><small className={styles.muted}>{uiCopy.profileSettings.hint3}</small></label>
      <label>{uiCopy.profileSettings.label5}<textarea name="bio" value={values.bio} onChange={event => setValues({ ...values, bio: event.target.value })} maxLength={240} placeholder={uiCopy.profileSettings.bioPlaceholder} /></label>
      <label>{uiCopy.profileSettings.label6}<select name="avatar" value={values.avatar} onChange={event => setValues({ ...values, avatar: event.target.value })}><option value="coral">{uiCopy.profileSettings.option}</option><option value="mint">{uiCopy.profileSettings.option2}</option><option value="blue">{uiCopy.profileSettings.option3}</option><option value="violet">{uiCopy.profileSettings.option4}</option></select></label>
      <button disabled={pending}>{pending ? uiCopy.profileSettings.text7 : uiCopy.profileSettings.text8}</button>
    </form>
  </section>;
}
