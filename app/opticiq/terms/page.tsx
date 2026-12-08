import type { Metadata } from "next";
import LegalDoc from "../LegalDoc";
import { legal } from "../legal-data";

export const metadata: Metadata = {
  title: "OpticIQ Terms of Use",
  description: "Terms of use, subscription terms and disclaimer for OpticIQ — Photo Analyzer.",
};

export default function OpticIQTermsPage() {
  return (
    <LegalDoc
      eyebrow="Terms"
      title="OpticIQ Terms of Use"
      intro="Last updated: December 7, 2026. These terms apply together with Apple's Standard Licensed Application End User License Agreement."
      en={[...legal.terms.en, ...legal.disclaimer.en]}
      trTitle="Kullanım Koşulları ve Sorumluluk Reddi"
      trIntro="Son güncelleme: 7 Aralık 2026. Bu koşullar Apple Standart Lisans Sözleşmesi (EULA) ile birlikte geçerlidir."
      tr={[...legal.terms.tr, ...legal.disclaimer.tr]}
    >
      <a
        href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
        className="mt-6 inline-block text-sm font-semibold text-accent"
      >
        Apple Standard EULA →
      </a>
    </LegalDoc>
  );
}
