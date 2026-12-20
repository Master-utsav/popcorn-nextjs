import { ChevronRight } from "lucide-react";
import Link from "next/link";

import { Footer } from "@/components/layout/footer";
import { Logo } from "@/components/ui/logo";
import { SITE } from "@/config/site";
import { ROUTES } from "@/constants/routes";
import { LandingHero } from "@/views/landing-hero";

const FEATURES = [
  {
    title: "Enjoy on your TV",
    body: "Watch on smart TVs, consoles, streaming sticks, Blu-ray players and more.",
    emoji: "📺",
  },
  {
    title: "Build your list",
    body: "Save the movies you love to My List and come back whenever you like.",
    emoji: "❤️",
  },
  {
    title: "Watch everywhere",
    body: "Stream unlimited movies on your phone, tablet, laptop and TV.",
    emoji: "🌍",
  },
  {
    title: "Grab the popcorn",
    body: "Top rated picks, fresh releases and every genre — all in one place.",
    emoji: "🍿",
  },
];

export default function LandingPage() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="relative isolate min-h-[90vh] overflow-hidden border-b-8 border-[#232323]">
        {/* Cinematic background */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(229,9,20,0.35),transparent_60%),radial-gradient(ellipse_at_bottom_right,rgba(178,7,16,0.4),transparent_55%),linear-gradient(180deg,#000_0%,#141414_100%)]" />
        <div className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(115deg,rgba(255,255,255,0.03)_0_2px,transparent_2px_80px)]" />

        <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-12">
          <Logo />
          <Link
            href={ROUTES.login}
            className="rounded bg-brand px-4 py-1.5 text-sm font-semibold transition hover:bg-brand-hover"
          >
            Sign In
          </Link>
        </header>

        <LandingHero />
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-4 px-6 py-16 sm:grid-cols-2 md:px-12 lg:grid-cols-4">
        {FEATURES.map((f) => (
          <article
            key={f.title}
            className="rounded-2xl bg-gradient-to-br from-surface-2 to-[#1b0a24] p-6 shadow-lg"
          >
            <span className="mb-4 block text-4xl">{f.emoji}</span>
            <h3 className="mb-2 text-xl font-bold">{f.title}</h3>
            <p className="text-muted">{f.body}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto w-full max-w-3xl px-6 pb-10 text-center">
        <p className="mb-4 text-lg">Ready to watch? Create your {SITE.name} account today.</p>
        <Link
          href={ROUTES.signup}
          className="inline-flex items-center gap-2 rounded bg-brand px-8 py-3 text-xl font-semibold transition hover:bg-brand-hover"
        >
          Get Started <ChevronRight className="size-6" />
        </Link>
      </section>

      <Footer />
    </main>
  );
}
