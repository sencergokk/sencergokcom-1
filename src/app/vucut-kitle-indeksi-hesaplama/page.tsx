import { Metadata } from 'next'
import VucutKitleIndeksiHesaplamaClient from "./CalculatorClient";

export const metadata: Metadata = {
  title: "Vücut Kitle İndeksi (BMI) Hesaplama | Boy Kilo Endeksi Hesaplama | sencergok.com",
  description: "Boy ve kilonuzu girin, vücut kitle indeksinizi (BMI) hemen öğrenin. Sağlıklı yaşam için pratik BMI hesaplama aracı. Ücretsiz BMI hesaplama, ideal kilo hesaplama, boy kilo endeksi.",
  keywords: [
    "bmi hesaplama",
    "vücut kitle indeksi",
    "bmi",
    "kilo hesaplama",
    "boy kilo endeksi",
    "bmi hesaplama aracı",
    "ücretsiz bmi hesaplama",
    "ideal kilo hesaplama",
    "vücut kitle indeksi hesaplama",
    "bmi değeri",
    "sağlıklı kilo hesaplama",
    "boy kilo oranı"
  ],
  openGraph: {
    title: "Vücut Kitle İndeksi (BMI) Hesaplama | Boy Kilo Endeksi Hesaplama",
    description: "Boy ve kilonuzu girin, vücut kitle indeksinizi (BMI) hemen öğrenin. Sağlıklı yaşam için pratik BMI hesaplama aracı.",
    url: "https://sencergok.com/vucut-kitle-indeksi-hesaplama",
    siteName: "sencergok.com",
    type: "website",
    locale: "tr_TR"
  },
  twitter: {
    card: "summary_large_image",
    title: "Vücut Kitle İndeksi (BMI) Hesaplama | Boy Kilo Endeksi Hesaplama",
    description: "Boy ve kilonuzu girin, vücut kitle indeksinizi (BMI) hemen öğrenin."
  },
  alternates: {
    canonical: "https://sencergok.com/vucut-kitle-indeksi-hesaplama"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  }
};

export default function Page() {
  return <VucutKitleIndeksiHesaplamaClient />;
} 