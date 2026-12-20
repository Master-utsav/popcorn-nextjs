"use client";

import { motion } from "motion/react";
import { CalendarDays, Check, Play, Plus, Star, ThumbsUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { PosterImage } from "@/components/ui/poster-image";
import { GENRE_LABELS } from "@/constants/movie";
import { formatDate, formatRating, formatYear, matchScore } from "@/lib/utils";
import { toast, useMovieStore } from "@/store";

/** Global "More info" dialog, driven by `selectedMovie` in the movie store. */
export function MovieDetailsModal() {
  const movie = useMovieStore((s) => s.selectedMovie);
  const selectMovie = useMovieStore((s) => s.selectMovie);
  const myList = useMovieStore((s) => s.myList);
  const toggleMyList = useMovieStore((s) => s.toggleMyList);

  const inList = movie ? myList.includes(movie.id) : false;

  return (
    <Modal open={Boolean(movie)} onClose={() => selectMovie(null)} ariaLabel={movie?.title}>
      {movie && (
        <>
          <div className="relative aspect-video w-full">
            <PosterImage
              src={movie.imageUrl}
              alt={movie.title || movie.movieName}
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
            <div className="absolute right-6 bottom-6 left-6 md:bottom-10 md:left-10">
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="mb-4 font-display text-4xl font-black uppercase text-shadow md:text-6xl"
              >
                {movie.title || movie.movieName}
              </motion.h2>
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  onClick={() => toast.info(`Playing "${movie.title}" 🍿`)}
                >
                  <Play className="size-5 fill-current" /> Play
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full bg-black/40"
                  aria-label={inList ? "Remove from My List" : "Add to My List"}
                  onClick={() => {
                    toggleMyList(movie.id);
                    toast.success(inList ? "Removed from My List" : "Added to My List");
                  }}
                >
                  {inList ? <Check className="size-5" /> : <Plus className="size-5" />}
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full bg-black/40"
                  aria-label="Rate"
                >
                  <ThumbsUp className="size-5" />
                </Button>
              </div>
            </div>
          </div>

          <div className="grid gap-6 p-6 md:grid-cols-[2fr_1fr] md:p-10">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-3 text-sm">
                <span className="font-semibold text-success">
                  {matchScore(movie.rating)}% Match
                </span>
                <span>{formatYear(movie.releasedDate)}</span>
                <span className="rounded border border-white/40 px-1.5 text-xs">HD</span>
              </div>
              {movie.movieName && movie.movieName !== movie.title && (
                <p className="mb-2 text-sm text-muted italic">{movie.movieName}</p>
              )}
              <p className="leading-relaxed text-white/90">
                {movie.description || "No description available."}
              </p>
            </div>

            <dl className="space-y-3 text-sm">
              <div>
                <dt className="inline text-subtle">Genres: </dt>
                <dd className="inline">
                  {movie.genre?.map((g) => GENRE_LABELS[g]).join(", ") || "—"}
                </dd>
              </div>
              <div className="flex items-center gap-1.5">
                <Star className="size-4 fill-current text-warning" />
                <dt className="text-subtle">Rating:</dt>
                <dd>{formatRating(movie.rating)} / 10</dd>
              </div>
              <div className="flex items-center gap-1.5">
                <CalendarDays className="size-4 text-subtle" />
                <dt className="text-subtle">Released:</dt>
                <dd>{formatDate(movie.releasedDate)}</dd>
              </div>
            </dl>
          </div>
        </>
      )}
    </Modal>
  );
}
