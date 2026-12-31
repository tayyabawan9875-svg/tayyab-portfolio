"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { saveAuthor } from "@/app/admin/actions";
import { site } from "@/app/data/site";
import type { Author } from "@/lib/opinion-types";
import ImageField from "./ImageField";
import { buttonClass, Field, inputClass, useNotify } from "./ui";

export default function ProfileForm({ author }: { author: Author }) {
  const [form, setForm] = useState({
    ...author,
    avatar: author.avatar === site.photo ? null : author.avatar,
  });
  const [uploading, setUploading] = useState(false);
  const [pending, startTransition] = useTransition();
  const notify = useNotify();
  const router = useRouter();
  const set = (values: Partial<typeof form>) => setForm((current) => ({ ...current, ...values }));

  return (
    <form
      className="max-w-2xl space-y-6 rounded-lg border border-[#dbe1e6] bg-white p-6"
      onSubmit={(event) => {
        event.preventDefault();
        startTransition(async () => {
          const result = await saveAuthor(form);
          if (!result.ok) return notify(result.error, { error: true });
          notify("Author profile updated on every article.");
          router.refresh();
        });
      }}
    >
      <div>
        <p className="mb-2 text-sm font-semibold">Profile picture</p>
        <ImageField
          label="Profile picture"
          round
          fallback={site.photo}
          value={form.avatar}
          onChange={(avatar) => set({ avatar })}
          onBusyChange={setUploading}
        />
      </div>
      <Field label="Author name">
        <input required maxLength={80} value={form.name} onChange={(e) => set({ name: e.target.value })} className={inputClass} />
      </Field>
      <Field label="Professional designation">
        <input maxLength={160} value={form.designation} onChange={(e) => set({ designation: e.target.value })} className={inputClass} />
      </Field>
      <Field label="Short biography" hint="Shown at the end of every opinion article.">
        <textarea rows={4} maxLength={600} value={form.biography} onChange={(e) => set({ biography: e.target.value })} className={`${inputClass} resize-y`} />
      </Field>
      <Field label="Full biography" hint="Shown on the About page.">
        <textarea rows={9} maxLength={6000} value={form.fullBiography} onChange={(e) => set({ fullBiography: e.target.value })} className={`${inputClass} resize-y`} />
      </Field>
      <button type="submit" disabled={pending || uploading} className={buttonClass()}>
        {pending ? "Saving…" : "Save profile"}
      </button>
    </form>
  );
}
