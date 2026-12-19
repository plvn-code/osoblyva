import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import { StoreProvider } from "@/lib/store";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BagDrawer } from "@/components/BagDrawer";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";
import "./globals.css";

// Brand typography (gift certificate & logo): thin wide-tracked geometric caps → Montserrat; script accents → Cormorant italic.
const sans = Montserrat({ subsets: ["latin", "cyrillic"], weight: ["300", "400", "500"], variable: "--font-sans", display: "swap" });
const serif = Cormorant_Garamond({ subsets: ["latin", "cyrillic"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "OSOBLYVA — студія масажу та SPA у Дніпрі", template: "%s — OSOBLYVA" },
  description:
    "Ручний та апаратний масаж Starvac, Endospheres, пресотерапія, обгортання AROSHA, догляди Comfort Zone і SPA-ритуали. Онлайн-запис 24/7. Дніпро, просп. Дмитра Яворницького, 72Б.",
  openGraph: { title: "OSOBLYVA massage & spa studio", description: "Студія масажу та SPA у Дніпрі. Онлайн-запис.", locale: "uk_UA", type: "website" },
  robots: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <StoreProvider>
          <a href="#main" className="skip">До змісту</a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <BagDrawer />
          <Reveal />
        </StoreProvider>
      </body>
    </html>
  );
}
