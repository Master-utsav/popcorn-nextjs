import { Genre } from "@/types";

export const GENRE_LIST: readonly Genre[] = Object.values(Genre);

export const GENRE_LABELS: Record<Genre, string> = {
  ACTION: "Action",
  COMEDY: "Comedy",
  DRAMA: "Drama",
  HORROR: "Horror",
  SCI_FI: "Sci-Fi",
  THRILLER: "Thriller",
  ROMANCE: "Romance",
  ANIMATION: "Animation",
  DOCUMENTARY: "Documentary",
};

export const DEFAULT_PAGE_SIZE = 12;
