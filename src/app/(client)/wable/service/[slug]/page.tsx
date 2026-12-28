import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { WABLE_SERVICES } from '@/lib/wableData';
import { WableServiceDetail } from '@/components/wable/WableServiceDetail';

export function generateStaticParams() {
    return WABLE_SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const service = WABLE_SERVICES.find((s) => s.slug === slug);
    if (!service) return {};
    return {
        title: {
            absolute: `${service.fullTitle} | Dr. Wable's Dental Clinic, Baramati`,
        },
        description: service.hoverSummary,
    };
}

export default async function WableServicePage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const service = WABLE_SERVICES.find((s) => s.slug === slug);
    if (!service) notFound();
    return <WableServiceDetail service={service} />;
}
