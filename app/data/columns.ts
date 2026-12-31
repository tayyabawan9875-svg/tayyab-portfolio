import index from "./columns-index.json";

export type TopicId =
  | "constitution"
  | "democracy"
  | "parties"
  | "civil-military"
  | "federalism"
  | "economy"
  | "history"
  | "world";

export interface Column {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date, e.g. 2026-07-01 */
  date: string;
  topic: TopicId;
  words: number;
  minutes: number;
}

export interface Topic {
  id: TopicId;
  title: string;
  description: string;
  overview: string;
  image: string;
}

/** Newest first. The full text is in columns-content.json. */
export const columns = index as Column[];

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
  },
  {
    id: "democracy",
    title: "Democracy & Elections",
    description:
      "Electoral history, democratic evolution, and the conditions for stability.",
    overview:
      "These columns examine Pakistan's electoral history and democratic evolution, and ask wider questions about justice, political culture, journalism, and what makes a political system stable.",
    image: photo("1540910419892-4a36d2c3266c"),
  },
  {
    id: "parties",
    title: "Parties & Leaders",
    description:
      "Political parties, their leaders, and the strategies that define them.",
    overview:
      "These columns trace the history, leadership, and internal crises of Pakistan's political parties, and the decisions that have shaped their fortunes.",
    image: photo("1529107386315-e1a2ed48a620"),
  },
  {
    id: "civil-military",
    title: "Civil-Military Relations",
    description:
      "The balance between civilian and military institutions in Pakistan.",
    overview:
      "These columns consider the relationship between civilian and military institutions in Pakistan, its historical roots, and its effect on constitutional government.",
    image: photo("1529699211952-734e80c4d42b"),
  },
  {
    id: "federalism",
    title: "Provinces & Federalism",
    description:
      "Provincial autonomy, devolution, and the debate over new provinces.",
    overview:
      "These columns discuss provincial autonomy, devolution under the 18th Amendment, language and identity, and the continuing debate over new provinces and local government.",
    image: photo("1524661135-423995f22d0b"),
  },
  {
    id: "economy",
    title: "Economy & Governance",
    description:
      "Economic policy, water management, agriculture, and public administration.",
    overview:
      "These columns look at Pakistan's economic challenges, water management, agriculture, and public administration, and the reforms they call for.",
    image: photo("1500382017468-9049fed747ef"),
  },
  {
    id: "history",
    title: "History & Partition",
    description:
      "The partition of the subcontinent, 1971, and the lessons of history.",
    overview:
      "These columns revisit the partition of the subcontinent, the separation of East Pakistan, and other turning points, and ask what can still be learned from them.",
    image: photo("1461360370896-922624d12aa1"),
  },
  {
    id: "world",
    title: "World Affairs",
    description:
      "Global governance, the United Nations, and the changing world order.",
    overview:
      "These columns explore global governance, the United Nations, the liberal international order, US-China relations, and the political history of other nations.",
    image: photo("1451187580459-43490279c0fa"),
  },
];

export const getTopic = (id: string | null) =>
  topics.find((topic) => topic.id === id);

export const topicOf = (column: Column) =>
  topics.find((topic) => topic.id === column.topic)!;

export const columnsIn = (id: TopicId) =>
  columns.filter((column) => column.topic === id);

export const columnById = (id: number) =>
  columns.find((column) => column.id === id)!;

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
