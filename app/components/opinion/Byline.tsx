import Image from "next/image";
import { formatDay, formatTime, hasTime } from "@/lib/format";
import type { Author } from "@/lib/opinion-types";

export function AuthorAvatar({ author, size }: { author: Author; size: number }) {
  if (!author.avatar)
    return (
      <span
        aria-hidden="true"
        style={{ width: size, height: size, fontSize: size * 0.42 }}
        className="grid shrink-0 place-items-center rounded-full bg-[#021B2C] font-editorial font-semibold text-white"
      >
        {author.name.trim().charAt(0).toUpperCase()}
      </span>
    );
  return (
    <Image
      src={author.avatar}
      alt={`Portrait of ${author.name}`}
      width={size * 2}
      height={size * 2}
      style={{ width: size, height: size }}
      className="shrink-0 rounded-full bg-[#dfe5ea] object-cover object-top"
    />
  );
}

export default function Byline({
  author,
  publishedAt,
  readingTime,
  detailed = false,
}: {
  author: Author;
  publishedAt: string | null;
  readingTime: number;
  /** Adds the designation and a larger portrait, for the article page. */
  detailed?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 font-interface text-sm text-[#55636f]">
      <AuthorAvatar author={author} size={detailed ? 56 : 40} />
      <div>
        <p className={`font-semibold text-[#021B2C] ${detailed ? "text-base" : ""}`}>
          {author.name}
        </p>
        {detailed && author.designation && <p>{author.designation}</p>}
        <p>
          {publishedAt ? (
            <time dateTime={publishedAt}>
              {formatDay(publishedAt)}
              {hasTime(publishedAt) && `, ${formatTime(publishedAt)}`}
            </time>
          ) : (
            "Not published yet"
          )}{" "}
          · {readingTime} min read
        </p>
      </div>
    </div>
  );
}
