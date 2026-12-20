"use client";

import { motion } from "motion/react";
import { Check, ChevronDown, Play, Plus, Star } from "lucide-react";

import { PosterImage } from "@/components/ui/poster-image";
import { GENRE_LABELS } from "@/constants/movie";
import { cn, formatYear, matchScore } from "@/lib/utils";
import { useMovieStore } from "@/store";
import type { MovieResponseDTO } from "@/types";

interface MovieCardProps {
  movie: MovieResponseDTO;
  index?: number;
  className?: string;
  /** Rank badge for "Top 10" style rows. */
  rank?: number;
}

export function MovieCard({ movie, index = 0, className, rank }: MovieCardProps) {
  const selectMovie = useMovieStore((s) => s.selectMovie);
  const inList = useMovieStore((s) => s.myList.includes(movie.id));
  const toggleMyList = useMovieStore((s) => s.toggleMyList);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.4) }}
      whileHover={{ scale: 1.08, zIndex: 20, transition: { duration: 0.25 } }}
      className={cn("group relative shrink-0 cursor-pointer rounded-md bg-surface", className)}
      onClick={() => selectMovie(movie)}
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-md">
        <PosterImage src={movie.imageUrl} alt={movie.title || movie.movieName} />
        {rank != null && (
          <span className="absolute bottom-1 left-1 font-display text-6xl leading-none font-black text-black [-webkit-text-stroke:2px_white]">
            {rank}
          </span>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Hover details */}
        <div className="absolute inset-x-0 bottom-0 translate-y-4 p-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <div className="mb-2 flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-full bg-white text-black">
              <Play className="size-4 fill-current" />
            </span>
            <button
              type="button"
              aria-label={inList ? "Remove from My List" : "Add to My List"}
              onClick={(e) => {
                e.stopPropagation();
                toggleMyList(movie.id);
              }}
              className="grid size-8 cursor-pointer place-items-center rounded-full border-2 border-white/60 bg-black/50 hover:border-white"
            >
              {inList ? <Check className="size-4" /> : <Plus className="size-4" />}
            </button>
            <span className="ml-auto grid size-8 place-items-center rounded-full border-2 border-white/60 bg-black/50">
              <ChevronDown className="size-4" />
            </span>
          </div>
          <h3 className="line-clamp-1 text-sm font-semibold">{movie.title || movie.movieName}</h3>
          <div className="mt-1 flex items-center gap-2 text-xs">
            <span className="font-semibold text-success">{matchScore(movie.rating)}% Match</span>
            <span className="border border-white/40 px-1">{formatYear(movie.releasedDate)}</span>
            {movie.rating != null && (
              <span className="flex items-center gap-0.5">
                <Star className="size-3 fill-current text-warning" />
                {Number(movie.rating).toFixed(1)}
              </span>
            )}
          </div>
          <p className="mt-1 line-clamp-1 text-xs text-muted">
            {movie.genre?.map((g) => GENRE_LABELS[g]).join(" • ")}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
