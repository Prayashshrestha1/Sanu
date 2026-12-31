import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import giftPink from "@/assets/gift-pink.webp.asset.json";
import giftWhite from "@/assets/gift-white.webp.asset.json";
import tulipField from "@/assets/tulip-field.jpg.asset.json";
import sadPrayash from "@/assets/sad-prayash.webp.asset.json";
import bouquet from "@/assets/tulip-bouquet.webp.asset.json";
import { Divider } from "@/components/Divider";
import { couple, gifts } from "@/lib/anniversary";

const title = `I am sorry ${couple.nickname}`;
const description = `Something ${couple.from} wants to say to ${couple.nickname}.`;

export const Route = createFileRoute("/sorry")({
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
  component: Sorry,
});

type Step = "sorry" | "patchUp" | "gifts";

const pill =
  "min-w-32 rounded-full px-8 py-3 text-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const pillSolid = `${pill} bg-primary text-primary-foreground hover:bg-primary/90`;
const pillSoft = `${pill} border border-border bg-card text-foreground hover:bg-accent`;
const letter =
  "animate-fade-rise rounded-3xl border border-border bg-card px-6 py-10 text-left shadow-romance sm:px-12";

// Every box gets its own place, size, speed and spin, worked out from its number
// so the rain looks scattered but is the same on every visit.
const giftRain = Array.from({ length: gifts.boxes }, (_, i) => ({
  id: i,
  src: i % 3 === 0 ? giftWhite.url : giftPink.url,
  left: (i * 37 + (i % 7) * 5) % 96,
  size: 30 + ((i * 13) % 30),
  delay: i * 0.045,
  duration: 3.6 + ((i * 7) % 24) / 10,
  spinFrom: -30 + ((i * 17) % 60),
  spinTo: -180 + ((i * 53) % 360),
}));

function Sorry() {
  const [step, setStep] = useState<Step>("sorry");
  const [punished, setPunished] = useState(false);
  const [noGone, setNoGone] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const bear = useRef<HTMLDivElement>(null);

  // Bring the new part into view whenever the page moves on to the next step.
  useEffect(() => {
    if (step !== "sorry") top.current?.scrollIntoView({ block: "start" });
  }, [step]);

  useEffect(() => {
    if (punished) bear.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [punished]);

  return (
    <main className="bg-petal-glow min-h-svh overflow-x-hidden px-6 pb-24 pt-16">
      <div ref={top} className="mx-auto max-w-2xl scroll-mt-8 text-center">
        {step === "sorry" && (
          <>
            <h1 className="font-script text-7xl leading-tight text-primary sm:text-8xl">
              I am sorry {couple.nickname}
            </h1>
            <div className="mt-6">
              <Divider />
            </div>
            <article className={`${letter} mt-10`}>
              <div className="space-y-5 text-xl leading-relaxed">
                <p>
                  Sanu, I’m sorry for the mistakes I did in past, ik I was wrong and I hurted you
                  so many times but I love you soo much and I want us together forever..
                </p>
                <p>
                  I cannot take those moments back, but I promise to learn from them and to love
                  you better, every single day.🥹
                </p>
              </div>
              <p className="mt-8 font-script text-5xl text-primary">{couple.from}</p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <button type="button" onClick={() => setPunished(true)} className={pillSoft}>
                  Punish
                </button>
                <button type="button" onClick={() => setStep("patchUp")} className={pillSolid}>
                  Forgive
                </button>
              </div>
            </article>

            {punished && (
              <div ref={bear} className="animate-fade-rise mt-10" data-testid="sad-character">
                <p
                  role="status"
                  className="mx-auto inline-block rounded-3xl border border-border bg-card px-6 py-4 text-2xl italic shadow-romance"
                >
                  Will you punish your baby?
                </p>
                <img
                  src={sadPrayash.url}
                  alt={`${couple.from} crying with a sad face, holding a bunch of pink tulips`}
                  width={524}
                  height={1039}
                  className="animate-sway mx-auto mt-2 h-auto w-64 max-w-full"
                />
              </div>
            )}
          </>
        )}

        {step === "patchUp" && (
          <>
            <h1 className="font-script text-7xl leading-tight text-primary sm:text-8xl">
              One little request
            </h1>
            <div className="mt-6">
              <Divider />
            </div>
            <article className={`${letter} mt-10`}>
              <div className="space-y-5 text-xl leading-relaxed">
                <p>
                  let us leave the fights behind, hold hands again, and start our second year the
                  way we started the first….
                </p>
                <p className="text-2xl italic text-primary">
                  Can you give me a chance? Can you give uss chance?🥹
                </p>
              </div>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <button type="button" onClick={() => setStep("gifts")} className={pillSolid}>
                  Yes
                </button>
                {/* On purpose: "No" just vanishes, so only "Yes" is left. */}
                {!noGone && (
                  <button type="button" onClick={() => setNoGone(true)} className={pillSoft}>
                    No
                  </button>
                )}
              </div>
              {noGone && (
                <p role="status" className="animate-fade-rise mt-6 text-center text-2xl italic">
                  Don’t say no puntu🥹
                </p>
              )}
            </article>
          </>
        )}

        {step === "gifts" && (
          <div className="animate-fade-rise">
            <div
              className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
              aria-hidden="true"
            >
              {giftRain.map((g) => (
                <img
                  key={g.id}
                  src={g.src}
                  alt=""
                  data-testid="gift-box"
                  width={g.size}
                  height={g.size}
                  className="animate-gift-fall absolute top-0 h-auto"
                  style={{
                    left: `${g.left}%`,
                    width: g.size,
                    animationDelay: `${g.delay}s`,
                    animationDuration: `${g.duration}s`,
                    ["--spin-from" as string]: `${g.spinFrom}deg`,
                    ["--spin-to" as string]: `${g.spinTo}deg`,
                  }}
                />
              ))}
            </div>

            <h1 className="font-script text-6xl leading-tight text-primary sm:text-7xl">
              {gifts.boxes} gifts for {gifts.boxes} days of us
            </h1>
            <img
              src={bouquet.url}
              alt="A big bouquet of pink tulips wrapped in pink paper and tied with a ribbon"
              width={900}
              height={1200}
              className="mx-auto mt-8 h-auto w-full max-w-md"
            />
            <p className="mt-6 text-2xl italic">
              {gifts.boxes} gift boxes raining down and one big bouquet of pink tulips — a gift for
              every day you have been mine.
            </p>
            <p className="mt-10 font-script text-5xl text-primary">I love you, {couple.nickname}.</p>

            <div className="mt-16">
              <Divider />
              <Link
                to="/memories"
                className="polaroid mx-auto mt-12 block w-64 max-w-full -rotate-2 transition-transform hover:rotate-0 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <span className="tape" aria-hidden="true" />
                <img
                  src={tulipField.url}
                  alt="A field of pink tulips"
                  loading="lazy"
                  width={1008}
                  height={1792}
                  className="aspect-square w-full bg-accent object-cover object-bottom"
                />
                <span className="mt-3 block font-script text-4xl leading-none text-primary">
                  Our memories 💕
                </span>
              </Link>
              <p className="mt-6 text-xl italic text-muted-foreground">Tap the frame</p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
