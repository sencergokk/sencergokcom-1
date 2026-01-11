import { Metadata } from 'next'
import KalanGunHesaplamaClient from "./CalculatorClient";

export const metadata: Metadata = {
  title: "Kalan Gün Hesaplama | Tarihe Kaç Gün Kaldı Hesaplama | sencergok.com",
  description: "Belirli bir tarihe kaç gün kaldığını kolayca hesaplayın. Ücretsiz kalan gün hesaplama aracı. Geri sayım, kalan süre hesaplama, tarih geri sayımı.",
  keywords: [
    "kalan gün hesaplama",
    "kalan gün",
    "gün hesaplama",
    "tarih hesaplama",
    "kalan süre",
    "geri sayım",
    "kaç gün kaldı",
    "tarih geri sayımı",
    "kalan gün sayısı",
    "ücretsiz kalan gün hesaplama",
    "tarihe kalan gün"
  ],
  openGraph: {
    title: "Kalan Gün Hesaplama | Tarihe Kaç Gün Kaldı Hesaplama",
    description: "Belirli bir tarihe kaç gün kaldığını kolayca hesaplayın. Ücretsiz kalan gün hesaplama aracı.",
    url: "https://sencergok.com/kalan-gun-hesaplama",
    siteName: "sencergok.com",
    type: "website",
    locale: "tr_TR"
  },
  twitter: {
    card: "summary_large_image",
    title: "Kalan Gün Hesaplama | Tarihe Kaç Gün Kaldı Hesaplama",
    description: "Belirli bir tarihe kaç gün kaldığını kolayca hesaplayın."
  },
  alternates: {
    canonical: "https://sencergok.com/kalan-gun-hesaplama"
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
  return <KalanGunHesaplamaClient />;
} 