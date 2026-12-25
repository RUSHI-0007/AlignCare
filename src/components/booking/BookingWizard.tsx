'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useBookingStore } from '@/store/useBookingStore';
import { useActiveDemo } from '@/store/useDemoStore';
import { motion, AnimatePresence } from 'framer-motion';

import ServiceSelect from './steps/ServiceSelect';
import TimePicker from './steps/TimePicker';
import PatientForm from './steps/PatientForm';
import BookingConfirmation from './steps/BookingConfirmation';

const steps = [
    { id: 1, title: 'Service' },
    { id: 2, title: 'Date & Time' },
    { id: 3, title: 'Details' },
    { id: 4, title: 'Done' },
];

export default function BookingWizard() {
    const { step, setServiceType, setVisitType } = useBookingStore();
    const demo = useActiveDemo();
    const searchParams = useSearchParams();
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    // Honor ?type=home and ?service=<id> query params cleanly
    useEffect(() => {
        const typeParam = searchParams.get('type')?.toLowerCase();
        const serviceParam = searchParams.get('service')?.toLowerCase();

        if (typeParam === 'home') {
            setVisitType('HOME');
            setServiceType('HOME_VISIT');
        } else if (serviceParam) {
            const match = demo.services.find((s) => s.id === serviceParam);
            if (match) {
                setServiceType(match.bookingServiceType);
                if (match.homeOnly) {
                    setVisitType('HOME');
                }
            }
        }
    }, [searchParams, demo.services, setServiceType, setVisitType]);

    if (!isClient) return null;

    return (
        <div className="w-full max-w-4xl mx-auto">
            {/* Progress Bar */}
            <div className="mb-14 relative">
                <div className="flex justify-between items-center relative z-10 px-2 sm:px-8 md:px-12">
                    {steps.map((s) => {
                        const isActive = step === s.id;
                        const isCompleted = step > s.id;
                        return (
                            <div key={s.id} className="flex flex-col items-center gap-2 relative z-10">
                                <div
                                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 border-2"
                                    style={{
                                        backgroundColor: isCompleted ? '#0D9488' : isActive ? '#FFFFFF' : '#F1F5F9',
                                        borderColor: isCompleted ? '#0D9488' : isActive ? '#2D5BE3' : '#CBD5E1',
                                        color: isCompleted ? '#fff' : isActive ? '#2D5BE3' : '#64748B',
                                        boxShadow: isActive ? '0 0 15px rgba(45,91,227,0.2)' : 'none',
                                    }}
                                >
                                    {isCompleted ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                                    ) : s.id}
                                </div>
                                <span
                                    className="text-xs font-semibold absolute top-12 whitespace-nowrap"
                                    style={{ color: isActive ? '#0F1E3C' : '#64748B' }}
                                >
                                    {s.title}
                                </span>
                            </div>
                        );
                    })}
                </div>

                <div className="h-1 bg-[#E2E8F0] absolute top-[19px] left-[10%] right-[10%] -z-0 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full rounded-full bg-[#2D5BE3]"
                        initial={false}
                        animate={{ width: `${(step - 1) * 33.33}%` }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                    />
                </div>
            </div>

            {/* Form Content Area */}
            <div className="relative overflow-x-hidden min-h-[420px] w-full pt-4">
                <AnimatePresence mode="wait" initial={false}>
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 24 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -24 }}
                            transition={{ duration: 0.22 }}
                        >
                            <ServiceSelect />
                        </motion.div>
                    )}
                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 24 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -24 }}
                            transition={{ duration: 0.22 }}
                        >
                            <TimePicker />
                        </motion.div>
                    )}
                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 24 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -24 }}
                            transition={{ duration: 0.22 }}
                        >
                            <PatientForm />
                        </motion.div>
                    )}
                    {step === 4 && (
                        <motion.div
                            key="step4"
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                        >
                            <BookingConfirmation />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
