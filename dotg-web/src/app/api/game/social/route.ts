import { gameApiCopy as uiCopy } from "../../../../content/copy/game-api.ts";
import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { validateSocialRequest } from "@/features/game-social/validation";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store", "Vary": "Cookie", "X-Content-Type-Options": "nosniff" };
const reply = (data: unknown, status = 200) => NextResponse.json(data, { status, headers });

async function execute(action: string, payload: Record<string, string>) {
  if (!isSupabaseConfigured()) return reply({ error: uiCopy.social.error }, 503);
  const db = await createServerSupabaseClient();
  const { data: identity, error: authError } = await db.auth.getUser();
  if (authError || !identity.user) return reply({ error: uiCopy.social.error2 }, 401);
  const { data, error } = await db.rpc("game_social", { action, payload });
  if (error) {
    if (error.code === "23505") return reply({ error: uiCopy.social.error3 }, 409);
    if (error.code === "P0001") return reply({ error: error.message }, 400);
    if (["23514", "23502", "22P02"].includes(error.code)) return reply({ error: uiCopy.social.error4 }, 400);
    return reply({ error: uiCopy.social.error5 }, 503);
  }
  return reply(data);
}

async function safelyExecute(action: string, payload: Record<string, string>) {
  try { return await execute(action, payload); }
  catch { return reply({ error: uiCopy.social.error6 }, 503); }
}

export async function GET() { return safelyExecute("dashboard", {}); }

export async function POST(request: Request) {
  // Cookie-authenticated mutations are same-origin only; no wildcard CORS.
  if (request.headers.get("origin") !== new URL(request.url).origin) return reply({ error: uiCopy.social.error7 }, 403);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply({ error: uiCopy.social.error8 }, 415);
  const body = await request.text();
  if (new TextEncoder().encode(body).length > 4096) return reply({ error: uiCopy.social.error9 }, 413);
  try {
    const { action, payload } = validateSocialRequest(JSON.parse(body));
    return await safelyExecute(action, payload);
  } catch (error) {
    return reply({ error: error instanceof SyntaxError ? uiCopy.social.error10 : error instanceof Error ? error.message : uiCopy.social.error11 }, 400);
  }
}
