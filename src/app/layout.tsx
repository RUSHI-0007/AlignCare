import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const plusJakartaSans = localFont({
  src: "./fonts/PlusJakartaSans-Variable.woff2",
  variable: "--font-plus-jakarta",
  weight: "400 800",
  style: "normal",
  display: "swap",
});

const dmSans = localFont({
  src: "./fonts/DMSans-Variable.woff2",
  variable: "--font-dm-sans",
  weight: "400 700",
  style: "normal",
  display: "swap",
});

const cormorantGaramond = localFont({
  src: [
    {
      path: "./fonts/CormorantGaramond-Variable.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "./fonts/CormorantGaramond-Italic-Variable.woff2",
      weight: "400 700",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const dmMono = localFont({
  src: [
    {
      path: "./fonts/DMMono-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/DMMono-Medium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-dm-mono",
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
