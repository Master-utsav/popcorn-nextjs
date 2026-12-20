import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function formatYear(date: string | null | undefined): string {
  if (!date) return "—";
  const year = new Date(date).getFullYear();
  return Number.isNaN(year) ? "—" : String(year);
}

export function formatDate(date: string | null | undefined): string {
  if (!date) return "—";
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export function formatRating(rating: number | null | undefined): string {
  return rating == null ? "N/A" : Number(rating).toFixed(1);
}

/** Percentage "match" score shown on cards, Netflix style. */
export function matchScore(rating: number | null | undefined): number {
  if (rating == null) return 0;
  return Math.round(Math.min(Math.max(Number(rating), 0), 10) * 10);
}
