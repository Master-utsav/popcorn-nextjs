"use client";

import { useEffect, useMemo } from "react";

import { useMovieStore } from "@/store";
import type { Genre, MovieResponseDTO } from "@/types";

interface UseMoviesResult {
  movies: MovieResponseDTO[];
  filtered: MovieResponseDTO[];
  featured: MovieResponseDTO | null;
  byGenre: Partial<Record<Genre, MovieResponseDTO[]>>;
  topRated: MovieResponseDTO[];
  latest: MovieResponseDTO[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/** Loads the full catalogue once and derives the rows used on the browse page. */
export function useMovies(): UseMoviesResult {
  const movies = useMovieStore((s) => s.movies);
  const status = useMovieStore((s) => s.status);
  const error = useMovieStore((s) => s.error);
  const searchQuery = useMovieStore((s) => s.searchQuery);
  const fetchMovies = useMovieStore((s) => s.fetchMovies);

  useEffect(() => {
    void fetchMovies();
  }, [fetchMovies]);

  return useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = q
      ? movies.filter(
          (m) =>
            m.title?.toLowerCase().includes(q) ||
            m.movieName?.toLowerCase().includes(q) ||
            m.description?.toLowerCase().includes(q),
        )
      : movies;

    const topRated = [...movies]
      .filter((m) => m.rating != null)
      .sort((a, b) => Number(b.rating) - Number(a.rating));

    const latest = [...movies].sort(
      (a, b) => new Date(b.releasedDate ?? 0).getTime() - new Date(a.releasedDate ?? 0).getTime(),
    );

    const byGenre: Partial<Record<Genre, MovieResponseDTO[]>> = {};
    for (const movie of movies) {
      for (const g of movie.genre ?? []) {
        (byGenre[g] ??= []).push(movie);
      }
    }

    return {
      movies,
      filtered,
      featured: topRated[0] ?? movies[0] ?? null,
      byGenre,
      topRated: topRated.slice(0, 15),
      latest: latest.slice(0, 15),
      isLoading: status === "idle" || status === "loading",
      error,
      refetch: () => fetchMovies(true),
    };
  }, [movies, status, error, searchQuery, fetchMovies]);
}
