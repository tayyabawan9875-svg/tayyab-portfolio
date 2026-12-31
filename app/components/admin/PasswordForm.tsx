"use client";

import { useRef, useTransition } from "react";
import { changePassword } from "@/app/admin/actions";
import { buttonClass, Field, inputClass, useNotify } from "./ui";

export default function PasswordForm() {
  const form = useRef<HTMLFormElement>(null);
  const [pending, startTransition] = useTransition();
  const notify = useNotify();

  return (
    <form
      ref={form}
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const next = String(data.get("next"));
        if (next !== data.get("again"))
          return notify("The two new passwords do not match.", { error: true });
        startTransition(async () => {
          const result = await changePassword(String(data.get("current")), next);
          if (!result.ok) return notify(result.error, { error: true });
          form.current?.reset();
          notify("Password changed.");
        });
      }}
    >
      <Field label="Current password">
        <input name="current" type="password" autoComplete="current-password" required className={inputClass} />
      </Field>
      <Field label="New password" hint="At least 12 characters.">
        <input name="next" type="password" autoComplete="new-password" minLength={12} required className={inputClass} />
      </Field>
      <Field label="New password again">
        <input name="again" type="password" autoComplete="new-password" minLength={12} required className={inputClass} />
      </Field>
      <button type="submit" disabled={pending} className={buttonClass()}>
        {pending ? "Saving…" : "Change password"}
      </button>
    </form>
  );
}
