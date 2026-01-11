import { Metadata } from 'next'
import KdvHesaplamaClient from "./CalculatorClient";

export const metadata: Metadata = {
  title: "KDV Hesaplama Aracı | Ücretsiz KDV Hesaplama | sencergok.com",
  description: "Tutar ve KDV oranını girin, KDV ve toplam tutarı hemen hesaplayın. Pratik ve ücretsiz KDV hesaplama aracı. KDV dahil, KDV hariç hesaplama. %1, %10, %20 KDV oranları.",
  keywords: [
    "kdv hesaplama",
    "kdv hesaplama aracı",
    "kdv oranı",
    "kdv tutarı",
    "kdv dahil hesaplama",
    "kdv hariç hesaplama",
    "kdv hesaplama formülü",
    "ücretsiz kdv hesaplama",
    "kdv %1",
    "kdv %10",
    "kdv %20",
    "kdv hesaplama tablosu"
  ],
  openGraph: {
    title: "KDV Hesaplama Aracı | Ücretsiz KDV Hesaplama",
    description: "Tutar ve KDV oranını girin, KDV ve toplam tutarı hemen hesaplayın. Pratik ve ücretsiz KDV hesaplama aracı.",
    url: "https://sencergok.com/kdv-hesaplama",
    siteName: "sencergok.com",
    type: "website",
    locale: "tr_TR"
  },
  twitter: {
    card: "summary_large_image",
    title: "KDV Hesaplama Aracı | Ücretsiz KDV Hesaplama",
    description: "Tutar ve KDV oranını girin, KDV ve toplam tutarı hemen hesaplayın."
  },
  alternates: {
    canonical: "https://sencergok.com/kdv-hesaplama"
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
  return <KdvHesaplamaClient />;
} 