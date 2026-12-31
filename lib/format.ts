const timeZone = "Asia/Karachi";

export const formatDay = (iso: string) =>
  new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone,
  }).format(new Date(iso));

export const formatTime = (iso: string) =>
  `${new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone,
  }).format(new Date(iso))} PKT`;

/** The calendar day in Pakistan, such as 2026-09-30. */
export const dayInPakistan = (iso: string) =>
  new Intl.DateTimeFormat("en-CA", { timeZone }).format(new Date(iso));

/** Older columns were recorded with a day but no time, stored as midnight. */
export const hasTime = (iso: string) => (new Date(iso).getTime() + 5 * 3_600_000) % 86_400_000 !== 0;

/** Compact form for admin tables. */
export const formatStamp = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone,
  }).format(new Date(iso));

export const slugify = (text: string) =>
  text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f'’]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 90)
    .replace(/^-+|-+$/g, "");
