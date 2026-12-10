import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Snapsy — AI Pose & Photo Coach",
  description:
    "A live camera coach for iPhone: pose silhouettes, group layouts, composition guides and face-based exposure, all on device. ProRAW and Live Photo.",
};

const stats = [
  { value: "24", label: "Poses" },
  { value: "10", label: "Group layouts" },
  { value: "29", label: "Scene guides" },
  { value: "0", label: "Data collected" },
];

const features = [
  "Pose silhouettes with a live skeleton and a 0–100 match score",
  "Spoken tips and an auto-shutter that fires when you hold the pose",
  "Group mode that finds every face and warns about cut-off or hidden people",
  "Composition guides for landscape, plants, animals and objects",
  "Face-based exposure with backlight and harsh-light warnings, histogram and zebra",
  "Native camera quality: ProRAW DNG, Live Photo, flash, portrait, full EXIF",
]

const highlights = [
  {
    eyebrow: "Pose",
    title: "Match the silhouette",
    body: "Pick a pose and Snapsy overlays it on the camera. Your live skeleton turns green as you match it, a voice tells you what to adjust, and the shutter fires on its own.",
  },
  {
    eyebrow: "Group",
    title: "Everyone in the frame",
    body: "Ten group layouts, from couples to big groups. Snapsy detects every face and guides spacing, head height and headroom so nobody gets cut off.",
  },
  {
    eyebrow: "Expose",
    title: "Light that flatters faces",
    body: "Exposure is metered on faces like a portrait photographer would, with clear warnings for backlight, harsh sun and side shadows, and one-tap fixes.",
  },
]

export default function SnapsyPage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden px-6 py-8 sm:px-10 lg:px-16 lg:py-12">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-[-18%] h-[34rem] bg-[radial-gradient(circle_at_top,rgba(255,214,10,0.24),transparent_44%)]" />
        <div className="absolute left-[-10%] top-[18%] h-80 w-80 rounded-full bg-[radial-gradient(circle,_rgba(255,255,255,0.45),_transparent_62%)] blur-3xl" />
        <div className="absolute bottom-[-8%] right-[-6%] h-96 w-96 rounded-full bg-[radial-gradient(circle,_rgba(80,200,170,0.2),_transparent_58%)] blur-3xl" />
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
                  Snapsy · AI Pose & Photo Coach
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <div className="h-[88px] w-[88px] shrink-0 overflow-hidden rounded-[1.65rem] border border-white/60 shadow-[0_20px_40px_rgba(160,120,20,0.28)]">
                    <Image
                      src="/snapsy-icon.png"
                      alt="Snapsy app icon"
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
                  Strike the perfect pose.
                </h1>
                <p className="mt-8 max-w-2xl text-base leading-8 text-foreground/72 sm:text-lg">
                  Snapsy is a live camera coach for people, groups and
                  every scene. Follow the guide and it takes the shot the
                  moment everything lines up. Everything runs on your iPhone.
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
                  href="terms"
                  className="inline-flex min-w-[180px] items-center justify-center rounded-full border border-border bg-surface-strong px-6 py-3 text-sm font-semibold text-foreground/80 transition-colors duration-300 hover:bg-white/60 dark:hover:bg-white/5"
                >
                  Terms of Use
                </Link>
                <Link
                  href="privacy"
                  className="inline-flex min-w-[180px] items-center justify-center rounded-full border border-border bg-surface-strong px-6 py-3 text-sm font-semibold text-foreground/80 transition-colors duration-300 hover:bg-white/60 dark:hover:bg-white/5"
                >
                  Privacy Policy
                </Link>
              </div>
            </div>

            <aside className="rounded-[1.75rem] border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.88),rgba(228,238,255,0.72))] p-5 shadow-[0_18px_60px_rgba(30,60,120,0.12)] dark:bg-[linear-gradient(180deg,rgba(22,28,40,0.92),rgba(12,15,22,0.9))] sm:p-6">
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
                      Photo &amp; Video · Lifestyle
                    </p>
                  </div>
                  <div className="rounded-2xl border border-border/80 bg-surface-strong px-4 py-4">
                    <p className="text-xs uppercase tracking-[0.24em] text-foreground/45">
                      Compatibility
                    </p>
                    <p className="mt-2 text-sm leading-7 text-foreground/75">
                      Requires iOS 17 or later. iPhone. Works fully offline.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-border/80 bg-surface-strong px-4 py-4">
                    <p className="text-xs uppercase tracking-[0.24em] text-foreground/45">
                      Pricing
                    </p>
                    <p className="mt-2 text-sm leading-7 text-foreground/75">
                      Free to start. Snapsy Pro weekly (3-day free trial), yearly or lifetime. No ads.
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
                A photographer in your pocket.
              </h2>
              <p className="mt-6 text-base leading-8 text-foreground/72">
                Poses, groups, composition and exposure, guided live on the
                camera. English and Turkish.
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
