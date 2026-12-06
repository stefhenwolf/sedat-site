import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shutterwise Privacy Policy",
  description: "Privacy policy for Shutterwise — Photography Tips.",
};

type PolicySection = {
  title: string;
  body: string;
  items?: string[];
};

const sections: PolicySection[] = [
  {
    title: "Who is responsible",
    body: "Shutterwise is developed by Sedat Pala, who is the data controller for the app. Contact: setadpala@gmail.com.",
  },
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
    body: "Shutterwise shows ads with Google AdMob: a banner at the top of the screen and, occasionally, a full-screen ad after you leave a lesson. AdMob may collect and process data such as device identifiers (including the advertising identifier where permitted), IP address, approximate location and ad interaction data, in line with applicable law and your consent choices. In Turkey, the app requests only non-personalized ads, and all ads are limited to the General content rating. See Google's Privacy Policy (policies.google.com/privacy).",
  },
  {
    title: "Consent and privacy choices",
    body: "In regions where consent is required (such as the EEA, UK and Switzerland), the app shows a consent message powered by Google's User Messaging Platform. You can change your choices at any time in Settings → Ad privacy options inside the app.",
  },
  {
    title: "Legal bases (EEA, UK and Switzerland)",
    body: "Where consent is required, Google AdMob stores or accesses information on your device and serves personalized ads only on the basis of your consent (GDPR Art. 6(1)(a)), collected through the consent message. If you do not consent, Google may still serve non-personalized or limited ads as described in Google's policies. You can withdraw your consent at any time in Settings → Ad privacy options; this does not affect processing that took place before.",
  },
  {
    title: "International transfers",
    body: "Google processes advertising data on servers in the United States and other countries outside your own. For transfers from the EEA, UK and Switzerland, Google relies on recognised safeguards such as Standard Contractual Clauses and the EU-U.S. Data Privacy Framework.",
  },
  {
    title: "How long data is kept",
    body: "We do not keep any personal data on our own servers; the app has none. Information stored on your device remains there until you delete the app. Google keeps advertising data for the periods described in its own privacy policy.",
  },
  {
    title: "Your rights",
    body: "Depending on where you live, you may have the right to access, correct or delete your personal data, to restrict or object to its processing, to data portability, and to withdraw consent at any time. You also have the right to lodge a complaint with your local data protection authority (in the UK, the Information Commissioner's Office). Because we hold no personal data about you, requests about advertising data are best sent to Google as well; you can also contact us at setadpala@gmail.com and we will help.",
  },
  {
    title: "U.S. state privacy rights",
    body: "We do not sell personal information for money. Some U.S. state laws may treat the data processing involved in serving ads as \"sharing\" or \"targeted advertising\". The app does not ask for permission to track you (App Tracking Transparency), so it does not access your device's advertising identifier. If you live in a U.S. state with such a law, you can opt out of the sale or sharing of your personal information at any time in Settings → Ad privacy options inside the app. To exercise other rights under your state's law, email setadpala@gmail.com. Shutterwise is an app and does not respond to browser \"Do Not Track\" signals, and it does not track you across other companies' apps and websites.",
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

const sectionsTr: PolicySection[] = [
  {
    title: "Veri sorumlusu",
    body: "6698 sayılı Kişisel Verilerin Korunması Kanunu (\"KVKK\") md. 10 uyarınca bu aydınlatma metni, veri sorumlusu sıfatıyla Sedat Pala tarafından hazırlanmıştır. İletişim: setadpala@gmail.com.",
  },
  {
    title: "Hesap yok, kamera veya fotoğraf erişimi yok",
    body: "Shutterwise hesap gerektirmez. Uygulama kameranıza, fotoğraf arşivinize, kişilerinize, mikrofonunuza veya kesin konumunuza erişmez.",
  },
  {
    title: "Cihazınızda saklanan bilgiler",
    body: "Dil tercihiniz, kaydettiğiniz dersler ve trikler, ders ilerlemeniz, Reklamları Kaldır satın alımı yapıp yapmadığınız ve tam ekran reklamların sıklığını sınırlayan basit sayaçlar yalnızca cihazınızda saklanır. Bu bilgiler bize gönderilmez; uygulamayı sildiğinizde cihazınızdan da silinir.",
  },
  {
    title: "Reklamlar ve işlenen kişisel veriler",
    body: "Shutterwise, Google AdMob ile ekranın üstünde bir banner ve zaman zaman bir dersten çıktığınızda tam ekran reklam gösterir. Reklamların gösterilebilmesi, ölçülebilmesi ve kötüye kullanıma karşı korunabilmesi amacıyla Google AdMob; cihaz tanımlayıcıları, IP adresi, yaklaşık konum ve reklam etkileşim verilerini işleyebilir. Türkiye'deki kullanıcılar için uygulama yalnızca kişiselleştirilmemiş reklam talep eder; bu reklamlar ilgi alanı profilinize göre değil, bulunduğunuz genel konum ve görüntülenen içerik gibi bağlamsal bilgilere göre seçilir. Reklamlar \"Genel\" (her yaşa uygun) içerik derecelendirmesiyle sınırlandırılmıştır. Bu verileri biz görmeyiz ve saklamayız; Google bu verileri kendi gizlilik politikasında belirtilen sürelerle saklar.",
  },
  {
    title: "Toplama yöntemi ve hukuki sebep",
    body: "Kişisel veriler, uygulamaya entegre edilen Google Mobile Ads SDK aracılığıyla otomatik yollarla, elektronik ortamda toplanır. Bu veriler, KVKK md. 5/2-f uyarınca, ilgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla veri sorumlusunun meşru menfaati (uygulamanın reklamlarla ücretsiz sunulabilmesi) hukuki sebebine dayanılarak işlenir. Açık rızanın gerektiği hallerde veriler yalnızca açık rızanıza dayanılarak işlenir.",
  },
  {
    title: "Yurt dışına aktarım",
    body: "Google'ın sunucuları Türkiye dışında bulunduğundan, reklam hizmeti kapsamında işlenen kişisel verileriniz yurt dışına aktarılmaktadır. Bu aktarım, KVKK md. 9'da öngörülen şartlara ve usullere uygun olarak gerçekleştirilir. Aktarılan veriler, yukarıda belirtilen reklam amaçlarıyla sınırlıdır.",
  },
  {
    title: "Onay ve gizlilik tercihleri",
    body: "Onay gerektiren bölgelerde (ör. AEA, Birleşik Krallık ve İsviçre) uygulama, Google'ın Kullanıcı Mesajlaşma Platformu (UMP) ile bir onay mesajı gösterir. Tercihlerinizi istediğiniz zaman uygulama içinde Ayarlar → Reklam gizlilik seçenekleri bölümünden değiştirebilirsiniz.",
  },
  {
    title: "Uygulama içi satın alımlar",
    body: "Reklamları Kaldır, tamamen Apple tarafından işlenen tek seferlik bir satın alımdır. Ödeme bilgileriniz bize hiçbir zaman ulaşmaz. Satın alımınızı Ayarlar'dan geri yükleyebilirsiniz.",
  },
  {
    title: "Üçüncü taraf hizmetler",
    body: "Google AdMob, Google Kullanıcı Mesajlaşma Platformu (UMP), Apple App Store / StoreKit. Google'ın verileri nasıl işlediği hakkında bilgi için Google Gizlilik Politikası'na bakabilirsiniz: policies.google.com/privacy?hl=tr.",
  },
  {
    title: "Çocuklar",
    body: "Shutterwise 13 yaşından küçük çocuklara yönelik değildir ve çocuklardan bilerek kişisel veri toplamayız.",
  },
  {
    title: "KVKK md. 11 kapsamındaki haklarınız",
    body: "KVKK md. 11 uyarınca veri sorumlusuna başvurarak:",
    items: [
      "Kişisel verilerinizin işlenip işlenmediğini öğrenme,",
      "Kişisel verileriniz işlenmişse buna ilişkin bilgi talep etme,",
      "Kişisel verilerinizin işlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,",
      "Yurt içinde veya yurt dışında kişisel verilerinizin aktarıldığı üçüncü kişileri bilme,",
      "Kişisel verilerinizin eksik veya yanlış işlenmiş olması hâlinde bunların düzeltilmesini isteme,",
      "KVKK md. 7'de öngörülen şartlar çerçevesinde kişisel verilerinizin silinmesini veya yok edilmesini isteme,",
      "Düzeltme, silme veya yok etme işlemlerinin kişisel verilerinizin aktarıldığı üçüncü kişilere bildirilmesini isteme,",
      "İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,",
      "Kişisel verilerinizin kanuna aykırı olarak işlenmesi sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme haklarına sahipsiniz.",
    ],
  },
  {
    title: "Başvuru yöntemi",
    body: "Haklarınıza ilişkin taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ'e uygun olarak, adınızı, soyadınızı, iletişim bilgilerinizi ve talebinizi içeren bir başvuruyla setadpala@gmail.com adresine e-posta göndererek iletebilirsiniz. Başvurunuz, talebin niteliğine göre en geç otuz gün içinde ücretsiz olarak sonuçlandırılır (KVKK md. 13). Başvurunuzun reddedilmesi, verilen cevabı yetersiz bulmanız veya süresinde cevap verilmemesi hâlinde KVKK md. 14 uyarınca Kişisel Verileri Koruma Kurulu'na şikâyette bulunabilirsiniz. Google tarafından işlenen verilere ilişkin talepleriniz için Google'a da doğrudan başvurabilirsiniz.",
  },
  {
    title: "Değişiklikler ve iletişim",
    body: "Bu metni zaman zaman güncelleyebiliriz; güncel sürüm her zaman bu sayfada yayımlanır. Shutterwise ile ilgili gizlilik sorularınız için: setadpala@gmail.com.",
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
            Last updated: December 6, 2026. This policy explains what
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
          <h2 className="font-display mt-5 text-3xl tracking-[-0.04em] sm:text-4xl">
            Gizlilik Politikası ve KVKK Aydınlatma Metni
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-foreground/72">
            Son güncelleme: 6 Aralık 2026. Bu metin, Shutterwise — Photography Tips
            uygulamasının hangi bilgileri neden kullandığını açıklar.
          </p>
          <div className="mt-8 space-y-4">
            {sectionsTr.map((section) => (
              <article key={section.title} className="rounded-[1.4rem] border border-border bg-surface-strong p-5">
                <h3 className="text-lg font-semibold tracking-tight">{section.title}</h3>
                <p className="mt-3 text-sm leading-7 text-foreground/72">{section.body}</p>
                {section.items && (
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-7 text-foreground/72">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
