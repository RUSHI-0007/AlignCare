import type { Metadata } from "next";

export const metadata: Metadata = {
    title: {
        absolute: "Dr. Wable's Maxillofacial & Pediatric Dental Clinic — Baramati",
    },
    description:
        "Baramati's First MDS Speciality Dental Clinic • Dr. Darshan S. Wable (A-42038) & Dr. Pallavi D. Wable (A-42039) • ★ 4.9 Google (92 Reviews) • Kale Prestige Mall, Opp. Baramati Bus Stand.",
    openGraph: {
        title: "Dr. Wable's Maxillofacial & Pediatric Dental Clinic — Baramati",
        description:
            "Fear-Free Kids Dentistry (Laughing Gas & Bravery Cert) + Wisdom Tooth, Jaw Fracture & Dental Implants. ★ 4.9 Google (92 Reviews) • Book online in 6 clicks!",
        type: "website",
        url: "https://aligncare-theta.vercel.app/wable",
        siteName: "Dr. Wable's Dental Clinic",
        images: [
            {
                url: "https://aligncare-theta.vercel.app/wable/dr_darshan_clinic.jpg",
                width: 1200,
                height: 1200,
                alt: "Dr. Darshan S. Wable — Dr. Wable's Maxillofacial & Pediatric Dental Clinic, Baramati",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Dr. Wable's Maxillofacial & Pediatric Dental Clinic — Baramati",
        description:
            "First MDS Speciality Dental Clinic in Baramati • ★ 4.9 (92 Reviews) • Book online in 6 clicks!",
        images: ["https://aligncare-theta.vercel.app/wable/dr_darshan_clinic.jpg"],
    },
};

export default function WableLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
