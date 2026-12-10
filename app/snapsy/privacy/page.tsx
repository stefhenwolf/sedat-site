import type { Metadata } from "next";
import LegalDoc from "../LegalDoc";
import { legal } from "../legal-data";

export const metadata: Metadata = {
  title: "Snapsy Privacy Policy",
  description: "Privacy policy and KVKK / GDPR notice for Snapsy: AI Pose & Photo Coach.",
};

export default function SnapsyPrivacyPage() {
  return (
    <LegalDoc
      eyebrow="Privacy"
      title="Snapsy Privacy Policy"
      intro="Last updated: December 10, 2026. Snapsy coaches you live through the camera and processes everything on your iPhone. It has no account, no ads, no tracking and no servers of its own."
      en={[...legal.privacy.en, ...legal.kvkk.en]}
      trTitle="Gizlilik Politikası ve KVKK Aydınlatma Metni"
      trIntro="Son güncelleme: 10 Aralık 2026. Snapsy kamerada canlı koçluk yapar ve her şeyi iPhone'unda işler; hesap, reklam, izleme ve sunucu yoktur."
      tr={[...legal.privacy.tr, ...legal.kvkk.tr]}
    />
  );
}
