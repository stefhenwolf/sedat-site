import Link from "next/link";
import type { Section } from "./legal-data";

function List({ sections, heading }: { sections: Section[]; heading: "h2" | "h3" }) {
  const H = heading;
  return (
    <div className="mt-8 space-y-4">
      {sections.map((s) => (
        <article key={s.title} className="rounded-[1.4rem] border border-border bg-surface-strong p-5">
          <H className="text-lg font-semibold tracking-tight">{s.title}</H>
          <p className="mt-3 whitespace-pre-line text-sm leading-7 text-foreground/72">{s.body}</p>
        </article>
      ))}
    </div>
  );
}

export default function LegalDoc(props: {
  eyebrow: string;
  title: string;
  intro: string;
  en: Section[];
  trTitle: string;
  trIntro: string;
  tr: Section[];
  children?: React.ReactNode;
}) {
  return (
    <main className="min-h-screen px-6 py-8 sm:px-10 lg:px-16 lg:py-12">
      <div className="mx-auto flex max-w-4xl flex-col gap-8">
        <Link
          href=".."
          className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-foreground/70 transition-colors hover:text-foreground"
        >
          <span aria-hidden="true">←</span>
          Back to OpticIQ
        </Link>

        <section className="glass-panel soft-ring rounded-[2rem] px-6 py-8 sm:px-8 sm:py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-accent">{props.eyebrow}</p>
          <h1 className="font-display mt-5 text-4xl tracking-[-0.04em] sm:text-5xl">{props.title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-foreground/72">{props.intro}</p>
          <List sections={props.en} heading="h2" />
          {props.children}
        </section>

        <section lang="tr" className="glass-panel soft-ring rounded-[2rem] px-6 py-8 sm:px-8 sm:py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-accent">Türkçe</p>
          <h2 className="font-display mt-5 text-3xl tracking-[-0.04em] sm:text-4xl">{props.trTitle}</h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-foreground/72">{props.trIntro}</p>
          <List sections={props.tr} heading="h3" />
        </section>
      </div>
    </main>
  );
}
