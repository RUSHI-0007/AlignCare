import { Suspense } from "react";
import BookingWizard from "@/components/booking/BookingWizard";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Book Appointment",
    description: "Interactive clinic booking demo — choose your service, date, time, and see the simulated confirmation automation flow.",
};

export default function BookingPage() {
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
                            Priority Scheduling · Live Demo
                        </span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F1E3C] mb-3 tracking-tight">
                        Book Your{" "}
                        <span className="text-[#2D5BE3] font-serif-accent">Session</span>
                    </h1>
                    <p className="text-[#475569] max-w-2xl mx-auto text-sm sm:text-base">
                        Choose a treatment, pick a date and time, and preview the instant confirmation &amp; automated reminder flow.
                    </p>
                </div>

                <Suspense fallback={<div className="text-center py-12 text-sm text-[#64748B]">Loading scheduler…</div>}>
                    <BookingWizard />
                </Suspense>

                <div className="mt-14 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#64748B]">
                    <p>Need help choosing a slot? Open the <strong>AI Receptionist</strong> button in the corner.</p>
                    <Link href="/" className="font-semibold text-[#2D5BE3] hover:underline">
                        ← Back to Clinic Overview
                    </Link>
                </div>
            </div>
        </div>
    );
}
