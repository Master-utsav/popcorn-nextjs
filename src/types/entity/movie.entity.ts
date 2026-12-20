import type { Decimal, ISODateString, ISODateTimeString } from "../common";
import type { Genre } from "../enums";

/**
 * Mirrors the JPA `Movie` entity (table `movies`).
 * Kept for reference / documentation of DB constraints.
 */
export interface MovieEntity {
  id: number;
  /** varchar(150), not null */
  movieName: string;
  /** varchar(200), not null */
  title: string;
  /** TEXT */
  description: string | null;
  /** MySQL SET of Genre, not null */
  genre: Genre[];
  /** varchar(500) */
  imageUrl: string | null;
  releasedDate: ISODateString | null;
  /** DECIMAL(3,1) */
  rating: Decimal | null;
  createdBy: number | null;
  createdAt: ISODateTimeString;
}

export const MOVIE_CONSTRAINTS = {
  movieName: { maxLength: 150 },
  title: { maxLength: 200 },
  imageUrl: { maxLength: 500 },
  rating: { min: 0, max: 10, step: 0.1 },
} as const;
