import { create } from 'zustand';
import { CLINIC_DEMOS, type ClinicDemoId } from '@/lib/clinicDemos';

interface DemoState {
    demoId: ClinicDemoId;
    setDemoId: (id: ClinicDemoId) => void;
}

export const isValidDemoId = (val: string | null | undefined): val is ClinicDemoId =>
    val === 'physio' || val === 'dental' || val === 'vet' || val === 'wable';

export const useDemoStore = create<DemoState>((set) => ({
    demoId: 'physio',
    setDemoId: (demoId) => set({ demoId }),
}));

export const useActiveDemo = () => {
    const demoId = useDemoStore((s) => s.demoId);
    return CLINIC_DEMOS[demoId];
};
