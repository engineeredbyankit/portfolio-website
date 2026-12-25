import type { StaticImageData } from "next/image";
import emberCover from "./pictures/cover-ember-street.webp";
import fernCover from "./pictures/cover-fern-hour.webp";
import noonCover from "./pictures/cover-long-way-to-noon.webp";
import tideCover from "./pictures/cover-low-tide.webp";
import violetCover from "./pictures/cover-exit-violet.webp";
import emberSmall from "./pictures/ember-street-1180.webp";
import emberLarge from "./pictures/ember-street-2360.webp";
import fernSmall from "./pictures/fern-hour-1180.webp";
import fernLarge from "./pictures/fern-hour-2360.webp";
import noonSmall from "./pictures/long-way-to-noon-1180.webp";
import noonLarge from "./pictures/long-way-to-noon-2360.webp";
import tideSmall from "./pictures/low-tide-1180.webp";
import tideLarge from "./pictures/low-tide-2360.webp";
import violetSmall from "./pictures/exit-violet-1180.webp";
import violetLarge from "./pictures/exit-violet-2360.webp";

export type Song = {
  id: string;
  title: string;
  artist: string;
  cover: StaticImageData;
  small: StaticImageData;
  large: StaticImageData;
  alt: string;
  /** The page behind the window: its colour, the text on it, and quieter text. */
  field: string;
  ink: string;
  soft: string;
  /** This window is in light mode. */
  light?: boolean;
};

/** Made-up songs with our own covers, played in the real app. */
export const songs: Song[] = [
  {
    id: "low-tide",
    title: "Low Tide",
    artist: "Tin Roof Weather",
    cover: tideCover,
    small: tideSmall,
    large: tideLarge,
    alt: "FlacDeck playing a song with a teal cover. The glass, the play button, the current lyrics line and Up Next are teal too.",
    field: "#0f4a5c",
    ink: "#f1fafa",
    soft: "#b9dbe1",
  },
  {
    id: "fern-hour",
    title: "Fern Hour",
    artist: "Quiet Machinery",
    cover: fernCover,
    small: fernSmall,
    large: fernLarge,
    alt: "FlacDeck playing a song with a green cover, with the whole window in green.",
    field: "#17522f",
    ink: "#f3fbef",
    soft: "#bfdfc3",
  },
  {
    id: "long-way-to-noon",
    title: "Long Way to Noon",
    artist: "Ninth Floor Garden",
    cover: noonCover,
    small: noonSmall,
    large: noonLarge,
    alt: "FlacDeck in light mode, playing a song with an amber cover, with the controls and lyrics in a warm brown.",
    field: "#f2b648",
    ink: "#2b1d13",
    soft: "#5a3e12",
    light: true,
  },
  {
    id: "ember-street",
    title: "Ember Street",
    artist: "Velvet Abacus",
    cover: emberCover,
    small: emberSmall,
    large: emberLarge,
    alt: "FlacDeck playing a song with a red cover, with the whole window in red.",
    field: "#7a111d",
    ink: "#fff2ec",
    soft: "#f3c1ba",
  },
  {
    id: "exit-violet",
    title: "Exit Violet",
    artist: "Paper Satellites",
    cover: violetCover,
    small: violetSmall,
    large: violetLarge,
    alt: "FlacDeck playing a song with a violet cover, with the whole window in violet.",
    field: "#38207a",
    ink: "#f7f0ff",
    soft: "#d2c4f2",
  },
];
