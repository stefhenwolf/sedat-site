import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Exify Privacy Policy",
  description: "Privacy policy and KVKK notice for Exify Photo Frames.",
};

type PolicySection = {
  title: string;
  body: string;
  items?: string[];
};

const sections: PolicySection[] = [
  {
    title: "Who is responsible",
    body: "Exify Photo Frames is developed by Sedat Pala, who is the data controller for the app under the GDPR and the Turkish Personal Data Protection Law No. 6698 (KVKK). Contact: setadpala@gmail.com.",
  },
  {
    title: "The short version",
    body: "Your photos are processed on your device and are never uploaded to a server. The app has no analytics, no advertising, no tracking and no third-party SDKs. We do not run a server for the app and we do not receive your photos, captions, signatures, equipment list or account details.",
  },
  {
    title: "What the app processes, and why",
    body: "Everything below stays on your device:",
    items: [
      "Photos you select and their metadata (EXIF, e.g. camera, lens, exposure, date and, if present, GPS location), to create the frames, signatures and metadata edits you request. Legal basis: performance of a contract (GDPR Art. 6(1)(b)).",
      "Generated images, archive, presets, signature images and text, and the photographer notebook, so you can reopen and reuse your work. Legal basis: performance of a contract.",
      "Sign in with Apple (optional): an Apple user identifier and, if you choose to share them, your name and email (which may be an Apple private relay address), to show your account in the app. Legal basis: performance of a contract.",
      "Camera feed for the Light Meter, processed live to estimate exposure and never recorded or saved. Legal basis: your iOS camera permission.",
      "Caption Studio input (labels Apple's on-device Vision framework detects, plus your prompt), processed by Apple's on-device Foundation Models. Captions are AI-generated and labeled as such; please review them before use.",
      "Free-quota counter, language and settings, to run the free plan and remember your preferences. Legal basis: legitimate interest (GDPR Art. 6(1)(f)).",
    ],
  },
  {
    title: "Location in your photos",
    body: "Photos taken with a phone often contain GPS coordinates. Exify removes location by default when you export, save or share, and when you edit metadata in Metadata Studio. You can choose to keep it, or to remove all identifying metadata, in the export sheet. Copies edited in Metadata Studio are tagged \"Exify (metadata edited)\" so they are not presented as camera-original files.",
  },
  {
    title: "Purchases",
    body: "The Exify Premium Monthly subscription is sold and billed by Apple through the App Store. We never see your payment details; the app only receives Apple's confirmation of whether your subscription is active. You can manage or cancel it in Settings → Apple Account → Subscriptions, or in the app under Account → Manage Subscription.",
  },
  {
    title: "Permissions",
    body: "Photos: to read the photos you pick and to save results to your library. Camera: only for the Light Meter; you can enter EV manually instead. You can change permissions at any time in iOS Settings → Exify.",
  },
  {
    title: "Retention and deletion",
    body: "Data stays on your device until you delete it. Account → Delete Account removes the local session, archive, presets and signature library. Deleting the app removes all of its data. To revoke Sign in with Apple, go to Settings → Apple Account → Sign-In & Security → Sign in with Apple.",
  },
  {
    title: "International transfers and third parties",
    body: "The app does not transfer personal data to us or to third parties, and we do not sell or share personal data. Data handled by Apple (App Store, StoreKit, Sign in with Apple, and iCloud backups if enabled) is governed by Apple's privacy policy (apple.com/legal/privacy).",
  },
  {
    title: "This website",
    body: "This website is hosted by Vercel Inc. (USA). Like any web host, Vercel processes technical data such as your IP address to deliver the page. The website uses no analytics, advertising or tracking cookies.",
  },
  {
    title: "Children",
    body: "Exify is not directed to children under 13 (or 16 where local law requires), and we do not knowingly collect personal information from children.",
  },
  {
    title: "Your rights",
    body: "Depending on where you live, you may have the right to access, correct or delete your personal data, to restrict or object to its processing, to data portability, and to withdraw consent. Because we hold no personal data on our side, most requests can be met on your device (see Retention and deletion). For any request, email setadpala@gmail.com; we reply within 30 days. You can also complain to your data protection authority.",
  },
  {
    title: "Changes and contact",
    body: "This notice informs you; it does not ask you to accept anything. If we change it, we will update the date above and note material changes in the App Store release notes. Contact: setadpala@gmail.com.",
  },
];

const sectionsTr: PolicySection[] = [
  {
    title: "Veri sorumlusu",
    body: "6698 sayılı Kişisel Verilerin Korunması Kanunu (\"KVKK\") md. 10 uyarınca bu aydınlatma metni, veri sorumlusu sıfatıyla Sedat Pala tarafından hazırlanmıştır. İletişim: setadpala@gmail.com.",
  },
  {
    title: "Kısaca",
    body: "Fotoğraflarınız cihazınızda işlenir ve hiçbir sunucuya yüklenmez. Uygulamada analitik, reklam, takip ve üçüncü taraf SDK yoktur. Uygulama için bir sunucu işletmiyoruz; fotoğraflarınız, açıklamalarınız, imzalarınız, ekipman listeniz ve hesap bilgileriniz bize ulaşmaz.",
  },
  {
    title: "İşlenen kişisel veriler, amaçları ve hukuki sebepleri",
    body: "Aşağıdaki verilerin tamamı yalnızca cihazınızda kalır:",
    items: [
      "Seçtiğiniz fotoğraflar ve metadata'ları (EXIF: kamera, lens, pozlama, tarih ve varsa GPS konumu): talep ettiğiniz çerçeve, imza ve metadata düzenlemelerini oluşturmak için. Hukuki sebep: sözleşmenin kurulması ve ifası (KVKK md. 5/2-c).",
      "Oluşturulan görseller, arşiv, hazır ayarlar, imza görsel ve metinleri, fotoğrafçı defteri: çalışmanızı yeniden açabilmeniz için. Hukuki sebep: sözleşmenin ifası (md. 5/2-c).",
      "Apple ile Giriş (isteğe bağlı): Apple kullanıcı kimliği ve paylaşmayı seçerseniz ad ve e-posta (Apple gizli aktarım adresi olabilir): hesabınızı uygulamada göstermek için. Hukuki sebep: sözleşmenin ifası (md. 5/2-c).",
      "Işık Ölçer kamera görüntüsü: pozlamayı tahmin etmek için anlık işlenir, kaydedilmez. iOS kamera izninize bağlıdır.",
      "Açıklama Stüdyosu girdisi (Apple Vision'ın cihazda tespit ettiği etiketler ve isteminiz): Apple'ın cihaz üstü Foundation Models modeliyle cihazda işlenir. Açıklamalar yapay zekâ ile üretilir ve uygulamada bu şekilde etiketlenir; kullanmadan önce kontrol edin.",
      "Ücretsiz kota sayacı, dil ve ayarlar: ücretsiz planı yürütmek ve tercihlerinizi hatırlamak için. Hukuki sebep: meşru menfaat (md. 5/2-f).",
    ],
  },
  {
    title: "Toplama yöntemi",
    body: "Veriler, uygulamayı kullanırken sizin seçtiğiniz fotoğraflardan ve girdiğiniz bilgilerden, elektronik ortamda ve yalnızca cihazınızda toplanır. Açık rızaya dayalı bir işleme yapılmaz; bu metin KVKK md. 10 kapsamında yalnızca bilgilendirme amaçlıdır.",
  },
  {
    title: "Fotoğraflardaki konum",
    body: "Exify, dışa aktarma, kaydetme ve paylaşmada ve Metadata Stüdyosu'nda düzenlemede konumu varsayılan olarak kaldırır. Konumu korumayı veya tüm tanımlayıcı bilgileri kaldırmayı dışa aktarma ekranından seçebilirsiniz. Metadata Stüdyosu'nda düzenlenen kopyalar \"Exify (metadata edited)\" olarak etiketlenir.",
  },
  {
    title: "Satın alımlar",
    body: "Exify Premium Aylık aboneliği App Store üzerinden Apple tarafından satılır ve faturalandırılır. Ödeme bilgileriniz bize ulaşmaz; uygulama yalnızca aboneliğin aktif olup olmadığını öğrenir. Aboneliği Ayarlar → Apple Hesabı → Abonelikler bölümünden veya uygulamada Hesap → Aboneliği Yönet üzerinden yönetebilirsiniz.",
  },
  {
    title: "Aktarım ve yurt dışına aktarım",
    body: "Uygulama kişisel verileri bize veya üçüncü kişilere aktarmaz, yurt dışına aktarım yapılmaz ve veriler satılmaz. Apple'ın işlediği veriler (App Store, StoreKit, Apple ile Giriş ve açıksa iCloud yedekleri) Apple'ın kendi gizlilik politikasına tabidir (apple.com/tr/legal/privacy).",
  },
  {
    title: "Saklama süresi ve silme",
    body: "Veriler siz silene kadar cihazınızda kalır. Hesap → Hesabı Sil yerel oturumu, arşivi, hazır ayarları ve imza kitaplığını siler; uygulamayı silmek tüm verileri kaldırır.",
  },
  {
    title: "Bu web sitesi",
    body: "Bu web sitesi Vercel Inc. (ABD) tarafından barındırılır. Her barındırma hizmeti gibi Vercel de sayfayı sunmak için IP adresi gibi teknik verileri işler. Web sitesinde analitik, reklam veya takip çerezi kullanılmaz.",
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
    body: "Taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ'e uygun olarak, adınızı, soyadınızı, iletişim bilgilerinizi ve talebinizi içeren bir e-postayla setadpala@gmail.com adresine iletebilirsiniz. Başvurunuz en geç otuz gün içinde ücretsiz olarak sonuçlandırılır (KVKK md. 13). Başvurunuzun reddedilmesi, cevabı yetersiz bulmanız veya süresinde cevap verilmemesi hâlinde KVKK md. 14 uyarınca Kişisel Verileri Koruma Kurulu'na şikâyette bulunabilirsiniz.",
  },
  {
    title: "Çocuklar",
    body: "Exify 13 yaşından küçük çocuklara yönelik değildir ve çocuklardan bilerek kişisel veri toplamayız.",
  },
  {
    title: "Değişiklikler ve iletişim",
    body: "Bu metni zaman zaman güncelleyebiliriz; güncel sürüm her zaman bu sayfada yayımlanır. Exify ile ilgili gizlilik sorularınız için: setadpala@gmail.com.",
  },
];

function SectionList({ items, heading }: { items: PolicySection[]; heading: "h2" | "h3" }) {
  const Heading = heading;
  return (
    <div className="mt-8 space-y-4">
      {items.map((section) => (
        <article key={section.title} className="rounded-[1.4rem] border border-border bg-surface-strong p-5">
          <Heading className="text-lg font-semibold tracking-tight">{section.title}</Heading>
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
  );
}

export default function ExifyPrivacyPage() {
  return (
    <main className="min-h-screen px-6 py-8 sm:px-10 lg:px-16 lg:py-12">
      <div className="mx-auto flex max-w-4xl flex-col gap-8">
        <Link
          href=".."
          className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-foreground/70 transition-colors hover:text-foreground"
        >
          <span aria-hidden="true">←</span>
          Back to Exify
        </Link>

        <section className="glass-panel soft-ring rounded-[2rem] px-6 py-8 sm:px-8 sm:py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-accent">Privacy</p>
          <h1 className="font-display mt-5 text-4xl tracking-[-0.04em] sm:text-5xl">
            Exify Privacy Policy
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-foreground/72">
            Last updated: December 8, 2026. This policy explains what
            information Exify Photo Frames uses and why.
          </p>
          <SectionList items={sections} heading="h2" />
        </section>

        <section id="tr" lang="tr" className="glass-panel soft-ring rounded-[2rem] px-6 py-8 sm:px-8 sm:py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-accent">Türkçe</p>
          <h2 className="font-display mt-5 text-3xl tracking-[-0.04em] sm:text-4xl">
            Gizlilik Politikası ve KVKK Aydınlatma Metni
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-foreground/72">
            Son güncelleme: 8 Aralık 2026. Bu metin, Exify Photo Frames
            uygulamasının hangi bilgileri neden kullandığını açıklar.
          </p>
          <SectionList items={sectionsTr} heading="h3" />
        </section>
      </div>
    </main>
  );
}
