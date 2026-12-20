import Link from "next/link";

import { Logo } from "@/components/ui/logo";
import { ROUTES } from "@/constants/routes";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col">
      <header className="px-6 py-6 md:px-12">
        <Logo />
      </header>
      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="font-display text-8xl font-black text-brand">404</p>
        <h1 className="text-3xl font-bold md:text-5xl">Lost your way?</h1>
        <p className="max-w-md text-lg text-muted">
          Sorry, we can&apos;t find that page. You&apos;ll find lots to explore on the home page.
        </p>
        <Link
          href={ROUTES.home}
          className="mt-2 rounded bg-white px-6 py-2.5 font-semibold text-black transition hover:bg-white/80"
        >
          PopCorn Home
        </Link>
      </div>
    </main>
  );
}
