"use client";

import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { SketchIcon } from "@/components/ui/SketchIcon";

const INTERESTS = [
  "solving hard problems",
  "cricket",
  "badminton",
  "reading books and poetry",
  "paintings",
];

// Same icons as the sidebar, which shows them without names.
const PLACES = [
  { href: "/projects", icon: "code", name: "projects", note: "what i build" },
  { href: "/posts", icon: "archive", name: "blog", note: "what i write" },
  { href: "/now", icon: "now", name: "now", note: "what i'm up to" },
  { href: "/library", icon: "library", name: "library", note: "what i read" },
  { href: "/curius", icon: "bookmark", name: "curius", note: "links i save" },
  { href: "/contact", icon: "contact", name: "findme", note: "say hello" },
];

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <section className="grid gap-x-6 gap-y-1 border-t border-rule py-5 dark:border-night-rule sm:grid-cols-[7rem_1fr]">
    <h2 className="mt-0 mb-0">{label}</h2>
    <div className="[&>p]:mt-0 [&>p]:mb-3 [&>p:last-child]:mb-0">
      {children}
    </div>
  </section>
);

const StartPage = () => {
  const [index, setIndex] = useState(0);

  // Randomize only after hydration; random in render/initializer would
  // mismatch the server HTML.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIndex(Math.floor(Math.random() * INTERESTS.length));
  }, []);

  const cycle = () => {
    setIndex((prev) => {
      if (INTERESTS.length <= 1) return prev;
      let next = prev;
      while (next === prev) {
        next = Math.floor(Math.random() * INTERESTS.length);
      }
      return next;
    });
  };

  const currentInterest = INTERESTS[index];

  return (
    <div>
      <article className="prose">
        <h1 className="mb-3">Hii, I&apos;m Varun Goyal!</h1>
        <p className="mt-0 mb-8">
          I&apos;m a researcher, engineer, and sports aficionado in Bengaluru. I
          train machines to be smart so that they can make people dumb (jk, but
          it&apos;s happening) or smarter (hello rare earth metal).
        </p>

        <Row label="now">
          <p>
            Founding AI engineer at <a href="https://virima.com/">Virima</a>,
            building governance, guardrails and evaluation pipelines for agents.
            More in my <Link href="/work">work experience</Link>.
          </p>
          <p>
            On the side, I&apos;m making{" "}
            <Link href="/projects">small-neptune</Link>, a language model that
            can run on a CPU.
          </p>
        </Row>

        <Row label="before">
          <p>
            I studied Computer Science at LNMIIT Jaipur. There I started
            researching link prediction between drugs and diseases, advised by
            Dr. Abhijit Adhikari.
          </p>
          <p>
            I was also a teaching assistant in the ML lab, and spent a semester
            on a quantitative study of social media&apos;s influence on body
            image, advised by Dr. Rajbala.
          </p>
        </Row>

        <Row label="off work">
          <p>
            I like{" "}
            <button
              type="button"
              onClick={cycle}
              title="click for another"
              className="start-interest"
            >
              {currentInterest}
            </button>
            . I also enjoy quizzing: I&apos;ve won a few and hosted several.
          </p>
        </Row>
      </article>

      <nav
        aria-label="look around"
        className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-rule pt-8 dark:border-night-rule sm:grid-cols-3"
      >
        {PLACES.map(({ href, icon, name, note }) => (
          <Link
            key={href}
            href={href}
            className="group flex items-center gap-3 text-ink dark:text-chalk"
          >
            <SketchIcon
              src={`/icons/${icon}.svg`}
              className="h-11 w-11 shrink-0 transition-opacity group-hover:opacity-70"
            />
            <span className="leading-snug">
              <span className="block font-bold group-hover:underline">
                {name}
              </span>
              <span className="block text-sm text-ink-muted dark:text-chalk-muted">
                {note}
              </span>
            </span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default StartPage;
