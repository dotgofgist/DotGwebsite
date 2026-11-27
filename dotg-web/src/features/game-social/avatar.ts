import { gameSocialCopy as uiCopy } from "../../content/copy/game-social.ts";
export const PLAYER_AVATAR_BUCKET = "player-avatars";
export const MAX_AVATAR_BYTES = 2 * 1024 * 1024;
export const AVATAR_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function avatarFileError(file: File): string | null {
  if (!file.size || file.size > MAX_AVATAR_BYTES) return uiCopy.avatar.text;
  if (!AVATAR_MIME_TYPES.includes(file.type)) return uiCopy.avatar.text2;
  return null;
}
