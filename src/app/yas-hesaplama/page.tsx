import { Metadata } from 'next'
import YasHesaplamaClient from "./CalculatorClient";

export const metadata: Metadata = {
  title: "Yaş Hesaplama Aracı | Doğum Tarihinden Yaş Hesaplama | sencergok.com",
  description: "Doğum tarihinizi girin, yaşınızı hemen öğrenin. Pratik ve ücretsiz yaş hesaplama aracı. Gün, ay, yıl olarak detaylı yaş hesaplama. Doğum tarihinden yaş bulma.",
  keywords: [
    "yaş hesaplama",
    "yaş hesaplama aracı",
    "doğum tarihi",
    "yaş bulma",
    "doğum tarihinden yaş hesaplama",
    "yaş hesaplama formülü",
    "ücretsiz yaş hesaplama",
    "kaç yaşındayım",
    "yaş hesaplama gün ay yıl",
    "doğum günü hesaplama"
  ],
  openGraph: {
    title: "Yaş Hesaplama Aracı | Doğum Tarihinden Yaş Hesaplama",
    description: "Doğum tarihinizi girin, yaşınızı hemen öğrenin. Pratik ve ücretsiz yaş hesaplama aracı.",
    url: "https://sencergok.com/yas-hesaplama",
    siteName: "sencergok.com",
    type: "website",
    locale: "tr_TR"
  },
  twitter: {
    card: "summary_large_image",
    title: "Yaş Hesaplama Aracı | Doğum Tarihinden Yaş Hesaplama",
    description: "Doğum tarihinizi girin, yaşınızı hemen öğrenin."
  },
  alternates: {
    canonical: "https://sencergok.com/yas-hesaplama"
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
  return <YasHesaplamaClient />;
} 