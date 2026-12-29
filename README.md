<div align="center">

<img src="https://img.icons8.com/color/96/google-logo.png" alt="gspeak" width="96"/>

# gspeak

**Google Text to Speech for Node.js**

A TypeScript rewrite of [gtts](https://www.npmjs.com/package/gtts) — drop-in compatible.

[![Coverage](https://codecov.io/gh/GlobalTechInfo/gspeak/branch/main/graph/badge.svg)](https://codecov.io/gh/GlobalTechInfo/gspeak)
[![NPM Version](https://img.shields.io/npm/v/gspeak?style=flat-square&label=NPM%20Version&color=red)](https://npmjs.com/package/gspeak)
[![Code Quality](https://img.shields.io/codefactor/grade/github/GlobalTechInfo/gspeak?style=flat-square&label=Code%20Quality)](https://www.codefactor.io/repository/github/GlobalTechInfo/gspeak)
[![Downloads](https://img.shields.io/npm/dw/gspeak?style=flat-square&label=Downloads&color=green)](https://npmjs.com/package/gspeak)
[![JSR Version](https://jsr.io/badges/@globaltech/gspeak?style=flat-square)](https://jsr.io/@globaltech/gspeak)

**Open the studio: [gspeak-studio.netlify.app](https://gspeak-studio.netlify.app) Mirror Link: [Vercel](https://gspeak-studio.vercel.app) Give your text a voice.**

</div>

---

## ✨ Features

- 🔊 Convert any text to speech using **Google TTS**
- 🔷 Full **TypeScript** support
- 🔗 **Drop-in replacement** for `gtts`
- 🌍 **81 languages** supported
- 💾 Save to file or stream directly
- 🖥️ **CLI** included

---

## 📦 Installation

### Node.js (NPM)

```bash
npm i gspeak
```

### Deno / Bun / Modern (JSR)

```bash
deno add @globaltech/gspeak
# or
npx jsr add @globaltech/gspeak
```
---

## 🚀 Quick Start

```ts
import { gSpeak } from 'gspeak'
// Use 'jsr:@globaltech/gspeak' for Deno

const tts = new gSpeak('Hello world', 'en')
tts.save('/tmp/hello.mp3', (err) => {
  if (err) throw err
  console.log('Saved to /tmp/hello.mp3')
})
```
---

## 📥 Import

```ts
import { gSpeak } from 'gspeak'         // ESM ✅

const { gSpeak } = require('gspeak')     // CJS ✅

import { gSpeak } from 'jsr:@globaltech/gspeak' // JSR ✅
```

---

## 📖 Usage

### Save to file

```ts
import { gSpeak } from 'gspeak'

const tts = new gSpeak('Text to speak', 'en')
tts.save('/tmp/output.mp3', (err) => {
  if (err) throw err
  console.log('Done!')
})
```

### Stream (e.g. with Express)

```ts
import express from 'express'
import { gSpeak } from 'gspeak'

const app = express()

app.get('/speak', (req, res) => {
  const tts = new gSpeak(req.query.text as string, req.query.lang as string)
  tts.stream().pipe(res)
})

app.listen(3000, () => {
  console.log('http://localhost:3000/speak?lang=en&text=Hello')
})
```

### List all supported languages

```ts
import { LANGUAGES } from 'gspeak'

console.log(LANGUAGES)
// { af: 'Afrikaans', sq: 'Albanian', ... }

// or via the static getter
import { gSpeak } from 'gspeak'
console.log(gSpeak.languages)
```

### Debug mode

```ts
const tts = new gSpeak('Hello', 'en', true) // 3rd param enables debug logging
```

---

### 🛡️ Deno Permissions
If you are using this package in Deno, you must grant network and file system access:
```bash
deno run --allow-net=translate.google.com --allow-write=/tmp main.ts
```

- --allow-net: Required to connect to the Google TTS API. 
- --allow-write: Required only if you use the .save() method.

---

## 🖥️ CLI

```bash
npm install -g gspeak
gspeak "Hello Google Text to Speech" -l en -o /tmp/hello.mp3
```

| Flag | Alias | Description |
|------|-------|-------------|
| `--language` | `-l` | Language code (default: `en`) |
| `--output` | `-o` | Output file path (required) |
| `--verbose` | `-v` | Print debug messages |

---

## 🌍 Supported Languages (81 total)

| Code | Language |
|------|----------|
| `af` | Afrikaans |
| `sq` | Albanian |
| `am` | Amharic |
| `ar` | Arabic |
| `eu` | Basque |
| `bn` | Bengali |
| `bs` | Bosnian |
| `bg` | Bulgarian |
| `my` | Burmese |
| `ca` | Catalan |
| `zh` | Chinese |
| `zh-cn` | Chinese (Simplified) |
| `zh-tw` | Chinese (Traditional) |
| `zh-yue` | Chinese (Cantonese) |
| `hr` | Croatian |
| `cs` | Czech |
| `da` | Danish |
| `nl` | Dutch |
| `en` | English |
| `en-au` | English (Australia) |
| `en-ca` | English (Canada) |
| `en-in` | English (India) |
| `en-ie` | English (Ireland) |
| `en-uk` | English (United Kingdom) |
| `en-us` | English (United States) |
| `en-za` | English (South Africa) |
| `et` | Estonian |
| `fil` | Filipino |
| `fi` | Finnish |
| `fr` | French |
| `fr-ca` | French (Canada) |
| `fr-fr` | French (France) |
| `gl` | Galician |
| `de` | German |
| `el` | Greek |
| `gu` | Gujarati |
| `ha` | Hausa |
| `iw` | Hebrew |
| `hi` | Hindi |
| `hu` | Hungarian |
| `is` | Icelandic |
| `id` | Indonesian |
| `it` | Italian |
| `ja` | Japanese |
| `jw` | Javanese |
| `kn` | Kannada |
| `km` | Khmer |
| `ko` | Korean |
| `la` | Latin |
| `lv` | Latvian |
| `lt` | Lithuanian |
| `ms` | Malay |
| `ml` | Malayalam |
| `mr` | Marathi |
| `ne` | Nepali |
| `no` | Norwegian |
| `pl` | Polish |
| `pt` | Portuguese |
| `pt-br` | Portuguese (Brazil) |
| `pt-pt` | Portuguese (Portugal) |
| `pa` | Punjabi |
| `ro` | Romanian |
| `ru` | Russian |
| `sr` | Serbian |
| `si` | Sinhala |
| `sk` | Slovak |
| `es` | Spanish |
| `es-es` | Spanish (Spain) |
| `es-us` | Spanish (United States) |
| `su` | Sundanese |
| `sw` | Swahili |
| `sv` | Swedish |
| `tl` | Tagalog |
| `ta` | Tamil |
| `te` | Telugu |
| `th` | Thai |
| `tr` | Turkish |
| `uk` | Ukrainian |
| `ur` | Urdu |
| `vi` | Vietnamese |
| `cy` | Welsh |
---

## 🔄 Migrating from `gtts`

`gspeak` is a drop-in replacement. Just change the import:

```ts
// before
const gTTS = require('gtts')
const tts = new gTTS('Hello', 'en')

// after
const { gSpeak } = require('gspeak')
const tts = new gSpeak('Hello', 'en')
```

Same constructor, same `.save()`, same `.stream()` — nothing else changes.

---

## 🌐 Website

[![Netlify Status](https://api.netlify.com/api/v1/badges/13621358-38e5-499f-856f-5bf71d6ee60a/deploy-status)](https://app.netlify.com/projects/gspeak-studio/deploys)

**Open the studio: [gspeak-studio.netlify.app](https://gspeak-studio.netlify.app) Mirror Link: [Vercel](https://gspeak-studio.vercel.app) Give your text a voice.**

The text-to-speech web app lives in [`web/`](web/) - a Next.js app with the same voices,
optional translation, dictation, playback and MP3 downloads. See
[`web/README.md`](web/README.md) for development and deployment.

The site has its own `package.json`; the root scripts, `deno.json` tools and `tsconfig.json`
exclude it, and `npm publish` only ships `dist/`.

## 📄 License

MIT © [Qasim Ali](https://github.com/GlobalTechInfo)

---

<div align="center">

Made with ❤️ — Thanks for using **gspeak**!

</div>
