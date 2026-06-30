import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Segarra Podología y Fisioterapia | Especialistas en Castellón",
  description:
    "Especialistas en Podología y Fisioterapia en Castellón. Diagnóstico preciso, tratamientos personalizados, estudio biomecánico de la pisada y plantillas personalizadas. Tecnología avanzada para ayudarte a vivir sin dolor.",
  keywords: [
    "podólogo Castellón",
    "fisioterapia Castellón",
    "estudio de la pisada Castellón",
    "plantillas personalizadas Castellón",
    "clínica de podología Castellón",
    "fisioterapeuta Castellón",
    "podología deportiva",
    "quiropodia",
    "uñas encarnadas",
    "dolor lumbar",
  ],
  authors: [{ name: "Segarra Podología y Fisioterapia" }],
  openGraph: {
    title: "Segarra Podología y Fisioterapia | Especialistas en Castellón",
    description:
      "Especialistas en Podología y Fisioterapia en Castellón. Diagnóstico preciso, tratamientos personalizados y tecnología avanzada.",
    type: "website",
    locale: "es_ES",
    url: "https://segarra-podologia.es",
    siteName: "Segarra Podología y Fisioterapia",
  },
  twitter: {
    card: "summary_large_image",
    title: "Segarra Podología y Fisioterapia",
    description: "Especialistas en Podología y Fisioterapia en Castellón",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://segarra-podologia.es",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalBusiness",
              name: "Segarra Podología y Fisioterapia",
              description:
                "Especialistas en Podología y Fisioterapia en Castellón",
              url: "https://segarra-podologia.es",
              telephone: "+34600123456",
              address: {
                "@type": "PostalAddress",
                streetAddress: "C/ de Manuel Bellido, 1, 12006 Castelló de la Plana, Castelló",
                addressLocality: "Castellón de la Plana",
                addressRegion: "Comunidad Valenciana",
                postalCode: "12001",
                addressCountry: "ES",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "39.9857",
                longitude: "-0.0493",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "09:00",
                  closes: "20:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Saturday",
                  opens: "09:00",
                  closes: "14:00",
                },
              ],
              priceRange: "€€",
              image: "https://segarra-podologia.es/logo.png",
              sameAs: [
                "https://www.facebook.com/segarrapodologia",
                "https://www.instagram.com/segarrapodologia",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
