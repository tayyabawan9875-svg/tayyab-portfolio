import Image from "next/image";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import type { RichNode } from "@/lib/rich-text";

/** Draws saved article content. Text is always escaped by React, and only the
 *  elements listed here can appear. */
export default function RichText({ doc }: { doc: RichNode }) {
  return <div className="article-body">{renderAll(doc.content)}</div>;
}

const renderAll = (nodes: RichNode[] = []) =>
  nodes.map((node, i) => <Fragment key={i}>{renderNode(node)}</Fragment>);

function alignment(node: RichNode): CSSProperties | undefined {
  const value = node.attrs?.textAlign as CSSProperties["textAlign"];
  return value ? { textAlign: value } : undefined;
}

function renderText(node: RichNode): ReactNode {
  return (node.marks ?? []).reduce<ReactNode>((inner, mark) => {
    if (mark.type === "bold") return <strong>{inner}</strong>;
    if (mark.type === "italic") return <em>{inner}</em>;
    if (mark.type === "underline") return <u>{inner}</u>;
    if (mark.type === "strike") return <s>{inner}</s>;
    if (mark.type === "link") {
      const href = String(mark.attrs?.href);
      return /^https?:/i.test(href) ? (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {inner}
        </a>
      ) : (
        <a href={href}>{inner}</a>
      );
    }
    return inner;
  }, node.text);
}

function renderNode(node: RichNode): ReactNode {
  const children = renderAll(node.content);
  switch (node.type) {
    case "text":
      return renderText(node);
    case "hardBreak":
      return <br />;
    case "horizontalRule":
      return <hr />;
    case "paragraph":
      return node.content?.length ? (
        <p dir="auto" style={alignment(node)}>
          {children}
        </p>
      ) : null;
    case "heading": {
      const Tag = `h${Number(node.attrs?.level ?? 2) + 1}` as "h2" | "h3" | "h4";
      return (
        <Tag dir="auto" style={alignment(node)}>
          {children}
        </Tag>
      );
    }
    case "bulletList":
      return <ul dir="auto">{children}</ul>;
    case "orderedList":
      return (
        <ol dir="auto" start={Number(node.attrs?.start ?? 1)}>
          {children}
        </ol>
      );
    case "listItem":
      return <li>{children}</li>;
    case "blockquote":
      return <blockquote dir="auto">{children}</blockquote>;
    case "pullQuote":
      return (
        <aside className="pull-quote" dir="auto">
          {children}
        </aside>
      );
    case "table":
      return (
        <div className="article-table" tabIndex={0} role="region" aria-label="Table">
          <table dir="auto">
            <tbody>{children}</tbody>
          </table>
        </div>
      );
    case "tableRow":
      return <tr>{children}</tr>;
    case "tableHeader":
      return (
        <th colSpan={Number(node.attrs?.colspan ?? 1)} rowSpan={Number(node.attrs?.rowspan ?? 1)}>
          {children}
        </th>
      );
    case "tableCell":
      return (
        <td colSpan={Number(node.attrs?.colspan ?? 1)} rowSpan={Number(node.attrs?.rowspan ?? 1)}>
          {children}
        </td>
      );
    case "figure": {
      const { src, alt, caption, width, height } = node.attrs ?? {};
      return (
        <figure>
          <Image
            src={String(src)}
            alt={String(alt || caption || "")}
            width={Number(width) || 1600}
            height={Number(height) || 1000}
            sizes="(min-width: 768px) 720px, 100vw"
          />
          {caption ? <figcaption dir="auto">{String(caption)}</figcaption> : null}
        </figure>
      );
    }
    default:
      return null;
  }
}
