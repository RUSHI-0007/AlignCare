'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useBookingStore } from '@/store/useBookingStore';
import { useActiveDemo } from '@/store/useDemoStore';
import { VisitType } from '@/types/appointment.types';
import { Stethoscope, Sparkles, Home, Building2, Clock, Check, AlertCircle } from 'lucide-react';

export default function ServiceSelect() {
    const { serviceType, setServiceType, visitType, setVisitType, nextStep } = useBookingStore();
    const demo = useActiveDemo();
    const searchParams = useSearchParams();
    const [selectedCardId, setSelectedCardId] = useState<string>('');

    useEffect(() => {
        const sParam = searchParams.get('service')?.toLowerCase();
        const tParam = searchParams.get('type')?.toLowerCase();
        if (sParam) {
            const match = demo.services.find((s) => s.id === sParam);
            if (match) {
                setSelectedCardId(match.id);
                setServiceType(match.bookingServiceType);
                if (match.homeOnly) setVisitType('HOME');
                return;
            }
        }
        if (tParam === 'home') {
            const homeSvc = demo.services.find((s) => s.homeOnly);
            if (homeSvc) {
                setSelectedCardId(homeSvc.id);
                setServiceType(homeSvc.bookingServiceType);
                setVisitType('HOME');
            }
        }
    }, [searchParams, demo.services, setServiceType, setVisitType]);

    const activeServiceObj = demo.services.find((s) => s.id === selectedCardId);
    const isHomeLocked = Boolean(activeServiceObj?.homeOnly);

    const visits: { id: VisitType; title: string; icon: typeof Building2; desc: string }[] = [
        {
            id: 'CLINIC',
            title: 'In-Clinic Visit',
            icon: Building2,
            desc: isHomeLocked
                ? 'Unavailable for this home/priority-only option'
                : `Visit ${demo.fullName}`,
        },
        {
            id: 'HOME',
            title: demo.id === 'dental' || demo.id === 'wable' ? 'Priority / Callback' : 'Home Visit',
            icon: Home,
            desc: demo.id === 'dental' || demo.id === 'wable'
                ? 'Priority urgent triage & quick front-desk callback'
                : 'Certified specialist comes to your doorstep',
        },
    ];

    const isFormValid = Boolean(serviceType && visitType);

    return (
        <div className="space-y-8">
            <div>
                <h3 className="text-lg sm:text-xl font-bold mb-1 text-[#0F1E3C]">
                    1. Select Treatment{demo.isCustomBrand ? '' : ` (${demo.label})`}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] mb-4">
                    Synced with all 5 treatments shown on the homepage.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {demo.services.map((service) => {
                        const isSelected =
                            selectedCardId === service.id ||
                            (!selectedCardId && serviceType === service.bookingServiceType && service.homeOnly);

                        return (
                            <button
                                key={service.id}
                                type="button"
                                onClick={() => {
                                    setSelectedCardId(service.id);
                                    setServiceType(service.bookingServiceType);
                                    if (service.homeOnly) {
                                        setVisitType('HOME');
                                    } else if (!visitType) {
                                        setVisitType('CLINIC');
                                    }
                                }}
                                className="relative rounded-2xl p-5 text-left transition-all duration-200 border cursor-pointer"
                                style={{
                                    backgroundColor: isSelected ? '#2D5BE3' : '#FFFFFF',
                                    borderColor: isSelected ? '#2D5BE3' : '#CBD5E1',
                                    boxShadow: isSelected ? '0 10px 24px rgba(45,91,227,0.22)' : '0 2px 8px rgba(15,30,60,0.03)',
                                }}
                            >
                                <div className="flex items-start justify-between gap-2 mb-3">
                                    <div
                                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                                        style={{
                                            backgroundColor: isSelected ? 'rgba(255,255,255,0.2)' : '#EEF2FF',
                                            color: isSelected ? '#FFFFFF' : '#2D5BE3',
                                        }}
                                    >
                                        {service.homeOnly
                                            ? (demo.id === 'dental' || demo.id === 'wable' ? <AlertCircle size={20} /> : <Home size={20} />)
                                            : (demo.id === 'dental' || demo.id === 'wable' ? <Sparkles size={20} /> : <Stethoscope size={20} />)}
                                    </div>
                                    {isSelected && (
                                        <span className="h-6 w-6 rounded-full bg-white/25 text-white flex items-center justify-center">
                                            <Check size={14} strokeWidth={3} />
                                        </span>
                                    )}
                                </div>
                                <h4 className="font-bold text-sm leading-snug" style={{ color: isSelected ? '#FFFFFF' : '#0F1E3C' }}>
                                    {service.title}
                                </h4>
                                <p
                                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium"
                                    style={{ color: isSelected ? 'rgba(255,255,255,0.85)' : '#475569' }}
                                >
                                    <Clock size={12} /> {service.duration} · {service.feeHint}
                                </p>
                            </button>
                        );
                    })}
                </div>
            </div>

            <div>
                <h3 className="text-lg sm:text-xl font-bold mb-4 text-[#0F1E3C]">2. Select Visit Type</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {visits.map((visit) => {
                        const Icon = visit.icon;
                        const isSelected = visitType === visit.id;
                        const disabled = isHomeLocked && visit.id === 'CLINIC';
                        return (
                            <button
                                key={visit.id}
                                type="button"
                                disabled={disabled}
                                onClick={() => setVisitType(visit.id)}
                                className="relative flex items-center gap-4 rounded-2xl p-5 text-left transition-all duration-200 border"
                                style={{
                                    backgroundColor: disabled ? '#F1F5F9' : isSelected ? '#0F1E3C' : '#FFFFFF',
                                    borderColor: disabled ? '#E2E8F0' : isSelected ? '#0F1E3C' : '#CBD5E1',
                                    cursor: disabled ? 'not-allowed' : 'pointer',
                                    opacity: disabled ? 0.55 : 1,
                                }}
                            >
                                <div
                                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                                    style={{
                                        backgroundColor: isSelected ? 'rgba(94,234,212,0.2)' : '#EEF2FF',
                                        color: isSelected ? '#5EEAD4' : '#2D5BE3',
                                    }}
                                >
                                    <Icon size={22} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm" style={{ color: isSelected ? '#FFFFFF' : '#0F1E3C' }}>
                                        {visit.title}
                                    </h4>
                                    <p className="text-xs mt-0.5" style={{ color: isSelected ? '#CBD5E1' : '#475569' }}>
                                        {visit.desc}
                                    </p>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="pt-4 flex justify-end">
                <button
                    type="button"
                    onClick={nextStep}
                    disabled={!isFormValid}
                    className="px-8 py-3.5 rounded-full font-bold text-sm transition-all flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
                    style={{
                        backgroundColor: isFormValid ? '#2D5BE3' : '#E2E8F0',
                        color: isFormValid ? '#FFFFFF' : '#64748B',
                        boxShadow: isFormValid ? '0 8px 24px rgba(45,91,227,0.28)' : 'none',
                    }}
                >
                    Continue to Date &amp; Time →
                </button>
            </div>
        </div>
    );
}
