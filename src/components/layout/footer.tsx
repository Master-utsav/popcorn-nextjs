import { SITE } from "@/config/site";

const FOOTER_LINKS = [
  "FAQ",
  "Help Centre",
  "Account",
  "Media Centre",
  "Investor Relations",
  "Jobs",
  "Ways to Watch",
  "Terms of Use",
  "Privacy",
  "Cookie Preferences",
  "Corporate Information",
  "Contact Us",
];

export function Footer() {
  return (
    <footer className="mx-auto mt-20 w-full max-w-5xl px-6 pb-10 text-sm text-subtle">
      <p className="mb-6">Questions? Contact us.</p>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {FOOTER_LINKS.map((label) => (
          <li key={label}>
            <span className="cursor-pointer underline-offset-2 hover:underline">{label}</span>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-xs">
        © {SITE.name}. Built with Next.js, Tailwind CSS v4, Motion, Zustand &amp; Axios.
      </p>
    </footer>
  );
}
