"use client";

import { motion } from "motion/react";
import { Info, Play, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { GenreTags } from "@/components/ui/genre-tags";
import { PosterImage } from "@/components/ui/poster-image";
import { formatYear, matchScore } from "@/lib/utils";
import { toast, useMovieStore } from "@/store";
import type { MovieResponseDTO } from "@/types";

export function Hero({ movie }: { movie: MovieResponseDTO }) {
  const selectMovie = useMovieStore((s) => s.selectMovie);

  return (
    <section className="relative h-[80vh] min-h-[520px] w-full overflow-hidden md:h-[92vh]">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      >
        <PosterImage
          src={movie.imageUrl}
          alt={movie.title || movie.movieName}
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
      </motion.div>
      <div className="absolute inset-0 hero-vignette" />

      <div className="relative z-10 flex h-full max-w-2xl flex-col justify-end gap-4 px-4 pb-[18vh] md:px-12">
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-2 text-sm font-semibold tracking-[0.3em] text-muted uppercase"
        >
          <span className="font-display text-2xl tracking-normal text-brand">P</span> Film
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="font-display text-5xl leading-none font-black uppercase text-shadow md:text-7xl"
        >
          {movie.title || movie.movieName}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap items-center gap-3 text-sm"
        >
          <span className="font-semibold text-success">{matchScore(movie.rating)}% Match</span>
          <span>{formatYear(movie.releasedDate)}</span>
          {movie.rating != null && (
            <span className="flex items-center gap-1">
              <Star className="size-4 fill-current text-warning" />{" "}
              {Number(movie.rating).toFixed(1)}
            </span>
          )}
          <GenreTags genres={movie.genre} className="text-muted" />
        </motion.div>

        {movie.description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="line-clamp-3 text-base text-white/90 text-shadow md:text-lg"
          >
            {movie.description}
          </motion.p>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          className="flex gap-3 pt-2"
        >
          <Button
            variant="secondary"
            size="lg"
            onClick={() => toast.info(`Playing "${movie.title}" — enjoy your popcorn! 🍿`)}
          >
            <Play className="size-6 fill-current" /> Play
          </Button>
          <Button variant="ghost" size="lg" onClick={() => selectMovie(movie)}>
            <Info className="size-6" /> More Info
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

export function HeroSkeleton() {
  return (
    <section className="relative h-[80vh] min-h-[520px] w-full md:h-[92vh]">
      <div className="absolute inset-0 skeleton opacity-40" />
      <div className="absolute inset-0 hero-vignette" />
      <div className="relative flex h-full max-w-2xl flex-col justify-end gap-4 px-4 pb-[18vh] md:px-12">
        <div className="h-16 w-3/4 skeleton rounded" />
        <div className="h-4 w-1/2 skeleton rounded" />
        <div className="h-20 w-full skeleton rounded" />
      </div>
    </section>
  );
}
