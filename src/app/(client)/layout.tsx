import { Header } from "@/components/ui/header-2";
import { DemoSync } from "@/components/ui/DemoSync";
import ClinicChatbot from "@/components/ui/ClinicChatbot";

export default function ClientLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="relative min-h-screen bg-[#FAF7F2] text-[#0F1E3C] pb-16 md:pb-0">
            <DemoSync />
            <Header />
            <main className="relative z-10">
                {children}
            </main>
            <ClinicChatbot />
        </div>
    );
}
