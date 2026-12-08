import type { Metadata } from "next";
import LegalDoc from "../LegalDoc";
import { legal } from "../legal-data";

export const metadata: Metadata = {
  title: "OpticIQ Privacy Policy",
  description: "Privacy policy and KVKK / GDPR notice for OpticIQ — Photo Analyzer.",
};

export default function OpticIQPrivacyPage() {
  return (
    <LegalDoc
      eyebrow="Privacy"
      title="OpticIQ Privacy Policy"
      intro="Last updated: December 7, 2026. OpticIQ analyzes your photos entirely on your iPhone. It has no account, no ads, no tracking and no servers of its own."
      en={[...legal.privacy.en, ...legal.kvkk.en]}
      trTitle="Gizlilik Politikası ve KVKK Aydınlatma Metni"
      trIntro="Son güncelleme: 7 Aralık 2026. OpticIQ fotoğraflarını tamamen iPhone'unda analiz eder; hesap, reklam, izleme ve sunucu yoktur."
      tr={[...legal.privacy.tr, ...legal.kvkk.tr]}
    />
  );
}
