"use client";

import { motion } from "motion/react";
import { RefreshCw } from "lucide-react";

import { Hero, HeroSkeleton } from "@/components/movie/hero";
import { MovieGrid } from "@/components/movie/movie-grid";
import { MovieRow, MovieRowSkeleton } from "@/components/movie/movie-row";
import { Button } from "@/components/ui/button";
import { GENRE_LABELS, GENRE_LIST } from "@/constants/movie";
import { useMovies } from "@/hooks/use-movies";
import { useMovieStore } from "@/store";

export function BrowseView() {
  const { movies, filtered, featured, byGenre, topRated, latest, isLoading, error, refetch } =
    useMovies();
  const searchQuery = useMovieStore((s) => s.searchQuery);
  const myListIds = useMovieStore((s) => s.myList);
  const myList = movies.filter((m) => myListIds.includes(m.id));

  if (error && !movies.length) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-6 pt-20 text-center">
        <h1 className="text-3xl font-bold">Oops! Something went wrong.</h1>
        <p className="max-w-md text-muted">{error}</p>
        <Button onClick={() => void refetch()}>
          <RefreshCw className="size-4" /> Try again
        </Button>
      </div>
    );
  }

  if (searchQuery.trim()) {
    return (
      <div className="px-4 pt-28 md:px-12">
        <h1 className="mb-6 text-lg text-muted">
          Results for <span className="font-semibold text-white">&ldquo;{searchQuery}&rdquo;</span>
        </h1>
        <MovieGrid
          movies={filtered}
          emptyMessage={`Your search for "${searchQuery}" did not have any matches.`}
        />
      </div>
    );
  }

  if (isLoading) {
    return (
      <>
        <HeroSkeleton />
        <div className="relative z-10 -mt-24 space-y-10">
          <MovieRowSkeleton />
          <MovieRowSkeleton />
        </div>
      </>
    );
  }

  if (!movies.length || !featured) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3 pt-20 text-center">
        <span className="text-6xl">🍿</span>
        <h1 className="text-2xl font-bold">No movies yet</h1>
        <p className="text-muted">The catalogue is empty. Check back soon!</p>
      </div>
    );
  }

  return (
    <>
      <Hero movie={featured} />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="relative z-10 -mt-24 space-y-4 md:-mt-36"
      >
        <MovieRow title="Top 10 on PopCorn Today" movies={topRated.slice(0, 10)} ranked />
        <MovieRow title="New Releases" movies={latest} />
        {myList.length > 0 && <MovieRow title="My List" movies={myList} />}
        {GENRE_LIST.map((g) => (
          <MovieRow key={g} title={`${GENRE_LABELS[g]} Movies`} movies={byGenre[g] ?? []} />
        ))}
      </motion.div>
    </>
  );
}
