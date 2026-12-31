import { cn } from "@/lib/utils";

export const inputClass =
  "w-full rounded-md border border-[#bcc6cf] bg-white px-3 py-2.5 text-[0.9375rem] text-[#0f1f2c] placeholder:text-[#75838f] focus:border-[#1d4f86] focus:outline-2 focus:outline-[#1d4f86]/30 disabled:bg-[#f1f4f6] disabled:text-[#5d6b77]";

const looks = {
  primary: "bg-[#021B2C] text-white hover:bg-[#1d4f86]",
  outline: "border border-[#bcc6cf] bg-white text-[#0f1f2c] hover:border-[#021B2C]",
  danger: "bg-[#a4231a] text-white hover:bg-[#841a13]",
  quiet: "text-[#1d4f86] hover:bg-[#e8eef4]",
};
export const buttonClass = (look: keyof typeof looks = "primary", className?: string) =>
  cn(
    "inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4f86] disabled:pointer-events-none disabled:opacity-55 [&_svg]:size-4 [&_svg]:shrink-0",
    looks[look],
    className,
  );
