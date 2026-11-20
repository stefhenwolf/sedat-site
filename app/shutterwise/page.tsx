import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Shutterwise — Photography Tips",
  description:
    "Learn professional photography with bite-sized lessons, interactive diagrams, field-tested tricks and real calculators.",
};

const stats = [
  { value: "55", label: "Lessons" },
  { value: "11", label: "Categories" },
  { value: "30", label: "Pro tricks" },
  { value: "6", label: "Interactive tools" },
];

const features = [
  "Living diagrams: drag aperture blades, move a light around a face, watch the field of view narrow",
  "Exposure simulator with real-time blur, motion, noise and an EV meter",
  "Studio lighting setups: Rembrandt, butterfly, split, clamshell and three-point",
  "Settings recipes for portraits, landscapes, astro, sports and more",
  "Depth of field & hyperfocal, 500/NPF star rule, ND filter and Kelvin calculators",
  "English and Turkish, with progress tracking and saved lessons",
];

const highlights = [
  {
    eyebrow: "Learn",
    title: "From the exposure triangle to studio light",
    body: "Eleven categories take you from fundamentals to professional technique: composition, light, portraits, lenses, focusing, landscape, night and astro, genres, mobile and editing.",
  },
  {
    eyebrow: "See it",
    title: "Theory you can touch",
    body: "Every key idea comes with a hand-drawn, animated diagram. Many are interactive, so you see exactly how a setting changes the photo before you go out and shoot.",
  },
  {
    eyebrow: "Shoot it",
    title: "Recipes and tricks for the field",
    body: "Camera-screen style settings cards and thirty short, practical tricks turn lessons into results: sunstars, negative fill, the Looney 11 rule and more.",
  },
];

export default function ShutterwisePage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden px-6 py-8 sm:px-10 lg:px-16 lg:py-12">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-[-18%] h-[34rem] bg-[radial-gradient(circle_at_top,rgba(255,170,60,0.28),transparent_44%)]" />
        <div className="absolute left-[-10%] top-[18%] h-80 w-80 rounded-full bg-[radial-gradient(circle,_rgba(255,255,255,0.45),_transparent_62%)] blur-3xl" />
        <div className="absolute bottom-[-8%] right-[-6%] h-96 w-96 rounded-full bg-[radial-gradient(circle,_rgba(255,107,82,0.2),_transparent_58%)] blur-3xl" />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <div className="flex items-center justify-between">
          <a
            href="https://sedatpala.site"
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground/70 transition-colors hover:text-foreground"
          >
            <span aria-hidden="true">←</span>
            Sedat Pala
          </a>

          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-strong px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            iPhone App
          </div>
        </div>

        <section className="glass-panel soft-ring overflow-hidden rounded-[2rem]">
          <div className="grid gap-10 px-6 py-8 sm:px-8 sm:py-10 lg:grid-cols-[1.2fr_0.8fr] lg:px-12 lg:py-12">
            <div className="flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.34em] text-accent">
                  Shutterwise · Photography Tips
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <div className="h-[88px] w-[88px] shrink-0 overflow-hidden rounded-[1.65rem] border border-white/60 shadow-[0_20px_40px_rgba(200,110,30,0.28)]">
                    <Image
                      src="/shutterwise-icon.png"
                      alt="Shutterwise app icon"
                      width={88}
                      height={88}
                      className="h-full w-full object-cover"
                      priority
                    />
                  </div>
                  <div className="rounded-full border border-border bg-surface-strong px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                    English · Türkçe
                  </div>
                </div>
                <h1 className="font-display mt-6 max-w-4xl text-5xl leading-[0.94] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
                  Shoot like a pro.
                </h1>
                <p className="mt-8 max-w-2xl text-base leading-8 text-foreground/72 sm:text-lg">
                  Shutterwise teaches professional photography with bite-sized
                  lessons, hand-drawn interactive diagrams, field-tested tricks
                  and real calculators — from your first exposure to studio
                  lighting.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-[1.4rem] border border-border bg-surface-strong px-4 py-4 text-center"
                  >
                    <p className="text-3xl font-semibold tracking-tight">{s.value}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-foreground/50">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <Link
                  href="support"
                  className="inline-flex min-w-[180px] items-center justify-center rounded-full bg-[#181818] px-6 py-3 text-sm font-semibold !text-white transition-transform duration-300 hover:-translate-y-0.5"
                  style={{ color: "#ffffff" }}
                >
                  Support
                </Link>
                <Link
                  href="privacy"
                  className="inline-flex min-w-[180px] items-center justify-center rounded-full border border-border bg-surface-strong px-6 py-3 text-sm font-semibold text-foreground/80 transition-colors duration-300 hover:bg-white/60 dark:hover:bg-white/5"
                >
                  Privacy Policy
                </Link>
              </div>
            </div>

            <aside className="rounded-[1.75rem] border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.88),rgba(255,240,224,0.72))] p-5 shadow-[0_18px_60px_rgba(120,60,20,0.12)] dark:bg-[linear-gradient(180deg,rgba(40,30,24,0.92),rgba(20,15,12,0.9))] sm:p-6">
              <div className="rounded-[1.4rem] border border-border/80 bg-surface p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-foreground/45">
                      Availability
                    </p>
                    <p className="mt-2 text-2xl font-semibold">Coming soon to the App Store</p>
                  </div>
                  <div className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-accent">
                    New
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  <div className="rounded-2xl border border-border/80 bg-surface-strong px-4 py-4">
                    <p className="text-xs uppercase tracking-[0.24em] text-foreground/45">
                      Category
                    </p>
                    <p className="mt-2 text-sm leading-7 text-foreground/75">
                      Education · Photo &amp; Video
                    </p>
                  </div>
                  <div className="rounded-2xl border border-border/80 bg-surface-strong px-4 py-4">
                    <p className="text-xs uppercase tracking-[0.24em] text-foreground/45">
                      Compatibility
                    </p>
                    <p className="mt-2 text-sm leading-7 text-foreground/75">
                      Requires iOS 17.0 or later. iPhone and iPad. Works offline.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-border/80 bg-surface-strong px-4 py-4">
                    <p className="text-xs uppercase tracking-[0.24em] text-foreground/45">
                      Pricing
                    </p>
                    <p className="mt-2 text-sm leading-7 text-foreground/75">
                      Free with ads. Optional one-time purchase to remove all ads.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          {highlights.map((item) => (
            <article key={item.title} className="glass-panel soft-ring rounded-[1.6rem] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
                {item.eyebrow}
              </p>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight">{item.title}</h2>
              <p className="mt-4 text-sm leading-7 text-foreground/72">{item.body}</p>
            </article>
          ))}
        </section>

        <section className="glass-panel soft-ring rounded-[2rem] px-6 py-8 sm:px-8 sm:py-10">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-accent">
                Features
              </p>
              <h2 className="font-display mt-5 text-4xl tracking-[-0.04em] sm:text-5xl">
                Everything a photographer needs to know.
              </h2>
              <p className="mt-6 text-base leading-8 text-foreground/72">
                Clear explanations first, then you see it — and try it.
                Shutterwise keeps the theory short and the practice front and
                center.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="rounded-[1.4rem] border border-border bg-surface-strong px-5 py-5"
                >
                  <p className="text-sm font-medium leading-7 text-foreground/80">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
