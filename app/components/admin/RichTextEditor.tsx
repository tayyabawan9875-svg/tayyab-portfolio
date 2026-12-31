"use client";

import { useRef, useState } from "react";
import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import { TableKit } from "@tiptap/extension-table";
import { Placeholder } from "@tiptap/extensions";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  Heading1,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  Pilcrow,
  Quote,
  Redo2,
  Table,
  TextQuote,
  Underline,
  Undo2,
  type LucideIcon,
} from "lucide-react";
import type { RichNode } from "@/lib/rich-text";
import { Figure, PullQuote } from "./editor-nodes";
import { buttonClass, inputClass, useNotify } from "./ui";
import { acceptedImages, uploadImage } from "./upload";

type Tool = {
  label: string;
  icon: LucideIcon;
  run: (editor: Editor) => void;
  active?: (editor: Editor) => boolean;
  disabled?: (editor: Editor) => boolean;
};

const heading = (level: 1 | 2 | 3, icon: LucideIcon): Tool => ({
  label: `Heading ${level}`,
  icon,
  run: (e) => e.chain().focus().toggleHeading({ level }).run(),
  active: (e) => e.isActive("heading", { level }),
});
const align = (value: string, label: string, icon: LucideIcon): Tool => ({
  label,
  icon,
  run: (e) => e.chain().focus().toggleTextAlign(value).run(),
  active: (e) => e.isActive({ textAlign: value }),
});

const groups: Tool[][] = [
  [
    { label: "Undo", icon: Undo2, run: (e) => e.chain().focus().undo().run(), disabled: (e) => !e.can().undo() },
    { label: "Redo", icon: Redo2, run: (e) => e.chain().focus().redo().run(), disabled: (e) => !e.can().redo() },
  ],
  [
    {
      label: "Paragraph",
      icon: Pilcrow,
      run: (e) => e.chain().focus().setParagraph().run(),
      active: (e) => e.isActive("paragraph"),
    },
    heading(1, Heading1),
    heading(2, Heading2),
    heading(3, Heading3),
  ],
  [
    { label: "Bold", icon: Bold, run: (e) => e.chain().focus().toggleBold().run(), active: (e) => e.isActive("bold") },
    { label: "Italic", icon: Italic, run: (e) => e.chain().focus().toggleItalic().run(), active: (e) => e.isActive("italic") },
    {
      label: "Underline",
      icon: Underline,
      run: (e) => e.chain().focus().toggleUnderline().run(),
      active: (e) => e.isActive("underline"),
    },
  ],
  [
    align("left", "Align left", AlignLeft),
    align("center", "Align center", AlignCenter),
    align("right", "Align right", AlignRight),
    align("justify", "Justify", AlignJustify),
  ],
  [
    {
      label: "Bullet list",
      icon: List,
      run: (e) => e.chain().focus().toggleBulletList().run(),
      active: (e) => e.isActive("bulletList"),
    },
    {
      label: "Numbered list",
      icon: ListOrdered,
      run: (e) => e.chain().focus().toggleOrderedList().run(),
      active: (e) => e.isActive("orderedList"),
    },
    {
      label: "Block quote",
      icon: TextQuote,
      run: (e) => e.chain().focus().toggleBlockquote().run(),
      active: (e) => e.isActive("blockquote"),
    },
    {
      label: "Pull quote",
      icon: Quote,
      run: (e) => e.chain().focus().toggleNode("pullQuote", "paragraph").run(),
      active: (e) => e.isActive("pullQuote"),
    },
    { label: "Divider line", icon: Minus, run: (e) => e.chain().focus().setHorizontalRule().run() },
    {
      label: "Table",
      icon: Table,
      run: (e) => e.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run(),
      active: (e) => e.isActive("table"),
      disabled: (e) => e.isActive("table"),
    },
  ],
];

const tableTools: { label: string; run: (editor: Editor) => void }[] = [
  { label: "Add row", run: (e) => e.chain().focus().addRowAfter().run() },
  { label: "Add column", run: (e) => e.chain().focus().addColumnAfter().run() },
  { label: "Delete row", run: (e) => e.chain().focus().deleteRow().run() },
  { label: "Delete column", run: (e) => e.chain().focus().deleteColumn().run() },
  { label: "Delete table", run: (e) => e.chain().focus().deleteTable().run() },
];

const toolClass =
  "grid size-9 place-items-center rounded text-[#3f4c58] hover:bg-[#e8eef4] hover:text-[#021B2C] focus-visible:outline-2 focus-visible:outline-[#1d4f86] disabled:opacity-35 aria-pressed:bg-[#021B2C] aria-pressed:text-white";

export default function RichTextEditor({
  initial,
  onChange,
  onBusyChange,
}: {
  initial: RichNode;
  onChange: (doc: RichNode) => void;
  onBusyChange: (busy: boolean) => void;
}) {
  const notify = useNotify();
  const fileInput = useRef<HTMLInputElement>(null);
  const [link, setLink] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  async function addImages(editor: Editor, files: File[], position?: number) {
    setUploading(true);
    onBusyChange(true);
    try {
      for (const file of files) {
        const { url, width, height } = await uploadImage(file);
        editor
          .chain()
          .focus()
          .insertContentAt(position ?? editor.state.selection.to, {
            type: "figure",
            attrs: { src: url, width, height },
          })
          .run();
      }
    } catch (error) {
      notify((error as Error).message, { error: true });
    } finally {
      setUploading(false);
      onBusyChange(false);
    }
  }
  const pictures = (list?: FileList | null) =>
    [...(list ?? [])].filter((file) => file.type.startsWith("image/"));

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
        code: false,
        codeBlock: false,
        link: { openOnClick: false, protocols: ["http", "https", "mailto"], defaultProtocol: "https" },
      }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Placeholder.configure({ placeholder: "Write your article here…" }),
      TableKit.configure({ table: { resizable: false } }),
      PullQuote,
      Figure,
    ],
    content: initial.content?.length ? initial : "",
    editorProps: {
      attributes: {
        class: "article-body editor-area",
        role: "textbox",
        "aria-multiline": "true",
        "aria-label": "Article content",
      },
      handlePaste: (_, event) => {
        const files = pictures(event.clipboardData?.files);
        if (!files.length || !editorRef.current) return false;
        void addImages(editorRef.current, files);
        return true;
      },
      handleDrop: (view, event, _slice, moved) => {
        const files = pictures(event.dataTransfer?.files);
        if (moved || !files.length || !editorRef.current) return false;
        const at = view.posAtCoords({ left: event.clientX, top: event.clientY })?.pos;
        void addImages(editorRef.current, files, at);
        return true;
      },
    },
    onCreate: ({ editor }) => {
      editorRef.current = editor;
    },
    onUpdate: ({ editor }) => onChange(editor.getJSON() as RichNode),
  });
  const editorRef = useRef<Editor | null>(null);

  // Redraws the toolbar when the cursor moves, without redrawing the article.
  useEditorState({ editor, selector: ({ transactionNumber }) => transactionNumber });

  if (!editor)
    return <div className="h-96 animate-pulse rounded-lg border border-[#dbe1e6] bg-white" />;

  function applyLink() {
    const href = link?.trim() ?? "";
    if (!href) editor!.chain().focus().extendMarkRange("link").unsetLink().run();
    else {
      const full = /^(https?:|mailto:|\/|#)/i.test(href) ? href : `https://${href}`;
      if (editor!.state.selection.empty && !editor!.isActive("link"))
        editor!
          .chain()
          .focus()
          .insertContent({ type: "text", text: href, marks: [{ type: "link", attrs: { href: full } }] })
          .run();
      else editor!.chain().focus().extendMarkRange("link").setLink({ href: full }).run();
    }
    setLink(null);
  }

  return (
    <div className="rounded-lg border border-[#dbe1e6] bg-white">
      <div
        role="toolbar"
        aria-label="Formatting"
        className="sticky top-16 z-20 flex flex-wrap items-center gap-y-1 rounded-t-lg border-b border-[#dbe1e6] bg-white p-1.5 lg:top-0"
      >
        {groups.map((group, i) => (
          <div key={i} className="flex border-r border-[#dbe1e6] px-1 first:pl-0">
            {group.map(({ label, icon: Icon, run, active, disabled }) => (
              <button
                key={label}
                type="button"
                title={label}
                aria-label={label}
                aria-pressed={active ? active(editor) : undefined}
                disabled={disabled?.(editor)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => run(editor)}
                className={toolClass}
              >
                <Icon className="size-4.5" />
              </button>
            ))}
          </div>
        ))}
        <div className="flex px-1">
          <button
            type="button"
            title="Link"
            aria-label="Link"
            aria-pressed={editor.isActive("link")}
            onClick={() => setLink(link === null ? (editor.getAttributes("link").href ?? "") : null)}
            className={toolClass}
          >
            <Link2 className="size-4.5" />
          </button>
          <button
            type="button"
            title="Add image"
            aria-label="Add image"
            disabled={uploading}
            onClick={() => fileInput.current?.click()}
            className={toolClass}
          >
            <ImagePlus className="size-4.5" />
          </button>
          <input
            ref={fileInput}
            type="file"
            accept={acceptedImages}
            className="sr-only"
            tabIndex={-1}
            aria-label="Image for the article"
            onChange={(e) => {
              void addImages(editor, pictures(e.target.files));
              e.target.value = "";
            }}
          />
        </div>
        <span role="status" className="px-2 text-sm text-[#5d6b77]">
          {uploading ? "Uploading image…" : ""}
        </span>
        {editor.isActive("table") && (
          <div className="flex w-full flex-wrap gap-1 border-t border-[#dbe1e6] p-1.5">
            {tableTools.map(({ label, run }) => (
              <button
                key={label}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => run(editor)}
                className={buttonClass("quiet", "px-2.5")}
              >
                {label}
              </button>
            ))}
          </div>
        )}
        {link !== null && (
          <div className="flex w-full gap-2 border-t border-[#dbe1e6] p-1.5 pt-2.5">
            <input
              autoFocus
              value={link}
              aria-label="Link address"
              placeholder="https://"
              onChange={(e) => setLink(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  applyLink();
                } else if (e.key === "Escape") setLink(null);
              }}
              className={inputClass}
            />
            <button type="button" onClick={applyLink} className={buttonClass("primary", "h-auto")}>
              {link.trim() ? "Apply link" : "Remove link"}
            </button>
          </div>
        )}
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
