"use server";

import { authCopy as uiCopy } from "../../content/copy/auth.ts";

import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getSafeAdminReturnPath } from "./redirects";
import { isContentManagerRole, type LoginActionState } from "./types";
import { validateLoginForm } from "./validation";

const authMismatchMessage = uiCopy.actions.authMismatchMessage;

export async function loginAction(
  _previousState: LoginActionState,
  formData: FormData,
): Promise<LoginActionState> {
  if (!isSupabaseConfigured()) {
    return {
      status: "error",
      message: uiCopy.actions.message,
    };
  }

  const validation = validateLoginForm(formData);

  if (!validation.ok) {
    return validation.state;
  }

  const { email, password, next } = validation.credentials;
  const redirectPath = getSafeAdminReturnPath(next);
  const supabase = await createServerSupabaseClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return {
      status: "error",
      message: authMismatchMessage,
    };
  }

  const user = await supabase.auth.getUser();

  if (user.error || !user.data.user) {
    await supabase.auth.signOut({ scope: "local" });
    return {
      status: "error",
      message: uiCopy.actions.message2,
    };
  }

  const profile = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.data.user.id)
    .maybeSingle();

  if (profile.error) {
    await supabase.auth.signOut({ scope: "local" });
    return {
      status: "error",
      message: uiCopy.actions.message3,
    };
  }

  if (!profile.data || !isContentManagerRole(profile.data.role)) {
    await supabase.auth.signOut({ scope: "local" });
    return {
      status: "error",
      message: uiCopy.actions.message4,
    };
  }

  redirect(redirectPath);
}

export async function logoutAction(): Promise<never> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    await supabase.auth.signOut({ scope: "local" });
  }

  redirect("/admin/login");
}
