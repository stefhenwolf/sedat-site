import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "OpticIQ Support",
  description: "Support information for OpticIQ — Photo Analyzer.",
};

const faqs = [
  {
    q: "What does OpticIQ Pro include?",
    a: "Unlimited photo and RAW analysis, recognition and composition analysis, and library import with folders and albums. The sample analysis is free. Eligible new users get a 3-day free trial.",
  },
  {
    q: "How do I cancel or manage my subscription?",
    a: "Open Settings → your name → Subscriptions on your iPhone, or Settings → Manage subscription inside OpticIQ. Cancel at least 24 hours before the period ends to avoid renewal. Refunds are handled by Apple at reportaproblem.apple.com.",
  },
  {
    q: "I subscribed but analysis is still locked.",
    a: "Tap Restore on the paywall or in Settings while signed in with the same Apple Account you used to subscribe, and make sure you're online.",
  },
  {
    q: "Which files are supported?",
    a: "JPEG, HEIC, PNG, TIFF and RAW files such as NEF, CR2, CR3, ARW, RAF, ORF, RW2 and DNG. Import RAW files from the Files app.",
  },
  {
    q: "Are my photos uploaded?",
    a: "No. All analysis runs on your iPhone. OpticIQ has no account, no ads, no tracking and no servers.",
  },
  {
    q: "How do I switch to Turkish?",
    a: "Tap the gear icon on the Analyze tab and choose Türkçe under Language.",
  },
]

export default function OpticIQSupportPage() {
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
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-accent">Support</p>
          <h1 className="font-display mt-5 text-4xl tracking-[-0.04em] sm:text-5xl">
            Need help with OpticIQ?
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-foreground/72">
            For subscription or restore issues, a result that looks wrong, bug
            reports or feature ideas, reach out directly. Please
            include your device model and iOS version.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.4rem] border border-border bg-surface-strong p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-foreground/45">Email</p>
              <a href="mailto:setadpala@gmail.com?subject=OpticIQ%20Support" className="mt-3 inline-block text-lg font-semibold">
                setadpala@gmail.com
              </a>
            </div>
            <div className="rounded-[1.4rem] border border-border bg-surface-strong p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-foreground/45">Best for</p>
              <p className="mt-3 text-lg font-semibold">Subscriptions, results, bugs, ideas</p>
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
            OpticIQ Pro aboneliğini iPhone Ayarlar → adın → Abonelikler
            bölümünden veya uygulamada Ayarlar → Aboneliği yönet ile
            yönetebilir ya da iptal edebilirsin. Abone olduğun hâlde analiz
            kilitliyse Geri yükle’ye dokun. Fotoğrafların cihazından hiç
            çıkmaz. Sorun veya öneri için cihaz modelini ve iOS sürümünü
            yazarak{" "}
            <a href="mailto:setadpala@gmail.com?subject=OpticIQ%20Destek" className="font-semibold">
              setadpala@gmail.com
            </a>{" "}
            adresine yaz.
          </p>
        </section>
      </div>
    </main>
  );
}
