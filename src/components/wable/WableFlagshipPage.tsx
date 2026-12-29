'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowRight,
    ArrowUpRight,
    ChevronLeft,
    ChevronRight,
    MapPin,
    Phone,
    Star,
    Clock,
    ShieldCheck,
} from 'lucide-react';
import {
    WABLE_CLINIC,
    WABLE_DOCTORS,
    WABLE_EASE,
    WABLE_FIRST_VISIT,
    WABLE_HERO_SLIDES,
    WABLE_REVIEWS,
    WABLE_SERVICES,
    WABLE_TECH_ITEMS,
} from '@/lib/wableData';
import { WableShell } from './WableShell';
import {
    GoldWaveDivider,
    NovaTreatmentCard,
    OpeningHoursCard,
    ScrollGrowFrame,
    SplitScrollHeadline,
    WABLE_REVEAL,
} from './WableMotion';

export default function WableFlagshipPage() {
    const [heroIdx, setHeroIdx] = useState(0);
    const [techIdx, setTechIdx] = useState(0);
    const [expandedReviews, setExpandedReviews] = useState<Record<string, boolean>>({});
    const touchStartX = React.useRef<number | null>(null);

    useEffect(() => {
        const timer = setInterval(() => {
            setHeroIdx((prev) => (prev + 1) % WABLE_HERO_SLIDES.length);
        }, 5600);
        return () => clearInterval(timer);
    }, []);

    const handleHeroTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
    };

    const handleHeroTouchEnd = (e: React.TouchEvent) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(delta) < 42) return;
        if (delta < 0) {
            setHeroIdx((p) => (p + 1) % WABLE_HERO_SLIDES.length);
        } else {
            setHeroIdx((p) => (p - 1 + WABLE_HERO_SLIDES.length) % WABLE_HERO_SLIDES.length);
        }
    };

    const activeSlide = WABLE_HERO_SLIDES[heroIdx];
    const activeTech = WABLE_TECH_ITEMS[techIdx];

    return (
        <WableShell heroOverDark={true} showKintsugi={true}>
            {/* ==============================================================
                1. PALAMÓS-INSPIRED FULL-BLEED HERO (Slide #3 = opd1_desk.jpg!)
            ============================================================== */}
            <section
                onTouchStart={handleHeroTouchStart}
                onTouchEnd={handleHeroTouchEnd}
                className="relative w-full min-h-[88svh] sm:min-h-[90svh] lg:min-h-[95svh] flex flex-col justify-end overflow-hidden bg-[#151E1A] touch-pan-y"
            >
                {/* Full-bleed crossfading clinic photography with gentle Ken Burns drift */}
                <AnimatePresence mode="sync">
                    <motion.div
                        key={activeSlide.src}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.25, ease: WABLE_EASE }}
                        className="absolute inset-0"
                    >
                        <img
                            src={activeSlide.src}
                            alt={activeSlide.label}
                            className="h-full w-full object-cover object-center"
                        />
                    </motion.div>
                </AnimatePresence>

                {/* Palamós Triple-Layer Editorial Scrims (boosted for bright floor/window contrast) */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                        background:
                            'linear-gradient(0deg, rgba(12, 24, 20, 0.84) 0%, rgba(12, 24, 20, 0.24) 42%, rgba(12, 24, 20, 0.14) 100%), linear-gradient(90deg, rgba(12, 24, 20, 0.78), rgba(12, 24, 20, 0.42) 56%, rgba(12, 24, 20, 0.22) 100%), radial-gradient(120% 95% at 50% 38%, rgba(12, 24, 20, 0) 50%, rgba(12, 24, 20, 0.42) 100%)',
                    }}
                />

                {/* Palamós-Exact Left-Aligned Hero Stack */}
                <div className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-14 pt-36 pb-12 sm:pb-16 lg:pb-20">
                    <motion.p
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: WABLE_EASE }}
                        className="font-[family-name:var(--font-dm-sans)] text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.19em] text-[#F0DEBC] mb-5 sm:mb-6"
                        style={{
                            textShadow: '0 1px 2px rgba(0,0,0,0.55), 0 0 14px rgba(0,0,0,0.35)',
                        }}
                    >
                        Comprehensive Dental &amp; Surgical Treatments
                    </motion.p>

                    {/* Monumental upright Cormorant Garamond w/ stepped Line 2 indent (Palamós signature!) */}
                    <motion.h1
                        initial={{ opacity: 0, y: 26 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.85, delay: 0.08, ease: WABLE_EASE }}
                        className="font-[family-name:var(--font-cormorant)] text-[clamp(3.05rem,8.4vw,7.45rem)] font-medium leading-[0.9] tracking-[-0.045em] text-white"
                        style={{ textShadow: '0 2px 40px rgba(6,25,35,0.28)' }}
                    >
                        <span className="block">Your dentist in</span>
                        <span className="block sm:pl-[0.58em]">
                            Baramati <span className="italic font-normal text-[#F0DEBC]">since 2024</span>
                        </span>
                    </motion.h1>

                    {/* Palamós inline subtitle + #FFFAF0 pill CTA + slide selector */}
                    <motion.div
                        initial={{ opacity: 0, y: 22 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.85, delay: 0.18, ease: WABLE_EASE }}
                        className="mt-8 sm:mt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-7"
                    >
                        <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
                            <p
                                className="max-w-[285px] font-[family-name:var(--font-dm-sans)] text-[15.5px] sm:text-[17.5px] leading-[1.52] text-white/95"
                                style={{ textShadow: '0 2px 16px rgba(0,0,0,0.3)' }}
                            >
                                Maxillofacial &amp; tear-free kids care, opposite Baramati Bus Stand.
                            </p>

                            <div className="flex flex-wrap items-center gap-3">
                                <Link
                                    href="/wable/book"
                                    className="inline-flex items-center gap-2.5 rounded-full bg-[#FFFAF0] hover:bg-[#DFC18F] text-[#151E1A] px-6 sm:px-7 py-3.5 sm:py-4 font-[family-name:var(--font-dm-sans)] text-[14.5px] sm:text-[15.5px] font-semibold transition-all duration-300 hover:scale-[1.02] shadow-[0_14px_34px_-12px_rgba(0,0,0,0.45)]"
                                >
                                    <span>Book a visit · {WABLE_CLINIC.phoneDisplay}</span>
                                </Link>
                                <span className="inline-flex items-center gap-1.5 text-xs font-mono-clean text-[#F0DEBC]">
                                    <Star size={13} className="fill-[#C19A63] text-[#C19A63]" />
                                    {WABLE_CLINIC.rating} ({WABLE_CLINIC.reviewCount})
                                </span>
                            </div>
                        </div>

                        {/* Interactive Hero Slide Switcher (Click dot 3 for OPD Desk photo!) */}
                        <div className="flex flex-col items-start lg:items-end gap-2.5 shrink-0">
                            <p className="font-mono-clean text-[10px] uppercase tracking-[0.18em] text-[#F0DEBC]">
                                0{heroIdx + 1} / 0{WABLE_HERO_SLIDES.length} — {activeSlide.label}
                            </p>
                            <div className="flex items-center gap-2">
                                {WABLE_HERO_SLIDES.map((s, idx) => (
                                    <button
                                        key={s.src}
                                        type="button"
                                        aria-label={`View slide ${idx + 1}: ${s.label}`}
                                        onClick={() => setHeroIdx(idx)}
                                        className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${idx === heroIdx
                                            ? 'w-9 bg-[#F0DEBC]'
                                            : 'w-3 bg-white/35 hover:bg-white/65'
                                            }`}
                                    />
                                ))}
                                <button
                                    type="button"
                                    aria-label="Previous slide"
                                    onClick={() =>
                                        setHeroIdx((p) => (p - 1 + WABLE_HERO_SLIDES.length) % WABLE_HERO_SLIDES.length)
                                    }
                                    className="ml-2 h-8 w-8 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-[#F5F1E8] flex items-center justify-center cursor-pointer"
                                >
                                    <ChevronLeft size={14} />
                                </button>
                                <button
                                    type="button"
                                    aria-label="Next slide"
                                    onClick={() => setHeroIdx((p) => (p + 1) % WABLE_HERO_SLIDES.length)}
                                    className="h-8 w-8 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-[#F5F1E8] flex items-center justify-center cursor-pointer"
                                >
                                    <ChevronRight size={14} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Palamós Signature Frosted Bottom Strip with Golden Sine Waves */}
                <div className="relative z-10 w-full h-[56px] sm:h-[62px] bg-[#151E1A]/75 backdrop-blur-md border-t border-white/10 flex items-center overflow-hidden">
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 1440 62"
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
                    >
                        <path
                            d="M0 31 Q 180 6, 360 31 T 720 31 T 1080 31 T 1440 31"
                            fill="none"
                            stroke="#C19A63"
                            strokeWidth="1.2"
                        />
                        <path
                            d="M0 38 Q 220 58, 440 38 T 880 38 T 1320 38 L 1440 31"
                            fill="none"
                            stroke="#F0DEBC"
                            strokeWidth="0.8"
                        />
                    </svg>
                    <div className="relative max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-14 flex items-center justify-between text-[13px] sm:text-[15.5px] tracking-[0.04em] text-[#F5F1E8]">
                        <span className="font-[family-name:var(--font-dm-sans)]">
                            Advanced, gentle &amp; trusted dual-MDS dentistry
                        </span>
                        <span className="hidden sm:inline font-mono-clean text-[11px] uppercase tracking-[0.18em] text-[#F0DEBC]">
                            Mon–Sun · 10–2:30 &amp; 4–8 PM
                        </span>
                    </div>
                </div>
            </section>

            {/* ==============================================================
                2. PALAMÓS 7-DAY HORIZONTAL OPENING HOURS CARD
            ============================================================== */}
            <section className="relative z-20 max-w-[1380px] mx-auto pl-7 pr-5 sm:px-8 lg:px-14 pt-8 sm:pt-12">
                <OpeningHoursCard />
            </section>

            {/* ==============================================================
                3. AVENTURA SPLIT-TEXT SCROLL + SCROLL-GROWING CLINIC PHOTO
            ============================================================== */}
            <section className="relative pt-20 sm:pt-28 pb-20 sm:pb-28 bg-[#F5F1E8]">
                <div className="max-w-[1380px] mx-auto pl-7 pr-5 sm:px-8 lg:px-14 mb-10 sm:mb-14">
                    <motion.div {...WABLE_REVEAL} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                        <div>
                            <p className="font-mono-clean text-[11px] uppercase tracking-[0.2em] text-[#8A5D3B] mb-3">
                                Thoughtfully Crafted Space
                            </p>
                            <h2 className="font-[family-name:var(--font-cormorant)] text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[1.02] tracking-[-0.03em] text-[#18201C]">
                                Designed to feel <span className="italic text-[#68786F]">nothing</span> like a clinic.
                            </h2>
                        </div>
                        <p className="max-w-md text-[14.5px] sm:text-[15px] leading-relaxed text-[#55615B]">
                            Warm walnut woodwork, muted sage glass mullions, sunlit rooms, and a dedicated kids play corner calm nervous patients the moment they walk in.
                        </p>
                    </motion.div>
                </div>

                {/* Aventura Split Left/Right Scrolling Typography */}
                <SplitScrollHeadline
                    leftText="Gentle hands,"
                    leftSub="( MDS SPECIALISTS )"
                    rightSub="( BARAMATI )"
                    rightText="lasting confidence"
                />

                {/* Aventura Scroll-Growing Real Clinic Photo */}
                <div className="max-w-[1260px] mx-auto pl-7 pr-5 sm:px-8 lg:px-14 mt-8 sm:mt-12">
                    <ScrollGrowFrame
                        src="/wable/real/opd1_desk.jpg"
                        alt="Dr. Wable's walnut and sage consultation OPD suite"
                        aspectClass="aspect-[16/10] sm:aspect-[16/9]"
                        caption="OPD Suite 01 · Muted sage cabinetry, warm walnut paneling & sunlit diagnostics"
                    />

                    {/* Minimal editorial metrics strip */}
                    <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-[#18201C]/10 pt-8">
                        {[
                            { val: '4.9 ★', label: '92 Google Reviews' },
                            { val: '200+', label: 'Jaw & Trauma Surgeries' },
                            { val: '7 Days', label: 'Mon–Sun · 10–2:30 & 4–8' },
                            { val: '2 MDS', label: 'Surgeon & Kids Specialist' },
                        ].map((m) => (
                            <div key={m.label}>
                                <p className="font-[family-name:var(--font-cormorant)] text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-none text-[#18201C]">
                                    {m.val}
                                </p>
                                <p className="mt-2 font-mono-clean text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#68786F]">
                                    {m.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==============================================================
                4. NOVA DENTAL TREATMENT GRID (Exact Hover Flip + Dedicated Subpages!)
            ============================================================== */}
            <section
                id="treatments"
                className="relative py-20 sm:py-28 bg-[#DCE2DE] border-t border-[#18201C]/[0.06]"
            >
                <div className="max-w-[1380px] mx-auto pl-7 pr-5 sm:px-8 lg:px-14">
                    <motion.div
                        {...WABLE_REVEAL}
                        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
                    >
                        <div>
                            <p className="font-mono-clean text-[11px] uppercase tracking-[0.22em] text-[#8A5D3B] mb-3">
                                • Our Treatments
                            </p>
                            <h2 className="font-[family-name:var(--font-cormorant)] text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[0.98] tracking-[-0.03em] text-[#18201C]">
                                Specialist care, <span className="italic text-[#54645B]">unhurried.</span>
                            </h2>
                        </div>
                        <p className="max-w-sm text-sm sm:text-[15px] leading-relaxed text-[#3F4B45]">
                            Hover any treatment card to preview, or open its dedicated page for steps, FAQs &amp; direct booking.
                        </p>
                    </motion.div>

                    {/* Staggered Nova-style 3-column grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-start">
                        {WABLE_SERVICES.map((service, idx) => (
                            <motion.div
                                key={service.slug}
                                initial={{ opacity: 0, y: 26 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.12 }}
                                transition={{ duration: 0.6, delay: (idx % 3) * 0.08, ease: WABLE_EASE }}
                                className={service.offsetTop ? 'lg:mt-10' : ''}
                            >
                                <NovaTreatmentCard service={service} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Palamós Gold-Edged Wave Divider → Deep Obsidian-Sage Showcase */}
            <GoldWaveDivider topColor="#DCE2DE" bottomColor="#151E1A" />

            {/* ==============================================================
                5. DEEP OBSIDIAN-SAGE 01/06 CLINIC & TECHNOLOGY SHOWCASE
            ============================================================== */}
            <section id="technology" className="relative bg-[#151E1A] text-[#F5F1E8] py-20 sm:py-28">
                <div className="max-w-[1380px] mx-auto pl-7 pr-5 sm:px-8 lg:px-14">
                    <motion.div
                        {...WABLE_REVEAL}
                        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
                    >
                        <div>
                            <p className="font-mono-clean text-[11px] uppercase tracking-[0.22em] text-[#C19A63] mb-3">
                                Inside The Clinic · {activeTech.num} / 0{WABLE_TECH_ITEMS.length}
                            </p>
                            <h2 className="font-[family-name:var(--font-cormorant)] text-[clamp(2.5rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.03em]">
                                Built for <span className="italic text-[#DFC18F]">calm</span> outcomes.
                            </h2>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                aria-label="Previous highlight"
                                onClick={() =>
                                    setTechIdx((p) => (p - 1 + WABLE_TECH_ITEMS.length) % WABLE_TECH_ITEMS.length)
                                }
                                className="h-11 w-11 rounded-full border border-white/20 hover:border-[#C19A63] flex items-center justify-center transition-colors cursor-pointer"
                            >
                                <ChevronLeft size={16} />
                            </button>
                            <button
                                type="button"
                                aria-label="Next highlight"
                                onClick={() => setTechIdx((p) => (p + 1) % WABLE_TECH_ITEMS.length)}
                                className="h-11 w-11 rounded-full border border-white/20 hover:border-[#C19A63] flex items-center justify-center transition-colors cursor-pointer"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                        {/* Large active photo */}
                        <div className="lg:col-span-7">
                            <div className="relative aspect-[16/11] rounded-[24px] overflow-hidden bg-[#1F2B25] border border-white/10">
                                <AnimatePresence mode="wait">
                                    <motion.img
                                        key={activeTech.image}
                                        src={activeTech.image}
                                        alt={activeTech.title}
                                        initial={{ opacity: 0.25, scale: 1.05 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0.25 }}
                                        transition={{ duration: 0.55, ease: WABLE_EASE }}
                                        className="h-full w-full object-cover"
                                    />
                                </AnimatePresence>
                                <div className="absolute bottom-4 left-4 rounded-full bg-[#151E1A]/80 backdrop-blur-md border border-[#C19A63]/40 px-4 py-1.5 font-mono-clean text-[10px] uppercase tracking-[0.18em] text-[#DFC18F]">
                                    {activeTech.num} · {activeTech.subtitle}
                                </div>
                            </div>
                        </div>

                        {/* Interactive directory list */}
                        <div className="lg:col-span-5 divide-y divide-white/10">
                            {WABLE_TECH_ITEMS.map((item, idx) => {
                                const isActive = idx === techIdx;
                                return (
                                    <button
                                        key={item.num}
                                        type="button"
                                        onClick={() => setTechIdx(idx)}
                                        className="w-full text-left py-4 sm:py-4.5 group cursor-pointer"
                                    >
                                        <div className="flex items-baseline justify-between gap-4">
                                            <div className="flex items-baseline gap-4">
                                                <span
                                                    className={`font-mono-clean text-xs transition-colors ${isActive ? 'text-[#DFC18F]' : 'text-white/40'
                                                        }`}
                                                >
                                                    ({item.num})
                                                </span>
                                                <span
                                                    className={`font-[family-name:var(--font-cormorant)] text-[1.45rem] sm:text-[1.65rem] tracking-[-0.02em] transition-colors ${isActive ? 'text-[#F5F1E8]' : 'text-white/55 group-hover:text-white/85'
                                                        }`}
                                                >
                                                    {item.title}
                                                </span>
                                            </div>
                                            <ArrowUpRight
                                                size={16}
                                                className={`shrink-0 transition-all ${isActive
                                                    ? 'text-[#DFC18F] opacity-100 translate-x-0'
                                                    : 'text-white/30 opacity-0 -translate-x-1 group-hover:opacity-70'
                                                    }`}
                                            />
                                        </div>
                                        {isActive && (
                                            <motion.p
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                className="mt-2 pl-10 text-sm leading-relaxed text-[#E6ECE8]/78"
                                            >
                                                {item.desc}
                                            </motion.p>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            <GoldWaveDivider topColor="#151E1A" bottomColor="#F5F1E8" />

            {/* ==============================================================
                6. DOCTORS SECTION (Crisp Dr. Pallavi HD portrait + Dr. Darshan!)
            ============================================================== */}
            <section id="doctors" className="relative py-20 sm:py-28 bg-[#F5F1E8]">
                <div className="max-w-[1380px] mx-auto pl-7 pr-5 sm:px-8 lg:px-14">
                    <motion.div
                        {...WABLE_REVEAL}
                        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
                    >
                        <div>
                            <p className="font-mono-clean text-[11px] uppercase tracking-[0.22em] text-[#8A5D3B] mb-3">
                                The Specialists
                            </p>
                            <h2 className="font-[family-name:var(--font-cormorant)] text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[0.98] tracking-[-0.03em] text-[#18201C]">
                                Two MDS doctors, <span className="italic text-[#68786F]">one roof.</span>
                            </h2>
                        </div>
                        <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[#55615B]">
                            Whether it is a child&apos;s very first dental visit or complex maxillofacial trauma, your family is cared for directly by the founders.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                        {[WABLE_DOCTORS.darshan, WABLE_DOCTORS.pallavi].map((doc, idx) => (
                            <motion.article
                                key={doc.name}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.16 }}
                                transition={{ duration: 0.65, delay: idx * 0.1, ease: WABLE_EASE }}
                                className="group rounded-[26px] bg-white border border-[#18201C]/[0.08] p-5 sm:p-7 shadow-[0_20px_55px_-30px_rgba(21,30,26,0.22)] flex flex-col sm:flex-row gap-6 items-start"
                            >
                                {/* Refined compact portrait frame — sharp & visible at native resolution! */}
                                <div className="w-[180px] sm:w-[196px] mx-auto sm:mx-0 aspect-[3/3.9] shrink-0 rounded-[20px] bg-[#E6ECE8] overflow-hidden border border-[#18201C]/[0.08] shadow-[0_12px_30px_-18px_rgba(21,30,26,0.28)]">
                                    <img
                                        src={doc.photo}
                                        alt={doc.name}
                                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                                    />
                                </div>

                                <div className="flex flex-col flex-1 min-w-0">
                                    <span className="inline-flex self-start rounded-full bg-[#F1E8DA] border border-[#C19A63]/45 px-3 py-1 font-mono-clean text-[10px] uppercase tracking-[0.14em] text-[#8A5D3B] mb-3">
                                        {doc.creds}
                                    </span>
                                    <p className="font-mono-clean text-[10.5px] uppercase tracking-[0.16em] text-[#68786F]">
                                        {doc.role}
                                    </p>
                                    <h3 className="mt-1 font-[family-name:var(--font-cormorant)] text-[clamp(1.75rem,2.5vw,2.2rem)] font-medium leading-[1.06] text-[#18201C]">
                                        {doc.name}
                                    </h3>
                                    <p className="mt-3 text-[13.5px] sm:text-[14px] leading-[1.6] text-[#55615B] flex-1">
                                        {doc.bio}
                                    </p>
                                    <div className="mt-4 flex flex-wrap gap-1.5">
                                        {doc.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="rounded-full bg-[#E6ECE8] border border-[#C7D3CC] px-2.5 py-1 font-mono-clean text-[9.5px] uppercase tracking-[0.1em] text-[#24312B]"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==============================================================
                7. PARCHMENT "YOUR FIRST VISIT" (01 / 02 / 03)
            ============================================================== */}
            <section className="relative py-20 sm:py-24 bg-[#EFE9DC] border-y border-[#18201C]/[0.08]">
                <div className="max-w-[1380px] mx-auto pl-7 pr-5 sm:px-8 lg:px-14">
                    <motion.div {...WABLE_REVEAL} className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <p className="font-mono-clean text-[11px] uppercase tracking-[0.22em] text-[#8A5D3B] mb-2">
                                Your First Visit
                            </p>
                            <h2 className="font-[family-name:var(--font-cormorant)] text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[1.0] tracking-[-0.03em] text-[#18201C]">
                                Calm, transparent, <span className="italic text-[#8A5D3B]">zero rush.</span>
                            </h2>
                        </div>
                        <Link
                            href="/wable/book"
                            className="inline-flex items-center gap-2 rounded-full bg-[#24312B] hover:bg-[#68786F] text-[#F5F1E8] px-6 py-3 font-mono-clean text-[11px] uppercase tracking-[0.16em] self-start transition-colors touch-manipulation active:scale-[0.98]"
                        >
                            Reserve a Slot <ArrowRight size={14} />
                        </Link>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {WABLE_FIRST_VISIT.map((step) => (
                            <div
                                key={step.num}
                                className="rounded-[22px] bg-[#FCFBF7] border border-[#18201C]/[0.08] p-7 shadow-[0_12px_32px_-24px_rgba(21,30,26,0.2)]"
                            >
                                <span className="font-mono-clean text-xs text-[#8A5D3B]">{step.num}</span>
                                <h3 className="mt-3 font-[family-name:var(--font-cormorant)] text-2xl sm:text-[1.75rem] font-medium text-[#18201C]">
                                    {step.title}
                                </h3>
                                <p className="mt-2.5 text-sm leading-relaxed text-[#55615B]">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==============================================================
                8. VERIFIED REAL GOOGLE MAPS REVIEWS (8 verbatim 5★ voices!)
            ============================================================== */}
            <section id="reviews" className="relative py-20 sm:py-24 bg-[#F5F1E8]">
                <div className="max-w-[1380px] mx-auto pl-7 pr-5 sm:px-8 lg:px-14">
                    <motion.div
                        {...WABLE_REVEAL}
                        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
                    >
                        <div>
                            <p className="font-mono-clean text-[11px] uppercase tracking-[0.22em] text-[#8A5D3B] mb-2">
                                Verified Google Reviews · {WABLE_CLINIC.rating} ★ ({WABLE_CLINIC.reviewCount} Total · 86 Five-Star)
                            </p>
                            <h2 className="font-[family-name:var(--font-cormorant)] text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[1.0] tracking-[-0.03em] text-[#18201C]">
                                Trusted by <span className="italic text-[#68786F]">Baramati</span> families.
                            </h2>
                        </div>
                        <a
                            href={WABLE_CLINIC.mapsHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono-clean text-[11px] uppercase tracking-[0.16em] text-[#24312B] hover:text-[#8A5D3B] underline underline-offset-4 shrink-0"
                        >
                            Read all 92 on Google Maps <ArrowUpRight size={13} />
                        </a>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
                        {WABLE_REVIEWS.map((rev, idx) => {
                            const isLong = rev.quote.length > 220;
                            const isOpen = Boolean(expandedReviews[rev.name]);
                            return (
                                <motion.blockquote
                                    key={rev.name}
                                    initial={{ opacity: 0, y: 18 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.14 }}
                                    transition={{ duration: 0.5, delay: (idx % 4) * 0.05, ease: WABLE_EASE }}
                                    className="rounded-[22px] bg-white border border-[#18201C]/[0.08] p-6 flex flex-col justify-between gap-5 shadow-[0_12px_32px_-26px_rgba(21,30,26,0.22)]"
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2 mb-3">
                                            <div className="flex gap-1">
                                                {Array.from({ length: 5 }).map((_, i) => (
                                                    <Star key={i} size={13} className="fill-[#C19A63] text-[#C19A63]" />
                                                ))}
                                            </div>
                                            <span className="font-mono-clean text-[9.5px] uppercase tracking-[0.12em] text-[#68786F]">
                                                {rev.date}
                                            </span>
                                        </div>
                                        <p
                                            className={`text-[14px] leading-[1.58] text-[#24312B] ${
                                                isLong && !isOpen ? 'line-clamp-5' : ''
                                            }`}
                                        >
                                            &ldquo;{rev.quote}&rdquo;
                                        </p>
                                        {rev.translation && (
                                            <p className="mt-2.5 text-[12px] italic leading-[1.5] text-[#55615B] border-l-2 border-[#C19A63]/55 pl-2.5">
                                                {rev.translation}
                                            </p>
                                        )}
                                        {isLong && (
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setExpandedReviews((prev) => ({
                                                        ...prev,
                                                        [rev.name]: !prev[rev.name],
                                                    }))
                                                }
                                                className="mt-2 font-mono-clean text-[10px] uppercase tracking-[0.14em] text-[#8A5D3B] hover:text-[#24312B] underline underline-offset-4 cursor-pointer"
                                            >
                                                {isOpen ? 'Show less' : 'Read full review'}
                                            </button>
                                        )}
                                    </div>
                                    <footer className="border-t border-[#18201C]/[0.08] pt-3 flex items-center justify-between gap-2 text-[11px] font-mono-clean">
                                        <span className="text-[#18201C] font-medium truncate">{rev.name}</span>
                                        <span className="text-[#68786F] shrink-0">{rev.category}</span>
                                    </footer>
                                </motion.blockquote>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ==============================================================
                9. A NAME ON THE DOOR · SINCE 2024 (Crisp building_clean.jpg!)
            ============================================================== */}
            <section id="location" className="relative py-20 sm:py-28 bg-[#EFE9DC] border-t border-[#18201C]/[0.08]">
                <div className="max-w-[1380px] mx-auto pl-7 pr-5 sm:px-8 lg:px-14">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                        <div className="lg:col-span-6">
                            <ScrollGrowFrame
                                src="/wable/real/building_clean.jpg"
                                alt="Dr. Wable's Dental Clinic building and signboard at Kale Prestige Mall, Baramati"
                                aspectClass="aspect-[16/11]"
                                caption="Kale Prestige Mall (K.P. Mall) · Shop 107, 1st Floor"
                            />
                        </div>

                        <motion.div {...WABLE_REVEAL} className="lg:col-span-6 space-y-5">
                            <p className="font-mono-clean text-[11px] uppercase tracking-[0.22em] text-[#8A5D3B]">
                                A Name on the Door · Since {WABLE_CLINIC.since}
                            </p>
                            <h2 className="font-[family-name:var(--font-cormorant)] text-[clamp(2.4rem,4.8vw,4.1rem)] font-medium leading-[1.0] tracking-[-0.03em] text-[#18201C]">
                                Right opposite{' '}
                                <span className="italic text-[#8A5D3B]">Baramati Bus Stand.</span>
                            </h2>
                            <p className="text-[15px] leading-relaxed text-[#55615B] max-w-lg">
                                {WABLE_CLINIC.addressLine1}, <strong className="text-[#18201C] font-semibold">Samarth Nagar, Baramati – 413102</strong>. Clear lift access for elders, convenient parking, and effortless landmark navigation from Indapur, Phaltan &amp; Daund.
                            </p>

                            <div className="grid sm:grid-cols-2 gap-3 pt-1 text-xs font-mono-clean text-[#24312B]">
                                <div className="flex items-center gap-2 rounded-xl bg-[#FCFBF7] border border-[#18201C]/10 px-4 py-3">
                                    <Clock size={14} className="text-[#8A5D3B] shrink-0" />
                                    <span>Mon–Sun · 10–2:30 &amp; 4–8 PM</span>
                                </div>
                                <div className="flex items-center gap-2 rounded-xl bg-[#FCFBF7] border border-[#18201C]/10 px-4 py-3">
                                    <ShieldCheck size={14} className="text-[#68786F] shrink-0" />
                                    <span>Dual MDS Founders On-Site</span>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-3 pt-3">
                                <a
                                    href={WABLE_CLINIC.mapsHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-full bg-white border border-[#18201C]/15 hover:border-[#68786F] px-6 py-3 font-mono-clean text-[11px] uppercase tracking-[0.14em] text-[#18201C] transition-colors"
                                >
                                    <MapPin size={14} className="text-[#8A5D3B]" /> Open Google Maps
                                </a>
                                <a
                                    href={WABLE_CLINIC.phoneHref}
                                    className="inline-flex items-center gap-2 rounded-full bg-[#24312B] hover:bg-[#68786F] text-[#F5F1E8] px-6 py-3 font-mono-clean text-[11px] uppercase tracking-[0.14em] transition-colors"
                                >
                                    <Phone size={14} /> {WABLE_CLINIC.phoneDisplay}
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </WableShell>
    );
}
