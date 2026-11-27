import { gameApiCopy as uiCopy } from "../../../../content/copy/game-api.ts";
import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { PLAYER_AVATAR_BUCKET } from "@/features/game-social/avatar";
import { validateNativeRequest } from "@/features/game-social/native";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
const reply = (value: unknown, status = 200) => NextResponse.json(value, { status, headers });

export async function POST(request: Request) {
  // This endpoint has no browser credentials or CORS; the device token is mandatory.
  if (request.headers.has("cookie") || request.headers.has("origin")) return reply({ error: uiCopy.account.error }, 403);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply({ error: uiCopy.account.error2 }, 415);
  let input;
  try {
    const body = await request.text();
    if (new TextEncoder().encode(body).length > 4096) return reply({ error: uiCopy.account.error3 }, 413);
    input = validateNativeRequest(JSON.parse(body));
  } catch (error) { return reply({ error: error instanceof SyntaxError ? uiCopy.account.error4 : error instanceof Error ? error.message : uiCopy.account.error5 }, 400); }
  if (!isSupabaseConfigured()) return reply({ error: uiCopy.account.error6 }, 503);
  try {
    const db = await createServerSupabaseClient();
    const { data, error } = await db.rpc("game_native_social", input);
    if (error) {
      if (error.code === "28000") return reply({ error: uiCopy.account.error7 }, 401);
      if (error.code === "23505") return reply({ error: uiCopy.account.error8 }, 409);
      if (error.code === "P0001") return reply({ error: error.message }, 400);
      if (["23514", "23502", "22P02"].includes(error.code)) return reply({ error: uiCopy.account.error9 }, 400);
      return reply({ error: uiCopy.account.error10 }, 503);
    }
    if (input.action === "dashboard" && data && typeof data === "object" && !Array.isArray(data)) {
      const profile = data.profile;
      if (profile && typeof profile === "object" && !Array.isArray(profile)) {
        profile.avatar_url = typeof profile.avatar_path === "string" ? db.storage.from(PLAYER_AVATAR_BUCKET).getPublicUrl(profile.avatar_path).data.publicUrl : null;
      }
    }
    return reply(data);
  } catch { return reply({ error: uiCopy.account.error11 }, 503); }
}
