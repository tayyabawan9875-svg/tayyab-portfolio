import { createClient } from "@supabase/supabase-js";
import { createImageUpload } from "@/app/admin/actions";
import { MEDIA_BUCKET, supabaseKey, supabaseUrl } from "@/lib/supabase/config";

const accepted = ["image/jpeg", "image/png", "image/webp", "image/gif"];
export const acceptedImages = accepted.join(",");
const MAX_CHOSEN = 15 * 1024 * 1024;
const MAX_STORED = 5 * 1024 * 1024;
const MAX_EDGE = 2200;

export type UploadedImage = { url: string; width: number; height: number };

/** Shrinks large photos and drops hidden details such as location. */
async function prepare(file: File) {
  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error("This file could not be opened as an image.");
  });
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);
  if (file.type === "image/gif") return { blob: file as Blob, width: bitmap.width, height: bitmap.height };
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, width, height);
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/webp", 0.86));
  if (!blob) throw new Error("This image could not be prepared for upload.");
  return { blob, width, height };
}

export async function uploadImage(file: File): Promise<UploadedImage> {
  if (!accepted.includes(file.type)) throw new Error("Please choose a JPG, PNG, WebP or GIF image.");
  if (file.size > MAX_CHOSEN) throw new Error("The image is too large. Please choose one under 15 MB.");
  const { blob, width, height } = await prepare(file);
  if (blob.size > MAX_STORED) throw new Error("The image must be smaller than 5 MB.");

  const permission = await createImageUpload(blob.type, blob.size);
  if (!permission.ok) throw new Error(permission.error);
  const { error } = await createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false, autoRefreshToken: false, storageKey: "upload" },
  })
    .storage.from(MEDIA_BUCKET)
    .uploadToSignedUrl(permission.path, permission.token, blob, {
      contentType: blob.type,
      cacheControl: "31536000",
    });
  if (error) throw new Error("The upload did not finish. Please try again.");
  return { url: permission.url, width, height };
}
