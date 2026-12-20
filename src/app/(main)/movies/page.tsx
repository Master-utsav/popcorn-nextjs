import type { Metadata } from "next";

import { MoviesView } from "@/views/movies-view";

export const metadata: Metadata = { title: "Movies" };

export default function MoviesPage() {
  return <MoviesView />;
}
