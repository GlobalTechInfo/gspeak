export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://gspeak.example.com").replace(
  /\/$/,
  "",
);

export const siteName = "gspeak studio";

export const siteDescription =
  "Turn text into natural speech in 82 languages, translate it to the voice language, then play or download the MP3. Powered by gspeak.";

export const npmUrl = "https://www.npmjs.com/package/gspeak";
export const gspeakRepoUrl = "https://github.com/GlobalTechInfo/gspeak";
export const githubUrl = gspeakRepoUrl;
