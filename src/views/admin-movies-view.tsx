"use client";

import { AnimatePresence, motion } from "motion/react";
import { Pencil, Plus, Star, Trash2 } from "lucide-react";
import { useState } from "react";

import { MovieForm } from "@/components/movie/movie-form";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { PosterImage } from "@/components/ui/poster-image";
import { Spinner } from "@/components/ui/spinner";
import { GENRE_LABELS } from "@/constants/movie";
import { useMovies } from "@/hooks/use-movies";
import { formatDate, formatRating } from "@/lib/utils";
import { toast, useAuthStore, useMovieStore } from "@/store";
import type { ApiError, MovieRequestDTO, MovieResponseDTO } from "@/types";

type EditorState = { mode: "create" } | { mode: "edit"; movie: MovieResponseDTO } | null;

export function AdminMoviesView() {
  const { movies, isLoading } = useMovies();
  const user = useAuthStore((s) => s.user);
  const createMovie = useMovieStore((s) => s.createMovie);
  const updateMovie = useMovieStore((s) => s.updateMovie);
  const deleteMovie = useMovieStore((s) => s.deleteMovie);

  const [editor, setEditor] = useState<EditorState>(null);
  const [toDelete, setToDelete] = useState<MovieResponseDTO | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function handleSubmit(payload: MovieRequestDTO) {
    try {
      const message =
        editor?.mode === "edit"
          ? await updateMovie(editor.movie.id, payload)
          : await createMovie(payload);
      toast.success(message);
      setEditor(null);
    } catch (err) {
      toast.error((err as ApiError).message);
    }
  }

  async function handleDelete() {
    if (!toDelete) return;
    setDeleting(true);
    try {
      toast.success(await deleteMovie(toDelete.id));
      setToDelete(null);
    } catch (err) {
      toast.error((err as ApiError).message);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="px-4 pt-28 md:px-12">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold md:text-4xl">Manage Movies</h1>
          <p className="mt-1 text-sm text-muted">{movies.length} titles in the catalogue</p>
        </div>
        <Button onClick={() => setEditor({ mode: "create" })}>
          <Plus className="size-5" /> Add movie
        </Button>
      </div>

      {isLoading ? (
        <div className="grid place-items-center py-20">
          <Spinner />
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-surface-2 text-xs text-muted uppercase">
              <tr>
                <th className="px-4 py-3">Movie</th>
                <th className="px-4 py-3">Genres</th>
                <th className="px-4 py-3">Released</th>
                <th className="px-4 py-3">Rating</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence initial={false}>
                {movies.map((movie) => (
                  <motion.tr
                    key={movie.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, x: -40 }}
                    className="border-t border-border bg-surface transition-colors hover:bg-surface-2"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative h-16 w-11 shrink-0 overflow-hidden rounded">
                          <PosterImage src={movie.imageUrl} alt={movie.title} sizes="44px" />
                        </div>
                        <div>
                          <p className="font-semibold">{movie.title}</p>
                          <p className="text-xs text-subtle">{movie.movieName}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted">
                      {movie.genre?.map((g) => GENRE_LABELS[g]).join(", ")}
                    </td>
                    <td className="px-4 py-3">{formatDate(movie.releasedDate)}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1">
                        <Star className="size-3.5 fill-current text-warning" />
                        {formatRating(movie.rating)}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          aria-label={`Edit ${movie.title}`}
                          onClick={() => setEditor({ mode: "edit", movie })}
                        >
                          <Pencil className="size-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          aria-label={`Delete ${movie.title}`}
                          onClick={() => setToDelete(movie)}
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
          {!movies.length && (
            <p className="py-16 text-center text-muted">No movies yet — add the first one!</p>
          )}
        </div>
      )}

      <Modal
        open={editor !== null}
        onClose={() => setEditor(null)}
        ariaLabel={editor?.mode === "edit" ? "Edit movie" : "Add movie"}
      >
        {editor && user && (
          <MovieForm
            key={editor.mode === "edit" ? editor.movie.id : "new"}
            initial={editor.mode === "edit" ? editor.movie : null}
            createdBy={user.id}
            onSubmit={handleSubmit}
            onCancel={() => setEditor(null)}
          />
        )}
      </Modal>

      <Modal
        open={toDelete !== null}
        onClose={() => setToDelete(null)}
        className="max-w-md"
        ariaLabel="Confirm delete"
      >
        <div className="space-y-4 p-8">
          <h2 className="text-2xl font-bold">Delete movie?</h2>
          <p className="text-muted">
            &ldquo;<span className="text-white">{toDelete?.title}</span>&rdquo; will be permanently
            removed.
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setToDelete(null)}>
              Cancel
            </Button>
            <Button onClick={handleDelete} isLoading={deleting}>
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
