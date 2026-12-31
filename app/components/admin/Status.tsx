import { isScheduled, type OpinionSummary } from "@/lib/opinion-types";

export default function Status({ opinion }: { opinion: OpinionSummary }) {
  const scheduled = isScheduled(opinion);
  const label = scheduled ? "Scheduled" : opinion.status === "published" ? "Published" : "Draft";
  const look = scheduled
    ? "bg-[#fdf1d3] text-[#6d4c00]"
    : opinion.status === "published"
      ? "bg-[#dff3e7] text-[#12592f]"
      : "bg-[#e9edf0] text-[#3f4c58]";
  return (
    <span className="flex flex-wrap gap-1.5">
      <span className={`rounded px-2 py-0.5 text-xs font-semibold ${look}`}>{label}</span>
      {opinion.archived && (
        <span className="rounded bg-[#e3eaf6] px-2 py-0.5 text-xs font-semibold text-[#27457a]">
          Archived
        </span>
      )}
    </span>
  );
}
