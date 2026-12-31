import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Heart } from "lucide-react";

import bouquet from "@/assets/tulip-bouquet.webp.asset.json";
import { Divider } from "@/components/Divider";
import { couple } from "@/lib/anniversary";

const title = `Happy Anniversary ${couple.nickname}`;
const description = `Pink tulips and a letter from ${couple.from}, for our first anniversary.`;

export const Route = createFileRoute("/anniversary")({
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
  component: Anniversary,
});

function Anniversary() {
  const [open, setOpen] = useState(false);
  const envelope = useRef<HTMLButtonElement>(null);

  const fold = () => {
    setOpen(false);
    envelope.current?.scrollIntoView({ block: "center" });
    envelope.current?.focus({ preventScroll: true });
  };

  return (
    <main className="bg-petal-glow overflow-x-hidden">
      <section className="px-6 pt-16 text-center">
        <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">One year of us</p>
        <h1 className="mt-4 font-script text-7xl leading-tight text-primary sm:text-8xl">
          Happy Anniversary {couple.nickname}
        </h1>
        <img
          src={bouquet.url}
          alt="A big bouquet of pink tulips wrapped in pink paper and tied with a ribbon"
          width={900}
          height={1200}
          fetchPriority="high"
          className="mx-auto mt-8 h-auto w-full max-w-md"
        />
        <p className="mx-auto mt-6 max-w-md text-3xl italic leading-snug sm:text-4xl">
          Here’s a flower for my beautiful baby
        </p>
      </section>

      <section className="px-6 py-20 text-center">
        <Divider />
        <div className="mx-auto mt-10 max-w-2xl">
          <button
            ref={envelope}
            type="button"
            aria-label={open ? "Close the envelope" : "Open the envelope"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative mx-auto block aspect-3/2 w-72 max-w-full rounded-xl border border-border bg-card shadow-romance [perspective:800px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <span className="envelope-pocket" aria-hidden="true" />
            <span className="envelope-flap" data-open={open} aria-hidden="true" />
            {!open && (
              <span className="absolute left-1/2 top-[58%] flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Heart className="animate-heartbeat size-6 fill-current" aria-hidden="true" />
              </span>
            )}
          </button>
          {!open && <p className="mt-5 text-xl italic text-muted-foreground">Tap the envelope</p>}

          {open && (
            <article className="animate-fade-rise mt-8 rounded-3xl border border-border bg-card px-6 py-10 text-left shadow-romance sm:px-12">
              <p className="font-script text-4xl text-primary">
                Happy 1st Anniversary, my love! ❤️
              </p>
              <div className="mt-6 space-y-5 text-xl leading-relaxed">
                <p>
                  One year of two souls being one, one year of uss, one year of loving each other,
                  one year of fighting, one year of laughing, one year of choosing each other. Idk
                  what should I say today, I still remember the first time I saw you from the bus
                  while you were walking to home, I was just looking at you constantly and at that
                  moment I feel for you and ever after since that day I believe in love at first
                  sight. I still remember replying to your note saying “whom you’ll be watching”
                  and you replying RNP’s copy😂 and since that day we never stopped talking. Talking
                  daily day and night, sending each other reels, searching topic to talk, and after
                  months of talking one day I was coming to my class and you came and asked me “Do
                  you like me?” honestly I was shocked and blank both at the same time but I
                  gathered some courage and I said yessssssssss and I asked you the same question
                  and you replied yessssssssss😍 and since that day we’re together till date, we had
                  fight, we had arguments, we had ups and down but we always choosed each other and
                  we’ll always forever…..❤️
                </p>
                <p>
                  I know sometimes things get difficult between us, but one thing I want you to
                  know is that I never want to give up on us. I want to keep choosing you, loving
                  you, annoying you, making you smile, and creating countless beautiful memories
                  together.
                </p>
                <p>
                  Thank you for being part of my life, for loving me, and for making my ordinary
                  days feel special. I don’t know what the future holds, but I know one thing: I
                  want you beside me in every chapter of my life.
                </p>
                <p>
                  I hope this is just the first of many anniversaries we’ll celebrate together. I
                  love you so much, sanu. ❤️
                </p>
                <p>Happy 1st Anniversary, my puntu! Forever us.💕</p>
              </div>
              <p className="mt-8 font-script text-5xl text-primary">{couple.from}</p>
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={fold}
                  className="rounded-full bg-primary px-8 py-3 text-lg text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  Fold it
                </button>
              </div>
            </article>
          )}
        </div>
      </section>

      <section className="px-6 pb-24 text-center">
        <Link
          to="/sorry"
          aria-label="I wanna say something"
          className="mx-auto flex size-36 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-romance transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <Heart className="animate-heartbeat size-20 fill-current" aria-hidden="true" />
        </Link>
        <p className="mt-5 text-xl italic" aria-hidden="true">
          I wanna say something
        </p>
      </section>
    </main>
  );
}
