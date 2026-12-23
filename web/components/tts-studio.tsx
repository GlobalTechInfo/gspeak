"use client";

import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import type { LanguageOption } from "@/lib/languages";
import { createRecognition, type SpeechRecognitionLike } from "@/lib/speech";
import { Icon } from "./icons";

const MAX_TEXT = 2000;
const HISTORY_LIMIT = 4;

const samples = [
  { lang: "en", text: "Hello! gspeak turns text into speech in more than eighty languages." },
  { lang: "es", text: "Hola, ¿cómo estás? Esta voz habla español." },
  { lang: "ja", text: "こんにちは。これは日本語の音声です。" },
];

interface AudioClip {
  url: string;
  sourceText: string;
  spokenText: string;
  translated: boolean;
  translationFailed: boolean;
  lang: string;
}

function languageName(languages: LanguageOption[], code: string): string {
  return languages.find((language) => language.code === code)?.name ?? code;
}

function decodeHeader(value: string | null): string {
  if (!value) {
    return "";
  }

  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function errorMessage(data: unknown): string | null {
  if (!data || typeof data !== "object" || !("error" in data)) {
    return null;
  }

  const { error } = data as { error?: unknown };
  return typeof error === "string" ? error : null;
}

export function TtsStudio({ languages }: { languages: LanguageOption[] }) {
  const [text, setText] = useState("");
  const [inputLang, setInputLang] = useState("auto");
  const [outputLang, setOutputLang] = useState("en");
  const [translate, setTranslate] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AudioClip | null>(null);
  const [history, setHistory] = useState<AudioClip[]>([]);
  const [dictating, setDictating] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const urlsRef = useRef<string[]>([]);

  useEffect(() => {
    const urls = urlsRef.current;
    return () => {
      for (const url of urls) {
        URL.revokeObjectURL(url);
      }
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (result && audio) {
      audio.play().catch(() => undefined);
    }
  }, [result]);

  async function generate() {
    const trimmed = (textareaRef.current?.value ?? text).trim();
    if (!trimmed) {
      setError("Enter some text to speak.");
      return;
    }
    if (loading) {
      return;
    }

    setLoading(true);
    setError(null);

    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      controller.abort();
    }, 60_000);

    try {
      const response = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: trimmed, inputLang, outputLang, translate }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as unknown;
        setError(errorMessage(data) ?? `Speech generation failed (${response.status}).`);
        return;
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      urlsRef.current.push(url);

      const clip: AudioClip = {
        url,
        sourceText: trimmed,
        spokenText: decodeHeader(response.headers.get("X-Spoken-Text")) || trimmed,
        translated: response.headers.get("X-Translated") === "1",
        translationFailed: response.headers.get("X-Translation-Failed") === "1",
        lang: outputLang,
      };

      setResult(clip);

      const retained = [clip, ...history];
      const nextHistory = retained.slice(0, HISTORY_LIMIT);
      for (const dropped of retained.slice(HISTORY_LIMIT)) {
        if (dropped.url !== clip.url && !nextHistory.includes(dropped)) {
          URL.revokeObjectURL(dropped.url);
          urlsRef.current = urlsRef.current.filter((item) => item !== dropped.url);
        }
      }
      setHistory(nextHistory);
    } catch {
      if (controller.signal.aborted) {
        setError("The request took too long and was cancelled. Try shorter text.");
      } else {
        setError("Network error - could not reach the speech service.");
      }
    } finally {
      window.clearTimeout(timeout);
      setLoading(false);
    }
  }

  function toggleDictation() {
    if (dictating) {
      recognitionRef.current?.stop();
      setDictating(false);
      return;
    }

    const recognition = createRecognition();
    if (!recognition) {
      setError("Dictation is not supported in this browser.");
      return;
    }

    recognition.lang = inputLang === "auto" ? "en" : inputLang;
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      let transcript = "";
      for (const result of Array.from(event.results).slice(event.resultIndex)) {
        transcript += result[0].transcript;
      }
      setText((previous) => `${previous}${previous ? " " : ""}${transcript.trim()}`.trim());
    };
    recognition.onerror = () => {
      setDictating(false);
    };
    recognition.onend = () => {
      setDictating(false);
    };
    recognition.start();
    recognitionRef.current = recognition;
    setDictating(true);
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLTextAreaElement>) {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      void generate();
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_24px_80px_-32px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-2 border-b border-line bg-panel-2/60 px-4 py-3 sm:px-5">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          tts_studio
        </span>
        <span
          className={`ml-auto inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${
            loading ? "border-warm/30 text-warm" : "border-accent/30 text-accent"
          }`}
        >
          <span
            className={`size-1.5 rounded-full ${loading ? "animate-pulse bg-warm" : "bg-accent"}`}
          />
          {loading ? "working" : "ready"}
        </span>
      </div>

      <div className="p-4 sm:p-6">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setError(null);
          }}
          onKeyDown={handleKeyDown}
          maxLength={MAX_TEXT}
          rows={6}
          placeholder="Type or paste the text you want to hear..."
          className="min-h-36 w-full resize-y rounded-xl border border-line bg-[#0b0f0e] p-4 text-[15px] leading-relaxed text-foreground outline-none transition placeholder:text-muted/60 focus:border-accent/60 focus:ring-2 focus:ring-accent/20"
          aria-label="Text to speak"
        />

        <div className="mt-2 flex items-center justify-between gap-3 font-mono text-[11px] text-muted">
          <span>Ctrl + Enter to generate</span>
          <span className={text.length >= MAX_TEXT ? "text-warm" : undefined}>
            {text.length} / {MAX_TEXT}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">Try</span>
          {samples.map((sample) => (
            <button
              key={sample.lang}
              type="button"
              onClick={() => {
                setText(sample.text);
                setInputLang(sample.lang);
              }}
              className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-accent/40 hover:text-foreground"
            >
              {languageName(languages, sample.lang)}
            </button>
          ))}
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              <Icon name="languages" className="size-3.5 text-accent" />
              Input language
            </span>
            <select
              value={inputLang}
              onChange={(event) => {
                setInputLang(event.target.value);
              }}
              className="h-10 w-full rounded-lg border border-line bg-[#0b0f0e] px-3 text-sm text-foreground outline-none transition focus:border-accent/60 focus:ring-2 focus:ring-accent/20"
            >
              <option value="auto">Auto-detect</option>
              {languages.map((language) => (
                <option key={language.code} value={language.code}>
                  {language.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              <Icon name="volume" className="size-3.5 text-accent" />
              Output voice
            </span>
            <select
              value={outputLang}
              onChange={(event) => {
                setOutputLang(event.target.value);
              }}
              className="h-10 w-full rounded-lg border border-line bg-[#0b0f0e] px-3 text-sm text-foreground outline-none transition focus:border-accent/60 focus:ring-2 focus:ring-accent/20"
            >
              {languages.map((language) => (
                <option key={language.code} value={language.code}>
                  {language.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="mt-3 flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-line bg-[#0b0f0e] px-3 py-2.5 text-sm">
          <span className="flex items-center gap-2 text-muted">
            <Icon name="sparkles" className="size-4 text-accent" />
            Translate to the voice language
          </span>
          <input
            type="checkbox"
            checked={translate}
            onChange={(event) => {
              setTranslate(event.target.checked);
            }}
            className="peer sr-only"
          />
          <span className="relative h-5 w-9 shrink-0 rounded-full bg-white/10 transition peer-checked:bg-accent peer-focus-visible:ring-2 peer-focus-visible:ring-accent/40 after:absolute after:left-0.5 after:top-0.5 after:size-4 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-4" />
        </label>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              void generate();
            }}
            disabled={loading}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-[#06251b] transition-colors hover:bg-[#4adeaa] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <span className="size-4 animate-spin rounded-full border-2 border-[#06251b]/30 border-t-[#06251b]" />
            ) : (
              <Icon name="play" className="size-3.5" />
            )}
            {loading ? "Generating..." : "Generate speech"}
          </button>

          <button
            type="button"
            onClick={toggleDictation}
            aria-pressed={dictating}
            className={`inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm transition-colors ${
              dictating
                ? "border-accent/50 bg-accent-soft text-accent"
                : "border-line text-muted hover:border-white/20 hover:text-foreground"
            }`}
          >
            <Icon name="mic" className="size-4" />
            {dictating ? "Stop dictation" : "Dictate"}
          </button>
        </div>

        {error ? (
          <p
            role="alert"
            className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300"
          >
            {error}
          </p>
        ) : null}

        {result?.translationFailed ? (
          <p className="mt-4 rounded-lg border border-warm/30 bg-warm/10 px-3 py-2 text-sm text-warm">
            Translation was unavailable, so the original text was spoken.
          </p>
        ) : null}

        {result ? (
          <div className="mt-6 rounded-xl border border-accent/25 bg-accent-soft/40 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                output.mp3 · {languageName(languages, result.lang)}
              </p>
              <a
                href={result.url}
                download={`gspeak-${result.lang}.mp3`}
                className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-foreground"
              >
                <Icon name="download" className="size-3.5" />
                Download MP3
              </a>
            </div>
            <audio ref={audioRef} src={result.url} controls className="mt-3 w-full" />
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {result.translated ? <span className="text-accent">Translated · </span> : null}
              {result.spokenText}
            </p>
          </div>
        ) : null}

        {history.length > 1 ? (
          <div className="mt-6 border-t border-line pt-5">
            <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              <Icon name="history" className="size-3.5" />
              Session history
            </p>
            <ul className="mt-3 space-y-1.5">
              {history
                .filter((clip) => clip.url !== result?.url)
                .map((clip, index) => (
                  <li
                    key={`${clip.url}-${index}`}
                    className="flex items-center gap-3 rounded-lg border border-line/60 px-3 py-2"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setResult(clip);
                      }}
                      className="grid size-7 shrink-0 place-items-center rounded-full bg-accent/10 text-accent transition-colors hover:bg-accent/20"
                      aria-label={`Play ${languageName(languages, clip.lang)} clip`}
                    >
                      <Icon name="play" className="size-3" />
                    </button>
                    <span className="min-w-0 flex-1 truncate text-sm text-muted">
                      {clip.spokenText}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] uppercase text-muted">
                      {clip.lang}
                    </span>
                    <a
                      href={clip.url}
                      download={`gspeak-${clip.lang}.mp3`}
                      className="shrink-0 text-muted transition-colors hover:text-foreground"
                      aria-label="Download clip"
                    >
                      <Icon name="download" className="size-3.5" />
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  );
}
