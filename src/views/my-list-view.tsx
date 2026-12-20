"use client";

import { MovieGrid, MovieGridSkeleton } from "@/components/movie/movie-grid";
import { useMovies } from "@/hooks/use-movies";
import { useMovieStore } from "@/store";

export function MyListView() {
  const { movies, isLoading } = useMovies();
  const myListIds = useMovieStore((s) => s.myList);
  const myList = movies.filter((m) => myListIds.includes(m.id));

  return (
    <div className="px-4 pt-28 md:px-12">
      <h1 className="mb-8 text-3xl font-bold md:text-4xl">My List</h1>
      {isLoading ? (
        <MovieGridSkeleton count={6} />
      ) : (
        <MovieGrid
          movies={myList}
          emptyMessage="You haven't added any titles to your list yet. Hover a movie and hit + to save it."
        />
      )}
    </div>
  );
}
