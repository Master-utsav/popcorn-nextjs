"use client";

import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

import { MovieGrid, MovieGridSkeleton } from "@/components/movie/movie-grid";
import { Button } from "@/components/ui/button";
import { DEFAULT_PAGE_SIZE, GENRE_LABELS, GENRE_LIST } from "@/constants/movie";
import { cn } from "@/lib/utils";
import { useMovieStore } from "@/store";
import type { Genre } from "@/types";

const PAGE_SIZES = [12, 24, 48] as const;

/** Paginated catalogue backed by `GET /movie/{pageNumber}/{size}`. */
export function MoviesView() {
  const page = useMovieStore((s) => s.page);
  const pageSize = useMovieStore((s) => s.pageSize);
  const items = useMovieStore((s) => s.pageItems);
  const status = useMovieStore((s) => s.pageStatus);
  const hasMore = useMovieStore((s) => s.hasMore);
  const error = useMovieStore((s) => s.error);
  const fetchPage = useMovieStore((s) => s.fetchPage);

  const [genre, setGenre] = useState<Genre | "ALL">("ALL");

  useEffect(() => {
    void fetchPage(0, DEFAULT_PAGE_SIZE);
  }, [fetchPage]);

  const visible = genre === "ALL" ? items : items.filter((m) => m.genre?.includes(genre));

  function goTo(nextPage: number) {
    void fetchPage(nextPage, pageSize);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="px-4 pt-28 md:px-12">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl font-bold md:text-4xl"
        >
          Movies
        </motion.h1>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Filter by genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value as Genre | "ALL")}
            className="cursor-pointer border border-white/60 bg-black px-3 py-1.5 text-sm"
          >
            <option value="ALL">All Genres</option>
            {GENRE_LIST.map((g) => (
              <option key={g} value={g}>
                {GENRE_LABELS[g]}
              </option>
            ))}
          </select>
          <select
            aria-label="Items per page"
            value={pageSize}
            onChange={(e) => void fetchPage(0, Number(e.target.value))}
            className="cursor-pointer border border-white/60 bg-black px-3 py-1.5 text-sm"
          >
            {PAGE_SIZES.map((s) => (
              <option key={s} value={s}>
                {s} / page
              </option>
            ))}
          </select>
        </div>
      </div>

      {status === "error" ? (
        <p className="py-20 text-center text-brand">{error}</p>
      ) : status === "loading" || status === "idle" ? (
        <MovieGridSkeleton count={pageSize} />
      ) : (
        <MovieGrid movies={visible} emptyMessage="No movies on this page." />
      )}

      <div className="mt-12 flex items-center justify-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Previous page"
          disabled={page === 0 || status === "loading"}
          onClick={() => goTo(page - 1)}
        >
          <ChevronLeft className="size-5" />
        </Button>
        <span
          className={cn(
            "grid min-w-10 place-items-center rounded bg-brand px-3 py-2 text-sm font-bold",
          )}
        >
          {page + 1}
        </span>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Next page"
          disabled={!hasMore || status === "loading"}
          onClick={() => goTo(page + 1)}
        >
          <ChevronRight className="size-5" />
        </Button>
      </div>
    </div>
  );
}
