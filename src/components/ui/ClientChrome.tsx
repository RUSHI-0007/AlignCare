'use client';

import { usePathname } from 'next/navigation';
import { Header } from '@/components/ui/header-2';
import { DemoSync } from '@/components/ui/DemoSync';
import ClinicChatbot from '@/components/ui/ClinicChatbot';

export function ClientChrome({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isWable = pathname === '/wable' || Boolean(pathname?.startsWith('/wable/'));

    if (isWable) {
        return (
            <div className="relative min-h-screen bg-[#F5F1E8] text-[#18201C] selection:bg-[#68786F] selection:text-white">
                <DemoSync />
                {children}
            </div>
        );
    }

    return (
        <div className="relative min-h-screen bg-[#FAF7F2] text-[#0F1E3C] pb-16 md:pb-0">
            <DemoSync />
            <Header />
            <main className="relative z-10">{children}</main>
            <ClinicChatbot />
        </div>
    );
}
