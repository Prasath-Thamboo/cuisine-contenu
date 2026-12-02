import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
// Le widget est léger : la fenêtre de chat est chargée à la demande, à la première ouverture.
import { ChatWidget } from "@/components/chat/ChatWidget";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Providers } from "@/components/layout/Providers";
import { MobileTabBar, Sidebar } from "@/components/layout/Sidebar";
import { fontSans, fontSerif } from "@/lib/fonts";
import { JsonLd, ogImageUrl, organizationJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · Agence web 100 % restauration`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "agence web restaurant",
    "site internet restaurant",
    "application commande restaurant",
    "community manager restaurant",
    "SEO local restaurant",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: site.name,
    url: "/",
    title: `${site.name} · Agence web 100 % restauration`,
    description: site.description,
    images: [
      {
        url: ogImageUrl("Plus de clients, plus de commandes, plus de visibilité"),
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · Agence web 100 % restauration`,
    description: site.description,
    images: [ogImageUrl("Plus de clients, plus de commandes, plus de visibilité")],
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#E9E8F8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={`${fontSans.variable} ${fontSerif.variable}`}>
      <body className="min-h-screen">
        <a
          href="#contenu"
          className="sr-only z-[60] rounded-full bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Aller au contenu
        </a>
        <Providers>
          <Navbar />
          <Sidebar />
          <main id="contenu">{children}</main>
          <Footer />
          <MobileTabBar />
          <ChatWidget />
          <CookieBanner />
        </Providers>
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
