import { GENRE_LABELS } from "@/constants/movie";
import { cn } from "@/lib/utils";
import type { Genre } from "@/types";

export function GenreTags({ genres, className }: { genres: Genre[]; className?: string }) {
  if (!genres?.length) return null;
  return (
    <ul className={cn("flex flex-wrap items-center gap-x-2 text-sm", className)}>
      {genres.map((g, i) => (
        <li key={g} className="flex items-center gap-2">
          {i > 0 && <span className="text-subtle">•</span>}
          {GENRE_LABELS[g] ?? g}
        </li>
      ))}
    </ul>
  );
}
