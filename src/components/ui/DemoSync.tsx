'use client';

import { useEffect, Suspense } from 'react';
import { useSearchParams, usePathname } from 'next/navigation';
import { useDemoStore, isValidDemoId } from '@/store/useDemoStore';

function DemoSyncInner() {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const setDemoId = useDemoStore((s) => s.setDemoId);

    useEffect(() => {
        if (pathname?.startsWith('/wable')) {
            setDemoId('wable');
            return;
        }
        const param = searchParams.get('demo')?.toLowerCase();
        if (isValidDemoId(param)) {
            setDemoId(param);
        }
    }, [searchParams, pathname, setDemoId]);

    return null;
}

export function DemoSync() {
    return (
        <Suspense fallback={null}>
            <DemoSyncInner />
        </Suspense>
    );
}
