import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { AnimatedBackground } from "@/components/AnimatedBackground";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nerulsmilestudio.in"),
  title: {
    default: `${site.name} — Dentist in Nerul, Navi Mumbai`,
    template: `%s — ${site.name}`,
  },
  description:
    "Gentle, advanced dental care in Nerul, Navi Mumbai. Implants, clear aligners, smile design, root canals and kids' dentistry. Book online, call or WhatsApp.",
  keywords: [
    "dentist Nerul",
    "dental clinic Navi Mumbai",
    "dental implants Nerul",
    "clear aligners Navi Mumbai",
    "teeth whitening Nerul",
  ],
  openGraph: {
    title: `${site.name} — Dentist in Nerul, Navi Mumbai`,
    description:
      "Gentle, advanced dental care in Nerul, Navi Mumbai. Book online, call or WhatsApp.",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#0891b2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-700 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <AnimatedBackground />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
