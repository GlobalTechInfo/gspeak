import Link from "next/link";
import { githubUrl, npmUrl, siteName } from "@/lib/site";

const columns = [
  {
    title: "Site",
    links: [
      { label: "Studio", href: "#studio" },
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how" },
    ],
  },
  {
    title: "gspeak",
    links: [
      { label: "npm package", href: npmUrl },
      { label: "GitHub repository", href: githubUrl },
      { label: "README", href: `${githubUrl}#readme` },
    ],
  },
  {
    title: "Reference",
    links: [
      { label: "MIT license", href: "https://opensource.org/license/mit" },
      { label: "Google TTS", href: "https://translate.google.com" },
      { label: "Next.js", href: "https://nextjs.org" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-panel/30">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5" aria-label={`${siteName} home`}>
              <span className="grid size-8 place-items-center rounded-lg bg-accent text-[#06251b]">
                <svg
                  viewBox="0 0 24 24"
                  className="size-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4" />
                </svg>
              </span>
              <span className="text-[17px] font-semibold tracking-tight">
                gspeak<span className="ml-1 font-mono text-xs font-normal text-muted">studio</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Text to speech in 82 languages, with optional translation and MP3 export.
            </p>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-muted">
              Your text is sent to Google&apos;s TTS service through this site&apos;s server and is
              not stored.
            </p>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("#") ? (
                      <a
                        href={link.href}
                        className="text-sm text-foreground/80 transition-colors hover:text-accent"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-foreground/80 transition-colors hover:text-accent"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© gspeak studio · Powered by gspeak (MIT).</p>
          <p className="font-mono">82 languages · MP3 · Next.js</p>
        </div>
      </div>
    </footer>
  );
}
