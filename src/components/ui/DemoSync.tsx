'use client';

import { useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useDemoStore, isValidDemoId } from '@/store/useDemoStore';

function DemoSyncInner() {
    const searchParams = useSearchParams();
    const setDemoId = useDemoStore((s) => s.setDemoId);

    useEffect(() => {
        const param = searchParams.get('demo')?.toLowerCase();
        if (isValidDemoId(param)) {
            setDemoId(param);
        }
    }, [searchParams, setDemoId]);

    return null;
}

export function DemoSync() {
    return (
        <Suspense fallback={null}>
            <DemoSyncInner />
        </Suspense>
    );
}
