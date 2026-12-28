import { Suspense } from "react";
import { redirect } from "next/navigation";
import BookingWizard from "@/components/booking/BookingWizard";
import BookingFooterNav from "@/components/booking/BookingFooterNav";
import type { Metadata } from "next";

export async function generateMetadata({
    searchParams,
}: {
    searchParams: Promise<{ demo?: string }>;
}): Promise<Metadata> {
    const sp = await searchParams;
    if (sp?.demo?.toLowerCase() === "wable") {
        return {
            title: {
                absolute: "Book Appointment | Dr. Wable's Dental Clinic, Baramati",
            },
            description:
                "Book online in under 6 clicks at Dr. Wable's Maxillofacial & Pediatric Dental Clinic, Kale Prestige Mall, Baramati — ★ 4.9 Google (92 Reviews).",
            openGraph: {
                title: "Book Appointment — Dr. Wable's Dental Clinic, Baramati",
                description:
                    "Kids Dentistry, Laughing Gas, Wisdom Tooth Removal, Jaw Surgery & Dental Implants. Book your slot in under 6 clicks!",
                siteName: "Dr. Wable's Dental Clinic",
                url: "https://aligncare-theta.vercel.app/booking?demo=wable",
                images: [
                    {
                        url: "https://aligncare-theta.vercel.app/wable/dr_darshan_clinic.jpg",
                        width: 1200,
                        height: 1200,
                        alt: "Dr. Wable's Maxillofacial & Pediatric Dental Clinic, Baramati",
                    },
                ],
            },
            twitter: {
                card: "summary_large_image",
                title: "Book Appointment — Dr. Wable's Dental Clinic, Baramati",
                description:
                    "Book online in under 6 clicks at Kale Prestige Mall, Baramati — ★ 4.9 Google (92 Reviews).",
                images: ["https://aligncare-theta.vercel.app/wable/dr_darshan_clinic.jpg"],
            },
        };
    }
    if (sp?.demo?.toLowerCase() === "dental") {
        return {
            title: "Book Dental Appointment",
            description: "Interactive dental clinic booking flow — choose treatment, date, time, and preview instant WhatsApp confirmation.",
            openGraph: {
                title: "Book Dental Appointment — BrightSmile Dental Demo",
                description: "Choose treatment, pick a live time slot, and preview automated confirmation.",
                siteName: "BrightSmile Dental Demo",
                url: "https://aligncare-theta.vercel.app/booking?demo=dental",
            },
        };
    }
    return {
        title: "Book Appointment",
        description: "Interactive clinic booking demo — choose your service, date, time, and see the simulated confirmation automation flow.",
    };
}

export default async function BookingPage({
    searchParams,
}: {
    searchParams: Promise<{ demo?: string; service?: string; type?: string }>;
}) {
    const sp = await searchParams;
    if (sp?.demo?.toLowerCase() === "wable") {
        const params = new URLSearchParams();
        if (sp.service) params.set("service", sp.service);
        if (sp.type) params.set("type", sp.type);
        const qs = params.toString();
        redirect(qs ? `/wable/book?${qs}` : "/wable/book");
    }
    return (
        <div className="min-h-screen bg-[#FAF7F2] pt-10 md:pt-14 pb-24 relative overflow-hidden">
            {/* Soft background glow */}
            <div className="absolute top-0 right-0 w-[520px] h-[520px] bg-[#DBEAFE] rounded-full blur-[120px] opacity-60 pointer-events-none -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-[520px] h-[520px] bg-[#CCFBF1] rounded-full blur-[120px] opacity-60 pointer-events-none translate-y-1/2 -translate-x-1/3" />

            <div className="max-w-5xl mx-auto px-5 relative z-10">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF]">
                        <span className="h-2 w-2 rounded-full bg-[#0D9488]" />
                        <span className="text-[#1E40AF] font-semibold text-xs tracking-wide uppercase">
                            Priority Scheduling · Live Preview
                        </span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F1E3C] mb-3 tracking-tight">
                        Book Your{" "}
                        <span className="text-[#2D5BE3] font-serif-accent">Appointment</span>
                    </h1>
                    <p className="text-[#475569] max-w-2xl mx-auto text-sm sm:text-base">
                        Choose a treatment, pick a date and time, and preview the instant confirmation &amp; automated reminder flow.
                    </p>
                </div>

                <Suspense fallback={<div className="text-center py-12 text-sm text-[#64748B]">Loading scheduler…</div>}>
                    <BookingWizard />
                </Suspense>

                <BookingFooterNav />
            </div>
        </div>
    );
}
