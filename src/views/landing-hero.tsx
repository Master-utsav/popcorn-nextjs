"use client";

import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

import { ROUTES } from "@/constants/routes";
import { useAuthHydrated } from "@/hooks/use-auth-hydrated";
import { useAuthStore } from "@/store";

export function LandingHero() {
  const hydrated = useAuthHydrated();
  const user = useAuthStore((s) => s.user);
  const loggedIn = hydrated && Boolean(user);

  return (
    <div className="mx-auto flex max-w-4xl flex-col items-center px-6 pt-24 pb-32 text-center md:pt-36">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-4xl leading-tight font-black md:text-6xl"
      >
        Unlimited movies, endless popcorn, and more
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="mt-4 text-lg md:text-2xl"
      >
        Watch anywhere. Cancel anytime.
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="mt-6 text-muted md:text-lg"
      >
        {loggedIn
          ? `Welcome back, ${user?.userName}. Your movies are waiting.`
          : "Ready to watch? Sign up or sign in to start browsing."}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
        className="mt-6 flex flex-col gap-3 sm:flex-row"
      >
        <Link
          href={loggedIn ? ROUTES.browse : ROUTES.signup}
          className="inline-flex items-center justify-center gap-2 rounded bg-brand px-8 py-3.5 text-xl font-semibold shadow-glow transition hover:bg-brand-hover"
        >
          {loggedIn ? "Continue Watching" : "Get Started"} <ChevronRight className="size-6" />
        </Link>
        {!loggedIn && (
          <Link
            href={ROUTES.login}
            className="inline-flex items-center justify-center rounded border border-white/40 px-8 py-3.5 text-xl font-semibold transition hover:bg-white/10"
          >
            Sign In
          </Link>
        )}
      </motion.div>
    </div>
  );
}
