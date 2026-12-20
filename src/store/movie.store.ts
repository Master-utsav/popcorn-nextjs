import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { DEFAULT_PAGE_SIZE } from "@/constants/movie";
import { movieService } from "@/services";
import type { ApiError, MovieRequestDTO, MovieResponseDTO } from "@/types";

type Status = "idle" | "loading" | "success" | "error";

interface MovieState {
  movies: MovieResponseDTO[];
  status: Status;
  error: string | null;

  /** Paginated catalogue (GET /movie/{page}/{size}) */
  page: number;
  pageSize: number;
  pageItems: MovieResponseDTO[];
  pageStatus: Status;
  hasMore: boolean;

  selectedMovie: MovieResponseDTO | null;
  searchQuery: string;
  myList: number[];
}

interface MovieActions {
  fetchMovies: (force?: boolean) => Promise<void>;
  fetchPage: (page: number, size?: number) => Promise<void>;
  createMovie: (payload: MovieRequestDTO) => Promise<string>;
  updateMovie: (id: number, payload: Partial<MovieRequestDTO>) => Promise<string>;
  deleteMovie: (id: number) => Promise<string>;
  selectMovie: (movie: MovieResponseDTO | null) => void;
  setSearchQuery: (query: string) => void;
  toggleMyList: (id: number) => void;
}

export type MovieStore = MovieState & MovieActions;

export const useMovieStore = create<MovieStore>()(
  persist(
    (set, get) => ({
      movies: [],
      status: "idle",
      error: null,

      page: 0,
      pageSize: DEFAULT_PAGE_SIZE,
      pageItems: [],
      pageStatus: "idle",
      hasMore: true,

      selectedMovie: null,
      searchQuery: "",
      myList: [],

      async fetchMovies(force = false) {
        const { status } = get();
        if (status === "loading" || (status === "success" && !force)) return;
        set({ status: "loading", error: null });
        try {
          const res = await movieService.getAll();
          set({ movies: res.result ?? [], status: "success" });
        } catch (e) {
          set({ status: "error", error: (e as ApiError).message });
        }
      },

      async fetchPage(page, size = get().pageSize) {
        set({ pageStatus: "loading", error: null });
        try {
          const res = await movieService.getPage(page, size);
          const items = res.result ?? [];
          set({
            page,
            pageSize: size,
            pageItems: items,
            hasMore: items.length === size,
            pageStatus: "success",
          });
        } catch (e) {
          set({ pageStatus: "error", error: (e as ApiError).message });
        }
      },

      async createMovie(payload) {
        const res = await movieService.create(payload);
        await get().fetchMovies(true);
        return res.message;
      },

      async updateMovie(id, payload) {
        const res = await movieService.update(id, payload);
        set((s) => ({
          movies: s.movies.map((m) => (m.id === id ? { ...m, ...payload } : m)),
        }));
        return res.message;
      },

      async deleteMovie(id) {
        const res = await movieService.remove(id);
        set((s) => ({
          movies: s.movies.filter((m) => m.id !== id),
          pageItems: s.pageItems.filter((m) => m.id !== id),
          myList: s.myList.filter((x) => x !== id),
        }));
        return res.message;
      },

      selectMovie: (movie) => set({ selectedMovie: movie }),
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      toggleMyList: (id) =>
        set((s) => ({
          myList: s.myList.includes(id) ? s.myList.filter((x) => x !== id) : [...s.myList, id],
        })),
    }),
    {
      name: "popcorn-movies",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ myList: state.myList }),
    },
  ),
);
