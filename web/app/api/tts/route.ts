import { NextResponse } from "next/server";
import { gSpeak, LANGUAGES } from "gspeak";
import { translateText } from "@/lib/translate";

const MAX_TEXT = 2000;
const WINDOW_MS = 60_000;
const LIMIT = 20;

const hits = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(key: string): boolean {
  const now = Date.now();

  if (hits.size > 500) {
    for (const [entryKey, entry] of hits) {
      if (entry.resetAt <= now) {
        hits.delete(entryKey);
      }
    }
  }

  const current = hits.get(key);
  if (!current || current.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  current.count += 1;
  return current.count > LIMIT;
}

interface TtsRequest {
  text: string;
  inputLang: string;
  outputLang: string;
  translate: boolean;
}

function parseBody(value: unknown): TtsRequest | null {
  if (typeof value !== "object" || value === null) {
    return null;
  }

  const body = value as Record<string, unknown>;
  if (typeof body.text !== "string") {
    return null;
  }

  return {
    text: body.text,
    inputLang: typeof body.inputLang === "string" ? body.inputLang : "auto",
    outputLang: typeof body.outputLang === "string" ? body.outputLang : "en",
    translate: body.translate === true,
  };
}

function clientAddress(request: Request): string {
  const headers = request.headers;
  const forwarded = headers.get("x-forwarded-for")?.split(",");
  const candidate =
    headers.get("cf-connecting-ip") ??
    headers.get("x-vercel-forwarded-for") ??
    headers.get("x-nf-client-connection-ip") ??
    headers.get("x-real-ip") ??
    forwarded?.[forwarded.length - 1];

  const address = candidate?.trim() ?? "";
  return address.length > 0 ? address : "local";
}

function speak(text: string, lang: string): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    new gSpeak(text, lang)
      .stream()
      .on("data", (chunk: Buffer) => {
        chunks.push(chunk);
      })
      .on("end", () => {
        resolve(Buffer.concat(chunks));
      })
      .on("error", (error: Error) => {
        reject(error);
      });
  });
}

export async function POST(request: Request) {
  const ip = clientAddress(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Wait a minute and try again." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = parseBody(body);
  if (!parsed) {
    return NextResponse.json({ error: "Expected a JSON body with a text field." }, { status: 400 });
  }

  const text = parsed.text.trim();
  if (!text) {
    return NextResponse.json({ error: "Enter some text to speak." }, { status: 400 });
  }
  if (text.length > MAX_TEXT) {
    return NextResponse.json(
      { error: `Text is limited to ${MAX_TEXT} characters.` },
      { status: 400 },
    );
  }
  if (!Object.hasOwn(LANGUAGES, parsed.outputLang)) {
    return NextResponse.json({ error: "Unsupported voice language." }, { status: 400 });
  }
  if (parsed.inputLang !== "auto" && !Object.hasOwn(LANGUAGES, parsed.inputLang)) {
    return NextResponse.json({ error: "Unsupported input language." }, { status: 400 });
  }

  let spokenText = text;
  let translated = false;
  let translationFailed = false;

  if (parsed.translate && parsed.inputLang !== parsed.outputLang) {
    const result = await translateText(text, parsed.inputLang, parsed.outputLang);
    if (result) {
      spokenText = result;
      translated = true;
    } else {
      translationFailed = true;
    }
  }

  try {
    const audio = await speak(spokenText, parsed.outputLang);
    const spokenChars = Array.from(spokenText);
    const spokenHeader =
      spokenChars.length > 200 ? `${spokenChars.slice(0, 200).join("")}...` : spokenText;
    return new Response(new Uint8Array(audio), {
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Length": String(audio.byteLength),
        "Cache-Control": "no-store",
        "X-Spoken-Text": encodeURIComponent(spokenHeader),
        "X-Translated": translated ? "1" : "0",
        "X-Translation-Failed": translationFailed ? "1" : "0",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Speech generation failed. Try shorter text or another language." },
      { status: 502 },
    );
  }
}
