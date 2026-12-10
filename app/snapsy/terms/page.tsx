import type { Metadata } from "next";
import LegalDoc from "../LegalDoc";
import { legal } from "../legal-data";

export const metadata: Metadata = {
  title: "Snapsy Terms of Use",
  description: "Terms of use, and subscription terms for Snapsy: AI Pose & Photo Coach.",
};

export default function SnapsyTermsPage() {
  return (
    <LegalDoc
      eyebrow="Terms"
      title="Snapsy Terms of Use"
      intro="Last updated: December 10, 2026. These terms apply together with Apple's Standard Licensed Application End User License Agreement."
      en={[...legal.terms.en]}
      trTitle="Kullanım Koşulları"
      trIntro="Son güncelleme: 10 Aralık 2026. Bu koşullar Apple Standart Lisans Sözleşmesi (EULA) ile birlikte geçerlidir."
      tr={[...legal.terms.tr]}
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
