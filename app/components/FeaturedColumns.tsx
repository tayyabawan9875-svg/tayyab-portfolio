import { ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";
import { labelOf, type Column } from "@/app/data/columns";

/** Articles marked as featured in the admin portal, then the newest ones. */
const FeaturedColumns = ({ columns }: { columns: Column[] }) => {
  const [lead, ...items] = [
    ...columns.filter((column) => column.featured),
    ...columns.filter((column) => !column.featured),
  ].slice(0, 4);
  if (!lead) return null;
  return (
    <div className="w-full bg-gray-100 py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 rounded-2xl">
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-12">
        <div className="relative w-full lg:w-[60%] rounded-3xl ">
          <img
            src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&h=900&fit=crop"
            alt="Fountain pen writing on lined paper"
            className="w-full h-[280px] sm:h-[400px] lg:h-150 object-cover rounded-3xl"
          />

          <Link
            href={lead.href}
            className="absolute hover:border-1 border-[#021B2C] -bottom-7 z-50 md:bottom-28 left-4 md:left-24 bg-white rounded-2xl shadow-lg p-4 sm:p-6 w-[85%] sm:w-[70%]">
            <div className="text-xs font-bold text-white bg-[#021B2C] hover:text-white hover:bg-[#021B2C]  tracking-widest uppercase mb-2 inline-block w-auto rounded-md px-3 py-2">
              {labelOf(lead)}
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">
              {lead.title}
            </h3>
          </Link>
        </div>

        <div className="w-full lg:w-[40%] flex flex-col justify-between">
          <div>
            <div className="hidden md:flex flex-col">
              <p className="text-[#021B2C] font-bold tracking-[3px] sm:tracking-[4px] mb-4 text-sm sm:text-base">
                FEATURED
              </p>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold leading-snug text-gray-900 mb-8 sm:mb-10">
                Columns Worth Starting With
              </h1>
            </div>
            <div className="space-y-4 sm:space-y-5 justify-center items-center flex flex-col">
              {items.map((item, i) => {
                const tagColors = [
                  "bg-[#025B9C] text-white hover:bg-[#021B2C] hover:text-white ",
                  "bg-blue-100 text-blue-600 hover:bg-blue-400 hover:text-white",
                  "bg-orange-100 text-orange-600 hover:bg-orange-400 hover:text-white",
                ];

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="block bg-white hover:border-1  border-[#021B2C] rounded-2xl p-4 sm:p-6  w-[85%] sm:w-[100%] shadow-sm hover:shadow-md transition"
                  >
                    <span
                      className={`text-xs uppercase px-3 py-1 rounded-full inline-block ${tagColors[i]}`}
                    >
                      {labelOf(item)}
                    </span>

                    <p className="mt-3 font-medium  text-gray-900 text-md sm:text-base">
                      {item.title}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col justify-between w-full  md:flex-row gap-3 sm:gap-4 mt-8 sm:mt-10">
            <Link href="/archive">
              {" "}
              <button className="bg-[#021B2C] text-white px-6 py-4 w-full rounded-xl flex items-center justify-center gap-2 font-semibold">
                <BookOpen size={18} />
                All Columns
              </button>
            </Link>
            <Link href="/about">
              {" "}
              <button className="border border-gray-900 px-6 py-4 rounded-xl w-full flex items-center justify-center gap-2 font-semibold text-black">
                About Me <ArrowRight size={18} />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedColumns;
