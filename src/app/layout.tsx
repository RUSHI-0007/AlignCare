import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans, Cormorant_Garamond, DM_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["italic", "normal"],
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aligncare-theta.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aligncare — Modern Clinic Website & AI Booking Demo",
    template: "%s | Aligncare Clinic Demo",
  },
  description:
    "Interactive clinic website demo for Physiotherapy, Dental, and Veterinary practices — featuring 24/7 online booking, an AI receptionist chatbot, and automated WhatsApp/SMS reminders.",
  openGraph: {
    title: "Aligncare — Clinic Website + 24/7 AI Booking Demo",
    description:
      "Switch live between Physiotherapy, Dental, and Veterinary clinic views. Test instant slot booking, AI chat receptionist, and automated follow-ups.",
    type: "website",
    url: siteUrl,
    siteName: "Aligncare Clinic Demo",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aligncare — Clinic Website + 24/7 AI Booking Demo",
    description:
      "Mobile-first website with working booking flow, AI receptionist chatbot & automation preview for Physio, Dental & Vet clinics.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${dmSans.variable} ${cormorantGaramond.variable} ${dmMono.variable} scroll-smooth`}
    >
      <body className="antialiased overflow-x-hidden bg-[#FAF7F2] text-[#0F1E3C]">
        {children}
      </body>
    </html>
  );
}
