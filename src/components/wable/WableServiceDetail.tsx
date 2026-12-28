'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowLeft,
    ArrowRight,
    Check,
    Clock,
    Plus,
    Minus,
    Phone,
    ShieldCheck,
} from 'lucide-react';
import {
    WABLE_CLINIC,
    WABLE_DOCTORS,
    WABLE_EASE,
    WABLE_SERVICES,
    WableService,
} from '@/lib/wableData';
import { WableShell } from './WableShell';
import {
    GoldWaveDivider,
    NovaTreatmentCard,
    ScrollGrowFrame,
    SplitScrollHeadline,
    WABLE_REVEAL,
} from './WableMotion';

export function WableServiceDetail({ service }: { service: WableService }) {
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const related = WABLE_SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);
    const leadDoctors =
        service.doctorKey === 'both'
            ? [WABLE_DOCTORS.darshan, WABLE_DOCTORS.pallavi]
            : service.doctorKey === 'pallavi'
            ? [WABLE_DOCTORS.pallavi]
            : [WABLE_DOCTORS.darshan];

    return (
        <WableShell heroOverDark={false} showKintsugi={true}>
            {/* Editorial Service Hero (Aventura-inspired dedicated service architecture) */}
            <section className="pt-28 sm:pt-36 pb-16 sm:pb-20 bg-[#F5F1E8]">
                <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-14">
                    <Link
                        href="/wable#treatments"
                        className="inline-flex items-center gap-2 font-mono-clean text-[11px] uppercase tracking-[0.16em] text-[#68786F] hover:text-[#18201C] mb-8 transition-colors"
                    >
                        <ArrowLeft size={14} /> All Treatments
                    </Link>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
                        <div className="lg:col-span-8">
                            <p className="font-mono-clean text-[11px] uppercase tracking-[0.22em] text-[#8A5D3B] mb-4">
                                ({service.num}) · {service.heroEyebrow}
                            </p>
                            <h1 className="font-[family-name:var(--font-cormorant)] text-[clamp(2.9rem,7vw,5.8rem)] leading-[0.94] tracking-[-0.035em] text-[#18201C] font-medium">
                                {service.titleLead}{' '}
                                <span className="italic font-normal text-[#68786F]">
                                    {service.titleItalic}
                                </span>
                            </h1>
                        </div>

                        <div className="lg:col-span-4 space-y-4">
                            <div className="flex flex-wrap gap-3 text-xs font-mono-clean text-[#24312B]">
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6ECE8] border border-[#C7D3CC] px-3.5 py-1.5">
                                    <Clock size={12} /> {service.duration}
                                </span>
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#18201C]/12 px-3.5 py-1.5">
                                    <ShieldCheck size={12} className="text-[#8A5D3B]" /> {service.tag}
                                </span>
                            </div>
                            <div className="flex flex-wrap gap-2.5 pt-1">
                                <Link
                                    href={`/wable/book?service=${service.slug}`}
                                    className="inline-flex items-center gap-2 rounded-full bg-[#24312B] hover:bg-[#68786F] text-[#F5F1E8] px-6 py-3 font-mono-clean text-[11px] uppercase tracking-[0.16em] transition-colors"
                                >
                                    Book This Treatment <ArrowRight size={14} />
                                </Link>
                                <a
                                    href={WABLE_CLINIC.phoneHref}
                                    className="inline-flex items-center gap-2 rounded-full border border-[#18201C]/15 bg-white hover:border-[#68786F] px-5 py-3 font-mono-clean text-[11px] uppercase tracking-[0.14em] text-[#18201C] transition-colors"
                                >
                                    <Phone size={13} /> Call
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Aventura Scroll-Growing Hero Photo */}
                    <div className="mt-12 sm:mt-14">
                        <ScrollGrowFrame
                            src={service.image}
                            alt={service.fullTitle}
                            aspectClass="aspect-[16/10] sm:aspect-[16/8.6]"
                            caption={`${service.fullTitle} · ${service.doctor}`}
                            priority={true}
                        />
                    </div>
                </div>
            </section>

            {/* Split Horizontal Scroll Banner */}
            <section className="py-8 sm:py-12 bg-[#EFE9DC] border-y border-[#18201C]/[0.07]">
                <SplitScrollHeadline
                    leftText="Unhurried care,"
                    leftSub={`( ${service.num} )`}
                    rightSub="( BARAMATI )"
                    rightText="proven expertise"
                />
            </section>

            {/* Clinical Overview & Highlights */}
            <section className="py-20 sm:py-24 bg-[#F5F1E8]">
                <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                    <motion.div {...WABLE_REVEAL} className="lg:col-span-6 space-y-6">
                        <p className="font-mono-clean text-[11px] uppercase tracking-[0.2em] text-[#8A5D3B]">
                            What To Expect
                        </p>
                        <h2 className="font-[family-name:var(--font-cormorant)] text-[clamp(2rem,4vw,3.3rem)] leading-[1.04] tracking-[-0.03em] text-[#18201C]">
                            {service.fullTitle}
                        </h2>
                        <p className="text-[15.5px] sm:text-[16.5px] leading-[1.68] text-[#45514B]">
                            {service.overview}
                        </p>

                        <ul className="space-y-3 pt-2">
                            {service.details.map((item) => (
                                <li key={item} className="flex items-start gap-3 text-[14.5px] text-[#24312B]">
                                    <span className="mt-0.5 h-5 w-5 rounded-full bg-[#68786F] text-white flex items-center justify-center shrink-0">
                                        <Check size={12} />
                                    </span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {service.benefits.map((b, idx) => (
                            <motion.div
                                key={b.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.55, delay: idx * 0.07, ease: WABLE_EASE }}
                                className="rounded-[22px] bg-white border border-[#18201C]/[0.08] p-6 shadow-[0_12px_30px_-24px_rgba(21,30,26,0.2)]"
                            >
                                <span className="font-mono-clean text-[11px] text-[#8A5D3B]">
                                    0{idx + 1}
                                </span>
                                <h3 className="mt-2 font-[family-name:var(--font-cormorant)] text-2xl font-medium text-[#18201C]">
                                    {b.title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-[#55615B]">{b.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gold Wave → Deep Obsidian-Sage 4-Step Clinical Protocol */}
            <GoldWaveDivider topColor="#F5F1E8" bottomColor="#151E1A" />
            <section className="py-20 sm:py-28 bg-[#151E1A] text-[#F5F1E8]">
                <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-14">
                    <motion.div {...WABLE_REVEAL} className="mb-14 max-w-2xl">
                        <p className="font-mono-clean text-[11px] uppercase tracking-[0.22em] text-[#C19A63] mb-3">
                            Step-by-Step Care
                        </p>
                        <h2 className="font-[family-name:var(--font-cormorant)] text-[clamp(2.3rem,4.6vw,3.9rem)] leading-[1.0] tracking-[-0.03em]">
                            How your <span className="italic text-[#DFC18F]">visit unfolds.</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                        {service.process.map((p, idx) => (
                            <motion.div
                                key={p.step}
                                initial={{ opacity: 0, y: 22 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.55, delay: idx * 0.08, ease: WABLE_EASE }}
                                className="rounded-[22px] bg-[#1E2924] border border-white/10 p-6 flex flex-col justify-between gap-5"
                            >
                                <span className="font-mono-clean text-xs text-[#DFC18F]">{p.step}</span>
                                <div>
                                    <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-medium text-[#F5F1E8]">
                                        {p.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-[#E6ECE8]/75">
                                        {p.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Secondary scroll-growing suite photo */}
                    <div className="mt-14">
                        <ScrollGrowFrame
                            src={service.galleryImage}
                            alt={`${service.fullTitle} room at Dr. Wable's Dental`}
                            aspectClass="aspect-[16/9]"
                            caption="Shop 107 · Kale Prestige Mall, Baramati"
                        />
                    </div>
                </div>
            </section>
            <GoldWaveDivider topColor="#151E1A" bottomColor="#F5F1E8" />

            {/* Specialist(s) + FAQs */}
            <section className="py-20 sm:py-24 bg-[#F5F1E8]">
                <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-5 space-y-5">
                        <p className="font-mono-clean text-[11px] uppercase tracking-[0.2em] text-[#8A5D3B]">
                            Your Lead Specialist{leadDoctors.length > 1 ? 's' : ''}
                        </p>
                        {leadDoctors.map((doc) => (
                            <div
                                key={doc.name}
                                className="rounded-[22px] bg-white border border-[#18201C]/[0.08] overflow-hidden flex items-center gap-4 p-3.5 shadow-[0_12px_30px_-24px_rgba(21,30,26,0.2)]"
                            >
                                <img
                                    src={doc.photo}
                                    alt={doc.name}
                                    className="h-24 w-24 rounded-[16px] object-cover object-top shrink-0 bg-[#E6ECE8]"
                                />
                                <div>
                                    <p className="font-[family-name:var(--font-cormorant)] text-2xl font-medium text-[#18201C] leading-tight">
                                        {doc.name}
                                    </p>
                                    <p className="text-xs text-[#68786F] mt-0.5">{doc.role}</p>
                                    <p className="font-mono-clean text-[10px] text-[#8A5D3B] mt-1.5 uppercase tracking-[0.12em]">
                                        {doc.creds}
                                    </p>
                                </div>
                            </div>
                        ))}
                        <Link
                            href={`/wable/book?service=${service.slug}`}
                            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#24312B] hover:bg-[#68786F] text-[#F5F1E8] px-6 py-3.5 font-mono-clean text-[11px] uppercase tracking-[0.16em] transition-colors"
                        >
                            Book {service.titleLead} Consultation <ArrowRight size={14} />
                        </Link>
                    </div>

                    <div className="lg:col-span-7">
                        <p className="font-mono-clean text-[11px] uppercase tracking-[0.2em] text-[#8A5D3B] mb-3">
                            Common Questions
                        </p>
                        <div className="divide-y divide-[#18201C]/12 border-y border-[#18201C]/12">
                            {service.faqs.map((faq, idx) => {
                                const isOpen = openFaq === idx;
                                return (
                                    <div key={faq.q} className="py-5">
                                        <button
                                            type="button"
                                            onClick={() => setOpenFaq(isOpen ? null : idx)}
                                            className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                                        >
                                            <span className="font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl font-medium text-[#18201C]">
                                                {faq.q}
                                            </span>
                                            <span className="h-8 w-8 rounded-full border border-[#18201C]/15 flex items-center justify-center shrink-0 text-[#68786F]">
                                                {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                                            </span>
                                        </button>
                                        <AnimatePresence initial={false}>
                                            {isOpen && (
                                                <motion.div
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: 'auto' }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                    className="overflow-hidden"
                                                >
                                                    <p className="pt-3 pr-10 text-sm sm:text-[15px] leading-relaxed text-[#55615B]">
                                                        {faq.a}
                                                    </p>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Treatments (Nova Hover Flip!) */}
            <section className="py-20 bg-[#DCE2DE] border-t border-[#18201C]/[0.06]">
                <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-14">
                    <div className="flex items-end justify-between gap-4 mb-10">
                        <div>
                            <p className="font-mono-clean text-[11px] uppercase tracking-[0.2em] text-[#8A5D3B] mb-2">
                                Explore More
                            </p>
                            <h2 className="font-[family-name:var(--font-cormorant)] text-[clamp(2rem,4vw,3.3rem)] leading-[1.0] tracking-[-0.03em] text-[#18201C]">
                                Related <span className="italic text-[#54645B]">treatments.</span>
                            </h2>
                        </div>
                        <Link
                            href="/wable#treatments"
                            className="font-mono-clean text-[11px] uppercase tracking-[0.16em] text-[#24312B] underline underline-offset-4"
                        >
                            View all 6
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {related.map((s) => (
                            <NovaTreatmentCard key={s.slug} service={s} />
                        ))}
                    </div>
                </div>
            </section>
        </WableShell>
    );
}
