import { LANGUAGES } from "gspeak";
import { Features } from "@/components/features";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TtsStudio } from "@/components/tts-studio";
import { Waveform } from "@/components/waveform";
import type { LanguageOption } from "@/lib/languages";
import { githubUrl, npmUrl, siteDescription, siteName, siteUrl } from "@/lib/site";

const steps = [
  {
    title: "Write or dictate",
    body: "Type your text, paste it, or use the mic in a supported browser. Input language drives dictation and translation.",
  },
  {
    title: "Pick the voice",
    body: "Choose one of 82 output voices. Leave translation on to hear the text in that language even if you wrote it in another.",
  },
  {
    title: "Play or download",
    body: "Listen in the page, replay any clip from the session history, or save it as an MP3.",
  },
];

const previewChips = ["Hello world", "Hola mundo", "こんにちは"];

export default function Home() {
  const languages: LanguageOption[] = Object.entries(LANGUAGES)
    .map(([code, name]) => ({ code, name }))
    .sort((a, b) => a.name.localeCompare(b.name));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: siteName,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Any",
    description: siteDescription,
    url: siteUrl,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    sameAs: [npmUrl, githubUrl],
    isBasedOn: npmUrl,
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#06251b]"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <section className="relative overflow-hidden border-b border-line">
          <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-24 lg:pt-24">
            <div className="enter">
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/70 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                <span className="size-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
                Google TTS · 82 languages · MP3
              </p>

              <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
                Give your text a <span className="text-accent">voice</span>.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Type or dictate your text, choose a language, and gspeak turns it into natural
                speech you can play or download - translated to the voice language first if you
                want.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#studio"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-[#06251b] shadow-[0_0_24px_-6px_var(--accent)] transition-colors hover:bg-[#4adeaa]"
                >
                  <Icon name="play" className="size-3.5" />
                  Open the studio
                </a>
                <a
                  href={npmUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-panel/60 px-5 text-sm font-medium text-foreground transition-colors hover:border-white/20 hover:bg-panel"
                >
                  <Icon name="box" className="size-4" />
                  gspeak on npm
                </a>
              </div>

              <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Text in · MP3 out · No account
              </p>
            </div>

            <div className="enter enter-delay">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-8 rounded-[2.5rem] bg-accent/10 blur-3xl"
                />
                <div className="relative rounded-2xl border border-line bg-panel p-5 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.8)] sm:p-6">
                  <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-muted">
                    <span className="flex items-center gap-2">
                      <Icon name="volume" className="size-3.5 text-accent" />
                      preview.mp3
                    </span>
                    <span className="rounded-full border border-line px-2 py-0.5">en-us</span>
                  </div>

                  <Waveform bars={32} className="mt-7 h-16 text-accent" />

                  <div className="mt-7 flex items-center justify-between font-mono text-[11px] text-muted">
                    <span>00:03</span>
                    <span>MP3 · mono</span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {previewChips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-muted"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="studio" className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-3xl">
            <SectionHeading kicker="## studio" title="Text in, speech out.">
              Eighty-two voices, optional translation, and an MP3 for every clip.
            </SectionHeading>
            <div className="mt-10">
              <TtsStudio languages={languages} />
            </div>
            <p className="mt-4 text-center text-xs text-muted">
              Text is sent to Google&apos;s TTS service through this server and is not stored.
            </p>
          </div>
        </section>

        <section id="features" className="border-y border-line bg-panel/20">
          <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
            <SectionHeading kicker="## features" title="Small tool, plenty of voices.">
              Everything you need to turn a paragraph into audio, without an account or a render
              queue.
            </SectionHeading>
            <Features />
          </div>
        </section>

        <section id="how" className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
          <SectionHeading kicker="## how" title="Three steps.">
            From a sentence to an MP3 in a few seconds.
          </SectionHeading>
          <ol className="mt-12 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="reveal rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-accent/40"
              >
                <span className="font-mono text-sm text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-base font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
