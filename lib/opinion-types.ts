import type { RichNode } from "./rich-text";

export type Category = { id: string; name: string; slug: string };

export type Author = {
  name: string;
  designation: string;
  biography: string;
  fullBiography: string;
  avatar: string;
};

/** The author as shown on one article. The designation, biography and default
 *  picture come from the author profile, and only when it is the same person. */
export function articleAuthor(
  article: { authorName: string; authorImage: string | null },
  profile: Author,
): Author {
  if (article.authorName === profile.name)
    return { ...profile, avatar: article.authorImage ?? profile.avatar };
  return {
    name: article.authorName,
    designation: "",
    biography: "",
    fullBiography: "",
    avatar: article.authorImage ?? "",
  };
}

export type OpinionSummary = {
  id: string;
  title: string;
  excerpt: string;
  slug: string;
  authorName: string;
  authorImage: string | null;
  featuredImage: string | null;
  category: Category | null;
  status: "draft" | "published";
  archived: boolean;
  featured: boolean;
  readingTime: number;
  words: number;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type Opinion = OpinionSummary & {
  content: RichNode;
  imageCaption: string;
  imageCredit: string;
  seoTitle: string;
  metaDescription: string;
  socialImage: string | null;
};

/** What the editor sends when saving. */
export type OpinionInput = {
  id?: string;
  title: string;
  excerpt: string;
  slug: string;
  authorName: string;
  authorImage: string | null;
  categoryId: string;
  content: RichNode;
  featuredImage: string | null;
  imageCaption: string;
  imageCredit: string;
  /** True posts it to the Archive, false to the Opinion page. */
  archived: boolean;
  featured: boolean;
  seoTitle: string;
  metaDescription: string;
  socialImage: string | null;
};

/** An article lives on one page at a time. Its other address redirects. */
export const articlePath = (item: { slug: string; archived: boolean }) =>
  `/${item.archived ? "archive" : "opinion"}/${item.slug}`;

export const isScheduled = (item: Pick<OpinionSummary, "status" | "publishedAt">) =>
  item.status === "published" && !!item.publishedAt && new Date(item.publishedAt) > new Date();
