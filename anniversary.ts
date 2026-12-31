import memory1 from "@/assets/memory-1.webp.asset.json";
import memory2 from "@/assets/memory-2.webp.asset.json";
import memory3 from "@/assets/memory-3.webp.asset.json";
import memory4 from "@/assets/memory-4.webp.asset.json";
import memory5 from "@/assets/memory-5.webp.asset.json";
import memory6 from "@/assets/memory-6.webp.asset.json";
import memory7 from "@/assets/memory-7.webp.asset.json";
import memory8 from "@/assets/memory-8.webp.asset.json";
import memory9 from "@/assets/memory-9.webp.asset.json";
import memory10 from "@/assets/memory-10.webp.asset.json";
import memory11 from "@/assets/memory-11.webp.asset.json";
import memory12 from "@/assets/memory-12.webp.asset.json";
import memory13 from "@/assets/memory-13.webp.asset.json";
import ourVideo from "@/assets/our-video.mp4.asset.json";
import ourVideoPoster from "@/assets/our-video-poster.jpg.asset.json";

// Everything personal about the couple lives here so it is easy to change.
export const couple = {
  from: "Prayash",
  to: "Pyashika",
  nickname: "Sanu",
  // The moment the story began (Nepal time).
  since: "2026-01-01T00:00:00+05:45",
  sinceLabel: "1 January 2026",
} as const;

export type TimeTogether = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

/** Whole days, hours, minutes and seconds between two moments (never negative). */
export function timeTogether(since: Date, now: Date): TimeTogether {
  const total = Math.max(0, Math.floor((now.getTime() - since.getTime()) / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

export type Moment = {
  /** Picture address (the url of an uploaded picture). */
  src: string;
  /** What the picture shows, for people who cannot see it. */
  alt: string;
  /** Short handwritten note under the picture. */
  caption?: string;
};

// The couple's own photos, in the order they appear on the memories wall.
// The wall shows empty frames while this list is empty.
export const moments: readonly Moment[] = [
  { src: memory1.url, alt: "Prayash in his school shirt and tie with Sanu leaning on his shoulder" },
  { src: memory2.url, alt: "Sanu pouting cheek to cheek with Prayash" },
  { src: memory3.url, alt: "Sanu and Prayash taking a selfie, heads together, at a night event" },
  { src: memory4.url, alt: "Sanu and Prayash smiling at each other in the crowd at night" },
  { src: memory5.url, alt: "Sanu laughing behind her hand while Prayash smiles beside her" },
  { src: memory6.url, alt: "Sanu and Prayash grinning together at night" },
  { src: memory7.url, alt: "Sanu smiling in her school uniform while Prayash eats noodles beside her" },
  { src: memory8.url, alt: "Prayash pouting and Sanu sticking her tongue out, both in school uniform" },
  { src: memory9.url, alt: "Sanu blowing a kiss at the camera with Prayash smiling behind her" },
  { src: memory10.url, alt: "Prayash smiling with his head on Sanu's shoulder as she leans over the camera" },
  { src: memory11.url, alt: "Sanu playfully sticking her tongue out at Prayash in a mirror selfie at a shoe shop" },
  { src: memory12.url, alt: "Sanu resting her arm on Prayash's shoulder in a mirror selfie at a shoe shop" },
  { src: memory13.url, alt: "Sanu smiling as Prayash holds her close in a mirror selfie at a shoe shop" },
];

export type MemoryVideo = {
  /** Video address (the url of an uploaded video). */
  src: string;
  /** Still picture shown before the video plays. */
  poster?: string;
};

// The video at the end of the memories page; null hides it behind a "coming soon" frame.
export const memoryVideo: MemoryVideo | null = {
  src: ourVideo.url,
  poster: ourVideoPoster.url,
};

// The big surprise at the end: a rain of gift boxes, one for every day of the year,
// with one big bouquet beside them.
export const gifts = {
  boxes: 365,
} as const;
