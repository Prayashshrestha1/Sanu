import { Heart } from "lucide-react";

import type { Moment } from "@/lib/anniversary";

const tilts = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "-rotate-2", "rotate-1"] as const;
const emptyFrames = [0, 1, 2, 3, 4, 5] as const;

/** Tilted, taped snapshots. Shows empty frames while there are no photos yet. */
export function PhotoWall({ photos }: { photos: readonly Moment[] }) {
  return (
    <ul
      data-testid="photo-wall"
      className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
    >
      {photos.length === 0
        ? emptyFrames.map((i) => (
            <li
              key={i}
              data-testid="empty-frame"
              className={`polaroid mx-auto w-full max-w-xs ${tilts[i % tilts.length] ?? ""}`}
            >
              <span className="tape" aria-hidden="true" />
              <div className="flex aspect-square w-full items-center justify-center bg-accent text-primary">
                <Heart className="size-12 fill-current opacity-60" aria-hidden="true" />
              </div>
              <p className="mt-3 font-script text-3xl leading-none text-primary">Coming soon</p>
            </li>
          ))
        : photos.map((photo, i) => (
            <li
              key={photo.src}
              className={`polaroid mx-auto w-full max-w-xs ${tilts[i % tilts.length] ?? ""}`}
            >
              <span className="tape" aria-hidden="true" />
              <img
                src={photo.src}
                alt={photo.alt}
                {...(i === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
                decoding="async"
                width={800}
                height={800}
                className="aspect-square w-full object-cover"
              />
              {photo.caption ? (
                <p className="mt-3 font-script text-3xl leading-none text-primary">
                  {photo.caption}
                </p>
              ) : null}
            </li>
          ))}
    </ul>
  );
}
