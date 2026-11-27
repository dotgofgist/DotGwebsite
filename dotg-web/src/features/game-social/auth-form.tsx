"use client";

import { gameSocialCopy as uiCopy } from "../../content/copy/game-social.ts";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { safePlayerReturnPath, validateOrganizationName, validateSocialRequest } from "./validation";
import styles from "./portal.module.css";

export function PlayerAuthForm({ passwordOnly = false, initialMode = "login", returnTo = "/play", standalone = false }: { passwordOnly?: boolean; initialMode?: "login" | "signup"; returnTo?: string; standalone?: boolean }) {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup" | "reset">(initialMode);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  const destination = safePlayerReturnPath(returnTo);
  function complete() { router.replace(destination); router.refresh(); }
  function changeMode(nextMode: "login" | "signup" | "reset") {
    if (standalone && nextMode !== "reset" && nextMode !== initialMode) {
      router.push(`/${nextMode}?next=${encodeURIComponent(destination)}`);
    } else { setMode(nextMode); setMessage(""); setFailed(false); }
  }
  async function submit(form: FormData) {
    setPending(true); setMessage(""); setFailed(false);
    try {
      const db = createBrowserSupabaseClient();
      const email = String(form.get("email") ?? "").trim();
      const password = String(form.get("password") ?? "");
      if ((passwordOnly || mode === "signup") && password !== form.get("password_confirm")) throw new Error(uiCopy.authForm.error);
      if (passwordOnly) {
        const { error } = await db.auth.updateUser({ password });
        if (error) throw new Error(uiCopy.authForm.error2);
        router.replace("/play"); router.refresh(); return;
      }
      if (mode === "reset") {
        const { error } = await db.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/auth/callback?next=/play/password` });
        if (error) throw new Error(uiCopy.authForm.error3);
        setMessage(uiCopy.authForm.message);
      } else if (mode === "signup") {
        const { payload } = validateSocialRequest({ action: "save_profile", payload: { handle: form.get("handle"), real_name: form.get("real_name"), display_name: form.get("display_name"), bio: "", avatar: "coral" } });
        const organizationName = validateOrganizationName(form.get("organization_name"));
        const { data, error } = await db.auth.signUp({ email, password, options: { data: { handle: payload.handle, real_name: payload.real_name, display_name: payload.display_name, organization_name: organizationName }, emailRedirectTo: `${location.origin}/auth/callback?next=${encodeURIComponent(destination)}` } });
        if (error) throw new Error(error.code === "unexpected_failure" ? uiCopy.authForm.error4 : uiCopy.authForm.error5);
        if (data.session) complete();
        else setMessage(uiCopy.authForm.message2);
      } else {
        const { error } = await db.auth.signInWithPassword({ email, password });
        if (error) throw new Error(uiCopy.authForm.error6);
        complete();
      }
    } catch (error) { setFailed(true); setMessage(error instanceof Error ? error.message : uiCopy.authForm.message3); }
    finally { setPending(false); }
  }
  return <section className={styles.card}>
    <h2>{passwordOnly ? uiCopy.authForm.text : mode === "signup" ? uiCopy.authForm.text2 : mode === "reset" ? uiCopy.authForm.text3 : uiCopy.authForm.text4}</h2>
    <p>{uiCopy.authForm.description}</p>
    <form onSubmit={event => { event.preventDefault(); if (!pending) void submit(new FormData(event.currentTarget)); }} className={styles.form} key={passwordOnly ? "password" : mode} aria-busy={pending}>
      {!passwordOnly && mode === "signup" && <>
        <label>{uiCopy.authForm.label}<input name="real_name" autoComplete="name" required maxLength={50} placeholder={uiCopy.authForm.realNamePlaceholder} /><small className={styles.muted}>{uiCopy.authForm.hint}</small></label>
        <label>{uiCopy.authForm.label2}<input name="display_name" autoComplete="nickname" required maxLength={32} placeholder={uiCopy.authForm.displayNamePlaceholder} /></label>
        <label>{uiCopy.authForm.label3}<input name="organization_name" autoComplete="organization" maxLength={100} placeholder={uiCopy.authForm.organizationNamePlaceholder} className={styles.organizationInput} aria-describedby="organization-hint" /><small id="organization-hint" className={styles.muted}>{uiCopy.authForm.hint2}</small></label>
        <label>{uiCopy.authForm.label4}<input name="handle" autoComplete="username" autoCapitalize="none" spellCheck={false} required pattern="[A-Za-z0-9_]{3,24}" minLength={3} maxLength={24} placeholder={uiCopy.authForm.handlePlaceholder} /><small className={styles.muted}>{uiCopy.authForm.hint3}</small></label>
      </>}
      {!passwordOnly && <label>{uiCopy.authForm.label5}<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>}
      {(passwordOnly || mode !== "reset") && <label>{uiCopy.authForm.label6}<input name="password" type="password" autoComplete={passwordOnly || mode === "signup" ? "new-password" : "current-password"} required minLength={passwordOnly || mode === "signup" ? 8 : 1} maxLength={128} /></label>}
      {(passwordOnly || mode === "signup") && <label>{uiCopy.authForm.label7}<input name="password_confirm" type="password" autoComplete="new-password" required minLength={8} maxLength={128} /><small className={styles.muted}>{uiCopy.authForm.hint4}</small></label>}
      <button disabled={pending}>{pending ? uiCopy.authForm.text5 : passwordOnly ? uiCopy.authForm.text6 : mode === "signup" ? uiCopy.authForm.text7 : mode === "reset" ? uiCopy.authForm.text8 : uiCopy.authForm.text9}</button>
    </form>
    <p role={failed ? "alert" : "status"} aria-live="polite">{message}</p>
    {!passwordOnly && <div className={styles.actions}>{([['login',uiCopy.authForm.loginLink],['signup',uiCopy.authForm.signupLink],['reset',uiCopy.authForm.resetLink]] as const).filter(([key]) => key !== mode).map(([key,label]) => <button className={styles.secondary} disabled={pending} key={key} onClick={() => changeMode(key)}>{label}</button>)}</div>}
  </section>;
}
