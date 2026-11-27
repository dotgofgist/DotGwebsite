import { gameApiCopy as uiCopy } from "../../../../content/copy/game-api.ts";
import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { validateRoomRequest } from "@/features/game-social/rooms";
import { PLAYER_AVATAR_BUCKET } from "@/features/game-social/avatar";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store", "Vary": "Cookie", "X-Content-Type-Options": "nosniff" };
const reply = (data: unknown, status = 200) => NextResponse.json(data, { status, headers });
async function execute(action: string, payload: Record<string, string>, browser: boolean) {
  if (!isSupabaseConfigured()) return reply({ error: uiCopy.rooms.error }, 503);
  try {
    const db = await createServerSupabaseClient();
    // Device requests must carry their scoped token. Never fall back to a cookie
    // when an untrusted native request omits its credential.
    if (action === "link_approve" || (action === "join" && !payload.token)) {
      if (!browser) return reply({ error: uiCopy.rooms.error2 }, 401);
      const { data, error } = await db.auth.getUser();
      if (error || !data.user) return reply({ error: uiCopy.rooms.error3 }, 401);
    }
    const { data, error } = await db.rpc("game_rooms", { action, payload });
    if (error) {
      if (error.code === "28000") return reply({ error: error.message }, 401);
      if (error.code === "P0001") return reply({ error: error.message }, 400);
      return reply({ error: uiCopy.rooms.error4 }, 503);
    }
    if (action === "link_status" && data && typeof data === "object" && !Array.isArray(data)) {
      const avatarUrl = data.connected === true && typeof data.avatar_path === "string"
        ? db.storage.from(PLAYER_AVATAR_BUCKET).getPublicUrl(data.avatar_path).data.publicUrl
        : null;
      return reply({ ...data, avatar_url: avatarUrl });
    }
    return reply(data);
  } catch { return reply({ error: uiCopy.rooms.error5 }, 503); }
}
export async function GET() { return execute("list", {}, false); }
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return reply({ error: uiCopy.rooms.error6 }, 403);
  if (!origin && request.headers.has("cookie")) return reply({ error: uiCopy.rooms.error7 }, 403);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply({ error: uiCopy.rooms.error8 }, 415);
  const body = await request.text();
  if (new TextEncoder().encode(body).length > 4096) return reply({ error: uiCopy.rooms.error9 }, 413);
  try {
    const { action, payload } = validateRoomRequest(JSON.parse(body));
    return await execute(action, payload, origin !== null);
  } catch (error) { return reply({ error: error instanceof SyntaxError ? uiCopy.rooms.error10 : error instanceof Error ? error.message : uiCopy.rooms.error11 }, 400); }
}
