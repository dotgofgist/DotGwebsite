import { gameSocialCopy as uiCopy } from "../../content/copy/game-social.ts";
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const handle = /^[a-z0-9_]{3,24}$/;
const fields: Record<string, readonly string[]> = {
  save_profile: ["handle", "real_name", "display_name", "bio", "avatar"],
  search_players: ["query"],
  request_friend: ["handle"], block_user: ["handle"], unblock_user: ["user_id"],
  accept_friend: ["id"], remove_friend: ["id"],
  create_room: ["title", "endpoint"], close_room: ["session_id"],
  invite_friend: ["session_id", "user_id"], host_bundle: ["session_id"],
  accept_invite: ["id"], decline_invite: ["id"], join_bundle: ["id"],
};

export function validateSocialRequest(value: unknown): { action: string; payload: Record<string, string> } {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error(uiCopy.validation.error);
  const { action, payload } = value as Record<string, unknown>;
  if (typeof action !== "string" || !Object.hasOwn(fields, action) || !payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw new Error(uiCopy.validation.error2);
  }
  const result: Record<string, string> = {};
  for (const field of fields[action]) {
    const raw = (payload as Record<string, unknown>)[field];
    if (typeof raw !== "string") throw new Error(uiCopy.validation.error3);
    result[field] = raw.trim();
    if ((field === "id" || field.endsWith("_id")) && !uuid.test(result[field])) throw new Error(uiCopy.validation.error4);
  }
  if ("handle" in result) {
    result.handle = result.handle.toLowerCase();
    if (!handle.test(result.handle)) throw new Error(uiCopy.validation.error5);
  }
  if (action === "save_profile") {
    if (!result.real_name || [...result.real_name].length > 50 || /[\p{Cc}]/u.test(result.real_name)) throw new Error(uiCopy.validation.error6);
    if (!result.display_name || [...result.display_name].length > 32 || /[\p{Cc}]/u.test(result.display_name)) throw new Error(uiCopy.validation.error7);
    if ([...result.bio].length > 240) throw new Error(uiCopy.validation.error8);
    if (!["coral", "mint", "blue", "violet"].includes(result.avatar)) throw new Error(uiCopy.validation.error9);
  }
  if (action === "search_players" && ([...result.query].length < 2 || [...result.query].length > 32 || /[\p{Cc}]/u.test(result.query))) throw new Error(uiCopy.validation.error10);
  if (action === "create_room") {
    if (!result.title || [...result.title].length > 60) throw new Error(uiCopy.validation.error11);
    if (result.endpoint.startsWith("eos:")) {
      const room = /^eos:([0-9a-f]{32}):([0-9a-f]{32})$/i.exec(result.endpoint);
      if (!room || room[1] === "0".repeat(32) || room[2] === "0".repeat(32)) throw new Error(uiCopy.validation.error12);
      result.endpoint = result.endpoint.toLowerCase();
      return { action, payload: result };
    }
    const endpoint = /^([a-zA-Z0-9.-]+|\[[0-9a-fA-F:]+\]):([0-9]{1,5})$/.exec(result.endpoint);
    if (!endpoint || result.endpoint.length > 260 || Number(endpoint[2]) < 1 || Number(endpoint[2]) > 65535) throw new Error(uiCopy.validation.error13);
    if (["0.0.0.0", "[::]"].includes(endpoint[1])) throw new Error(uiCopy.validation.error14);
  }
  return { action, payload: result };
}

export function validateOrganizationName(value: unknown): string {
  if (value == null) return "";
  if (typeof value !== "string") throw new Error(uiCopy.validation.error15);
  const name = value.trim();
  if ([...name].length > 100 || /[\p{Cc}]/u.test(name)) throw new Error(uiCopy.validation.error16);
  return name;
}

export function safePlayerReturnPath(value: string | null): string {
  // Allow only the exact game callback shape, never arbitrary URLs or query keys.
  if (value && /^\/play\?connect=[A-F0-9]{8}$/.test(value)) return value;
  return ["/play/password", "/account", "/friends"].includes(value ?? "") ? value! : "/play";
}
