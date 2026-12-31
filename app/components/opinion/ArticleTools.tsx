"use client";

import { useEffect, useState } from "react";
import { Check, Link2, Printer } from "lucide-react";

const button =
  "flex size-10 items-center justify-center rounded-full border border-[#cdd5dc] text-[#021B2C] transition-colors hover:border-[#021B2C] hover:bg-[#021B2C] hover:text-white";

const brands = {
  Facebook:
    "M14 8.5V6.6c0-.9.6-1.1 1-1.1h2.6V1.6L14 1.5c-3.6 0-4.4 2.7-4.4 4.4v2.6H6.5v4h3.1V23H14V12.5h3.1l.5-4H14z",
  WhatsApp:
    "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.859L0 24l6.335-1.51A11.955 11.955 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.006-1.374l-.36-.214-3.732.889.939-3.63-.235-.374A9.818 9.818 0 1 1 12 21.818z",
  LinkedIn:
    "M5.4 22.5H1.1V8.4h4.3v14.1zM3.2 6.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5zm19.7 16h-4.3v-6.9c0-1.6 0-3.7-2.3-3.7s-2.6 1.8-2.6 3.6v7H9.4V8.4h4.1v1.9h.1c.6-1.1 2-2.2 4.1-2.2 4.3 0 5.2 2.9 5.2 6.6v7.8z",
};

export function ArticleTools({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const link = encodeURIComponent(url);
  const share = {
    Facebook: `https://www.facebook.com/sharer/sharer.php?u=${link}`,
    WhatsApp: `https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`,
    LinkedIn: `https://www.linkedin.com/sharing/share-offsite/?url=${link}`,
  };

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy this link:", url);
    }
  }

  return (
    <div data-no-print className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={copy} className={button} aria-label="Copy article link" title="Copy link">
        {copied ? <Check className="size-4.5" /> : <Link2 className="size-4.5" />}
      </button>
      {(Object.keys(share) as (keyof typeof share)[]).map((name) => (
        <a
          key={name}
          href={share[name]}
          target="_blank"
          rel="noopener noreferrer"
          className={button}
          aria-label={`Share on ${name}`}
          title={`Share on ${name}`}
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
            <path d={brands[name]} />
          </svg>
        </a>
      ))}
      <button type="button" onClick={() => window.print()} className={button} aria-label="Print article" title="Print">
        <Printer className="size-4.5" />
      </button>
      <span role="status" className="font-interface text-sm text-[#55636f]">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
}

export function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const article = document.getElementById("article");
      if (!article) return;
      const { top, height } = article.getBoundingClientRect();
      const distance = height - window.innerHeight;
      setProgress(distance > 0 ? Math.min(1, Math.max(0, -top / distance)) : 1);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      data-no-print
      role="progressbar"
      aria-label="Reading progress"
      aria-valuenow={Math.round(progress * 100)}
      className="fixed inset-x-0 top-0 z-60 h-1 origin-left bg-[#c7a45b] rtl:origin-right"
      style={{ transform: `scaleX(${progress})` }}
    />
  );
}
