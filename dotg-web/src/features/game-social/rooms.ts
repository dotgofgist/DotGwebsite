import { gameSocialCopy as uiCopy } from "../../content/copy/game-social.ts";
export type ListedRoom = {
  code: string; title: string; host_name: string; map_id: "fairy-kingdom-castle" | "elf-city";
  players: number; capacity: number; state: "waiting" | "playing" | "finished"; created_at: string;
};
const fields: Record<string, string[]> = {
  link_begin: [], link_status: ["token"], link_approve: ["code"],
  create: ["token", "title", "endpoint", "map_id"],
  heartbeat: ["token", "code", "map_id", "players", "state"], close: ["token", "code"], join: ["code"],
};
export function validateRoomRequest(input: unknown) {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error(uiCopy.rooms.error);
  const { action, payload } = input as Record<string, unknown>;
  if (typeof action !== "string" || !Object.hasOwn(fields, action) || !payload || typeof payload !== "object" || Array.isArray(payload)) throw new Error(uiCopy.rooms.error2);
  const value = payload as Record<string, unknown>;
  const result: Record<string, string> = {};
  for (const key of [...fields[action], ...(action === "join" && value.token !== undefined ? ["token"] : [])]) {
    if (typeof value[key] !== "string") throw new Error(uiCopy.rooms.error3);
    result[key] = value[key].trim();
  }
  if (result.token !== undefined && !/^[a-f0-9]{64}$/.test(result.token)) throw new Error(uiCopy.rooms.error4);
  if (result.code !== undefined) {
    result.code = result.code.replace(/[-\s]/g, "").toUpperCase();
    if (!/^[A-F0-9]{8}$/.test(result.code)) throw new Error(uiCopy.rooms.error5);
  }
  if (result.title !== undefined && (!result.title || [...result.title].length > 60 || /[\p{Cc}]/u.test(result.title))) throw new Error(uiCopy.rooms.error6);
  if (result.endpoint !== undefined) {
    if (result.endpoint.startsWith("eos:")) {
      const code = /^eos:([0-9a-f]{32}):([0-9a-f]{32})$/i.exec(result.endpoint);
      if (!code || code[1] === "0".repeat(32) || code[2] === "0".repeat(32)) throw new Error(uiCopy.rooms.error7);
      result.endpoint = result.endpoint.toLowerCase();
    } else {
    const match = /^([a-zA-Z0-9.-]+|\[[0-9a-fA-F:]+\]):([0-9]{1,5})$/.exec(result.endpoint);
    if (!match || result.endpoint.length > 260 || ["0.0.0.0", "[::]"].includes(match[1]) || +match[2] < 1 || +match[2] > 65535) throw new Error(uiCopy.rooms.error8);
    }
  }
  if (result.map_id !== undefined && !["fairy-kingdom-castle", "elf-city"].includes(result.map_id)) throw new Error(uiCopy.rooms.error9);
  if (result.players !== undefined && !/^([1-9]|1[0-2])$/.test(result.players)) throw new Error(uiCopy.rooms.error10);
  if (result.state !== undefined && !["waiting", "playing", "finished"].includes(result.state)) throw new Error(uiCopy.rooms.error11);
  return { action, payload: result };
}
