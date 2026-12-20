import type { Metadata } from "next";

import { AuthGuard } from "@/components/auth/auth-guard";
import { Role } from "@/types";
import { AdminMoviesView } from "@/views/admin-movies-view";

export const metadata: Metadata = { title: "Manage Movies" };

export default function AdminMoviesPage() {
  return (
    <AuthGuard roles={[Role.ADMIN]}>
      <AdminMoviesView />
    </AuthGuard>
  );
}
