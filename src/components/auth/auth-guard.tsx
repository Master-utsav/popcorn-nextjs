"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import { FullPageSpinner } from "@/components/ui/spinner";
import { ROUTES } from "@/constants/routes";
import { useAuthHydrated } from "@/hooks/use-auth-hydrated";
import { useAuthStore } from "@/store";
import type { Role } from "@/types";

interface AuthGuardProps {
  children: ReactNode;
  /** Restrict to specific roles; users without the role are sent to /browse. */
  roles?: Role[];
}

/** Client-side route protection based on the persisted session user. */
export function AuthGuard({ children, roles }: AuthGuardProps) {
  const router = useRouter();
  const hydrated = useAuthHydrated();
  const user = useAuthStore((s) => s.user);

  const allowed = Boolean(user) && (!roles || (user && roles.includes(user.role)));

  useEffect(() => {
    if (!hydrated) return;
    if (!user) router.replace(ROUTES.login);
    else if (!allowed) router.replace(ROUTES.browse);
  }, [hydrated, user, allowed, router]);

  if (!hydrated || !allowed) return <FullPageSpinner />;
  return <>{children}</>;
}

/** Sends already-authenticated users away from guest-only pages (login/signup). */
export function GuestGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const hydrated = useAuthHydrated();
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    if (hydrated && user) router.replace(ROUTES.browse);
  }, [hydrated, user, router]);

  if (!hydrated || user) return <FullPageSpinner />;
  return <>{children}</>;
}
