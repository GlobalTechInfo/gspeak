# gspeak studio

[![Netlify Status](https://api.netlify.com/api/v1/badges/13621358-38e5-499f-856f-5bf71d6ee60a/deploy-status)](https://app.netlify.com/projects/gspeak-studio/deploys)
[![Vercel](https://img.shields.io/badge/Vercel-success-green?logo=vercel&logoColor=white)](https://gspeak-studio.vercel.app)

A text-to-speech web app built with Next.js and [gspeak](https://www.npmjs.com/package/gspeak),
the Google TTS library for Node.js. Type or dictate text, pick one of 82 voices, optionally
translate to the voice language first, then play or download the MP3.

**Open the studio: [gspeak-studio.netlify.app](https://gspeak-studio.netlify.app) Mirror Link: [Vercel](https://gspeak-studio.vercel.app) Give your text a voice.**

## Features

- 82 output voices (every language gspeak supports), with regional variants
- Input language with auto-detect, used for dictation and translation
- Optional translation to the voice language before speaking
- Play in the page, download the MP3, and replay the last four clips from session history
- Browser dictation where the Web Speech API is available (Chromium-based browsers)
- Character counter, sample phrases, `Ctrl + Enter` to generate
- Server-side validation, a 2000-character limit and a per-IP rate limit

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Node `^20.19.0`, `^22.13.0` or `>=24` is required (the range in `engines`).

## How it works

- `app/api/tts/route.ts` - POST endpoint that validates the request, optionally translates the
  text, runs `gspeak`, and returns `audio/mpeg` with the spoken text in `X-Spoken-Text`.
- `components/tts-studio.tsx` - the client studio: languages, dictation, playback, downloads and
  history.
- `lib/translate.ts` - best-effort translation to the voice language. If it fails, the original
  text is spoken and the UI says so.

Request body:

```json
{ "text": "Hello world", "inputLang": "auto", "outputLang": "en", "translate": true }
```

## Build and run

```bash
npm run build
npm start          # serves the production build
```

This app uses a server route, so it is not a static export. Deploy it to any platform that runs
Next.js:

- Vercel: import the repository and deploy (`vercel.json` is included).
- Netlify: import the repository and set the **Base directory** to `web`. The monorepo
  detection only sets the package directory, which would run the library build instead of
  `next build`. The Next.js runtime handles the API route (`netlify.toml` is included).
- Cloudflare: use the [`@opennextjs/cloudflare`](https://opennext.js.org/cloudflare) adapter and
  the Node.js compatibility flag, since the TTS route needs Node APIs.
- Anywhere else: `npm run build && npm start` on a Node `^20.19.0`, `^22.13.0` or `>=24` host.

Set `NEXT_PUBLIC_SITE_URL` to the production origin so canonical, Open Graph, sitemap and robots
URLs are correct.

## Quality checks

- `npm run lint` - ESLint with `eslint-config-next` plus `typescript-eslint` strict type-checked rules
- `npm run typecheck` - `next typegen && tsc --noEmit`
- `npm run format` / `npm run format:check` - Prettier

## Notes

- Text is sent to Google's TTS service through this site's server and is not stored.
- The text limit is 2000 characters per request; long input is split into chunks by gspeak.
- gspeak is MIT-licensed by [GlobalTechInfo](https://github.com/GlobalTechInfo).
