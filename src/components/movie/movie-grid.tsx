"use client";

import { AnimatePresence, motion } from "motion/react";

import type { MovieResponseDTO } from "@/types";

import { MovieCard } from "./movie-card";

interface MovieGridProps {
  movies: MovieResponseDTO[];
  emptyMessage?: string;
}

export function MovieGrid({ movies, emptyMessage = "No movies found." }: MovieGridProps) {
  if (!movies.length) {
    return <p className="py-20 text-center text-lg text-muted">{emptyMessage}</p>;
  }

  return (
    <motion.div
      layout
      className="grid grid-cols-2 gap-x-2 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
    >
      <AnimatePresence>
        {movies.map((movie, i) => (
          <MovieCard key={movie.id} movie={movie} index={i} />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

export function MovieGridSkeleton({ count = 12 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-x-2 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="aspect-[2/3] skeleton rounded-md" />
      ))}
    </div>
  );
}
