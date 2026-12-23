import { Icon, type IconName } from "./icons";

interface Feature {
  icon: IconName;
  title: string;
  body: string;
}

const features: Feature[] = [
  {
    icon: "globe",
    title: "82 voices",
    body: "Every language gspeak supports, from Afrikaans to Cantonese, including regional English, Spanish, Portuguese and Chinese variants.",
  },
  {
    icon: "languages",
    title: "Translate first",
    body: "Type in one language and hear it in another: the text is translated to the voice language before it is spoken.",
  },
  {
    icon: "download",
    title: "MP3 downloads",
    body: "Every clip is a standard MP3 you can play in the page, replay from history, or save for later.",
  },
  {
    icon: "mic",
    title: "Dictation",
    body: "Speak your text with the browser microphone, using the input language you selected. Supported in Chromium-based browsers.",
  },
  {
    icon: "history",
    title: "Session history",
    body: "The last four clips stay one click away while the tab is open, each with its own download link.",
  },
  {
    icon: "code",
    title: "Open source",
    body: "Built on gspeak, an MIT-licensed TypeScript rewrite of gtts. The site is a plain Next.js app you can self-host.",
  },
];

export function Features() {
  return (
    <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((feature) => (
        <article
          key={feature.title}
          className="reveal rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-accent/40 hover:bg-panel-2"
        >
          <div className="grid size-10 place-items-center rounded-lg bg-accent-soft text-accent">
            <Icon name={feature.icon} className="size-5" />
          </div>
          <h3 className="mt-4 text-base font-semibold tracking-tight">{feature.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{feature.body}</p>
        </article>
      ))}
    </div>
  );
}
