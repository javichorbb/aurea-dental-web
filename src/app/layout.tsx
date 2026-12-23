import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-bricolage",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-figtree",
});

export const metadata: Metadata = {
  title: {
    default: "Aurea Clínica Dental - Odontología moderna en Lima",
    template: "%s - Aurea Clínica Dental",
  },
  description:
    "Clínica dental en Miraflores y San Isidro. Primera evaluación gratuita, curaciones estéticas, endodoncias, extracciones, limpieza ultrasónica, ortodoncia y odontopediatría.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-PE"
      className={`${bricolage.variable} ${figtree.variable}`}
    >
      <body className="flex min-h-svh flex-col bg-canvas text-ink antialiased">
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-azure focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-surface focus:outline-2 focus:outline-offset-3 focus:outline-azure"
        >
          Saltar al contenido
        </a>
        <ScrollToTop />
        <Header />
        <main
          id="contenido-principal"
          tabIndex={-1}
          className="flex-1 focus:outline-none"
        >
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
