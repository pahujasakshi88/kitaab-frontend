import { API } from "./api";

/**
 * Ek hi jagah se image URL banao.
 * - "http..." wale (Cloudinary) URL as-is, bas Cloudinary par f_auto,q_auto (+ optional width) lagta hai
 * - "/uploads/..." jaise purane relative path ke aage backend ka API lagta hai
 */
export function imageUrl(src?: string | null, width?: number): string | null {
  if (!src) return null;

  if (!src.startsWith("http")) return `${API}${src}`;

  // Cloudinary: chhoti + modern format (webp/avif) wali image maango
  if (src.includes("res.cloudinary.com") && src.includes("/image/upload/")) {
    const t = ["f_auto", "q_auto", ...(width ? ["c_limit", `w_${width}`] : [])];
    return src.replace("/image/upload/", `/image/upload/${t.join(",")}/`);
  }
  return src;
}
