import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "CameraPick Privacy Policy · Gizlilik Politikası",
  description: "Privacy policy and KVKK notice for CameraPick.",
};

const sections = [
  {
    title: "Who is responsible",
    body: "CameraPick is developed and published by Sedat Pala, the data controller for the app. Contact: setadpala@gmail.com. CameraPick has no user accounts and no servers that store personal data.",
  },
  {
    title: "Data that stays on your device",
    body: "Your settings (country, language, appearance, filters, ad settings), favorites, comparison lists, the products you follow for price alerts, and whether you bought Remove Ads. Followed products are shared with the CameraPick home screen widget through an on-device app group. None of this is sent to us; deleting the app deletes it.",
  },
  {
    title: "Advertising: Google AdMob and User Messaging Platform",
    body: "CameraPick shows ads with Google AdMob. Google may receive device and app identifiers, your IP address, approximate location derived from it, ad interactions, crash and performance diagnostics, and your consent choices, to show and measure ads, prevent fraud and handle consent. The app asks for App Tracking Transparency permission; the advertising identifier (IDFA) is used only if you allow it, and you see the same number of ads either way. Where Google's consent message is shown (for example in the EEA, UK and Switzerland), ads are personalized only if you agree. You can change your choice in the app's settings and in iOS Settings → Privacy & Security → Tracking.",
  },
  {
    title: "Prices, exchange rates and product photos",
    body: "The app downloads catalog, price and price-history files from GitHub Pages (GitHub, Inc., USA) and daily exchange rates from the European Central Bank. Product photos load directly from manufacturer, retailer and photo sites such as Nikon, Sony, Canon, Akakçe and Wikimedia Commons. Each of these services receives your IP address and standard request data. Store links open in your browser and are covered by the store's own policy.",
  },
  {
    title: "Price alerts and notifications",
    body: "Price alerts are checked on your device: the app downloads the public price list in the background and compares it with the products you follow. Your list is never sent anywhere. Notifications are local, so no push token is sent to us. You can turn them off in iOS Settings.",
  },
  {
    title: "Purchases and analytics",
    body: "Remove Ads is processed by Apple; we never see your payment details. CameraPick uses no third-party analytics. Usage events are written only to the device's own log.",
  },
  {
    title: "Legal bases (GDPR)",
    body: "Providing the app and the features you use: performance of a contract (Art. 6(1)(b)). Security, fraud prevention and stability: legitimate interests (Art. 6(1)(f)). Personalized advertising and tracking: your consent (Art. 6(1)(a)), which you can withdraw at any time.",
  },
  {
    title: "International transfers and retention",
    body: "Google and GitHub process data in the United States and other countries, relying on safeguards such as the EU Standard Contractual Clauses and the EU–U.S. Data Privacy Framework. Image hosts may be in any country. We do not store your personal data; third parties keep data under their own policies (policies.google.com/privacy, docs.github.com/site-policy, apple.com/legal/privacy).",
  },
  {
    title: "Your rights",
    body: "Depending on where you live, you can ask for access, correction, deletion, restriction or portability, object to processing, and withdraw consent. Because we hold no data about you, most requests are handled by deleting the app or changing your choices in settings. For anything else, write to setadpala@gmail.com. You can also complain to your data protection authority.",
  },
  {
    title: "Children and changes",
    body: "CameraPick is not directed to children under 13, and we do not knowingly collect their data. Ads are limited to content suitable for a general audience. We will update this page when the app's data practices change.",
  },
];

const sectionsTr = [
  {
    title: "Veri sorumlusu",
    body: "CameraPick uygulamasını geliştiren ve yayınlayan Sedat Pala, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında veri sorumlusudur. İletişim: setadpala@gmail.com. CameraPick'te üyelik yoktur ve kişisel veri saklayan bir sunucumuz bulunmaz.",
  },
  {
    title: "Cihazınızda kalan veriler",
    body: "Ayarlarınız (ülke, dil, görünüm, filtreler, reklam ayarları), favorileriniz, karşılaştırma listeleriniz, fiyat alarmı için takip ettiğiniz ürünler ve Reklamları Kaldır satın alımının durumu. Takip edilen ürünler cihaz içindeki uygulama grubu aracılığıyla CameraPick widget'ıyla paylaşılır. Bunlar bize gönderilmez; uygulamayı sildiğinizde silinir.",
  },
  {
    title: "İşlenen veriler, amaçları ve aktarıldığı taraflar",
    body: "Reklam: Google AdMob ve Google User Messaging Platform; cihaz ve uygulama tanımlayıcıları, IP adresi, IP adresinden çıkarılan yaklaşık konum, reklam etkileşimleri, çökme ve performans bilgileri ile onay tercihlerinizi reklam gösterimi, ölçümü, sahtekârlığın önlenmesi ve onay yönetimi amacıyla alabilir. Fiyatlar: katalog, fiyat ve fiyat geçmişi dosyaları GitHub Pages'tan (GitHub, Inc., ABD), döviz kurları Avrupa Merkez Bankası'ndan indirilir. Ürün fotoğrafları Nikon, Sony, Canon, Akakçe, Wikimedia Commons gibi üretici, mağaza ve fotoğraf sitelerinden doğrudan yüklenir. Bu hizmetlerin her biri IP adresinizi ve standart bağlantı bilgilerini alır. Satın alımlar Apple tarafından işlenir; ödeme bilgileriniz bize ulaşmaz.",
  },
  {
    title: "İzleme izni ve reklam tercihleri",
    body: "Uygulama, App Tracking Transparency izni ister. Reklam kimliği (IDFA) yalnızca izin verirseniz kullanılır; reklam sayısı her iki durumda da aynıdır. Google'ın onay mesajının gösterildiği bölgelerde reklamlar yalnızca onay verirseniz kişiselleştirilir. Tercihlerinizi uygulama ayarlarından ve iOS Ayarlar → Gizlilik ve Güvenlik → İzleme bölümünden değiştirebilirsiniz.",
  },
  {
    title: "Toplama yöntemi ve hukuki sebep",
    body: "Veriler, uygulamayı kullanırken otomatik yollarla toplanır. Kullandığınız özelliklerin sunulması: sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması (KVKK m. 5/2-c). Güvenlik, sahtekârlığın önlenmesi ve kararlı çalışma: meşru menfaat (KVKK m. 5/2-f). Kişiselleştirilmiş reklam, izleme ve açık rıza gerektiren yurt dışı aktarımlar: açık rızanız (KVKK m. 5/1 ve m. 9). Rızanızı istediğiniz zaman geri alabilirsiniz.",
  },
  {
    title: "Yurt dışına aktarım ve saklama süresi",
    body: "Google ve GitHub verileri ABD'de ve başka ülkelerde işler; görsel sunucuları farklı ülkelerde bulunabilir. Bu aktarımlar KVKK'nın 9. maddesine uygun olarak hizmet sağlayıcıların standart sözleşmeleri ve gerektiğinde açık rızanız ile yapılır. Kişisel verilerinizi biz saklamayız; üçüncü taraflar kendi politikalarına göre saklar.",
  },
  {
    title: "Fiyat alarmları, bildirimler ve analitik",
    body: "Fiyat alarmları cihazınızda kontrol edilir; takip listeniz hiçbir yere gönderilmez. Bildirimler yereldir ve iOS Ayarları'ndan kapatılabilir. Üçüncü taraf analitik aracı kullanılmaz; kullanım olayları yalnızca cihazın kendi kayıtlarına yazılır.",
  },
  {
    title: "KVKK 11. madde kapsamındaki haklarınız",
    body: "Kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini, KVKK'nın 7. maddesi çerçevesinde silinmesini veya yok edilmesini ve bu işlemlerin aktarıldığı üçüncü kişilere bildirilmesini isteme, otomatik sistemlerle analiz sonucu aleyhinize çıkan sonuca itiraz etme ve kanuna aykırı işleme nedeniyle uğradığınız zararın giderilmesini talep etme haklarına sahipsiniz. Başvurularınızı setadpala@gmail.com adresine iletebilirsiniz; en geç 30 gün içinde ücretsiz yanıtlanır. Kişisel Verileri Koruma Kurulu'na şikâyet hakkınız saklıdır.",
  },
  {
    title: "Çocuklar ve değişiklikler",
    body: "CameraPick 13 yaşından küçük çocuklara yönelik değildir ve bilerek onların verilerini toplamayız. Reklamlar genel izleyiciye uygun içerikle sınırlandırılmıştır. Uygulamanın veri uygulamaları değiştiğinde bu sayfa güncellenir.",
  },
];

export default function CameraPickPrivacyPage() {
  return (
    <main className="min-h-screen px-6 py-8 sm:px-10 lg:px-16 lg:py-12">
      <div className="mx-auto flex max-w-4xl flex-col gap-8">
        <Link
          href=".."
          className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-foreground/70 transition-colors hover:text-foreground"
        >
          <span aria-hidden="true">←</span>
          Back to CameraPick
        </Link>

        <section className="glass-panel soft-ring rounded-[2rem] px-6 py-8 sm:px-8 sm:py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-accent">
            Privacy
          </p>
          <h1 className="font-display mt-5 text-4xl tracking-[-0.04em] sm:text-5xl">
            CameraPick Privacy Policy
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-foreground/72">
            Last updated: December 6, 2026. This policy explains what
            information CameraPick uses, why, and the choices you have.{" "}
            <a href="#tr" className="font-semibold text-accent">
              Türkçe / KVKK Aydınlatma Metni ↓
            </a>
          </p>

          <div className="mt-10 space-y-4">
            {sections.map((section) => (
              <article
                key={section.title}
                className="rounded-[1.4rem] border border-border bg-surface-strong p-5"
              >
                <h2 className="text-xl font-semibold tracking-tight">
                  {section.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-foreground/72">
                  {section.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="tr"
          lang="tr"
          className="glass-panel soft-ring rounded-[2rem] px-6 py-8 sm:px-8 sm:py-10"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-accent">
            Türkçe
          </p>
          <h2 className="font-display mt-5 text-3xl tracking-[-0.04em] sm:text-4xl">
            KVKK Aydınlatma Metni ve Gizlilik Politikası
          </h2>
          <p className="mt-4 text-sm leading-7 text-foreground/72">
            Son güncelleme: 6 Aralık 2026
          </p>
          <div className="mt-8 space-y-4">
            {sectionsTr.map((section) => (
              <article
                key={section.title}
                className="rounded-[1.4rem] border border-border bg-surface-strong p-5"
              >
                <h3 className="text-lg font-semibold tracking-tight">
                  {section.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-foreground/72">
                  {section.body}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
