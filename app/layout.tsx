import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { COMPANY } from "@/lib/constants";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${COMPANY.name} — Профессиональная уборка в ${COMPANY.city}`,
  description: `${COMPANY.name} — уборка квартир и офисов в ${COMPANY.city}. Вернём вам 3 часа вечера. ${COMPANY.rating} ★ на основе ${COMPANY.reviewCount} заказов. Рассчитайте стоимость за 30 секунд.`,
  keywords: "уборка квартиры, клининг, уборка Москва, генеральная уборка, уборка после ремонта",
  openGraph: {
    title: `${COMPANY.name} — Уборка, после которой хочется пригласить гостей`,
    description: `Вернём вам 3 часа вечера. ${COMPANY.rating} ★ на основе ${COMPANY.reviewCount} заказов.`,
    type: "website",
    locale: "ru_RU",
    images: [
      {
        url: "/images/og-image.svg",
        width: 1200,
        height: 630,
        alt: `${COMPANY.name} — Профессиональная уборка`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.name} — Профессиональная уборка в ${COMPANY.city}`,
    description: `Вернём вам 3 часа вечера. ${COMPANY.rating} ★ на основе ${COMPANY.reviewCount} заказов.`,
    images: ["/images/og-image.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: COMPANY.name,
              description: `Профессиональная уборка квартир в ${COMPANY.city}`,
              telephone: COMPANY.phone,
              address: {
                "@type": "PostalAddress",
                addressLocality: COMPANY.city,
                addressRegion: "Московская область",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: COMPANY.rating,
                reviewCount: COMPANY.reviewCount,
              },
              areaServed: ["Центр", "Юг", "Запад", "Север", "Восток"],
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-bg text-text font-[family-name:var(--font-inter)] antialiased">
        {/* Skip navigation link for accessibility */}
        <a
          href="#hero"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-accent focus:text-white focus:rounded-lg focus:outline-none"
        >
          Перейти к содержимому
        </a>
        {children}
      </body>
    </html>
  );
}
