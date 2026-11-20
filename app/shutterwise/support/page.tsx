import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shutterwise Support",
  description: "Support information for Shutterwise — Photography Tips.",
};

const faqs = [
  {
    q: "How do I remove ads?",
    a: "Tap the ✕ next to the banner, or go to Settings → Remove Ads. It's a one-time purchase — no subscription.",
  },
  {
    q: "I bought Remove Ads but still see ads.",
    a: "Open Settings → Restore Purchases while signed in with the same Apple ID you used to buy, and make sure you're online.",
  },
  {
    q: "How do I switch to Turkish?",
    a: "Tap the gear icon on the Discover tab and choose Türkçe. Lessons and the interface switch instantly.",
  },
  {
    q: "Does Shutterwise work offline?",
    a: "Yes. All lessons, tricks, diagrams and tools work without a connection. Only ads and purchases need internet.",
  },
];

export default function ShutterwiseSupportPage() {
  return (
    <main className="min-h-screen px-6 py-8 sm:px-10 lg:px-16 lg:py-12">
      <div className="mx-auto flex max-w-4xl flex-col gap-8">
        <Link
          href=".."
          className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-foreground/70 transition-colors hover:text-foreground"
        >
          <span aria-hidden="true">←</span>
          Back to Shutterwise
        </Link>

        <section className="glass-panel soft-ring rounded-[2rem] px-6 py-8 sm:px-8 sm:py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-accent">Support</p>
          <h1 className="font-display mt-5 text-4xl tracking-[-0.04em] sm:text-5xl">
            Need help with Shutterwise?
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-foreground/72">
            For purchase or restore issues, bug reports, a mistake in a lesson,
            or an idea for a new trick or tool, reach out directly. Please
            include your device model and iOS version.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.4rem] border border-border bg-surface-strong p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-foreground/45">Email</p>
              <a href="mailto:setadpala@gmail.com?subject=Shutterwise%20Support" className="mt-3 inline-block text-lg font-semibold">
                setadpala@gmail.com
              </a>
            </div>
            <div className="rounded-[1.4rem] border border-border bg-surface-strong p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-foreground/45">Best for</p>
              <p className="mt-3 text-lg font-semibold">Purchases, bugs, lesson feedback, ideas</p>
            </div>
          </div>

          <div className="mt-10 space-y-4">
            {faqs.map((f) => (
              <article key={f.q} className="rounded-[1.4rem] border border-border bg-surface-strong p-5">
                <h2 className="text-lg font-semibold tracking-tight">{f.q}</h2>
                <p className="mt-3 text-sm leading-7 text-foreground/72">{f.a}</p>
              </article>
            ))}
          </div>
        </section>

        <section lang="tr" className="glass-panel soft-ring rounded-[2rem] px-6 py-8 sm:px-8 sm:py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-accent">Türkçe</p>
          <h2 className="font-display mt-5 text-3xl tracking-[-0.04em] sm:text-4xl">Destek</h2>
          <p className="mt-6 text-base leading-8 text-foreground/72">
            Reklamları kaldırmak için banner’ın yanındaki ✕ düğmesine veya
            Ayarlar → Reklamları Kaldır’a dokun. Satın aldığın hâlde reklam
            görüyorsan Ayarlar → Satın Alımları Geri Yükle’yi dene. Sorun,
            ders hatası veya öneri için cihaz modelini ve iOS sürümünü yazarak{" "}
            <a href="mailto:setadpala@gmail.com?subject=Shutterwise%20Destek" className="font-semibold">
              setadpala@gmail.com
            </a>{" "}
            adresine yaz.
          </p>
        </section>
      </div>
    </main>
  );
}
