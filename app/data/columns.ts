export type TopicId =
  | "constitution"
  | "democracy"
  | "parties"
  | "civil-military"
  | "federalism"
  | "economy"
  | "history"
  | "world";

/** An article in the short form used by the home page and the Archive. The
 *  articles themselves are in the database: see lib/opinions.ts. */
export interface Column {
  id: string;
  slug: string;
  href: string;
  archived: boolean;
  featured: boolean;
  title: string;
  excerpt: string;
  /** The day in Pakistan, e.g. 2026-07-01 */
  date: string;
  category: string;
  /** Null when the category does not belong to one of the topics below. */
  topic: TopicId | null;
  image: string | null;
  words: number;
  minutes: number;
  updatedAt: string;
}

export interface Topic {
  id: TopicId;
  title: string;
  description: string;
  overview: string;
  image: string;
  /** Addresses of the admin portal categories that belong to this topic. */
  categories: string[];
}

const photo = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const topics: Topic[] = [
  {
    id: "constitution",
    title: "Constitution",
    description:
      "The constitutional evolution of Pakistan and its amendments, one by one.",
    overview:
      "These columns follow Pakistan's constitutional development, from the documents that came before 1973 to the amendments that have reshaped the Constitution since. They look at what each change did, how it was passed, and what it meant for Parliament, the courts, and the provinces.",
    image: photo("1589829545856-d10d557cf95f"),
    categories: ["constitution"],
  },
  {
    id: "democracy",
    title: "Democracy & Elections",
    description:
      "Electoral history, democratic evolution, and the conditions for stability.",
    overview:
      "These columns examine Pakistan's electoral history and democratic evolution, and ask wider questions about justice, political culture, journalism, and what makes a political system stable.",
    image: photo("1540910419892-4a36d2c3266c"),
    categories: ["democracy"],
  },
  {
    id: "parties",
    title: "Parties & Leaders",
    description:
      "Political parties, their leaders, and the strategies that define them.",
    overview:
      "These columns trace the history, leadership, and internal crises of Pakistan's political parties, and the decisions that have shaped their fortunes.",
    image: photo("1529107386315-e1a2ed48a620"),
    categories: ["parties-leaders", "politics"],
  },
  {
    id: "civil-military",
    title: "Civil-Military Relations",
    description:
      "The balance between civilian and military institutions in Pakistan.",
    overview:
      "These columns consider the relationship between civilian and military institutions in Pakistan, its historical roots, and its effect on constitutional government.",
    image: photo("1529699211952-734e80c4d42b"),
    categories: ["civil-military-relations"],
  },
  {
    id: "federalism",
    title: "Provinces & Federalism",
    description:
      "Provincial autonomy, devolution, and the debate over new provinces.",
    overview:
      "These columns discuss provincial autonomy, devolution under the 18th Amendment, language and identity, and the continuing debate over new provinces and local government.",
    image: photo("1524661135-423995f22d0b"),
    categories: ["provinces-federalism"],
  },
  {
    id: "economy",
    title: "Economy & Governance",
    description:
      "Economic policy, water management, agriculture, and public administration.",
    overview:
      "These columns look at Pakistan's economic challenges, water management, agriculture, and public administration, and the reforms they call for.",
    image: photo("1500382017468-9049fed747ef"),
    categories: ["economy", "governance"],
  },
  {
    id: "history",
    title: "History & Partition",
    description:
      "The partition of the subcontinent, 1971, and the lessons of history.",
    overview:
      "These columns revisit the partition of the subcontinent, the separation of East Pakistan, and other turning points, and ask what can still be learned from them.",
    image: photo("1461360370896-922624d12aa1"),
    categories: ["history"],
  },
  {
    id: "world",
    title: "World Affairs",
    description:
      "Global governance, the United Nations, and the changing world order.",
    overview:
      "These columns explore global governance, the United Nations, the liberal international order, US-China relations, and the political history of other nations.",
    image: photo("1451187580459-43490279c0fa"),
    categories: ["international-relations"],
  },
];

export const getTopic = (id: string | null) =>
  topics.find((topic) => topic.id === id);

export const topicForCategory = (slug?: string): TopicId | null =>
  topics.find((topic) => slug && topic.categories.includes(slug))?.id ?? null;

/** The topic's title, or the category's name when it has no topic. */
export const labelOf = (column: Column) => getTopic(column.topic)?.title ?? column.category;

/** The article's own picture, or the picture of its topic. */
export const pictureOf = (column: Column, width: number, height: number) =>
  column.image ??
  `${getTopic(column.topic)?.image ?? photo("1455390582262-044cdead277a")}?w=${width}&h=${height}&fit=crop`;

export const formatDate = (day: string) =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export const formatMonth = (month: string) =>
  new Date(`${month}-01T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

/** The months that have articles, oldest first, e.g. 2026-07. */
export const monthsOf = (columns: Column[]) =>
  [...new Set(columns.map((column) => column.date.slice(0, 7)))].sort();
