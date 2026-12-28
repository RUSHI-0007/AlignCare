import { Suspense } from 'react';
import type { Metadata } from 'next';
import { WableBookingFlow } from '@/components/wable/WableBookingFlow';

export const metadata: Metadata = {
    title: {
        absolute: "Book Appointment | Dr. Wable's Maxillofacial & Pediatric Dental Clinic",
    },
    description:
        "Reserve a morning (10:00–14:30) or evening (16:00–20:00) dental consultation in Baramati — open all 7 days, opposite Baramati Bus Stand.",
};

export default function WableBookPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen bg-[#F5F1E8] flex items-center justify-center font-mono-clean text-xs uppercase tracking-[0.2em] text-[#68786F]">
                    Loading concierge…
                </div>
            }
        >
            <WableBookingFlow />
        </Suspense>
    );
}
