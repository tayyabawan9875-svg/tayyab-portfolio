"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { deleteCategory, saveCategory } from "@/app/admin/actions";
import { buttonClass, ConfirmDialog, Field, inputClass, useNotify } from "./ui";

type Row = { id: string; name: string; count: number };

export default function CategoryManager({ categories }: { categories: Row[] }) {
  const [name, setName] = useState("");
  const [editing, setEditing] = useState<{ id: string; name: string } | null>(null);
  const [removing, setRemoving] = useState<Row | null>(null);
  const [pending, startTransition] = useTransition();
  const notify = useNotify();
  const router = useRouter();

  const save = (value: string, done: () => void, id?: string) =>
    startTransition(async () => {
      const result = await saveCategory(value, id);
      if (!result.ok) return notify(result.error, { error: true });
      notify(id ? "Category renamed." : "Category added.");
      done();
      router.refresh();
    });

  return (
    <div className="max-w-2xl space-y-6">
      <form
        className="flex flex-wrap items-end gap-3 rounded-lg border border-[#dbe1e6] bg-white p-5"
        onSubmit={(event) => {
          event.preventDefault();
          save(name, () => setName(""));
        }}
      >
        <div className="min-w-52 flex-1">
          <Field label="New category">
            <input required maxLength={60} value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
          </Field>
        </div>
        <button type="submit" disabled={pending} className={buttonClass("primary", "h-11")}>
          Add category
        </button>
      </form>
      <ul className="divide-y divide-[#e6eaed] rounded-lg border border-[#dbe1e6] bg-white">
        {categories.map((item) =>
          editing?.id === item.id ? (
            <li key={item.id}>
              <form
                className="flex flex-wrap gap-2 p-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  save(editing.name, () => setEditing(null), item.id);
                }}
              >
                <input
                  autoFocus
                  required
                  maxLength={60}
                  aria-label={`New name for ${item.name}`}
                  value={editing.name}
                  onChange={(e) => setEditing({ id: item.id, name: e.target.value })}
                  className={`${inputClass} min-w-40 flex-1`}
                />
                <button type="submit" disabled={pending} className={buttonClass()}>
                  Save
                </button>
                <button type="button" className={buttonClass("outline")} onClick={() => setEditing(null)}>
                  Cancel
                </button>
              </form>
            </li>
          ) : (
            <li key={item.id} className="flex items-center gap-2 py-2 pr-2 pl-5">
              <span className="flex-1">
                <span className="font-semibold">{item.name}</span>{" "}
                <span className="text-sm text-[#5d6b77]">
                  {item.count === 1 ? "1 article" : `${item.count} articles`}
                </span>
              </span>
              <button type="button" className={buttonClass("quiet", "px-3")} onClick={() => setEditing({ id: item.id, name: item.name })}>
                Rename
              </button>
              {item.count === 0 && (
                <button type="button" className={buttonClass("quiet", "px-3 text-[#a4231a]")} onClick={() => setRemoving(item)}>
                  Delete
                </button>
              )}
            </li>
          ),
        )}
      </ul>
      <ConfirmDialog
        open={!!removing}
        onOpenChange={(open) => !open && setRemoving(null)}
        title="Delete this category?"
        description={`"${removing?.name ?? ""}" is not used by any article.`}
        action="Delete category"
        danger
        onConfirm={async () => {
          const result = await deleteCategory(removing!.id);
          notify(result.ok ? "Category deleted." : result.error, { error: !result.ok });
          router.refresh();
          return result.ok;
        }}
      />
    </div>
  );
}
