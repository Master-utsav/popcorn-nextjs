import { AuthGuard } from "@/components/auth/auth-guard";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { MovieDetailsModal } from "@/components/movie/movie-details-modal";

export default function MainLayout({ children }: LayoutProps<"/">) {
  return (
    <AuthGuard>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <MovieDetailsModal />
    </AuthGuard>
  );
}
