import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SketchIcon, SIGNATURE_RATIO } from "@/components/ui/SketchIcon";

// A second homepage design, up for comparison with app/page.tsx.
export const metadata: Metadata = { robots: { index: false } };

const BOOKS = [
  {
    href: "/projects",
    cover: "projects",
    title: "Projects",
    note: "what i build",
    art: "The Starry Night, Vincent van Gogh",
  },
  {
    href: "/work",
    cover: "work",
    title: "Work",
    note: "who i build with",
    art: "The Last Supper, after Leonardo da Vinci",
  },
  {
    href: "/posts",
    cover: "blog",
    title: "Essays",
    note: "what i write",
    art: "Vitruvian Man, Leonardo da Vinci",
  },
  {
    href: "/now",
    cover: "now",
    title: "Now",
    note: "be like water",
    art: "The Great Wave off Kanagawa, Hokusai",
  },
  {
    href: "/library",
    cover: "library",
    title: "Library",
    note: "what i read",
    art: "Rama, Raja Ravi Varma",
  },
  {
    href: "/contact",
    cover: "contact",
    title: "Find me",
    note: "say hello",
    art: "The Creation of Adam, Michelangelo",
  },
];

export default function CoversPage() {
  return (
    <main className="flex min-h-screen flex-col items-center gap-8 px-6 pt-16 pb-10 text-ink dark:text-chalk lg:px-10 lg:pt-28">
      <SketchIcon
        src="/icons/varun_goyal_signature.svg"
        label="Varun Goyal"
        className="w-44 lg:absolute lg:top-10 lg:left-10"
        style={{ aspectRatio: SIGNATURE_RATIO }}
      />

      <header className="flex w-full max-w-md flex-col gap-5 lg:order-last lg:max-w-none lg:flex-row lg:items-end lg:justify-between">
        <h1 className="text-4xl leading-none font-bold tracking-tight lg:text-5xl xl:text-6xl">
          The collected works
          <br />
          of <em>Varun Goyal.</em>
        </h1>
        <div className="lg:max-w-sm lg:text-right">
          <p className="text-pretty">
            Founding AI engineer. I build LLM agents with guardrails and evals,
            train small language models, and work on drug repurposing.
          </p>
          <Link
            href="/start"
            className="mt-3 inline-block font-bold hover:underline"
          >
            start here
          </Link>
        </div>
      </header>

      <ul className="grid w-full max-w-md grid-cols-2 gap-5 lg:my-auto lg:max-w-none lg:grid-cols-6 lg:border-b-2 lg:border-ink dark:lg:border-chalk">
        {BOOKS.map(({ href, cover, title, note, art }) => (
          <li key={href}>
            <Link
              href={href}
              className="block h-full bg-ink text-paper shadow-md transition-transform duration-200 hover:-translate-y-2 motion-reduce:transition-none dark:bg-chalk dark:text-night"
            >
              <Image
                src={`/images/covers/${cover}.webp`}
                alt={art}
                width={520}
                height={546}
                loading="eager"
                // Already cropped and compressed; skip the billed optimizer.
                unoptimized
                className="aspect-square w-full object-cover lg:aspect-[3/4]"
              />
              <span className="block px-3 pt-3 pb-5">
                <span className="block text-xl leading-tight font-bold">
                  {title}
                </span>
                <span className="block text-sm italic">{note}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
