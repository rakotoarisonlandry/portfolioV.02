import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/layout/navigation";
import { Footer } from "@/components/layout/footer";
import AppWrapper from "@/components/layout/AppWrapper";
import { themeInitScript } from "@/lib/theme";
import { LanguageProvider } from "@/components/layout/language-provider";
import { MotionEffects, PageTransition } from "@/components/layout/motion";
import { CursorTrail } from "@/components/ui/cursor-trail";
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});
export const metadata: Metadata = {
  title: {
    default: "Landry Rakotoarison - Ingénieur en informatique · Développeur Full Stack",
    template: "%s | Landry",
  },
  description:
    "Landry Rakotoarison, ingénieur en informatique (ENI) et développeur Full Stack React, Next.js, React Native et Node.js à Madagascar. Cofondateur de Plastikôo, 1re place Orange Summer Challenge 2024. Disponible pour un poste, ouvert au travail à distance.",
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={poppins.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a href="#main-content" className="fixed -top-24 left-5 z-[100] rounded-lg border-2 border-[#7046d5] bg-white px-5 py-3 dark:bg-[#24222c] dark:text-white focus:top-3">
          Aller au contenu
        </a>
        <AppWrapper>
          <LanguageProvider>
            <Navigation />
            <MotionEffects />
            <CursorTrail />
            <main id="main-content" tabIndex={-1}>
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
          </LanguageProvider>
        </AppWrapper>
      </body>
    </html>
  );
}
