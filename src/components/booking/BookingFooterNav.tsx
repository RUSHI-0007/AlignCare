'use client';

import Link from 'next/link';
import { useActiveDemo } from '@/store/useDemoStore';

export default function BookingFooterNav() {
    const demo = useActiveDemo();
    const backHref = demo.id === 'wable' ? '/wable' : `/?demo=${demo.id}`;

    return (
        <div className="mt-14 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#64748B]">
            <p className="text-center sm:text-left">
                Need help choosing a slot? Open{' '}
                <strong className="md:hidden">AI Chat below</strong>
                <strong className="hidden md:inline">AI Receptionist in the corner</strong>.
            </p>
            <Link href={backHref} className="font-semibold text-[#2D5BE3] hover:underline">
                ← Back to {demo.isCustomBrand ? "Dr. Wable's Clinic" : 'Clinic Overview'}
            </Link>
        </div>
    );
}
