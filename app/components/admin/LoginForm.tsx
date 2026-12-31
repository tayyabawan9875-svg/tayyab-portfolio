"use client";

import { useActionState, useState } from "react";
import { signIn } from "@/app/admin/actions";
import { buttonClass, Field, inputClass } from "./ui";

export default function LoginForm() {
  const [error, action, pending] = useActionState(signIn, null);
  // Kept after a failed attempt, so a typing mistake can be seen and corrected.
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  return (
    <form action={action} className="mt-8 space-y-5">
      <Field label="Email">
        <input
          name="email"
          type="email"
          autoComplete="username"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="Password">
        <input
          name="password"
          type={visible ? "text" : "password"}
          autoComplete="current-password"
          autoCapitalize="none"
          spellCheck={false}
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={inputClass}
        />
      </Field>
      <label className="flex w-fit cursor-pointer items-center gap-2.5 text-[0.9375rem]">
        <input
          type="checkbox"
          checked={visible}
          onChange={(e) => setVisible(e.target.checked)}
          className="size-4 accent-[#021B2C]"
        />
        Show password
      </label>
      <p role="alert" className="text-sm font-medium text-[#a4231a] empty:hidden">
        {error}
      </p>
      <button type="submit" disabled={pending} className={buttonClass("primary", "h-12 w-full text-base")}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
