"use client";

import { AnimatePresence, motion } from "motion/react";
import { Bell, ChevronDown, LogOut, Menu, Search, Shield, User, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Logo } from "@/components/ui/logo";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";
import { selectIsAdmin, toast, useAuthStore, useMovieStore } from "@/store";

const NAV_LINKS = [
  { href: ROUTES.browse, label: "Home" },
  { href: ROUTES.movies, label: "Movies" },
  { href: ROUTES.myList, label: "My List" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const isAdmin = useAuthStore(selectIsAdmin);
  const logout = useAuthStore((s) => s.logout);
  const searchQuery = useMovieStore((s) => s.searchQuery);
  const setSearchQuery = useMovieStore((s) => s.setSearchQuery);

  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = isAdmin
    ? [...NAV_LINKS, { href: ROUTES.adminMovies, label: "Manage" } as const]
    : NAV_LINKS;

  async function handleLogout() {
    setMenuOpen(false);
    try {
      await logout();
      toast.success("Signed out. See you soon!");
    } catch {
      // session is cleared regardless
    }
    router.replace(ROUTES.login);
  }

  function openSearch() {
    setSearchOpen(true);
    requestAnimationFrame(() => searchRef.current?.focus());
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-500",
        scrolled
          ? "bg-background/95 shadow-lg backdrop-blur"
          : "bg-gradient-to-b from-black/80 to-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 items-center gap-6 px-4 md:h-18 md:px-12">
        <button
          type="button"
          className="cursor-pointer md:hidden"
          aria-label="Open menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>

        <Logo href={ROUTES.browse} className="text-2xl md:text-3xl" />

        <ul className="hidden items-center gap-5 text-sm md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "transition-colors hover:text-white/70",
                  pathname === link.href ? "font-semibold text-white" : "text-white/80",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-4">
          {/* Search */}
          <div
            className={cn(
              "flex items-center gap-2 border transition-all duration-300",
              searchOpen ? "border-white/80 bg-black/80 px-2 py-1" : "border-transparent",
            )}
          >
            <button
              type="button"
              aria-label="Search"
              onClick={openSearch}
              className="cursor-pointer"
            >
              <Search className="size-5" />
            </button>
            <motion.input
              ref={searchRef}
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (pathname !== ROUTES.browse) router.push(ROUTES.browse);
              }}
              onBlur={() => !searchQuery && setSearchOpen(false)}
              placeholder="Titles, genres, descriptions"
              initial={false}
              animate={{ width: searchOpen ? 220 : 0, opacity: searchOpen ? 1 : 0 }}
              className="bg-transparent text-sm outline-none placeholder:text-white/50"
            />
          </div>

          <Bell className="hidden size-5 md:block" aria-hidden />

          {/* Profile dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setMenuOpen(true)}
            onMouseLeave={() => setMenuOpen(false)}
          >
            <button
              type="button"
              className="flex cursor-pointer items-center gap-1.5"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="grid size-8 place-items-center rounded bg-brand text-sm font-bold uppercase">
                {user?.userName?.[0] ?? "?"}
              </span>
              <ChevronDown
                className={cn("size-4 transition-transform", menuOpen && "rotate-180")}
              />
            </button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full right-0 w-60 pt-3"
                >
                  <div className="rounded border border-border bg-black/95 py-2 text-sm shadow-2xl">
                    <div className="border-b border-border px-4 pb-3">
                      <p className="font-semibold">{user?.userName}</p>
                      <p className="truncate text-xs text-muted">{user?.email}</p>
                    </div>
                    <Link
                      href={ROUTES.profile}
                      className="flex items-center gap-3 px-4 py-2.5 hover:underline"
                      onClick={() => setMenuOpen(false)}
                    >
                      <User className="size-4" /> Account
                    </Link>
                    {isAdmin && (
                      <Link
                        href={ROUTES.adminMovies}
                        className="flex items-center gap-3 px-4 py-2.5 hover:underline"
                        onClick={() => setMenuOpen(false)}
                      >
                        <Shield className="size-4" /> Manage Movies
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="mt-1 flex w-full cursor-pointer items-center gap-3 border-t border-border px-4 py-2.5 hover:underline"
                    >
                      <LogOut className="size-4" /> Sign out of PopCorn
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-background/98 px-4 md:hidden"
          >
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "block border-b border-border py-3",
                    pathname === link.href && "font-semibold text-brand",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
