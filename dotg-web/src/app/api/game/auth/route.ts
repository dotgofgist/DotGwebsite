import { gameApiCopy as uiCopy } from "../../../../content/copy/game-api.ts";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { PLAYER_AVATAR_BUCKET } from "@/features/game-social/avatar";
import { nativeClient, nativeReply as reply, nativeRequestAllowed, readNativeBody } from "@/features/game-social/native-http";
import { validateNativeAuth } from "@/features/game-social/native-auth";

export const dynamic = "force-dynamic";
export async function POST(request: Request) {
  if (!nativeRequestAllowed(request)) return reply({ error: uiCopy.auth.error }, 403);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply({ error: uiCopy.auth.error2 }, 415);
  let input;
  try { input = validateNativeAuth(JSON.parse(new TextDecoder().decode(await readNativeBody(request, 16384)))); }
  catch { return reply({ error: uiCopy.auth.error3 }, 400); }
  if (!isSupabaseConfigured()) return reply({ error: uiCopy.auth.error4 }, 503);
  try {
    const db = nativeClient();
    if (input.action === "logout") {
      const { error } = await db.rpc("game_native_logout", { token: input.device_token });
      if (error) return reply({ error: uiCopy.auth.error5 }, 503);
      const session = await db.auth.setSession({ access_token: input.access_token, refresh_token: input.refresh_token });
      if (!session.error) await db.auth.signOut({ scope: "local" });
      return reply({ ok: true });
    }
    const { data, error } = input.action === "login"
      ? await db.auth.signInWithPassword({ email: input.email, password: input.password })
      : await db.auth.refreshSession({ refresh_token: input.refresh_token });
    if (error || !data.session) return reply({ error: error?.status === 429 ? uiCopy.auth.error6 : uiCopy.auth.error7 }, error?.status === 429 ? 429 : 401);
    const { data: assurance, error: assuranceError } = await db.auth.mfa.getAuthenticatorAssuranceLevel();
    if (assuranceError || (assurance?.nextLevel === "aal2" && assurance.currentLevel !== "aal2")) {
      await db.auth.signOut({ scope: "local" });
      return reply({ error: uiCopy.auth.error8 }, 403);
    }
    const session = { access_token: data.session.access_token, refresh_token: data.session.refresh_token, expires_in: data.session.expires_in };
    if (input.action === "refresh") return reply(session);
    const { data: linked, error: linkError } = await db.rpc("game_native_login");
    if (linkError || !linked || typeof linked !== "object" || Array.isArray(linked)) {
      await db.auth.signOut({ scope: "local" });
      return reply({ error: uiCopy.auth.error9 }, 503);
    }
    const profile = linked.profile;
    if (profile && typeof profile === "object" && !Array.isArray(profile)) {
      profile.avatar_url = typeof profile.avatar_path === "string" ? db.storage.from(PLAYER_AVATAR_BUCKET).getPublicUrl(profile.avatar_path).data.publicUrl : null;
    }
    return reply({ ...session, ...linked });
  } catch { return reply({ error: uiCopy.auth.error10 }, 503); }
}
