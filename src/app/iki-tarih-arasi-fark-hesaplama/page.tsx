import { Metadata } from 'next'
import IkiTarihArasiFarkHesaplamaClient from "./CalculatorClient";

export const metadata: Metadata = {
  title: "İki Tarih Arası Fark Hesaplama | Gün Ay Yıl Farkı Hesaplama | sencergok.com",
  description: "İki tarih arasındaki gün, ay ve yıl farkını kolayca hesaplayın. Ücretsiz ve hızlı tarih hesaplama aracı. Tarih farkı hesaplama, gün sayısı hesaplama, tarih aralığı hesaplama.",
  keywords: [
    "tarih farkı hesaplama",
    "iki tarih arası fark",
    "gün hesaplama",
    "ay hesaplama",
    "yıl hesaplama",
    "tarih farkı",
    "tarih hesaplama aracı",
    "ücretsiz tarih hesaplama",
    "gün sayısı hesaplama",
    "tarih aralığı",
    "tarih farkı bulma"
  ],
  openGraph: {
    title: "İki Tarih Arası Fark Hesaplama | Gün Ay Yıl Farkı Hesaplama",
    description: "İki tarih arasındaki gün, ay ve yıl farkını kolayca hesaplayın. Ücretsiz ve hızlı tarih hesaplama aracı.",
    url: "https://sencergok.com/iki-tarih-arasi-fark-hesaplama",
    siteName: "sencergok.com",
    type: "website",
    locale: "tr_TR"
  },
  twitter: {
    card: "summary_large_image",
    title: "İki Tarih Arası Fark Hesaplama | Gün Ay Yıl Farkı Hesaplama",
    description: "İki tarih arasındaki gün, ay ve yıl farkını kolayca hesaplayın."
  },
  alternates: {
    canonical: "https://sencergok.com/iki-tarih-arasi-fark-hesaplama"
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
  return <IkiTarihArasiFarkHesaplamaClient />;
} 