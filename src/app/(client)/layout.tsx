import { ClientChrome } from '@/components/ui/ClientChrome';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    return <ClientChrome>{children}</ClientChrome>;
}
