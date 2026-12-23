import Link from "next/link";
import { Icon } from "./icons";
import { MobileMenu } from "./mobile-menu";

const links = [
  { href: "#studio", label: "Studio" },
  { href: "#features", label: "Features" },
  { href: "#how", label: "How it works" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label="gspeak studio home">
          <span className="grid size-8 place-items-center rounded-lg bg-accent text-[#06251b] shadow-[0_0_20px_-4px_var(--accent)]">
            <Icon name="volume" className="size-4" />
          </span>
          <span className="text-[17px] font-semibold tracking-tight">
            gspeak<span className="ml-1 font-mono text-xs font-normal text-muted">studio</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-sm text-muted transition-colors hover:bg-white/5 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/GlobalTechInfo/gspeak"
            target="_blank"
            rel="noreferrer"
            className="hidden size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-white/20 hover:text-foreground sm:grid"
            aria-label="gspeak on GitHub"
          >
            <Icon name="github" className="size-4" />
          </a>
          <a
            href="#studio"
            aria-label="Open studio"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-accent px-3 text-sm font-medium text-[#06251b] transition-colors hover:bg-[#4adeaa] sm:px-4"
          >
            <Icon name="play" className="size-3.5" />
            <span className="hidden sm:inline">Open studio</span>
            <span className="hidden min-[380px]:inline sm:hidden">Studio</span>
          </a>

          <MobileMenu links={links} />
        </div>
      </div>
    </header>
  );
}
