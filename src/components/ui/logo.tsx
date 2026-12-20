import Link from "next/link";

import { SITE } from "@/config/site";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  href?: string;
}

export function Logo({ className, href = ROUTES.home }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label={`${SITE.name} home`}
      className={cn(
        "inline-flex items-center gap-1 font-display text-3xl font-black tracking-tight text-brand uppercase select-none md:text-4xl",
        className,
      )}
    >
      <span aria-hidden>🍿</span>
      <span className="[text-shadow:0_2px_12px_rgb(229_9_20/0.45)]">{SITE.name}</span>
    </Link>
  );
}
