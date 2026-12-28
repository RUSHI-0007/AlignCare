'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
    format,
    startOfMonth,
    endOfMonth,
    getDay,
    getDaysInMonth,
    addMonths,
    subMonths,
    isBefore,
    startOfDay,
} from 'date-fns';
import {
    ArrowLeft,
    ArrowRight,
    Check,
    ChevronLeft,
    ChevronRight,
    Clock,
    MapPin,
    MessageCircle,
    Phone,
    ShieldCheck,
    Star,
    Calendar as CalendarIcon,
    AlertCircle,
    Building2,
} from 'lucide-react';
import {
    WABLE_CLINIC,
    WABLE_EASE,
    WABLE_SERVICES,
    WABLE_SLOTS_EVENING,
    WABLE_SLOTS_MORNING,
} from '@/lib/wableData';
import { WableShell } from './WableShell';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const STEPS = [
    { id: 1, label: 'Treatment' },
    { id: 2, label: 'Date & Time' },
    { id: 3, label: 'Details' },
    { id: 4, label: 'Confirmed' },
];

function format12Hour(timeStr: string): string {
    const [h, m] = timeStr.split(':').map(Number);
    const period = h < 12 ? 'AM' : 'PM';
    const hour12 = h % 12 === 0 ? 12 : h % 12;
    return `${hour12}:${String(m).padStart(2, '0')} ${period}`;
}

function resolveInitialSlug(svcParam: string | null): string {
    const svc = svcParam?.toLowerCase();
    if (!svc) return WABLE_SERVICES[0].slug;
    const match = WABLE_SERVICES.find(
        (s) =>
            s.slug === svc ||
            s.slug.includes(svc) ||
            (svc === 'kids-painless' && s.slug === 'pediatric-dentistry') ||
            (svc === 'wisdom-tooth' && s.slug === 'wisdom-tooth-extraction') ||
            (svc === 'jaw-trauma' && s.slug === 'jaw-facial-trauma') ||
            (svc === 'implants' && s.slug === 'dental-implants') ||
            (svc === 'emergency-tmj' && s.slug === 'same-day-emergencies')
    );
    return match ? match.slug : WABLE_SERVICES[0].slug;
}

export function WableBookingFlow() {
    const searchParams = useSearchParams();
    const [step, setStep] = useState(1);

    const [selectedSlug, setSelectedSlug] = useState<string>(() =>
        resolveInitialSlug(searchParams.get('service'))
    );
    const [visitType, setVisitType] = useState<'CLINIC' | 'URGENT'>(() => {
        const type = searchParams.get('type')?.toLowerCase();
        return type === 'urgent' || type === 'home' ? 'URGENT' : 'CLINIC';
    });

    const today = useMemo(() => startOfDay(new Date()), []);
    const [pickerDate, setPickerDate] = useState<Date>(() => {
        const d = new Date(today);
        d.setDate(d.getDate() + 1);
        return d;
    });
    const [viewMonth, setViewMonth] = useState<Date>(() => startOfMonth(pickerDate));
    const [selectedTime, setSelectedTime] = useState<string | null>('11:00');

    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [note, setNote] = useState('');
    const [formError, setFormError] = useState('');

    const activeService = WABLE_SERVICES.find((s) => s.slug === selectedSlug) || WABLE_SERVICES[0];

    const calendarCells = useMemo(() => {
        const firstDayOfWeek = getDay(startOfMonth(viewMonth));
        const totalDays = getDaysInMonth(viewMonth);
        const cells: (Date | null)[] = Array(firstDayOfWeek).fill(null);
        for (let d = 1; d <= totalDays; d++) {
            cells.push(new Date(viewMonth.getFullYear(), viewMonth.getMonth(), d));
        }
        while (cells.length % 7 !== 0) cells.push(null);
        return cells;
    }, [viewMonth]);

    const canGoPrevMonth = !isBefore(endOfMonth(subMonths(viewMonth, 1)), today);

    const handleSubmitDetails = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim().length < 2) {
            setFormError('Please enter your full name.');
            return;
        }
        if (phone.replace(/\D/g, '').length < 10) {
            setFormError('Please enter a valid 10-digit mobile number.');
            return;
        }
        setFormError('');
        setStep(4);
    };

    const whatsappConfirmUrl = useMemo(() => {
        const msg = [
            `Hello Dr. Wable's Dental Clinic,`,
            `I would like to confirm an appointment:`,
            `• Treatment: ${activeService.fullTitle}`,
            `• Visit Type: ${visitType === 'URGENT' ? 'Priority / Urgent Care' : 'In-Clinic Visit'}`,
            `• Date: ${format(pickerDate, 'EEEE, d MMMM yyyy')}`,
            `• Preferred Slot: ${selectedTime ? format12Hour(selectedTime) : 'Next available'}`,
            `• Patient: ${name.trim() || 'Guest'} (${phone.trim() || '-'})`,
            note.trim() ? `• Note: ${note.trim()}` : '',
        ]
            .filter(Boolean)
            .join('\n');
        return `${WABLE_CLINIC.whatsappHref}?text=${encodeURIComponent(msg)}`;
    }, [activeService, visitType, pickerDate, selectedTime, name, phone, note]);

    return (
        <WableShell heroOverDark={false} hideFooterForm={true} showKintsugi={false}>
            <section className="relative pt-28 sm:pt-32 pb-28 min-h-screen bg-[#F5F1E8]">
                <div className="max-w-[1040px] mx-auto px-5 sm:px-8">
                    {/* Top editorial heading */}
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                        <div>
                            <Link
                                href="/wable"
                                className="inline-flex items-center gap-2 font-mono-clean text-[11px] uppercase tracking-[0.16em] text-[#68786F] hover:text-[#18201C] mb-5 transition-colors"
                            >
                                <ArrowLeft size={14} /> Back to Dr. Wable&apos;s
                            </Link>
                            <p className="font-mono-clean text-[11px] uppercase tracking-[0.22em] text-[#8A5D3B] mb-2">
                                Appointment Concierge · 6-Click Flow
                            </p>
                            <h1 className="font-[family-name:var(--font-cormorant)] text-[clamp(2.5rem,5.4vw,4.3rem)] font-medium leading-[0.95] tracking-[-0.03em] text-[#18201C]">
                                Reserve your <span className="italic font-normal text-[#68786F]">visit.</span>
                            </h1>
                        </div>

                        <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#18201C]/10 px-4 py-2 text-xs font-mono-clean text-[#24312B] self-start">
                            <Star size={13} className="fill-[#C19A63] text-[#C19A63]" />
                            <span>
                                {WABLE_CLINIC.rating} ({WABLE_CLINIC.reviewCount}) · Open 7 Days
                            </span>
                        </div>
                    </div>

                    {/* Refined Walnut-Gold Stepper Rail */}
                    <div className="relative mb-12 sm:mb-14">
                        <div className="absolute top-[18px] left-[8%] right-[8%] h-px bg-[#18201C]/15" />
                        <motion.div
                            className="absolute top-[18px] left-[8%] h-[1.5px] bg-[#8A5D3B] origin-left"
                            initial={false}
                            animate={{ width: `${((step - 1) / 3) * 84}%` }}
                            transition={{ duration: 0.45, ease: WABLE_EASE }}
                        />
                        <div className="relative z-10 flex items-center justify-between">
                            {STEPS.map((s) => {
                                const done = step > s.id;
                                const active = step === s.id;
                                return (
                                    <button
                                        key={s.id}
                                        type="button"
                                        disabled={s.id > step && step < 4}
                                        onClick={() => {
                                            if (s.id < step) setStep(s.id);
                                        }}
                                        className="flex flex-col items-center gap-2 cursor-pointer disabled:cursor-default"
                                    >
                                        <span
                                            className={`h-9 w-9 rounded-full flex items-center justify-center font-mono-clean text-xs border transition-all duration-300 ${
                                                done
                                                    ? 'bg-[#68786F] border-[#68786F] text-white'
                                                    : active
                                                    ? 'bg-[#24312B] border-[#24312B] text-[#F0DEBC] shadow-[0_8px_20px_-8px_rgba(21,30,26,0.55)]'
                                                    : 'bg-[#F5F1E8] border-[#18201C]/20 text-[#55615B]'
                                            }`}
                                        >
                                            {done ? <Check size={14} /> : `0${s.id}`}
                                        </span>
                                        <span
                                            className={`font-mono-clean text-[10px] sm:text-[11px] uppercase tracking-[0.12em] whitespace-nowrap ${
                                                active ? 'text-[#18201C] font-semibold' : 'text-[#68786F]'
                                            }`}
                                        >
                                            {s.label}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Step Content Area */}
                    <AnimatePresence mode="wait">
                        {/* STEP 1 — SELECT TREATMENT */}
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.35, ease: WABLE_EASE }}
                                className="space-y-8"
                            >
                                <div>
                                    <h2 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-medium text-[#18201C] mb-1">
                                        1. Choose a treatment
                                    </h2>
                                    <p className="text-sm text-[#55615B]">
                                        Select from all 6 specialist services offered by Dr. Darshan &amp; Dr. Pallavi Wable.
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {WABLE_SERVICES.map((svc) => {
                                        const active = svc.slug === selectedSlug;
                                        return (
                                            <button
                                                key={svc.slug}
                                                type="button"
                                                onClick={() => setSelectedSlug(svc.slug)}
                                                className={`group text-left rounded-[22px] p-4 border transition-all duration-300 cursor-pointer flex flex-col gap-3.5 ${
                                                    active
                                                        ? 'bg-[#24312B] border-[#24312B] text-[#F5F1E8] shadow-[0_18px_40px_-20px_rgba(21,30,26,0.55)]'
                                                        : 'bg-white border-[#18201C]/[0.09] text-[#18201C] hover:border-[#68786F]'
                                                }`}
                                            >
                                                <div className="flex items-start justify-between gap-3">
                                                    <div className="h-14 w-16 rounded-[12px] overflow-hidden bg-[#E6ECE8] shrink-0">
                                                        <img
                                                            src={svc.image}
                                                            alt={svc.fullTitle}
                                                            className="h-full w-full object-cover"
                                                        />
                                                    </div>
                                                    <span
                                                        className={`h-6 w-6 rounded-full flex items-center justify-center border shrink-0 transition-colors ${
                                                            active
                                                                ? 'bg-[#C19A63] border-[#C19A63] text-[#151E1A]'
                                                                : 'border-[#18201C]/15 text-transparent'
                                                        }`}
                                                    >
                                                        <Check size={12} />
                                                    </span>
                                                </div>

                                                <div>
                                                    <p
                                                        className={`font-mono-clean text-[10px] uppercase tracking-[0.14em] ${
                                                            active ? 'text-[#DFC18F]' : 'text-[#8A5D3B]'
                                                        }`}
                                                    >
                                                        ({svc.num}) · {svc.duration}
                                                    </p>
                                                    <p className="mt-1 font-[family-name:var(--font-cormorant)] text-[1.45rem] leading-[1.08] font-medium">
                                                        {svc.titleLead}{' '}
                                                        <span className="italic font-normal">{svc.titleItalic}</span>
                                                    </p>
                                                    <p
                                                        className={`mt-1 text-xs ${
                                                            active ? 'text-[#E6ECE8]/75' : 'text-[#55615B]'
                                                        }`}
                                                    >
                                                        {svc.tag}
                                                    </p>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>

                                <div className="space-y-3 pt-2">
                                    <h3 className="font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl font-medium text-[#18201C]">
                                        2. Visit type
                                    </h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {[
                                            {
                                                key: 'CLINIC' as const,
                                                title: 'In-Clinic Visit',
                                                desc: 'Shop 107, Kale Prestige Mall, Baramati',
                                                icon: Building2,
                                            },
                                            {
                                                key: 'URGENT' as const,
                                                title: 'Priority / Urgent Care',
                                                desc: 'Severe toothache, swelling or child injury',
                                                icon: AlertCircle,
                                            },
                                        ].map((opt) => {
                                            const active = visitType === opt.key;
                                            const Icon = opt.icon;
                                            return (
                                                <button
                                                    key={opt.key}
                                                    type="button"
                                                    onClick={() => setVisitType(opt.key)}
                                                    className={`text-left rounded-[20px] p-4 sm:p-5 border flex items-center gap-4 transition-all cursor-pointer ${
                                                        active
                                                            ? 'bg-[#E6ECE8] border-[#68786F] text-[#18201C]'
                                                            : 'bg-white border-[#18201C]/[0.09] text-[#55615B] hover:border-[#68786F]/60'
                                                    }`}
                                                >
                                                    <span
                                                        className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${
                                                            active
                                                                ? 'bg-[#24312B] text-[#F0DEBC]'
                                                                : 'bg-[#F5F1E8] text-[#68786F]'
                                                        }`}
                                                    >
                                                        <Icon size={17} />
                                                    </span>
                                                    <div>
                                                        <p className="font-semibold text-sm text-[#18201C]">{opt.title}</p>
                                                        <p className="text-xs text-[#55615B] mt-0.5">{opt.desc}</p>
                                                    </div>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                <div className="flex justify-end pt-4 border-t border-[#18201C]/10">
                                    <button
                                        type="button"
                                        onClick={() => setStep(2)}
                                        className="inline-flex items-center gap-2 rounded-full bg-[#24312B] hover:bg-[#68786F] text-[#F5F1E8] px-8 py-3.5 font-mono-clean text-[11px] uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer"
                                    >
                                        Choose Date &amp; Time <ArrowRight size={14} />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* STEP 2 — DATE & VERIFIED CLINIC TIME SLOTS */}
                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.35, ease: WABLE_EASE }}
                                className="space-y-7"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Calendar Card */}
                                    <div className="rounded-[24px] bg-white border border-[#18201C]/[0.09] p-6 shadow-[0_14px_38px_-26px_rgba(21,30,26,0.2)]">
                                        <div className="flex items-center justify-between mb-5">
                                            <div className="flex items-center gap-2.5">
                                                <CalendarIcon size={17} className="text-[#8A5D3B]" />
                                                <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-medium text-[#18201C]">
                                                    {format(viewMonth, 'MMMM yyyy')}
                                                </h3>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <button
                                                    type="button"
                                                    aria-label="Previous month"
                                                    disabled={!canGoPrevMonth}
                                                    onClick={() => setViewMonth((m) => subMonths(m, 1))}
                                                    className="h-8 w-8 rounded-full border border-[#18201C]/12 flex items-center justify-center hover:bg-[#F5F1E8] disabled:opacity-30 cursor-pointer"
                                                >
                                                    <ChevronLeft size={15} />
                                                </button>
                                                <button
                                                    type="button"
                                                    aria-label="Next month"
                                                    onClick={() => setViewMonth((m) => addMonths(m, 1))}
                                                    className="h-8 w-8 rounded-full border border-[#18201C]/12 flex items-center justify-center hover:bg-[#F5F1E8] cursor-pointer"
                                                >
                                                    <ChevronRight size={15} />
                                                </button>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-7 gap-1 mb-2">
                                            {WEEKDAYS.map((wd) => (
                                                <div
                                                    key={wd}
                                                    className="text-center font-mono-clean text-[10px] uppercase tracking-wider text-[#68786F] py-1"
                                                >
                                                    {wd}
                                                </div>
                                            ))}
                                        </div>

                                        <div className="grid grid-cols-7 gap-1">
                                            {calendarCells.map((cell, idx) => {
                                                if (!cell) return <div key={`e-${idx}`} className="h-10" />;
                                                const isPast = isBefore(cell, today);
                                                const isSelected =
                                                    format(cell, 'yyyy-MM-dd') === format(pickerDate, 'yyyy-MM-dd');
                                                const isToday =
                                                    format(cell, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd');
                                                return (
                                                    <button
                                                        key={cell.toISOString()}
                                                        type="button"
                                                        disabled={isPast}
                                                        onClick={() => setPickerDate(cell)}
                                                        className={`h-10 w-full rounded-full text-sm font-medium transition-all flex items-center justify-center ${
                                                            isPast
                                                                ? 'text-[#18201C]/20 cursor-not-allowed'
                                                                : isSelected
                                                                ? 'bg-[#24312B] text-[#F0DEBC] shadow-sm cursor-pointer'
                                                                : isToday
                                                                ? 'ring-1 ring-[#8A5D3B] text-[#8A5D3B] cursor-pointer hover:bg-[#F1E8DA]'
                                                                : 'text-[#18201C] hover:bg-[#E6ECE8] cursor-pointer'
                                                        }`}
                                                    >
                                                        {cell.getDate()}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* Exact Verified Time Slots Card */}
                                    <div className="rounded-[24px] bg-white border border-[#18201C]/[0.09] p-6 shadow-[0_14px_38px_-26px_rgba(21,30,26,0.2)] space-y-5">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2.5">
                                                <Clock size={17} className="text-[#8A5D3B]" />
                                                <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-medium text-[#18201C]">
                                                    {format(pickerDate, 'EEE, d MMM')}
                                                </h3>
                                            </div>
                                            <span className="font-mono-clean text-[10px] uppercase tracking-[0.14em] text-[#68786F]">
                                                Open Mon–Sun
                                            </span>
                                        </div>

                                        <div>
                                            <p className="font-mono-clean text-[10px] uppercase tracking-[0.18em] text-[#8A5D3B] mb-2.5">
                                                Morning · 10:00 AM – 2:30 PM
                                            </p>
                                            <div className="grid grid-cols-3 gap-2">
                                                {WABLE_SLOTS_MORNING.map((t) => {
                                                    const active = selectedTime === t;
                                                    return (
                                                        <button
                                                            key={t}
                                                            type="button"
                                                            onClick={() => setSelectedTime(t)}
                                                            className={`min-h-[44px] py-2.5 px-2 rounded-xl font-mono-clean text-[11px] border transition-all cursor-pointer touch-manipulation active:scale-[0.97] ${
                                                                active
                                                                    ? 'bg-[#68786F] border-[#68786F] text-white shadow-xs'
                                                                    : 'bg-[#F5F1E8]/70 border-[#18201C]/10 text-[#18201C] hover:border-[#68786F]'
                                                            }`}
                                                        >
                                                            {format12Hour(t)}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        <div>
                                            <p className="font-mono-clean text-[10px] uppercase tracking-[0.18em] text-[#8A5D3B] mb-2.5">
                                                Evening · 4:00 PM – 8:00 PM
                                            </p>
                                            <div className="grid grid-cols-3 gap-2">
                                                {WABLE_SLOTS_EVENING.map((t) => {
                                                    const active = selectedTime === t;
                                                    return (
                                                        <button
                                                            key={t}
                                                            type="button"
                                                            onClick={() => setSelectedTime(t)}
                                                            className={`min-h-[44px] py-2.5 px-2 rounded-xl font-mono-clean text-[11px] border transition-all cursor-pointer touch-manipulation active:scale-[0.97] ${
                                                                active
                                                                    ? 'bg-[#68786F] border-[#68786F] text-white shadow-xs'
                                                                    : 'bg-[#F5F1E8]/70 border-[#18201C]/10 text-[#18201C] hover:border-[#68786F]'
                                                            }`}
                                                        >
                                                            {format12Hour(t)}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-[#18201C]/10">
                                    <button
                                        type="button"
                                        onClick={() => setStep(1)}
                                        className="rounded-full border border-[#18201C]/15 bg-white px-6 py-3 font-mono-clean text-[11px] uppercase tracking-[0.14em] text-[#18201C] hover:border-[#68786F] cursor-pointer"
                                    >
                                        ← Back
                                    </button>
                                    <button
                                        type="button"
                                        disabled={!selectedTime}
                                        onClick={() => setStep(3)}
                                        className="inline-flex items-center gap-2 rounded-full bg-[#24312B] hover:bg-[#68786F] disabled:opacity-40 text-[#F5F1E8] px-8 py-3.5 font-mono-clean text-[11px] uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer"
                                    >
                                        Patient Details <ArrowRight size={14} />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* STEP 3 — PATIENT DETAILS */}
                        {step === 3 && (
                            <motion.form
                                key="step3"
                                onSubmit={handleSubmitDetails}
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.35, ease: WABLE_EASE }}
                                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                            >
                                <div className="lg:col-span-7 rounded-[24px] bg-white border border-[#18201C]/[0.09] p-6 sm:p-8 space-y-5 shadow-[0_14px_38px_-26px_rgba(21,30,26,0.2)]">
                                    <div>
                                        <h2 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-medium text-[#18201C]">
                                            3. Your details
                                        </h2>
                                        <p className="text-sm text-[#55615B] mt-1">
                                            Used solely to prepare your WhatsApp confirmation message.
                                        </p>
                                    </div>

                                    <div>
                                        <label htmlFor="wable-book-name" className="block font-mono-clean text-[10px] uppercase tracking-[0.18em] text-[#8A5D3B] mb-1.5">
                                            Patient / Parent Name *
                                        </label>
                                        <input
                                            id="wable-book-name"
                                            name="name"
                                            type="text"
                                            required
                                            autoComplete="name"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="e.g. Rohan Deshmukh"
                                            className="w-full rounded-xl bg-[#F5F1E8]/60 border border-[#18201C]/15 px-4 py-3 text-[16px] sm:text-sm text-[#18201C] focus:outline-none focus:border-[#68786F]"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="wable-book-phone" className="block font-mono-clean text-[10px] uppercase tracking-[0.18em] text-[#8A5D3B] mb-1.5">
                                            Mobile Number (WhatsApp) *
                                        </label>
                                        <input
                                            id="wable-book-phone"
                                            name="phone"
                                            type="tel"
                                            required
                                            autoComplete="tel"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            placeholder="10-digit mobile number"
                                            className="w-full rounded-xl bg-[#F5F1E8]/60 border border-[#18201C]/15 px-4 py-3 text-[16px] sm:text-sm text-[#18201C] focus:outline-none focus:border-[#68786F]"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="wable-book-note" className="block font-mono-clean text-[10px] uppercase tracking-[0.18em] text-[#8A5D3B] mb-1.5">
                                            Note or Child&apos;s Age (Optional)
                                        </label>
                                        <textarea
                                            id="wable-book-note"
                                            name="note"
                                            rows={3}
                                            value={note}
                                            onChange={(e) => setNote(e.target.value)}
                                            placeholder="e.g. 6-year-old child toothache, or impacted lower right wisdom tooth..."
                                            className="w-full rounded-xl bg-[#F5F1E8]/60 border border-[#18201C]/15 px-4 py-3 text-[16px] sm:text-sm text-[#18201C] focus:outline-none focus:border-[#68786F] resize-none"
                                        />
                                    </div>

                                    {formError && (
                                        <p className="text-xs font-medium text-[#8B3A2B]">{formError}</p>
                                    )}

                                    <div className="flex items-center justify-between pt-3">
                                        <button
                                            type="button"
                                            onClick={() => setStep(2)}
                                            className="rounded-full border border-[#18201C]/15 bg-white px-6 py-3 font-mono-clean text-[11px] uppercase tracking-[0.14em] text-[#18201C] cursor-pointer"
                                        >
                                            ← Back
                                        </button>
                                        <button
                                            type="submit"
                                            className="inline-flex items-center gap-2 rounded-full bg-[#24312B] hover:bg-[#68786F] text-[#F5F1E8] px-8 py-3.5 font-mono-clean text-[11px] uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer"
                                        >
                                            Review Booking <ArrowRight size={14} />
                                        </button>
                                    </div>
                                </div>

                                {/* Summary Sidebar */}
                                <aside className="lg:col-span-5 rounded-[24px] bg-[#151E1A] text-[#F5F1E8] p-6 sm:p-7 space-y-5">
                                    <p className="font-mono-clean text-[10px] uppercase tracking-[0.2em] text-[#C19A63]">
                                        Visit Summary
                                    </p>
                                    <div className="flex items-center gap-4 border-b border-white/10 pb-5">
                                        <img
                                            src={activeService.image}
                                            alt={activeService.fullTitle}
                                            className="h-16 w-20 rounded-[12px] object-cover shrink-0"
                                        />
                                        <div>
                                            <p className="font-[family-name:var(--font-cormorant)] text-2xl font-medium leading-tight">
                                                {activeService.titleLead}{' '}
                                                <span className="italic text-[#DFC18F]">{activeService.titleItalic}</span>
                                            </p>
                                            <p className="text-xs text-[#E6ECE8]/70 mt-0.5">{activeService.doctor}</p>
                                        </div>
                                    </div>
                                    <div className="space-y-3 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-[#E6ECE8]/60">Date</span>
                                            <span className="font-medium">{format(pickerDate, 'EEE, d MMM yyyy')}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-[#E6ECE8]/60">Slot</span>
                                            <span className="font-mono-clean text-[#DFC18F]">
                                                {selectedTime ? format12Hour(selectedTime) : '-'}
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-[#E6ECE8]/60">Type</span>
                                            <span>{visitType === 'URGENT' ? 'Priority Urgent' : 'In-Clinic'}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-[#E6ECE8]/60">Duration</span>
                                            <span>{activeService.duration}</span>
                                        </div>
                                    </div>
                                    <div className="rounded-xl bg-white/[0.06] border border-white/10 p-3.5 text-xs text-[#E6ECE8]/75 flex items-start gap-2.5">
                                        <ShieldCheck size={15} className="text-[#C19A63] shrink-0 mt-0.5" />
                                        <span>No online prepayment needed. Pay directly after your consultation.</span>
                                    </div>
                                </aside>
                            </motion.form>
                        )}

                        {/* STEP 4 — CONFIRMED & ONE-TAP WHATSAPP */}
                        {step === 4 && (
                            <motion.div
                                key="step4"
                                initial={{ opacity: 0, scale: 0.97 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, ease: WABLE_EASE }}
                                className="rounded-[28px] bg-white border border-[#18201C]/[0.09] p-7 sm:p-10 shadow-[0_24px_60px_-30px_rgba(21,30,26,0.28)]"
                            >
                                <div className="flex flex-col items-center text-center mb-9">
                                    <span className="h-16 w-16 rounded-full bg-[#E6ECE8] border border-[#68786F]/40 flex items-center justify-center text-[#24312B] mb-5">
                                        <Check size={28} />
                                    </span>
                                    <p className="font-mono-clean text-[11px] uppercase tracking-[0.2em] text-[#8A5D3B]">
                                        Request Ready · Interactive Preview
                                    </p>
                                    <h2 className="mt-2 font-[family-name:var(--font-cormorant)] text-[clamp(2.2rem,4.5vw,3.4rem)] font-medium leading-[1.0] text-[#18201C]">
                                        Thank you, <span className="italic text-[#68786F]">{name.split(' ')[0] || 'guest'}.</span>
                                    </h2>
                                    <p className="mt-3 max-w-lg text-sm sm:text-[15px] text-[#55615B]">
                                        Tap below to send your pre-filled slot request directly to Dr. Wable&apos;s clinic desk on WhatsApp ({WABLE_CLINIC.phoneDisplay}).
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
                                    <div className="rounded-[20px] bg-[#F5F1E8] border border-[#18201C]/[0.08] p-6 space-y-3 text-sm">
                                        <p className="font-mono-clean text-[10px] uppercase tracking-[0.18em] text-[#8A5D3B] pb-2 border-b border-[#18201C]/10">
                                            Appointment Summary
                                        </p>
                                        <p className="font-semibold text-[#18201C]">{activeService.fullTitle}</p>
                                        <p className="text-[#55615B]">
                                            {format(pickerDate, 'EEEE, d MMMM yyyy')} ·{' '}
                                            <span className="font-mono-clean text-[#18201C] font-medium">
                                                {selectedTime ? format12Hour(selectedTime) : ''}
                                            </span>
                                        </p>
                                        <p className="text-[#55615B]">{activeService.doctor}</p>
                                        <div className="pt-2 flex items-start gap-2 text-xs text-[#55615B]">
                                            <MapPin size={14} className="text-[#8A5D3B] shrink-0 mt-0.5" />
                                            <span>{WABLE_CLINIC.addressLine1}, {WABLE_CLINIC.addressLine2}</span>
                                        </div>
                                    </div>

                                    <div className="rounded-[20px] bg-[#151E1A] text-[#F5F1E8] p-6 flex flex-col justify-between gap-4">
                                        <div>
                                            <p className="font-mono-clean text-[10px] uppercase tracking-[0.18em] text-[#C19A63] pb-2 border-b border-white/10">
                                                Confirm Instant Slot
                                            </p>
                                            <p className="mt-3 text-sm leading-relaxed text-[#E6ECE8]/80">
                                                No automated booking is saved until our desk confirms on WhatsApp or phone — zero charges, zero spam.
                                            </p>
                                        </div>

                                        <div className="flex flex-col sm:flex-row gap-2.5">
                                            <a
                                                href={whatsappConfirmUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#C19A63] hover:bg-[#DFC18F] text-[#151E1A] px-5 py-3 font-mono-clean text-[11px] uppercase tracking-[0.14em] font-semibold transition-colors"
                                            >
                                                <MessageCircle size={15} /> Send on WhatsApp
                                            </a>
                                            <a
                                                href={WABLE_CLINIC.phoneHref}
                                                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 hover:bg-white/10 text-[#F5F1E8] px-5 py-3 font-mono-clean text-[11px] uppercase tracking-[0.14em] transition-colors"
                                            >
                                                <Phone size={14} /> Call
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center justify-center gap-4">
                                    <Link
                                        href="/wable"
                                        className="rounded-full border border-[#18201C]/15 bg-white hover:border-[#68786F] px-7 py-3 font-mono-clean text-[11px] uppercase tracking-[0.14em] text-[#18201C]"
                                    >
                                        ← Back to Clinic Home
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={() => setStep(1)}
                                        className="font-mono-clean text-[11px] uppercase tracking-[0.14em] text-[#68786F] hover:text-[#18201C] underline underline-offset-4 cursor-pointer"
                                    >
                                        Book another slot
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>
        </WableShell>
    );
}
