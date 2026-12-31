import Image from "next/image";
import Link from "next/link";
import { formatStamp } from "@/lib/format";
import type { OpinionSummary } from "@/lib/opinion-types";
import OpinionActions from "./OpinionActions";
import Status from "./Status";

export default function OpinionTable({ opinions }: { opinions: OpinionSummary[] }) {
  return (
    <div className="rounded-lg border border-[#dbe1e6] bg-white">
      <table className="block w-full text-left text-sm md:table">
        <thead className="sr-only border-b border-[#dbe1e6] text-[#5d6b77] md:not-sr-only md:table-header-group">
          <tr className="md:table-row">
            <th className="px-4 py-3 font-semibold">Article</th>
            <th className="px-3 py-3 font-semibold">Category</th>
            <th className="px-3 py-3 font-semibold">Status</th>
            <th className="hidden px-3 py-3 font-semibold xl:table-cell">Publication date</th>
            <th className="hidden px-3 py-3 font-semibold xl:table-cell">Last updated</th>
            <th className="px-3 py-3 text-right font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody className="block divide-y divide-[#e6eaed] md:table-row-group">
          {opinions.map((opinion) => (
            <tr key={opinion.id} className="flex flex-wrap items-center gap-x-4 px-4 py-3 md:table-row">
              <td className="block w-full md:table-cell md:w-auto md:max-w-sm md:px-4 md:py-3">
                <div className="flex items-center gap-4">
                  <span className="relative h-12 w-18 shrink-0 overflow-hidden rounded bg-[#dfe5ea]">
                    {opinion.featuredImage && (
                      <Image src={opinion.featuredImage} alt="" fill sizes="72px" className="object-cover" />
                    )}
                  </span>
                  <Link
                    href={`/admin/opinions/${opinion.id}/edit`}
                    className="line-clamp-2 text-[0.9375rem] font-semibold text-[#0f1f2c] hover:underline"
                  >
                    {opinion.title}
                    <span className="mt-0.5 block text-[0.8125rem] font-normal text-[#5d6b77]">
                      {opinion.authorName}
                    </span>
                  </Link>
                </div>
              </td>
              <td className="py-2 text-[#46535f] md:px-3">{opinion.category?.name ?? "None"}</td>
              <td className="py-2 md:px-3">
                <Status opinion={opinion} />
              </td>
              <td className="hidden px-3 whitespace-nowrap text-[#46535f] xl:table-cell">
                {opinion.publishedAt ? formatStamp(opinion.publishedAt) : "Not published"}
              </td>
              <td className="hidden px-3 whitespace-nowrap text-[#46535f] xl:table-cell">
                {formatStamp(opinion.updatedAt)}
              </td>
              <td className="ml-auto md:px-3">
                <OpinionActions opinion={opinion} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
