"use client";

import { useActionState } from "react";
import { signIn } from "@/app/admin/actions";
import { buttonClass, Field, inputClass } from "./ui";

export default function LoginForm() {
  const [error, action, pending] = useActionState(signIn, null);
  return (
    <form action={action} className="mt-8 space-y-5">
      <Field label="Email">
        <input name="email" type="email" autoComplete="username" required className={inputClass} />
      </Field>
      <Field label="Password">
        <input name="password" type="password" autoComplete="current-password" required className={inputClass} />
      </Field>
      <p role="alert" className="text-sm font-medium text-[#a4231a] empty:hidden">
        {error}
      </p>
      <button type="submit" disabled={pending} className={buttonClass("primary", "h-12 w-full text-base")}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
