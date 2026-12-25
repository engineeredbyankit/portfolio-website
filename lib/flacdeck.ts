import { site } from "@/lib/content";

const repo = "https://github.com/engineeredbyankit/flacdeck";

/** The newest release when the site was built. The page asks GitHub for a newer one (download.tsx). */
export const release = {
  version: "1.4",
  bytes: 12_075_891,
  url: `${repo}/releases/download/1.4/FlacDeck-1.4.dmg`,
};

export const flacdeck = {
  name: "FlacDeck",
  url: `${site.url}app/flacdeck/`,
  title: "FlacDeck: free FLAC and hi-res music player for Mac",
  description:
    "FlacDeck is a free, open source FLAC and hi-res music player for Mac. Bit-perfect, folders first, with synced lyrics and an equalizer. Plays ALAC, MP3 and DSD too.",
  lead: "A free, open source FLAC and hi-res music player for the Mac. It plays your files untouched and takes its colours from the song.",
  needs: "For Macs with Apple silicon and macOS 14 or later.",
  /** The Homebrew command. Where there's little room it wraps between these two parts. */
  homebrew: ["brew install --cask", "engineeredbyankit/tap/flacdeck"],
  links: {
    repo,
    latestRelease: "https://api.github.com/repos/engineeredbyankit/flacdeck/releases/latest",
    changelog: `${repo}/blob/main/CHANGELOG.md`,
    releases: `${repo}/releases`,
    issues: `${repo}/issues`,
    sponsor: "https://github.com/sponsors/engineeredbyankit",
  },
};

export const install = {
  title: "Opening it the first time",
  intro: "Apple hasn't checked (notarized) FlacDeck, so macOS stops it once. This is how you let it through.",
  steps: [
    { title: "Drag it to Applications", text: "Open the DMG and drag FlacDeck onto the Applications folder." },
    { title: "Open it once", text: "macOS shows a warning and doesn't open it. That's fine, just click Done." },
    { title: "Allow it", text: "Go to System Settings, Privacy & Security, scroll down and click Open Anyway." },
  ],
  after: "You only do this once. After that FlacDeck updates itself, and it asks you before it installs a new version.",
  homebrew:
    "If you use Homebrew, this command does step 1 for you. Press y when it asks if you trust it, then go on with step 2.",
};

export const looks = {
  title: "Two more looks",
  intro:
    "The pictures above are Liquid Glass. If you like it solid, there are Gallery and Studio. Each look has a dark and a light version, and you can switch whenever you want.",
};

export const features = {
  title: "A music player for your own files",
  items: [
    {
      title: "Plays the file as it is",
      text: "FlacDeck switches your Mac's output to the sample rate of each song and to the most bits it has, so a 24/96 file plays at 96 kHz with all its 24 bits. In exclusive mode no other app mixes into your music.",
    },
    {
      title: "Folders first",
      text: "Your music shows up folder by folder, the way you keep it, from as many folders and drives as you like. Albums, artists and all songs are there too.",
    },
    {
      title: "Lyrics that follow the song",
      text: "They come from your files, from an .lrc file next to the song or from lrclib.net. Once found they're saved, so they work offline too.",
    },
    {
      title: "Your presets come along",
      text: "The equalizer has ten bands, bass and treble. It reads presets from Poweramp, AutoEq, foobar2000, Equalizer APO and a few more. It's off until you turn it on.",
    },
    {
      title: "Music on the DAC, the rest on the speakers",
      text: "Pick the output right in FlacDeck. Unplug the DAC and the music pauses, plug it in again and FlacDeck goes back to it.",
    },
    {
      title: "Almost every format",
      text: "FLAC, ALAC, WAV, AIFF, DSD (played as PCM), APE, WavPack, MP3, AAC, Opus and Ogg Vorbis. An album in one long file with a CUE sheet shows up as its songs.",
    },
    {
      title: "A mini player and a widget",
      text: "The mini player stays on top of your other windows. The play button on the desktop widget works even when FlacDeck is closed.",
    },
    {
      title: "The small things",
      text: "Gapless albums, crossfade, ReplayGain, favourites, a sleep timer, and playlists you can import and export.",
    },
  ],
};

export const story = {
  title: "Why I made it",
  text: "I keep all my music as FLAC files in folders, and I wanted a Mac player that works the way Poweramp does on Android: browse by folder, play the files bit-perfect, and look good doing it. I couldn't find one I liked, so I made FlacDeck.",
};

type Question = { title: string; text: string; link?: { label: string; href: string } };

export const questions: { title: string; items: Question[] } = {
  title: "Questions",
  items: [
    {
      title: "How do I play FLAC files on a Mac?",
      text: "Apple's Music app doesn't take FLAC, so you need a FLAC player or you convert everything first. In FlacDeck you pick the folder your music is in and press play.",
    },
    {
      title: "What does bit-perfect mean?",
      text: "The music gets to your DAC exactly as it is in the file. A Mac normally stays at one sample rate and converts every song to it, FlacDeck switches it for each song. In exclusive mode, Now Playing tells you when a song is bit-perfect.",
    },
    {
      title: "Do I need a DAC for hi-res music?",
      text: "Not up to 96 kHz. The headphone jack of newer Macs plays that by itself, like on a MacBook Air from 2022 or a MacBook Pro from 2021. For more than 96 kHz you need one.",
      link: { label: "Apple's list of these Macs", href: "https://support.apple.com/en-us/108326" },
    },
    {
      title: "Does it stream from Spotify, Tidal or Qobuz?",
      text: "No. It plays the files you have, on your Mac or on a drive.",
    },
    {
      title: "Does it change my files?",
      text: "No, it only reads them. The lyrics it finds, your playlists and the loudness it measures are saved in FlacDeck's own library.",
    },
    {
      title: "Is it really free?",
      text: "Yes. No ads, no subscription and nothing to buy in the app. The code is on GitHub under the MIT license.",
    },
    {
      title: "Do I need an account?",
      text: "No. FlacDeck goes online for lyrics and for updates. Once a day it also counts that it was used, with a random ID and the version, and nothing about your music. You can turn off all three in Settings.",
    },
    {
      title: "Which Mac do I need?",
      text: "One with Apple silicon and macOS 14 or later. Liquid Glass needs macOS 26 or later, the other two looks don't. There's no version for Intel Macs, Windows or phones.",
    },
  ],
};
