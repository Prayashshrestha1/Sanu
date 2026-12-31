import { createFileRoute } from "@tanstack/react-router";
import { Play } from "lucide-react";

import { Divider } from "@/components/Divider";
import { PhotoWall } from "@/components/PhotoWall";
import { couple, memoryVideo, moments } from "@/lib/anniversary";

const title = "Our memories 💕";
const description = `A wall of photos and a video of ${couple.from} and ${couple.nickname}.`;

export const Route = createFileRoute("/memories")({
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
  component: Memories,
});

function Memories() {
  return (
    <main className="bg-petal-glow min-h-svh overflow-x-hidden px-6 pb-24 pt-16">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="font-script text-7xl leading-tight text-primary sm:text-8xl">
          Our memories 💕
        </h1>
        <p className="mt-2 text-xl italic text-muted-foreground">
          Little pieces of us I never want to forget.
        </p>
        <div className="mt-6">
          <Divider />
        </div>

        <section aria-label="Our photos" className="mt-14">
          <PhotoWall photos={moments} />
        </section>

        <section className="mt-20">
          <Divider />
          <h2 className="mt-6 font-script text-6xl text-primary">And one more thing</h2>
          <div className="mx-auto mt-10 max-w-sm overflow-hidden rounded-3xl border border-border bg-card p-3 shadow-romance">
            {memoryVideo ? (
              <video
                data-testid="memory-video"
                src={memoryVideo.src}
                {...(memoryVideo.poster ? { poster: memoryVideo.poster } : {})}
                controls
                playsInline
                preload={memoryVideo.poster ? "none" : "metadata"}
                className="aspect-9/16 w-full rounded-2xl bg-accent object-cover"
              />
            ) : (
              <div
                data-testid="video-coming"
                className="flex aspect-9/16 w-full flex-col items-center justify-center gap-3 rounded-2xl bg-accent text-primary"
              >
                <span className="flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Play className="size-7 fill-current" aria-hidden="true" />
                </span>
                <p className="font-script text-4xl leading-none">Our video is coming soon</p>
              </div>
            )}
          </div>
        </section>

        <p className="mt-16 font-script text-5xl text-primary">
          Forever, {couple.nickname}.
        </p>
      </div>
    </main>
  );
}
