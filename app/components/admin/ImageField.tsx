"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import { buttonClass, useNotify } from "./ui";
import { acceptedImages, uploadImage } from "./upload";

export default function ImageField({
  label,
  value,
  onChange,
  round = false,
  fallback,
  onBusyChange,
}: {
  label: string;
  value: string | null;
  onChange: (url: string | null) => void;
  round?: boolean;
  /** Shown when nothing has been uploaded. */
  fallback?: string;
  onBusyChange?: (busy: boolean) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const notify = useNotify();
  const shape = round ? "size-36 rounded-full" : "aspect-[16/10] w-full rounded-md";
  const shown = value ?? fallback;

  useEffect(() => () => void (preview && URL.revokeObjectURL(preview)), [preview]);

  async function choose(file?: File) {
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    onBusyChange?.(true);
    try {
      onChange((await uploadImage(file)).url);
    } catch (error) {
      notify((error as Error).message, { error: true });
    } finally {
      setPreview(null);
      onBusyChange?.(false);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div>
      <div className={`relative overflow-hidden border border-[#dbe1e6] bg-[#eef1f4] ${shape}`}>
        {preview ? (
          <>
            {/* The chosen file, before it has been uploaded. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview} alt="" className="size-full object-cover object-top opacity-50" />
            <span role="status" className="absolute inset-0 grid place-items-center text-sm font-semibold">
              Uploading…
            </span>
          </>
        ) : shown ? (
          <Image src={shown} alt={`${label} preview`} fill sizes="360px" className={`object-cover ${round ? "object-top" : ""}`} />
        ) : (
          <button
            type="button"
            onClick={() => input.current?.click()}
            className="grid size-full place-items-center content-center gap-2 text-sm font-semibold text-[#46535f] hover:bg-[#e3e9ee]"
          >
            <ImagePlus className="size-6" aria-hidden="true" />
            Upload image
          </button>
        )}
      </div>
      <input
        ref={input}
        type="file"
        accept={acceptedImages}
        aria-label={label}
        className="sr-only"
        tabIndex={-1}
        onChange={(e) => choose(e.target.files?.[0])}
      />
      {shown && (
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            className={buttonClass("outline")}
            disabled={!!preview}
            onClick={() => input.current?.click()}
          >
            <ImagePlus aria-hidden="true" />
            Replace
          </button>
          {value && (
            <button
              type="button"
              className={buttonClass("quiet")}
              disabled={!!preview}
              onClick={() => onChange(null)}
            >
              <Trash2 aria-hidden="true" />
              Remove
            </button>
          )}
        </div>
      )}
      <p className="mt-2 text-[0.8125rem] text-[#5d6b77]">JPG, PNG, WebP or GIF, up to 15 MB.</p>
    </div>
  );
}
