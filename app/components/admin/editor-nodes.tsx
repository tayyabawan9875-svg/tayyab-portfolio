import { mergeAttributes, Node } from "@tiptap/core";
import { NodeViewWrapper, ReactNodeViewRenderer, type NodeViewProps } from "@tiptap/react";
import { Trash2 } from "lucide-react";
import { isWebUrl } from "@/lib/rich-text";

export const PullQuote = Node.create({
  name: "pullQuote",
  group: "block",
  content: "inline*",
  defining: true,
  parseHTML: () => [{ tag: "aside.pull-quote" }],
  renderHTML: ({ HTMLAttributes }) => ["aside", mergeAttributes(HTMLAttributes, { class: "pull-quote" }), 0],
  addKeyboardShortcuts() {
    return {
      // Enter leaves the quote and starts a normal paragraph.
      Enter: () => {
        if (!this.editor.isActive(this.name)) return false;
        this.editor.chain().splitBlock().setNode("paragraph").run();
        return true;
      },
    };
  },
});

function FigureView({ node, updateAttributes, deleteNode, selected }: NodeViewProps) {
  const field =
    "w-full border-0 border-b border-[#dbe1e6] bg-transparent px-1 py-1.5 text-center font-interface text-sm text-[#46535f] focus:border-[#1d4f86] focus:outline-none";
  return (
    <NodeViewWrapper as="figure" className={selected ? "outline-2 outline-offset-4 outline-[#1d4f86]" : ""}>
      <div className="relative" contentEditable={false}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={node.attrs.src} alt={node.attrs.alt} data-drag-handle />
        <button
          type="button"
          onClick={deleteNode}
          aria-label="Remove image"
          className="absolute top-3 right-3 grid size-10 place-items-center rounded-md bg-[#021B2C] text-white hover:bg-[#a4231a]"
        >
          <Trash2 className="size-4.5" />
        </button>
        <input
          value={node.attrs.caption}
          maxLength={300}
          placeholder="Caption (optional)"
          aria-label="Image caption"
          className={field}
          onChange={(e) => updateAttributes({ caption: e.target.value })}
        />
        <input
          value={node.attrs.alt}
          maxLength={300}
          placeholder="Describe the picture for blind readers (optional)"
          aria-label="Image description"
          className={field}
          onChange={(e) => updateAttributes({ alt: e.target.value })}
        />
      </div>
    </NodeViewWrapper>
  );
}

export const Figure = Node.create({
  name: "figure",
  group: "block",
  atom: true,
  draggable: true,
  addAttributes: () => ({
    src: { default: "" },
    alt: { default: "" },
    caption: { default: "" },
    width: { default: null },
    height: { default: null },
  }),
  parseHTML: () => [
    {
      tag: "figure[data-figure]",
      getAttrs: (element) => {
        const image = element.querySelector("img");
        const src = image?.getAttribute("src");
        if (!isWebUrl(src)) return false;
        return {
          src,
          alt: image?.getAttribute("alt") ?? "",
          caption: element.querySelector("figcaption")?.textContent ?? "",
          width: Number(image?.getAttribute("width")) || null,
          height: Number(image?.getAttribute("height")) || null,
        };
      },
    },
  ],
  renderHTML: ({ node }) => [
    "figure",
    { "data-figure": "" },
    ["img", { src: node.attrs.src, alt: node.attrs.alt, width: node.attrs.width, height: node.attrs.height }],
    ["figcaption", {}, node.attrs.caption],
  ],
  addNodeView: () => ReactNodeViewRenderer(FigureView),
});
