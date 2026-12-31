import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";

import tulipField from "@/assets/tulip-field.jpg.asset.json";
import { couple } from "@/lib/anniversary";

const title = `Hi ${couple.nickname}`;
const description = `A little surprise in pink tulips, made with love for ${couple.nickname}.`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const floatingHearts = [
  { left: "8%", size: 14, delay: 0, duration: 13 },
  { left: "22%", size: 22, delay: 4, duration: 16 },
  { left: "41%", size: 16, delay: 2, duration: 15 },
  { left: "58%", size: 13, delay: 6, duration: 11 },
  { left: "74%", size: 24, delay: 9, duration: 17 },
  { left: "90%", size: 15, delay: 1, duration: 14 },
] as const;

function Index() {
  return (
    <main className="relative isolate flex min-h-svh flex-col items-center overflow-hidden px-6 pb-16 pt-20 text-center">
      <img
        src={tulipField.url}
        alt=""
        fetchPriority="high"
        width={1008}
        height={1792}
        className="absolute inset-0 -z-20 size-full object-cover object-bottom"
      />
      <div
        className="absolute inset-x-0 top-0 -z-10 h-2/3 bg-linear-to-b from-background/80 to-transparent"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        {floatingHearts.map((h) => (
          <Heart
            key={h.left}
            className="animate-float-up absolute -bottom-8 fill-card text-card opacity-0"
            style={{
              left: h.left,
              width: h.size,
              height: h.size,
              animationDelay: `${h.delay}s`,
              animationDuration: `${h.duration}s`,
            }}
          />
        ))}
      </div>

      <h1 className="font-script text-8xl leading-none text-primary sm:text-9xl">
        Hi {couple.nickname}
      </h1>

      <Link
        to="/anniversary"
        aria-label="Click to see"
        className="mt-14 flex size-32 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-romance transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        <Heart className="animate-heartbeat size-16 fill-current" aria-hidden="true" />
      </Link>
      <p className="mt-5 text-xl italic text-foreground" aria-hidden="true">
        Click to see
      </p>
    </main>
  );
}
