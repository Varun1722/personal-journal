import Link from "next/link";
import { SketchIcon, SIGNATURE_RATIO } from "@/components/ui/SketchIcon";
import { PERSON, SITE_NAME, SITE_URL } from "@/config/site";

// The landing page intentionally remains independent from the sidebar layout.
export const dynamic = "force-static";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: "varungoyal.me",
  url: SITE_URL,
  about: PERSON,
};

// `top` is where the note sits beside the drawing and `at` is the point its
// line leads to, both in percent of the drawing.
type Note = {
  part: string;
  text: string;
  href: string;
  top: number;
  at: [number, number];
};

const LEFT: Note[] = [
  {
    part: "head",
    text: "finding new uses for old drugs",
    href: "/projects",
    top: 7,
    at: [46, 21],
  },
  {
    part: "right hand",
    text: "building AI agents, and their guardrails, at Virima",
    href: "/work",
    top: 44,
    at: [15, 35],
  },
  {
    part: "legs",
    text: "badminton and cricket",
    href: "/now",
    top: 78,
    at: [32, 78],
  },
];

const RIGHT: Note[] = [
  {
    part: "left hand",
    text: "small-neptune, a language model for a plain CPU",
    href: "/projects",
    top: 7,
    at: [86, 20],
  },
  {
    part: "heart",
    text: "poetry, paintings and a pile of books",
    href: "/library",
    top: 44,
    at: [54, 36],
  },
  {
    part: "feet",
    text: "from Jaipur, now standing in Bengaluru",
    href: "/start",
    top: 78,
    at: [74, 91],
  },
];

const Notes = ({ notes, side }: { notes: Note[]; side: "left" | "right" }) => (
  <ul
    className={`space-y-5 lg:relative lg:h-full lg:space-y-0 ${
      side === "left" ? "lg:order-first lg:text-right" : ""
    }`}
  >
    {notes.map(({ part, text, href, top }) => (
      <li
        key={part}
        className={`lg:absolute lg:w-48 ${side === "left" ? "lg:right-0" : "lg:left-0"}`}
        style={{ top: `${top}%` }}
      >
        <Link href={href} className="group block leading-snug">
          <span className="block font-bold group-hover:underline">{part}</span>
          <span className="block text-sm text-pretty text-ink-muted dark:text-chalk-muted">
            {text}
          </span>
        </Link>
      </li>
    ))}
  </ul>
);

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="flex min-h-screen flex-col items-center gap-8 px-6 pt-16 pb-10 text-ink dark:text-chalk lg:justify-between lg:gap-4 lg:px-10 lg:pt-20">
        <SketchIcon
          src="/icons/varun_goyal_signature.svg"
          label="Varun Goyal"
          className="w-44 lg:absolute lg:top-10 lg:left-10"
          style={{ aspectRatio: SIGNATURE_RATIO }}
        />

        <header className="flex w-full max-w-md flex-col gap-5 lg:order-last lg:max-w-none lg:flex-row lg:items-end lg:justify-between">
          <h1 className="text-5xl leading-none font-bold tracking-tight xl:text-6xl">
            Varun Goyal,
            <br />
            <em>annotated.</em>
          </h1>
          <div className="lg:max-w-sm lg:text-right">
            <p className="text-pretty">
              Founding AI engineer. I build LLM agents with guardrails and
              evals, train small language models, and work on drug repurposing.
            </p>
            <nav className="mt-3 flex gap-6 font-bold lg:justify-end">
              <Link href="/start" className="hover:underline">
                start here
              </Link>
              <Link href="/projects" className="hover:underline">
                projects
              </Link>
              <Link href="/posts" className="hover:underline">
                blog
              </Link>
            </nav>
          </div>
        </header>

        <div className="w-full max-w-md lg:max-w-6xl">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-x-8">
            <figure className="relative order-first col-span-2 mx-auto aspect-[1200/1188] w-full max-w-md lg:order-none lg:col-span-1 lg:h-[clamp(26rem,62vh,40rem)] lg:w-auto lg:max-w-none">
              <SketchIcon
                src="/images/vitruvian-ink.webp"
                label="Leonardo da Vinci's Vitruvian Man"
                className="absolute inset-0"
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 hidden h-full w-full overflow-visible stroke-ink dark:stroke-chalk lg:block"
              >
                {[...LEFT, ...RIGHT].map(({ part, top, at: [x, y] }, i) => (
                  <line
                    key={part}
                    x1={i < LEFT.length ? -4 : 104}
                    y1={top + 2.4}
                    x2={x}
                    y2={y}
                    strokeDasharray="3 3"
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
              </svg>
            </figure>
            <Notes notes={LEFT} side="left" />
            <Notes notes={RIGHT} side="right" />
          </div>
          <p className="mt-6 text-center text-sm italic text-ink-muted dark:text-chalk-muted lg:mt-3">
            fig. 1, after Leonardo
          </p>
        </div>
      </main>
    </>
  );
}
