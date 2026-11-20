import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shutterwise Privacy Policy",
  description: "Privacy policy for Shutterwise — Photography Tips.",
};

const sections = [
  {
    title: "No account, no camera or photo access",
    body: "Shutterwise does not require an account. The app does not access your camera, photo library, contacts, microphone or precise location.",
  },
  {
    title: "Information stored on your device",
    body: "Your language choice, saved lessons and tricks, lesson progress, whether you purchased Remove Ads, and simple counters that limit how often full-screen ads appear. This information stays on your device and is not sent to us.",
  },
  {
    title: "Advertising",
    body: "Shutterwise shows ads with Google AdMob: a banner at the top of the screen and, occasionally, a full-screen ad after you leave a lesson. AdMob may collect and process data such as device identifiers (including the advertising identifier where permitted), IP address, approximate location and ad interaction data, in line with applicable law and your consent choices. See Google's Privacy Policy (policies.google.com/privacy).",
  },
  {
    title: "Consent and privacy choices",
    body: "In regions where consent is required (such as the EEA, UK and Switzerland), the app shows a consent message powered by Google's User Messaging Platform. You can change your choices at any time in Settings → Ad privacy options inside the app.",
  },
  {
    title: "In-app purchases",
    body: "Remove Ads is a one-time purchase handled entirely by Apple. We never receive your payment details. Purchases can be restored from Settings.",
  },
  {
    title: "Third-party services",
    body: "Google AdMob, Google User Messaging Platform, Apple App Store / StoreKit.",
  },
  {
    title: "Children",
    body: "Shutterwise is not directed to children under 13, and we do not knowingly collect personal information from children.",
  },
  {
    title: "Changes and contact",
    body: "We may update this policy from time to time. For privacy questions about Shutterwise, contact setadpala@gmail.com.",
  },
];

const sectionsTr = [
  {
    title: "Hesap yok, kamera veya fotoğraf erişimi yok",
    body: "Shutterwise hesap gerektirmez. Uygulama kameranıza, fotoğraf arşivinize, kişilerinize, mikrofonunuza veya kesin konumunuza erişmez.",
  },
  {
    title: "Cihazınızda saklanan bilgiler",
    body: "Dil tercihiniz, kaydettiğiniz dersler ve trikler, ders ilerlemeniz, Reklamları Kaldır satın alımı ve tam ekran reklamların sıklığını sınırlayan basit sayaçlar. Bu bilgiler cihazınızda kalır ve bize gönderilmez.",
  },
  {
    title: "Reklamlar",
    body: "Shutterwise, Google AdMob ile ekranın üstünde bir banner ve zaman zaman bir dersten çıktığınızda tam ekran reklam gösterir. AdMob; mevzuata ve onay tercihlerinize uygun olarak cihaz tanımlayıcıları, IP adresi, yaklaşık konum ve reklam etkileşim verilerini işleyebilir.",
  },
  {
    title: "Onay, satın alımlar ve iletişim",
    body: "Onay gerektiren bölgelerde Google'ın onay mesajı gösterilir; tercihlerinizi Ayarlar → Reklam gizlilik seçenekleri'nden değiştirebilirsiniz. Reklamları Kaldır, Apple tarafından işlenen tek seferlik bir satın alımdır. Sorularınız için: setadpala@gmail.com.",
  },
];

export default function ShutterwisePrivacyPage() {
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
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-accent">Privacy</p>
          <h1 className="font-display mt-5 text-4xl tracking-[-0.04em] sm:text-5xl">
            Shutterwise Privacy Policy
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-foreground/72">
            Last updated: November 20, 2026. This policy explains what
            information Shutterwise — Photography Tips uses and why.
          </p>

          <div className="mt-10 space-y-4">
            {sections.map((section) => (
              <article key={section.title} className="rounded-[1.4rem] border border-border bg-surface-strong p-5">
                <h2 className="text-xl font-semibold tracking-tight">{section.title}</h2>
                <p className="mt-3 text-sm leading-7 text-foreground/72">{section.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section lang="tr" className="glass-panel soft-ring rounded-[2rem] px-6 py-8 sm:px-8 sm:py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-accent">Türkçe</p>
          <h2 className="font-display mt-5 text-3xl tracking-[-0.04em] sm:text-4xl">Gizlilik Politikası</h2>
          <div className="mt-8 space-y-4">
            {sectionsTr.map((section) => (
              <article key={section.title} className="rounded-[1.4rem] border border-border bg-surface-strong p-5">
                <h3 className="text-lg font-semibold tracking-tight">{section.title}</h3>
                <p className="mt-3 text-sm leading-7 text-foreground/72">{section.body}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
