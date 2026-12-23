export interface LanguageOption {
  code: string;
  name: string;
}

const aliases: Record<string, string | undefined> = {
  iw: "he",
  jw: "jv",
  fil: "tl",
  "zh-yue": "zh-TW",
  "zh-hk": "zh-TW",
  "zh-tw": "zh-TW",
};

export function translationCode(code: string): string {
  const base = code.split("-")[0];
  return aliases[code] ?? aliases[base] ?? base;
}
