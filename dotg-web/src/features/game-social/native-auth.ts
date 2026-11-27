import { gameSocialCopy as uiCopy } from "../../content/copy/game-social.ts";
export type NativeAuthRequest =
  | { action: "login"; email: string; password: string }
  | { action: "refresh"; refresh_token: string }
  | { action: "logout"; access_token: string; refresh_token: string; device_token: string };

export function validateNativeAuth(value: unknown): NativeAuthRequest {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error(uiCopy.nativeAuth.error);
  const input = value as Record<string, unknown>;
  if (input.action === "login") {
    const email = typeof input.email === "string" ? input.email.trim() : "";
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error(uiCopy.nativeAuth.error2);
    if (typeof input.password !== "string" || input.password.length < 1 || input.password.length > 128) throw new Error(uiCopy.nativeAuth.error3);
    // Passwords are not trimmed, normalized, logged or persisted.
    return { action: "login", email, password: input.password };
  }
  const token = (name: string, maximum: number) => {
    const value = input[name];
    if (typeof value !== "string" || !value.length || value.length > maximum || /\s/.test(value)) throw new Error(uiCopy.nativeAuth.error4);
    return value;
  };
  if (input.action === "refresh") return { action: "refresh", refresh_token: token("refresh_token", 2048) };
  if (input.action === "logout") {
    const device = token("device_token", 64);
    if (!/^[a-f0-9]{64}$/.test(device)) throw new Error(uiCopy.nativeAuth.error5);
    return { action: "logout", access_token: token("access_token", 8192), refresh_token: token("refresh_token", 2048), device_token: device };
  }
  throw new Error(uiCopy.nativeAuth.error6);
}
