import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import BackToTop from "@/components/ui/BackToTop";
import ScrollAnimationInit from "@/components/ui/ScrollAnimationInit";
import Preloader from "@/components/ui/Preloader";

import { LanguageProvider } from "@/context/LanguageContext";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
});

export const metadata = {
  title: "SiteNareo.mg - Création de Sites Web à Madagascar",
  description: "SiteNareo.mg - Création de sites web professionnels à Madagascar pour tous les entrepreneurs et entreprises. Votre présence en ligne, notre expertise.",
  keywords: "création site web, Madagascar, entreprise, commerce, développement web, Toamasina",
  authors: [{ name: "SiteNareo.mg" }],
  openGraph: {
    title: "SiteNareo.mg - Création de Sites Web à Madagascar",
    description: "Sites web professionnels pour toutes les entreprises. Votre présence en ligne, notre expertise.",
    type: "website",
    url: "https://sitenareo.mg",
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#f94016',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link
          rel="icon"
          type="image/svg+xml"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🌐</text></svg>"
        />
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* DNS Prefetch for performance */}
        <link rel="dns-prefetch" href="https://wa.me" />
      </head>
      <body className={inter.variable}>
        <LanguageProvider>
          <Preloader />
          <ScrollAnimationInit />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloat />
          <BackToTop />
        </LanguageProvider>
      </body>
    </html>
  );
}
