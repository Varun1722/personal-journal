import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Work experience",
  description:
    "Varun Goyal's work: founding AI engineer at Virima, building text-to-SQL, agent guardrails and LLM evals. Previously AI engineer at GroPro Media.",
};

type Job = {
  role: string;
  company: string;
  href?: string;
  dates: string;
  summary: string;
  points?: { label: string; text: string }[];
  tools?: string;
};

const JOBS: Job[] = [
  {
    role: "Founding AI Engineer",
    company: "Virima",
    href: "https://virima.com/",
    dates: "Sep 2025 – present",
    summary:
      "I built a service that turns plain questions into SQL, from scratch. Now I work on governance and guardrails for a multi-agent platform.",
    points: [
      { label: "Cost", text: "$0.10 to $0.01 per query." },
      {
        label: "Latency",
        text: "from 40+ seconds on average to under 15 seconds at p95.",
      },
      { label: "Accuracy", text: "95%+ on an internal dataset." },
      {
        label: "Now",
        text: "building automated evals for prompt and model changes.",
      },
    ],
    tools:
      "Trino · Langfuse · Kubernetes · Helm · Bifrost · LLM Guard · OpenTelemetry · SigNoz",
  },
  {
    role: "AI Engineer",
    company: "GroPro Media",
    dates: "Jan – Aug 2025",
    summary:
      "I built a tool that cuts long videos into short clips, and a RAG script writer that matches each client's speaking style.",
  },
];

export default function WorkPage() {
  return (
    <article className="prose">
      <h1>work</h1>
      {JOBS.map((job) => (
        <section
          key={job.company}
          className="relative ml-1 border-l border-ink/40 pb-8 pl-6 dark:border-chalk/40"
        >
          <span
            aria-hidden
            className="absolute -left-[5px] top-2.5 h-[9px] w-[9px] rounded-full bg-ink dark:bg-chalk"
          />
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h2 className="mt-0 mb-0">
              {job.role} ·{" "}
              {job.href ? (
                <a href={job.href} className="font-bold">
                  {job.company}
                </a>
              ) : (
                job.company
              )}
            </h2>
            <span className="text-sm text-ink-muted dark:text-chalk-muted">
              {job.dates}
            </span>
          </div>
          <p className="mt-2 mb-2">{job.summary}</p>
          {job.points && (
            <ul className="mt-2 mb-2">
              {job.points.map(({ label, text }) => (
                <li key={label} className="mt-1 mb-1">
                  <strong>{label}:</strong> {text}
                </li>
              ))}
            </ul>
          )}
          {job.tools && (
            <p className="mt-2 mb-2 text-sm text-ink-muted dark:text-chalk-muted">
              {job.tools}
            </p>
          )}
        </section>
      ))}
      <p>
        see what i build outside work in <Link href="/projects">projects</Link>.
      </p>
    </article>
  );
}
