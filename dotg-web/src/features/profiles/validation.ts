import { profilesCopy as uiCopy } from "../../content/copy/profiles.ts";
import type { MemberProfile } from "./types";

export type ProfileActionState = { status: "idle" | "error"; message?: string; fieldErrors?: Record<string, string> };
export type ProfileFormValues = Omit<MemberProfile, "updatedAt"> & { id: string; updatedAt?: string };
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f-]{27}$/i;
const read = (data: FormData, key: string) => typeof data.get(key) === "string" ? String(data.get(key)).trim() : "";
const safeUrl = (value: string) => { if (!value) return true; try { const url = new URL(value); return url.protocol === "http:" || url.protocol === "https:"; } catch { return false; } };

export function validateProfileFormData(data: FormData): { ok: true; values: ProfileFormValues } | { ok: false; state: ProfileActionState } {
  const id = read(data, "id"); const updatedAt = read(data, "updatedAt");
  const slug = read(data, "slug").toLowerCase(); const name = read(data, "name");
  const position = read(data, "position"); const summary = read(data, "summary"); const details = read(data, "details");
  const imageUrl = read(data, "imageUrl"); const githubUrl = read(data, "githubUrl"); const websiteUrl = read(data, "websiteUrl");
  const skillMap = new Map<string, string>();
  for (const skill of read(data, "skills").split(",").map((value) => value.trim()).filter(Boolean)) {
    const key = skill.toLowerCase();
    if (!skillMap.has(key)) skillMap.set(key, skill);
  }
  const skills = [...skillMap.values()].slice(0, 20);
  const sortOrder = Number.parseInt(read(data, "sortOrder") || "0", 10); const fieldErrors: Record<string, string> = {};
  if (id && !uuidPattern.test(id)) fieldErrors.id = uiCopy.validation.idError;
  if (id && !updatedAt) fieldErrors.updatedAt = uiCopy.validation.updatedAtError;
  if (!slugPattern.test(slug) || slug.length > 80) fieldErrors.slug = uiCopy.validation.slugError;
  if (!name || name.length > 80) fieldErrors.name = uiCopy.validation.nameError;
  if (!position || position.length > 80) fieldErrors.position = uiCopy.validation.positionError;
  if (!summary || summary.length > 240) fieldErrors.summary = uiCopy.validation.summaryError;
  if (!details || details.length > 5000) fieldErrors.details = uiCopy.validation.detailsError;
  if ([imageUrl, githubUrl, websiteUrl].some((v) => !safeUrl(v))) fieldErrors.urls = uiCopy.validation.urlsError;
  if (!Number.isInteger(sortOrder) || sortOrder < 0) fieldErrors.sortOrder = uiCopy.validation.sortOrderError;
  if (Object.keys(fieldErrors).length) return { ok: false, state: { status: "error", message: uiCopy.validation.stateMessage, fieldErrors } };
  return { ok: true, values: { id, slug, name, position, summary, details, skills, imageUrl: imageUrl || null, githubUrl: githubUrl || null, websiteUrl: websiteUrl || null, isPublished: data.get("isPublished") === "on", sortOrder, updatedAt: updatedAt || undefined } };
}
