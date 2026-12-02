/**
 * The five BecomingHER films. Each one sits beside the part of
 * /becoming-her that it answers, instead of together in one gallery.
 *
 * Every film has three files in public/media/becoming_her/: <id>.mp4,
 * <id>.avif (the still) and <id>.vtt (captions). The stills leave out the
 * title band at the bottom of the recordings.
 */
export type FilmId = "heart" | "learn" | "team" | "families" | "apply";

export type Film = {
  id: FilmId;
  title: string;
  /** For search engines. The page itself shows only the title. */
  body: string;
  /** Whole seconds. */
  seconds: number;
};

export const FILMS: Record<FilmId, Film> = {
  heart: {
    id: "heart",
    title: "The heart behind BecomingHER",
    body: "Why we are making room for girls and young women to explore who they are, recognise their gifts and grow with purpose.",
    seconds: 79,
  },
  learn: {
    id: "learn",
    title: "What will she learn?",
    body: "What the sessions cover, and how each participant puts new skills into action.",
    seconds: 82,
  },
  team: {
    id: "team",
    title: "Meet the team",
    body: "Different experiences and gifts, and one shared commitment: to listen with care and guide responsibly.",
    seconds: 151,
  },
  families: {
    id: "families",
    title: "For parents and guardians",
    body: "What taking part involves, how consent works for under-18s, and how to bring us your questions.",
    seconds: 76,
  },
  apply: {
    id: "apply",
    title: "Before you apply",
    body: "Who can apply, what to check first, and where to get help with the form.",
    seconds: 91,
  },
};

const base = (id: FilmId) => `/media/becoming_her/${id}`;
export const filmSrc = (id: FilmId) => `${base(id)}.mp4`;
export const filmStill = (id: FilmId) => `${base(id)}.avif`;
export const filmCaptions = (id: FilmId) => `${base(id)}.vtt`;

/** 79 → "1 minute 19 seconds", for screen readers. */
export const spokenLength = (seconds: number) => {
  const m = Math.floor(seconds / 60);
  return `${m} minute${m === 1 ? "" : "s"} ${seconds % 60} seconds`;
};
