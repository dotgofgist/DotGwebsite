import { authCopy as uiCopy } from "../../content/copy/auth.ts";
import type { LoginActionState } from "./types";

export type LoginCredentials = {
  email: string;
  password: string;
  next: string;
};

const emailMaxLength = 254;
const passwordMaxLength = 1024;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readFormString(formData: FormData, name: string): string {
  const value = formData.get(name);

  return typeof value === "string" ? value : "";
}

export function validateLoginForm(formData: FormData):
  | { ok: true; credentials: LoginCredentials }
  | { ok: false; state: LoginActionState } {
  const email = readFormString(formData, "email").trim();
  const password = readFormString(formData, "password");
  const next = readFormString(formData, "next");
  const fieldErrors: NonNullable<LoginActionState["fieldErrors"]> = {};

  if (!email) {
    fieldErrors.email = uiCopy.validation.emailError;
  } else if (email.length > emailMaxLength || !emailPattern.test(email)) {
    fieldErrors.email = uiCopy.validation.emailError2;
  }

  if (!password) {
    fieldErrors.password = uiCopy.validation.passwordError;
  } else if (password.length > passwordMaxLength) {
    fieldErrors.password = uiCopy.validation.passwordError2;
  }

  if (fieldErrors.email || fieldErrors.password) {
    return {
      ok: false,
      state: {
        status: "error",
        message: uiCopy.validation.stateMessage,
        fieldErrors,
      },
    };
  }

  return {
    ok: true,
    credentials: {
      email,
      password,
      next,
    },
  };
}
