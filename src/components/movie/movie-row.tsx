"use client";

import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

import type { MovieResponseDTO } from "@/types";

import { MovieCard } from "./movie-card";

interface MovieRowProps {
  title: string;
  movies: MovieResponseDTO[];
  ranked?: boolean;
}

export function MovieRow({ title, movies, ranked }: MovieRowProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  if (!movies.length) return null;

  function scroll(direction: "left" | "right") {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.85;
    el.scrollBy({ left: direction === "left" ? -amount : amount, behavior: "smooth" });
  }

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group/row relative"
    >
      <h2 className="mb-2 px-4 text-lg font-semibold md:px-12 md:text-2xl">{title}</h2>

      <div className="relative">
        <button
          type="button"
          aria-label={`Scroll ${title} left`}
          onClick={() => scroll("left")}
          className="absolute inset-y-0 left-0 z-30 hidden w-12 cursor-pointer items-center justify-center bg-black/50 opacity-0 transition group-hover/row:opacity-100 hover:bg-black/70 md:flex"
        >
          <ChevronLeft className="size-8" />
        </button>

        <div
          ref={scrollerRef}
          className="scrollbar-none flex gap-2 overflow-x-auto scroll-smooth px-4 py-6 md:px-12"
        >
          {movies.map((movie, i) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              index={i}
              rank={ranked ? i + 1 : undefined}
              className="w-[38%] sm:w-[28%] md:w-[20%] lg:w-[15.5%]"
            />
          ))}
        </div>

        <button
          type="button"
          aria-label={`Scroll ${title} right`}
          onClick={() => scroll("right")}
          className="absolute inset-y-0 right-0 z-30 hidden w-12 cursor-pointer items-center justify-center bg-black/50 opacity-0 transition group-hover/row:opacity-100 hover:bg-black/70 md:flex"
        >
          <ChevronRight className="size-8" />
        </button>
      </div>
    </motion.section>
  );
}

export function MovieRowSkeleton() {
  return (
    <div className="px-4 md:px-12">
      <div className="mb-4 h-6 w-48 skeleton rounded" />
      <div className="flex gap-2 overflow-hidden">
        {Array.from({ length: 7 }).map((_, i) => (
          <div
            key={i}
            className="aspect-[2/3] w-[38%] shrink-0 skeleton rounded-md sm:w-[28%] md:w-[20%] lg:w-[15.5%]"
          />
        ))}
      </div>
    </div>
  );
}
