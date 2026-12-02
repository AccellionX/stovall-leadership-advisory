import type { Metadata } from "next";
import { Instrument_Serif, Outfit } from "next/font/google";
import "./globals.css";

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Stovall Leadership Advisory | Dr. Carole Stovall",
    template: "%s | Stovall Leadership Advisory",
  },
  description:
    "Executive coaching and organizational development advisement with Dr. Carole Stovall of SLS Global. Leadership effectiveness for senior executives, teams, and organizations.",
  keywords: [
    "executive coaching",
    "organizational development",
    "leadership advisory",
    "Dr. Carole Stovall",
    "SLS Global",
    "management psychologist",
  ],
  openGraph: {
    title: "Stovall Leadership Advisory",
    description:
      "Premium executive coaching and organizational consulting led by Dr. Carole Stovall.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrument.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
