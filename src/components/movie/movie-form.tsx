"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { GENRE_LABELS, GENRE_LIST } from "@/constants/movie";
import { cn } from "@/lib/utils";
import {
  MOVIE_CONSTRAINTS,
  type Genre,
  type MovieRequestDTO,
  type MovieResponseDTO,
} from "@/types";

interface MovieFormProps {
  initial?: MovieResponseDTO | null;
  createdBy: number;
  onSubmit: (payload: MovieRequestDTO) => Promise<void>;
  onCancel: () => void;
}

interface FormState {
  movieName: string;
  title: string;
  description: string;
  genre: Genre[];
  imageUrl: string;
  releasedDate: string;
  rating: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

function toFormState(m?: MovieResponseDTO | null): FormState {
  return {
    movieName: m?.movieName ?? "",
    title: m?.title ?? "",
    description: m?.description ?? "",
    genre: m?.genre ?? [],
    imageUrl: m?.imageUrl ?? "",
    releasedDate: m?.releasedDate ?? "",
    rating: m?.rating != null ? String(m.rating) : "",
  };
}

export function MovieForm({ initial, createdBy, onSubmit, onCancel }: MovieFormProps) {
  const [form, setForm] = useState<FormState>(() => toFormState(initial));
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  const set =
    (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  function toggleGenre(g: Genre) {
    setForm((f) => ({
      ...f,
      genre: f.genre.includes(g) ? f.genre.filter((x) => x !== g) : [...f.genre, g],
    }));
  }

  function validate(): boolean {
    const next: Errors = {};
    const c = MOVIE_CONSTRAINTS;
    if (!form.movieName.trim()) next.movieName = "Movie name is required.";
    else if (form.movieName.length > c.movieName.maxLength)
      next.movieName = `Max ${c.movieName.maxLength} characters.`;
    if (!form.title.trim()) next.title = "Title is required.";
    else if (form.title.length > c.title.maxLength)
      next.title = `Max ${c.title.maxLength} characters.`;
    if (!form.genre.length) next.genre = "Select at least one genre.";
    if (form.imageUrl.length > c.imageUrl.maxLength)
      next.imageUrl = `Max ${c.imageUrl.maxLength} characters.`;
    if (form.rating) {
      const r = Number(form.rating);
      if (Number.isNaN(r) || r < c.rating.min || r > c.rating.max)
        next.rating = `Rating must be between ${c.rating.min} and ${c.rating.max}.`;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await onSubmit({
        movieName: form.movieName.trim(),
        title: form.title.trim(),
        description: form.description.trim() || null,
        genre: form.genre,
        imageUrl: form.imageUrl.trim() || null,
        releasedDate: form.releasedDate || null,
        rating: form.rating ? Math.round(Number(form.rating) * 10) / 10 : null,
        createdBy: initial?.createdBy ?? createdBy,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6 md:p-8">
      <h2 className="text-2xl font-bold">{initial ? "Edit Movie" : "Add New Movie"}</h2>

      <div className="grid gap-4 md:grid-cols-2">
        <Input
          label="Movie name"
          value={form.movieName}
          onChange={set("movieName")}
          error={errors.movieName}
        />
        <Input label="Title" value={form.title} onChange={set("title")} error={errors.title} />
      </div>

      <Textarea
        label="Description"
        value={form.description}
        onChange={set("description")}
        error={errors.description}
      />

      <Input
        label="Poster image URL"
        type="url"
        value={form.imageUrl}
        onChange={set("imageUrl")}
        error={errors.imageUrl}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Input
          label="Release date"
          type="date"
          value={form.releasedDate}
          onChange={set("releasedDate")}
          error={errors.releasedDate}
        />
        <Input
          label="Rating (0 – 10)"
          type="number"
          step={MOVIE_CONSTRAINTS.rating.step}
          min={MOVIE_CONSTRAINTS.rating.min}
          max={MOVIE_CONSTRAINTS.rating.max}
          value={form.rating}
          onChange={set("rating")}
          error={errors.rating}
        />
      </div>

      <fieldset>
        <legend className="mb-2 text-sm text-muted">Genres</legend>
        <div className="flex flex-wrap gap-2">
          {GENRE_LIST.map((g) => {
            const active = form.genre.includes(g);
            return (
              <button
                key={g}
                type="button"
                onClick={() => toggleGenre(g)}
                aria-pressed={active}
                className={cn(
                  "cursor-pointer rounded-full border px-3 py-1 text-sm transition",
                  active
                    ? "border-brand bg-brand text-white"
                    : "border-white/25 text-muted hover:border-white hover:text-white",
                )}
              >
                {GENRE_LABELS[g]}
              </button>
            );
          })}
        </div>
        {errors.genre && <p className="mt-1.5 text-sm text-brand">{errors.genre}</p>}
      </fieldset>

      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" isLoading={submitting}>
          {initial ? "Save changes" : "Add movie"}
        </Button>
      </div>
    </form>
  );
}
