import { Metadata } from 'next'
import FaizHesaplamaClient from "./CalculatorClient";

export const metadata: Metadata = {
  title: "Faiz Hesaplama Aracı | Ücretsiz Faiz Hesaplama | sencergok.com",
  description: "Anapara, faiz oranı, vade, vergi oranı ve vade tipi girin, toplam faiz ve geri ödeme tutarını hemen hesaplayın. Pratik ve ücretsiz faiz hesaplama aracı. Kredi faizi, mevduat faizi hesaplama.",
  keywords: [
    "faiz hesaplama",
    "faiz hesaplama aracı",
    "kredi faizi hesaplama",
    "mevduat faizi hesaplama",
    "faiz oranı",
    "faiz tutarı",
    "vergi dahil faiz",
    "vade faizi",
    "günlük faiz",
    "aylık faiz",
    "yıllık faiz",
    "faiz hesaplama formülü",
    "ücretsiz faiz hesaplama"
  ],
  openGraph: {
    title: "Faiz Hesaplama Aracı | Ücretsiz Faiz Hesaplama",
    description: "Anapara, faiz oranı, vade, vergi oranı ve vade tipi girin, toplam faiz ve geri ödeme tutarını hemen hesaplayın. Pratik ve ücretsiz faiz hesaplama aracı.",
    url: "https://sencergok.com/faiz-hesaplama",
    siteName: "sencergok.com",
    type: "website",
    locale: "tr_TR"
  },
  twitter: {
    card: "summary_large_image",
    title: "Faiz Hesaplama Aracı | Ücretsiz Faiz Hesaplama",
    description: "Anapara, faiz oranı, vade, vergi oranı ve vade tipi girin, toplam faiz ve geri ödeme tutarını hemen hesaplayın."
  },
  alternates: {
    canonical: "https://sencergok.com/faiz-hesaplama"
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
  return <FaizHesaplamaClient />;
} 