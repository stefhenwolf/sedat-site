// Snapsy legal texts — keep in sync with the app.
export type Section = { title: string; body: string };
export const legal: Record<string, { en: Section[]; tr: Section[] }> = {
  "privacy": {
    "en": [
      {
        "title": "Summary",
        "body": "Snapsy coaches you live through the camera and does all processing on your device. Camera frames, photos and settings are never sent to any server and the developer cannot access them. There is no account, no advertising, no tracking and no third-party analytics or advertising SDK."
      },
      {
        "title": "Data processed",
        "body": "• Live camera frames are analyzed in memory on device (body pose, faces, subject and brightness) to give guidance. Frames are not stored or transmitted.\n• Photos you take are saved directly to your Photos library, like the built-in Camera app. Snapsy keeps no copy.\n• If you allow location access, your approximate location is written into the photo's metadata (just like the iPhone Camera). It is not stored or sent anywhere else.\n• Preferences such as favorites, mode and camera settings are stored on device."
      },
      {
        "title": "Apple services",
        "body": "Purchases are processed entirely by Apple through the App Store; we never see payment details. Voice guidance uses Apple's on-device speech synthesis. If device backup is enabled, app preferences may be included in your iCloud/Finder backup under Apple's terms."
      },
      {
        "title": "Permissions",
        "body": "Camera: required for live coaching. Photos (add only): to save the photos you take. Location (optional, while using): to add the shooting location to your photos. You can change these anytime in Settings."
      },
      {
        "title": "Retention and deletion",
        "body": "Snapsy stores no personal data. Photos stay in your Photos library under your control. Removing the app erases its preferences."
      },
      {
        "title": "Children",
        "body": "Because the app collects no personal data, it collects none from children."
      },
      {
        "title": "Changes and contact",
        "body": "If this policy changes, the new version is published here. Questions: setadpala@gmail.com — Sedat Pala. Effective: December 10, 2026."
      }
    ],
    "tr": [
      {
        "title": "Özet",
        "body": "Snapsy kamera üzerinden canlı koçluk yapar ve tüm işlemleri cihazında gerçekleştirir. Kamera görüntüleri, fotoğraflar ve ayarlar hiçbir sunucuya gönderilmez; geliştirici bunlara erişemez. Hesap yoktur, reklam yoktur, izleme (tracking) yoktur, üçüncü taraf analitik ya da reklam SDK'sı yoktur."
      },
      {
        "title": "İşlenen veriler",
        "body": "• Canlı kamera görüntüleri, yönlendirme yapmak için cihazda bellek içinde analiz edilir (vücut pozu, yüzler, konu ve parlaklık). Görüntüler saklanmaz ve aktarılmaz.\n• Çektiğin fotoğraflar, iPhone Kamera uygulamasında olduğu gibi doğrudan Fotoğraflar arşivine kaydedilir. Snapsy kopya tutmaz.\n• Konum iznini verirsen yaklaşık konumun fotoğrafın meta verisine yazılır (iPhone Kamera gibi). Başka hiçbir yerde saklanmaz veya gönderilmez.\n• Favoriler, mod ve kamera ayarları gibi tercihler cihazda saklanır."
      },
      {
        "title": "Apple hizmetleri",
        "body": "Satın almalar tamamen Apple tarafından App Store üzerinden işlenir; ödeme bilgilerini görmeyiz. Sesli yönlendirme Apple'ın cihaz içi konuşma sentezini kullanır. Cihaz yedeklemesi açıksa uygulama tercihleri Apple koşullarıyla iCloud/Finder yedeğine dahil olabilir."
      },
      {
        "title": "İzinler",
        "body": "Kamera: canlı koçluk için gereklidir. Fotoğraflar (yalnızca ekleme): çektiğin fotoğrafları kaydetmek için. Konum (isteğe bağlı, kullanım sırasında): çekim konumunu fotoğraflarına eklemek için. Bu izinleri Ayarlar'dan istediğin zaman değiştirebilirsin."
      },
      {
        "title": "Saklama ve silme",
        "body": "Snapsy kişisel veri saklamaz. Fotoğraflar senin kontrolündeki Fotoğraflar arşivinde kalır. Uygulamayı kaldırmak tercihlerini siler."
      },
      {
        "title": "Çocuklar",
        "body": "Uygulama kişisel veri toplamadığından çocuklardan da veri toplamaz."
      },
      {
        "title": "Değişiklikler ve iletişim",
        "body": "Bu politika güncellenirse yeni sürüm burada yayımlanır. Sorular için: setadpala@gmail.com — Sedat Pala. Yürürlük: 10 Aralık 2026."
      }
    ]
  },
  "kvkk": {
    "en": [
      {
        "title": "Data controller",
        "body": "Notice under Turkish Personal Data Protection Law No. 6698 (KVKK) and the EU GDPR: the app provider is Sedat Pala (setadpala@gmail.com)."
      },
      {
        "title": "Personal data processed",
        "body": "The developer does not collect, transfer or store any personal data. Camera images, photos and location data are processed only on your device, under your control. Therefore no domestic or cross-border transfer takes place."
      },
      {
        "title": "Purpose and legal basis",
        "body": "On-device processing is carried out to provide the coaching you request, as performance of a contract (KVKK Art. 5/2-c; GDPR Art. 6(1)(b))."
      },
      {
        "title": "Your rights",
        "body": "You may exercise your rights under KVKK Art. 11 and GDPR Arts. 15–22 by writing to setadpala@gmail.com. You may also complain to the Turkish Personal Data Protection Board or your local supervisory authority."
      }
    ],
    "tr": [
      {
        "title": "Veri sorumlusu",
        "body": "6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) ve AB Genel Veri Koruma Tüzüğü (GDPR) kapsamında bilgilendirme: Uygulamanın sağlayıcısı Sedat Pala'dır (setadpala@gmail.com)."
      },
      {
        "title": "İşlenen kişisel veri",
        "body": "Geliştirici hiçbir kişisel veriyi toplamaz, aktarmaz veya saklamaz. Kamera görüntüleri, fotoğraflar ve konum bilgisi yalnızca senin cihazında, senin kontrolünde işlenir. Bu nedenle yurt içi veya yurt dışına veri aktarımı yapılmaz."
      },
      {
        "title": "Amaç ve hukuki sebep",
        "body": "Cihaz içi işleme, talep ettiğin koçluk hizmetinin sunulması amacıyla, sözleşmenin ifası (KVKK m.5/2-c; GDPR m.6/1-b) kapsamında gerçekleşir."
      },
      {
        "title": "Haklarınız",
        "body": "KVKK m.11 ve GDPR m.15-22 kapsamındaki haklarını setadpala@gmail.com adresine yazarak kullanabilirsin. Kişisel Verileri Koruma Kurulu'na veya bulunduğun ülkenin denetim makamına şikâyet hakkın saklıdır."
      }
    ]
  },
  "terms": {
    "en": [
      {
        "title": "Acceptance",
        "body": "By using Snapsy you accept these terms and Apple's Standard Licensed Application End User License Agreement (EULA). Where they conflict, the provision more favorable to the user applies."
      },
      {
        "title": "Snapsy Pro",
        "body": "• Snapsy Pro is offered as a weekly or yearly auto-renewing subscription, or as a one-time lifetime purchase. Prices are shown in your local currency in the App Store before purchase.\n• The weekly plan may include a 3-day free trial for eligible new users. Billing starts unless canceled at least 24 hours before the trial ends.\n• Payment is charged to your Apple Account at confirmation of purchase. Subscriptions renew automatically unless canceled at least 24 hours before the end of the current period; renewal is charged within 24 hours before the period ends.\n• Manage or cancel in Settings > Apple Account > Subscriptions. Cancellation takes effect at the end of the current period.\n• Any unused portion of a free trial is forfeited when a subscription is purchased.\n• Refunds are handled by Apple at reportaproblem.apple.com."
      },
      {
        "title": "Consumer rights",
        "body": "Your statutory rights under Turkish Consumer Protection Law No. 6502 and applicable EU/EEA consumer law are preserved. Nothing in these terms limits those rights."
      },
      {
        "title": "License and use",
        "body": "The app is licensed, not sold, for personal use. Reverse engineering, redistribution or unlawful use is prohibited. Only photograph people with their consent and respect local laws on photography."
      },
      {
        "title": "Your content",
        "body": "Your photos belong to you. The developer claims no rights over them and has no access to them."
      },
      {
        "title": "Warranty and liability",
        "body": "Pose scores, exposure advice and composition guidance are automated estimates and may be wrong. To the extent permitted by law the app is provided \"as is\". Except for intent, gross negligence and liability that cannot be limited by law, the developer is not liable for indirect damages, and total liability is limited to the amount paid in the last 12 months."
      },
      {
        "title": "Governing law",
        "body": "These terms are governed by the laws of the Republic of Türkiye. Consumers retain the mandatory protections of their country of residence."
      },
      {
        "title": "Trademarks",
        "body": "Apple, iPhone, ProRAW, Live Photo and App Store are trademarks of Apple Inc. Snapsy is not affiliated with Apple."
      },
      {
        "title": "Contact",
        "body": "Sedat Pala — setadpala@gmail.com. Effective: December 10, 2026."
      }
    ],
    "tr": [
      {
        "title": "Kabul",
        "body": "Snapsy'yi kullanarak bu koşulları ve Apple Standart Lisans Sözleşmesi'ni (EULA) kabul etmiş olursun. Çelişki hâlinde kullanıcı lehine olan hüküm uygulanır."
      },
      {
        "title": "Snapsy Pro",
        "body": "• Snapsy Pro haftalık veya yıllık otomatik yenilenen abonelik ya da tek seferlik ömür boyu satın alma olarak sunulur. Fiyatlar satın almadan önce App Store'da yerel para biriminle gösterilir.\n• Haftalık plan, uygun yeni kullanıcılar için 3 günlük ücretsiz deneme içerebilir. Deneme bitmeden en az 24 saat önce iptal edilmezse ücretlendirme başlar.\n• Ödeme, satın alma onayında Apple hesabından alınır. Abonelikler, dönem bitmeden en az 24 saat önce iptal edilmedikçe otomatik yenilenir; yenileme ücreti dönem bitmeden önceki 24 saat içinde tahsil edilir.\n• Ayarlar > Apple Hesabı > Abonelikler bölümünden yönetebilir veya iptal edebilirsin. İptal mevcut dönemin sonunda geçerli olur.\n• Ücretsiz denemenin kullanılmayan kısmı abonelik satın alındığında geçersiz olur.\n• İade talepleri Apple tarafından reportaproblem.apple.com üzerinden değerlendirilir."
      },
      {
        "title": "Tüketici hakları",
        "body": "6502 sayılı Tüketicinin Korunması Hakkında Kanun ve AB/AEA tüketici mevzuatından doğan yasal hakların saklıdır."
      },
      {
        "title": "Lisans ve kullanım",
        "body": "Uygulama kişisel kullanım için lisanslanır; satılmaz. Tersine mühendislik, yeniden dağıtım veya hukuka aykırı kullanım yasaktır. Kişileri yalnızca rızalarıyla fotoğrafla ve yerel fotoğraf çekme kurallarına uy."
      },
      {
        "title": "İçeriğin",
        "body": "Fotoğrafların sana aittir. Geliştirici bunlar üzerinde hak talep etmez ve bunlara erişmez."
      },
      {
        "title": "Garanti ve sorumluluk",
        "body": "Poz puanları, pozlama önerileri ve kompozisyon rehberleri otomatik tahminlerdir ve hatalı olabilir. Uygulama yasaların izin verdiği ölçüde \"olduğu gibi\" sunulur. Kast, ağır ihmal ve yasal olarak sınırlanamayan sorumluluklar saklı kalmak kaydıyla geliştirici dolaylı zararlardan sorumlu değildir; toplam sorumluluk son 12 ayda ödenen bedelle sınırlıdır."
      },
      {
        "title": "Uygulanacak hukuk",
        "body": "Bu koşullar Türkiye Cumhuriyeti hukukuna tabidir. Tüketiciler, yerleşim yerlerindeki zorunlu tüketici korumalarından yararlanmaya devam eder."
      },
      {
        "title": "Ticari markalar",
        "body": "Apple, iPhone, ProRAW, Live Photo ve App Store Apple Inc.'in ticari markalarıdır. Snapsy Apple ile bağlantılı değildir."
      },
      {
        "title": "İletişim",
        "body": "Sedat Pala — setadpala@gmail.com. Yürürlük: 10 Aralık 2026."
      }
    ]
  }
};
