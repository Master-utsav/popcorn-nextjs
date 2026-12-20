import { GuestGuard } from "@/components/auth/auth-guard";
import { Logo } from "@/components/ui/logo";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="relative isolate flex min-h-screen flex-col">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(229,9,20,0.3),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(178,7,16,0.25),transparent_50%),linear-gradient(180deg,#000,#141414)]" />
      <div className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(115deg,rgba(255,255,255,0.025)_0_2px,transparent_2px_80px)]" />

      <header className="px-6 py-6 md:px-12">
        <Logo />
      </header>

      <main className="flex flex-1 items-start justify-center px-4 pb-16 md:items-center">
        <div className="w-full max-w-md rounded-md bg-black/75 px-8 py-12 shadow-2xl backdrop-blur md:px-16">
          <GuestGuard>{children}</GuestGuard>
        </div>
      </main>
    </div>
  );
}
