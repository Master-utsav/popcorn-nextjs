import type { Decimal, ISODateString, ISODateTimeString } from "../common";
import type { Genre } from "../enums";

/**
 * Mirrors `MovieDTO` record.
 * `Set<Genre>` is serialized as a JSON array.
 */
export interface MovieDTO {
  id: number | null;
  movieName: string;
  title: string;
  description: string | null;
  genre: Genre[];
  imageUrl: string | null;
  releasedDate: ISODateString | null;
  rating: Decimal | null;
  createdBy: number | null;
  createdAt: ISODateTimeString | null;
}

/** Payload for `POST /movie` and `PATCH /movie/{id}`. */
export type MovieRequestDTO = Omit<MovieDTO, "id" | "createdAt">;

/** Movie as received from the server — `id` is always present. */
export type MovieResponseDTO = MovieDTO & { id: number };
