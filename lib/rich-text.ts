/**
 * Article content is stored as the editor's JSON, never as HTML. Everything
 * saved passes through cleanDoc, which rebuilds the document from an allow
 * list, so scripts, unknown tags and unsafe links cannot get in.
 */
export type Mark = { type: string; attrs?: Record<string, unknown> };
export type RichNode = {
  type: string;
  attrs?: Record<string, unknown>;
  marks?: Mark[];
  text?: string;
  content?: RichNode[];
};

const containers = new Set([
  "doc",
  "paragraph",
  "heading",
  "bulletList",
  "orderedList",
  "listItem",
  "blockquote",
  "pullQuote",
  "table",
  "tableRow",
  "tableHeader",
  "tableCell",
]);
const simpleMarks = new Set(["bold", "italic", "underline", "strike"]);
const alignments = new Set(["left", "center", "right", "justify"]);

export const isWebUrl = (value: unknown): value is string =>
  typeof value === "string" && value.length <= 2000 && /^https?:\/\/[^\s"<>]+$/i.test(value);

const isSafeLink = (value: unknown): value is string =>
  isWebUrl(value) ||
  (typeof value === "string" &&
    value.length <= 2000 &&
    /^(mailto:[^\s"<>]+|\/(?!\/)[^\s"<>]*|#[^\s"<>]*)$/i.test(value));

function cleanMark(mark: Mark): Mark[] {
  if (simpleMarks.has(mark?.type)) return [{ type: mark.type }];
  if (mark?.type === "link" && isSafeLink(mark.attrs?.href))
    return [{ type: "link", attrs: { href: mark.attrs.href } }];
  return [];
}

function cleanNode(node: RichNode, depth: number): RichNode[] {
  if (!node || typeof node !== "object" || depth > 20) return [];

  if (node.type === "text") {
    if (typeof node.text !== "string" || !node.text) return [];
    const marks = (Array.isArray(node.marks) ? node.marks : []).flatMap(cleanMark);
    return [marks.length ? { type: "text", text: node.text, marks } : { type: "text", text: node.text }];
  }
  if (node.type === "hardBreak" || node.type === "horizontalRule") return [{ type: node.type }];
  if (node.type === "figure") {
    const { src, alt, caption, width, height } = node.attrs ?? {};
    if (!isWebUrl(src)) return [];
    const text = (value: unknown, max: number) =>
      typeof value === "string" ? value.slice(0, max) : "";
    const size = (value: unknown) =>
      typeof value === "number" && value > 0 && value < 20000 ? Math.round(value) : null;
    return [
      {
        type: "figure",
        attrs: {
          src,
          alt: text(alt, 300),
          caption: text(caption, 300),
          width: size(width),
          height: size(height),
        },
      },
    ];
  }
  if (!containers.has(node.type)) return [];

  const clean: RichNode = { type: node.type };
  const attrs: Record<string, unknown> = {};
  if (node.type === "heading")
    attrs.level = [1, 2, 3].includes(Number(node.attrs?.level)) ? Number(node.attrs?.level) : 2;
  if (node.type === "orderedList") {
    const start = Number(node.attrs?.start);
    if (Number.isInteger(start) && start > 1) attrs.start = start;
  }
  if (node.type === "tableHeader" || node.type === "tableCell")
    for (const key of ["colspan", "rowspan"]) {
      const span = Number(node.attrs?.[key]);
      if (Number.isInteger(span) && span > 1 && span <= 20) attrs[key] = span;
    }
  if (
    (node.type === "paragraph" || node.type === "heading") &&
    alignments.has(String(node.attrs?.textAlign))
  )
    attrs.textAlign = node.attrs?.textAlign;
  if (Object.keys(attrs).length) clean.attrs = attrs;
  const content = (Array.isArray(node.content) ? node.content : []).flatMap((child) =>
    cleanNode(child, depth + 1),
  );
  if (content.length) clean.content = content;
  return [clean];
}

export const emptyDoc: RichNode = { type: "doc", content: [] };

export function cleanDoc(input: unknown): RichNode {
  const [doc] = cleanNode(input as RichNode, 0);
  return doc?.type === "doc" ? { type: "doc", content: doc.content ?? [] } : emptyDoc;
}

export function docText(node: RichNode): string {
  if (node.type === "text") return node.text ?? "";
  if (node.type === "hardBreak") return " ";
  if (node.type === "figure") return ` ${node.attrs?.caption ?? ""} `;
  const inner = (node.content ?? []).map(docText).join("");
  return node.type === "doc" || !containers.has(node.type) ? inner : `${inner} `;
}

export function docImages(node: RichNode): string[] {
  if (node.type === "figure") return [String(node.attrs?.src)];
  return (node.content ?? []).flatMap(docImages);
}

export const countWords = (text: string) => text.split(/\s+/).filter(Boolean).length;

export const readingMinutes = (text: string) => Math.max(1, Math.ceil(countWords(text) / 220));
