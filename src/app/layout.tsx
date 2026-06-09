import type { Metadata, Viewport } from "next";
import { Figtree, Noto_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { AnimatedBackground } from "@/components/AnimatedBackground";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
});

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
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
    <html lang="en" className={`${figtree.variable} ${notoSans.variable}`}>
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
