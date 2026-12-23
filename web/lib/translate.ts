import { translationCode } from "./languages";

const endpoint = "https://clients5.google.com/translate_a/t";
const MAX_CHUNK = 900;

function splitText(text: string, max: number): string[] {
  const chunks: string[] = [];
  let rest = text.trim();

  while (rest.length > max) {
    const window = rest.slice(0, max);
    const breakAt = Math.max(
      window.lastIndexOf(". "),
      window.lastIndexOf("! "),
      window.lastIndexOf("? "),
      window.lastIndexOf("\n"),
      window.lastIndexOf(" "),
    );
    const cut = breakAt > max / 3 ? breakAt + 1 : max;
    chunks.push(rest.slice(0, cut).trim());
    rest = rest.slice(cut).trim();
  }

  if (rest) {
    chunks.push(rest);
  }

  return chunks;
}

function extractTranslation(data: unknown): string | null {
  if (!Array.isArray(data)) {
    return null;
  }

  const parts: string[] = [];
  for (const item of data) {
    if (typeof item === "string") {
      parts.push(item);
    } else if (Array.isArray(item) && typeof item[0] === "string") {
      parts.push(item[0]);
    } else {
      return null;
    }
  }

  return parts.length > 0 ? parts.join("") : null;
}

export async function translateText(
  text: string,
  source: string,
  target: string,
): Promise<string | null> {
  try {
    const translated: string[] = [];

    for (const chunk of splitText(text, MAX_CHUNK)) {
      const params = new URLSearchParams({
        client: "dict-chrome-ex",
        sl: source === "auto" ? "auto" : translationCode(source),
        tl: translationCode(target),
        q: chunk,
      });

      const response = await fetch(`${endpoint}?${params.toString()}`, {
        signal: AbortSignal.timeout(8000),
      });

      if (!response.ok) {
        return null;
      }

      const result = extractTranslation(await response.json());
      if (!result) {
        return null;
      }

      translated.push(result);
    }

    return translated.join(" ");
  } catch {
    return null;
  }
}
