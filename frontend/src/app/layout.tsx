import { Manrope, Sora, Archivo_Black } from "next/font/google";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import Providers from "@/components/Providers";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

const productionSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://isokoyubworozi.vercel.app";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// New font for heavy, condensed headings (matches your uploaded image)
const archivo = Archivo_Black({
  subsets: ["latin"],
  weight: "400", // Archivo Black only has 400, but it's naturally very bold
  variable: "--font-heavy",
  display: "swap",
});

export const metadata: Metadata = {
  // ... (Keep your existing metadata exactly as it is)
  metadataBase: new URL(productionSiteUrl),
  title: {
    default: "Isoko y'Ubworozi | Poultry Farming Knowledge in Rwanda",
    template: "%s | Isoko y'Ubworozi",
  },
  description:
    "Practical poultry and livestock farming knowledge for Rwanda and beyond. Explore free guides, Kinyarwanda video tutorials, books, and expert advice.",
  keywords: [
    "poultry farming Rwanda", "ubworozi bw'inkoko", "Isoko y'Ubworozi",
    "chicken farming", "livestock Rwanda", "farming tutorials Kinyarwanda",
  ],
  authors: [{ name: "Isoko y'Ubworozi" }],
  creator: "Isoko y'Ubworozi",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "rw_RW",
    alternateLocale: ["en_US", "fr_FR"],
    siteName: "Isoko y'Ubworozi",
    title: "Isoko y'Ubworozi | Grow healthier, more productive poultry",
    description: "Trusted, practical farming education for poultry farmers in Rwanda.",
    url: "/",
    images: [
      {
        url: "https://res.cloudinary.com/dydg39ukk/image/upload/v1788949829/isoko-yubworozi-banner_txy0cd.png",
        width: 1200,
        height: 630,
        alt: "Isoko y'Ubworozi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Isoko y'Ubworozi",
    description: "Practical poultry farming education for Rwanda and beyond.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#063B1F",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="rw" className={`${sora.variable} ${manrope.variable} ${archivo.variable}`} suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body className="antialiased selection:bg-isoko-accent selection:text-white">
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Script
          id="isoko-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Isoko y'Ubworozi",
            url: productionSiteUrl,
            sameAs: ["https://youtube.com/@Isokoyubworozi", "https://www.facebook.com/profile.php?id=100068326084091", "https://www.instagram.com/fabienfarmer1"],
            areaServed: "RW",
            description: "Digital poultry and livestock farming education platform.",
          }) }}
        />
        <Providers>{children}<WhatsAppButton /></Providers>
      </body>
    </html>
  );
}