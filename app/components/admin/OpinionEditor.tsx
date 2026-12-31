"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { Dialog } from "radix-ui";
import { CalendarClock, Eye, Save, Send, X } from "lucide-react";
import { saveCategory, saveOpinion, type SaveIntent } from "@/app/admin/actions";
import ArticleView from "@/app/components/opinion/ArticleView";
import { formatStamp, slugify } from "@/lib/format";
import {
  articlePath,
  isScheduled,
  type Author,
  type Category,
  type Opinion,
  type OpinionInput,
} from "@/lib/opinion-types";
import { cleanDoc, docText, emptyDoc, readingMinutes, type RichNode } from "@/lib/rich-text";
import { siteUrl } from "@/lib/site-url";
import ImageField from "./ImageField";
import RichTextEditor from "./RichTextEditor";
import { buttonClass, ConfirmDialog, Field, inputClass, useNotify } from "./ui";

type Saved = { status: "draft" | "published"; publishedAt: string | null; slug: string };

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-[#dbe1e6] bg-white p-5">
      <h2 className="mb-4 font-bold">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export default function OpinionEditor({
  opinion,
  author,
  categories: initialCategories,
  startArchived = false,
}: {
  opinion?: Opinion;
  author: Author;
  categories: Category[];
  /** For a new article: begin with Archive chosen. */
  startArchived?: boolean;
}) {
  const router = useRouter();
  const notify = useNotify();
  const [pending, startTransition] = useTransition();
  const [form, setForm] = useState<OpinionInput>({
    id: opinion?.id,
    title: opinion?.title ?? "",
    excerpt: opinion?.excerpt ?? "",
    authorName: opinion?.authorName ?? author.name,
    authorImage: opinion?.authorImage ?? null,
    slug: opinion?.slug ?? "",
    categoryId: opinion?.category?.id ?? "",
    content: opinion?.content ?? emptyDoc,
    featuredImage: opinion?.featuredImage ?? null,
    imageCaption: opinion?.imageCaption ?? "",
    imageCredit: opinion?.imageCredit ?? "",
    archived: opinion?.archived ?? startArchived,
    featured: opinion?.featured ?? false,
    seoTitle: opinion?.seoTitle ?? "",
    metaDescription: opinion?.metaDescription ?? "",
    socialImage: opinion?.socialImage ?? null,
  });
  const [saved, setSaved] = useState<Saved | null>(
    opinion
      ? { status: opinion.status, publishedAt: opinion.publishedAt, slug: opinion.slug }
      : null,
  );
  const [ownSlug, setOwnSlug] = useState(Boolean(opinion));
  const [categories, setCategories] = useState(initialCategories);
  const [newCategory, setNewCategory] = useState<string | null>(null);
  const [uploads, setUploads] = useState(0);
  const [dirty, setDirty] = useState(false);
  const [preview, setPreview] = useState(false);
  const [confirming, setConfirming] = useState<"now" | "later" | null>(null);
  const [schedule, setSchedule] = useState("");
  const latest = useRef(form);

  const set = (values: Partial<OpinionInput>) => {
    latest.current = { ...latest.current, ...values };
    setForm(latest.current);
    setDirty(true);
  };
  const busy = (on: boolean) => setUploads((count) => count + (on ? 1 : -1));

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const live = saved?.status === "published";
  const scheduled = live && !!saved && isScheduled(saved);
  // The address is fixed from the first time the article is public.
  const addressFixed = !!saved?.publishedAt && !scheduled;
  const slug = ownSlug ? form.slug : slugify(form.title);
  const disabled = pending || uploads > 0;

  async function save(intent: SaveIntent, when?: string) {
    const sent = latest.current;
    // The editor's attribute objects are not plain objects, so copy them first:
    // otherwise they cannot be sent to the server.
    const content = JSON.parse(JSON.stringify(sent.content)) as RichNode;
    const result = await saveOpinion({ ...sent, content, slug }, intent, when);
    if (!result.ok) {
      notify(result.error, { error: true });
      return false;
    }
    const { id, status, publishedAt } = result;
    const isNew = !sent.id;
    latest.current = { ...latest.current, id, slug: result.slug };
    setForm(latest.current);
    setOwnSlug(true);
    setSaved({ status, publishedAt, slug: result.slug });
    setDirty(latest.current.content !== sent.content || latest.current.title !== sent.title);
    // Keep the address bar pointing at the saved article without losing the cursor.
    if (isNew) window.history.replaceState(null, "", `/admin/opinions/${id}/edit`);
    else router.refresh();

    const later = isScheduled({ status, publishedAt });
    const link = {
      href: articlePath({ slug: result.slug, archived: sent.archived }),
      label: "View article",
    };
    if (intent === "draft") notify("Draft saved.");
    else if (later) notify(`Article scheduled for ${formatStamp(publishedAt!)} PKT.`);
    else if (intent === "publish") notify("Article published.", { link });
    else notify("Article updated.", { link });
    return true;
  }

  async function addCategory() {
    const result = await saveCategory(newCategory ?? "");
    if (!result.ok) return notify(result.error, { error: true });
    setCategories((list) =>
      [...list, result.category].sort((a, b) => a.name.localeCompare(b.name)),
    );
    set({ categoryId: result.category.id });
    setNewCategory(null);
  }

  const doc = preview ? cleanDoc(form.content) : emptyDoc;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="mr-auto">
          <h1 className="text-2xl font-bold">{saved ? "Edit article" : "Create new article"}</h1>
          <p role="status" className="mt-0.5 text-sm text-[#5d6b77]">
            {scheduled
              ? `Scheduled for ${formatStamp(saved.publishedAt!)} PKT`
              : live
                ? `Published ${formatStamp(saved.publishedAt!)} PKT`
                : saved
                  ? "Draft"
                  : "Not saved yet"}
            {dirty && saved ? " · unsaved changes" : ""}
          </p>
        </div>
        <button type="button" className={buttonClass("outline")} onClick={() => setPreview(true)}>
          <Eye aria-hidden="true" />
          Preview
        </button>
        {live ? (
          <button
            type="button"
            className={buttonClass()}
            disabled={disabled}
            onClick={() => startTransition(async () => void (await save("update")))}
          >
            <Save aria-hidden="true" />
            {pending ? "Saving…" : "Update Article"}
          </button>
        ) : (
          <button
            type="button"
            className={buttonClass("outline")}
            disabled={disabled}
            onClick={() => startTransition(async () => void (await save("draft")))}
          >
            <Save aria-hidden="true" />
            {pending ? "Saving…" : "Save Draft"}
          </button>
        )}
        {(!live || scheduled) && (
          <>
            <button
              type="button"
              className={buttonClass("outline")}
              disabled={disabled}
              onClick={() => setConfirming("later")}
            >
              <CalendarClock aria-hidden="true" />
              {scheduled ? "Reschedule" : "Schedule"}
            </button>
            <button
              type="button"
              className={buttonClass()}
              disabled={disabled}
              onClick={() => setConfirming("now")}
            >
              <Send aria-hidden="true" />
              Publish Now
            </button>
          </>
        )}
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[1fr_21rem]">
        <div className="min-w-0 space-y-5">
          <Field label="Article title" hint={`${form.title.length} of 180 characters`}>
            <input
              dir="auto"
              required
              maxLength={180}
              value={form.title}
              onChange={(e) => set({ title: e.target.value })}
              className={`${inputClass} py-3 font-editorial text-2xl font-semibold`}
            />
          </Field>
          <Field label="Short description (excerpt)" hint="One or two sentences. Shown under the title and on article cards.">
            <textarea
              dir="auto"
              rows={2}
              maxLength={400}
              value={form.excerpt}
              onChange={(e) => set({ excerpt: e.target.value })}
              className={`${inputClass} resize-y`}
            />
          </Field>
          <div>
            <p className="mb-1.5 text-sm font-semibold">Article content</p>
            <RichTextEditor
              initial={form.content}
              onChange={(content: RichNode) => set({ content })}
              onBusyChange={busy}
            />
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-1">
          <Panel title="Featured image">
            <ImageField
              label="Featured image"
              value={form.featuredImage}
              onChange={(featuredImage) => set({ featuredImage })}
              onBusyChange={busy}
            />
            <Field label="Caption (optional)">
              <input
                value={form.imageCaption}
                maxLength={300}
                onChange={(e) => set({ imageCaption: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Credit (optional)">
              <input
                value={form.imageCredit}
                maxLength={150}
                onChange={(e) => set({ imageCredit: e.target.value })}
                className={inputClass}
              />
            </Field>
          </Panel>

          <Panel title="Where to post">
            <fieldset className="grid grid-cols-2 gap-2">
              <legend className="sr-only">Where to post</legend>
              {[
                { value: false, label: "Opinion" },
                { value: true, label: "Archive" },
              ].map((option) => (
                <label
                  key={option.label}
                  className="flex cursor-pointer items-center gap-2.5 rounded-md border border-[#c3ccd4] px-3 py-2.5 font-semibold has-checked:border-[#021B2C] has-checked:bg-[#e8eef4]"
                >
                  <input
                    type="radio"
                    name="place"
                    checked={form.archived === option.value}
                    onChange={() => set({ archived: option.value })}
                    className="size-4 accent-[#021B2C]"
                  />
                  {option.label}
                </label>
              ))}
            </fieldset>
            <p className="text-[0.8125rem] text-[#5d6b77]">
              An article shows on one of these pages. You can move it at any time, and links to it
              keep working.
            </p>
          </Panel>

          <Panel title="Category">
            <Field label="Category">
              <select
                value={form.categoryId}
                onChange={(e) => set({ categoryId: e.target.value })}
                className={inputClass}
              >
                <option value="">Choose a category</option>
                {categories.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </Field>
            {newCategory === null ? (
              <button type="button" className={buttonClass("quiet", "-mx-2 px-2")} onClick={() => setNewCategory("")}>
                Add a new category
              </button>
            ) : (
              <div className="flex gap-2">
                <input
                  autoFocus
                  aria-label="New category name"
                  placeholder="Category name"
                  maxLength={60}
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      void addCategory();
                    }
                  }}
                  className={inputClass}
                />
                <button type="button" className={buttonClass("primary", "h-auto")} onClick={addCategory}>
                  Add
                </button>
              </div>
            )}
            <label className="flex items-start gap-3 text-[0.9375rem]">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => set({ featured: e.target.checked })}
                className="mt-1 size-4 accent-[#021B2C]"
              />
              <span>
                Feature this article
                <span className="block text-[0.8125rem] text-[#5d6b77]">
                  The newest featured article leads the Opinion page. Featured articles also show on the
                  home page.
                </span>
              </span>
            </label>
          </Panel>

          <Panel title="Author">
            <Field label="Author name">
              <input
                value={form.authorName}
                maxLength={80}
                onChange={(e) => set({ authorName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <div>
              <p className="mb-1.5 text-sm font-semibold">Author picture</p>
              <ImageField
                round
                label="Author picture"
                value={form.authorImage}
                fallback={form.authorName.trim() === author.name ? author.avatar : undefined}
                onChange={(authorImage) => set({ authorImage })}
                onBusyChange={busy}
              />
            </div>
            <Link href="/admin/profile" className={buttonClass("quiet", "-mx-2 px-2")}>
              Edit author profile
            </Link>
          </Panel>

          <Panel title="Search engines and sharing">
            <Field
              label="Web address"
              hint={
                addressFixed
                  ? "Fixed since the article was first published, so shared links keep working."
                  : `${siteUrl}${articlePath({ slug: slug || "…", archived: form.archived })}`
              }
            >
              <input
                value={slug}
                maxLength={90}
                disabled={addressFixed}
                onChange={(e) => {
                  setOwnSlug(true);
                  set({ slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-") });
                }}
                className={inputClass}
              />
            </Field>
            <Field label="SEO title" hint="Leave blank to use the article title.">
              <input
                value={form.seoTitle}
                maxLength={120}
                onChange={(e) => set({ seoTitle: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Meta description" hint="Leave blank to use the short description.">
              <textarea
                rows={3}
                maxLength={320}
                value={form.metaDescription}
                onChange={(e) => set({ metaDescription: e.target.value })}
                className={`${inputClass} resize-y`}
              />
            </Field>
            <div>
              <p className="mb-1.5 text-sm font-semibold">Social sharing image</p>
              <ImageField
                label="Social sharing image"
                value={form.socialImage}
                onChange={(socialImage) => set({ socialImage })}
                onBusyChange={busy}
              />
              <p className="mt-1 text-[0.8125rem] text-[#5d6b77]">
                Leave empty to use the featured image.
              </p>
            </div>
          </Panel>
        </div>
      </div>

      <ConfirmDialog
        open={confirming !== null}
        onOpenChange={(open) => !open && setConfirming(null)}
        title={confirming === "later" ? "Schedule this article" : "Publish this article?"}
        description={
          confirming === "later"
            ? `It will appear on the ${form.archived ? "Archive" : "Opinion"} page by itself at the time you choose, Pakistan time.`
            : `It will appear on the ${form.archived ? "Archive" : "Opinion"} page straight away. Its publication date is set now.`
        }
        action={confirming === "later" ? "Schedule" : "Publish Now"}
        onConfirm={() =>
          // The field holds a time in Pakistan, which is always UTC+5.
          save(
            "publish",
            confirming === "later" ? (schedule ? `${schedule}:00+05:00` : "missing") : undefined,
          )
        }
      >
        {confirming === "later" && (
          <Field label="Date and time (Pakistan time)">
            <input
              type="datetime-local"
              value={schedule}
              onChange={(e) => setSchedule(e.target.value)}
              className={inputClass}
            />
          </Field>
        )}
      </ConfirmDialog>

      <Dialog.Root open={preview} onOpenChange={setPreview}>
        <Dialog.Portal>
          <Dialog.Content className="fixed inset-0 z-50 overflow-y-auto bg-white pb-20">
            <div className="sticky top-0 z-10 flex items-center justify-between bg-[#021B2C] px-5 py-3 font-interface text-white">
              <Dialog.Title className="font-semibold">Preview</Dialog.Title>
              <Dialog.Description className="sr-only">
                How the article will look to readers
              </Dialog.Description>
              <Dialog.Close className="flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold hover:bg-white/10">
                <X className="size-4.5" aria-hidden="true" />
                Close preview
              </Dialog.Close>
            </div>
            {preview && (
              <ArticleView
                author={author}
                opinion={{
                  ...form,
                  title: form.title || "Untitled",
                  content: doc,
                  category: categories.find((item) => item.id === form.categoryId) ?? null,
                  readingTime: readingMinutes(docText(doc)),
                  publishedAt: saved?.publishedAt ?? null,
                }}
              />
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
