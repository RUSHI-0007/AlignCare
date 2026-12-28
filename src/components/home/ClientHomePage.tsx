'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { FeatureSteps } from '@/components/ui/feature-section';
import TestimonialMarquee from '@/components/ui/TestimonialMarquee';
import AutomationShowcase from '@/components/ui/AutomationShowcase';
import { useDemoStore } from '@/store/useDemoStore';
import { CLINIC_DEMOS, type ClinicDemoId } from '@/lib/clinicDemos';
import { MapPin, Clock, ShieldCheck, ChevronDown, CheckCircle2, Mail, Phone } from 'lucide-react';

const HeroCanvas = dynamic(() => import('@/components/3d/HeroCanvas'), { ssr: false });

export default function ClientHomePage({ initialDemoId }: { initialDemoId?: ClinicDemoId } = {}) {
    const storeDemoId = useDemoStore((s) => s.demoId);
    const setDemoId = useDemoStore((s) => s.setDemoId);
    useEffect(() => {
        if (initialDemoId) setDemoId(initialDemoId);
    }, [initialDemoId, setDemoId]);
    const activeId = initialDemoId || storeDemoId;
    const demo = CLINIC_DEMOS[activeId];
    const homeBase = demo.id === 'wable' ? '/wable' : `/?demo=${demo.id}`;
    const bookingHref = demo.id === 'wable' ? '/booking?demo=wable' : `/booking?demo=${demo.id}`;
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    return (
        <>
            <HeroCanvas />

            {/* ─── TRUST BAR ─────────────────────────────────────────────── */}
            <section className="py-12 px-5 border-b border-[#E2E8F0] bg-[#FAF7F2]">
                <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
                    {demo.stats.map((stat) => (
                        <div key={stat.label} className="flex flex-col items-center gap-1">
                            <span
                                className="font-bold text-[#2D5BE3]"
                                style={{ fontSize: 'clamp(1.65rem, 3.8vw, 2.35rem)' }}
                            >
                                {stat.num}
                            </span>
                            <span className="text-xs sm:text-sm text-[#475569] font-medium">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            {/* ─── SPECIALIZED TREATMENTS (#services) ────────────────────── */}
            <FeatureSteps
                features={demo.services}
                eyebrow={demo.servicesSectionEyebrow}
                title={demo.servicesSectionTitle}
                demoId={demo.id}
                autoPlayInterval={5500}
            />

            {/* ─── AUTOMATION & AI SHOWCASE (#automation) ────────────────── */}
            <AutomationShowcase />

            {/* ─── HOW IT WORKS ──────────────────────────────────────────── */}
            <section className="py-20 px-5 bg-[#F0F4FF]">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-14">
                        <p className="text-xs font-semibold tracking-widest uppercase mb-3 text-[#475569]">
                            The Process
                        </p>
                        <h2
                            className="font-bold text-[#0F1E3C]"
                            style={{ fontSize: 'clamp(1.9rem, 4vw, 2.85rem)', letterSpacing: '-0.025em' }}
                        >
                            Simple for Patients,{' '}
                            <span className="text-[#2D5BE3]">Effortless for Staff</span>
                        </h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {demo.processSteps.map((step) => (
                            <div
                                key={step.num}
                                className="rounded-3xl bg-white border border-[#E2E8F0] p-7 shadow-xs"
                            >
                                <div
                                    className="font-serif-accent leading-none select-none mb-3 text-[#2D5BE3]"
                                    style={{ fontSize: '3.2rem', opacity: 0.45 }}
                                >
                                    {step.num}
                                </div>
                                <h3 className="font-bold mb-2 text-[#0F1E3C] text-lg">
                                    {step.title}
                                </h3>
                                <p className="leading-relaxed text-sm text-[#475569]">
                                    {step.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── DOCTOR / CLINIC INFO (#clinic) ────────────────────────── */}
            <section id="clinic" className="py-24 px-5 bg-[#FAF7F2] scroll-mt-20">
                <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-8 items-stretch">
                    {/* Doctor Card */}
                    <div className="lg:col-span-3 rounded-3xl bg-white border border-[#E2E8F0] p-7 sm:p-9 shadow-xs flex flex-col justify-between">
                        <div>
                            <p className="text-xs font-semibold tracking-widest uppercase text-[#0D9488] mb-3">
                                {demo.doctor.eyebrow}
                            </p>
                            <div className="flex items-center gap-4 mb-5">
                                {demo.doctor.photo ? (
                                    <img
                                        src={demo.doctor.photo}
                                        alt={demo.doctor.name}
                                        className="h-20 w-20 rounded-2xl object-cover object-top border-2 border-[#0088CE] shrink-0"
                                    />
                                ) : (
                                    <div className="h-16 w-16 rounded-2xl bg-[#0F1E3C] text-white flex items-center justify-center font-bold text-xl shrink-0">
                                        {demo.doctor.initials}
                                    </div>
                                )}
                                <div>
                                    <h2 className="font-bold text-xl sm:text-2xl text-[#0F1E3C]">
                                        {demo.doctor.name}
                                    </h2>
                                    <p className="text-sm font-medium text-[#2D5BE3]">
                                        {demo.doctor.title}
                                    </p>
                                </div>
                            </div>
                            <p className="text-xs font-semibold uppercase tracking-wide text-[#475569] mb-4">
                                {demo.doctor.credentials}
                            </p>
                            <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6">
                                {demo.doctor.bio}
                            </p>

                            {demo.secondaryDoctor && (
                                <div className="mb-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 flex items-start gap-4">
                                    {demo.secondaryDoctor.photo ? (
                                        <img
                                            src={demo.secondaryDoctor.photo}
                                            alt={demo.secondaryDoctor.name}
                                            className="h-16 w-16 rounded-xl object-cover object-top border-2 border-[#F59E0B] shrink-0"
                                        />
                                    ) : (
                                        <div className="h-14 w-14 rounded-xl bg-[#0B2E5C] text-white flex items-center justify-center font-bold text-base shrink-0">
                                            {demo.secondaryDoctor.initials}
                                        </div>
                                    )}
                                    <div>
                                        <h3 className="font-bold text-base text-[#0F1E3C]">{demo.secondaryDoctor.name}</h3>
                                        <p className="text-xs font-semibold text-[#0088CE]">{demo.secondaryDoctor.title}</p>
                                        <p className="text-xs text-[#475569] mt-1 leading-relaxed">{demo.secondaryDoctor.bio}</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        <ul className="space-y-2.5 border-t border-[#E2E8F0] pt-5">
                            {demo.doctor.highlights.map((h) => (
                                <li key={h} className="flex items-start gap-2.5 text-sm text-[#0F1E3C]">
                                    <CheckCircle2 size={17} className="text-[#0D9488] shrink-0 mt-0.5" />
                                    <span>{h}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Location, Hours & Fees Card */}
                    <div className="lg:col-span-2 rounded-3xl bg-[#0F1E3C] text-white p-7 sm:p-9 flex flex-col justify-between gap-6">
                        <div className="space-y-5">
                            <h3 className="font-bold text-xl text-white">Clinic Details &amp; Hours</h3>

                            <div className="flex items-start gap-3">
                                <MapPin size={18} className="text-[#5EEAD4] shrink-0 mt-0.5" />
                                <div className="text-sm">
                                    <p className="font-semibold text-white">{demo.clinicInfo.city}</p>
                                    <p className="text-[#CBD5E1]">{demo.clinicInfo.address}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Clock size={18} className="text-[#5EEAD4] shrink-0 mt-0.5" />
                                <div className="text-sm text-[#CBD5E1] space-y-0.5">
                                    <p className="font-semibold text-white">{demo.clinicInfo.daysOpen}</p>
                                    <p>Morning: {demo.clinicInfo.hoursMorning}</p>
                                    <p>Evening: {demo.clinicInfo.hoursEvening}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <ShieldCheck size={18} className="text-[#5EEAD4] shrink-0 mt-0.5" />
                                <div className="text-sm text-[#CBD5E1] space-y-0.5">
                                    <p className="font-semibold text-white">Fees &amp; Insurance</p>
                                    <p>{demo.clinicInfo.insuranceNote}</p>
                                </div>
                            </div>
                        </div>

                        <Link
                            href={`/booking?demo=${demo.id}`}
                            className="inline-flex items-center justify-center rounded-full bg-[#2D5BE3] hover:bg-[#1E40AF] text-white font-bold text-sm px-6 py-3.5 transition-colors"
                        >
                            Check Available Slots →
                        </Link>
                    </div>
                </div>
            </section>

            {/* ─── SAMPLE REVIEWS MARQUEE ────────────────────────────────── */}
            <TestimonialMarquee />

            {/* ─── HOME VISIT / AUTOMATION HIGHLIGHT (#home-visit) ───────── */}
            <section id="home-visit" className="py-24 px-5 scroll-mt-20" style={{ backgroundColor: '#F0F4FF' }}>
                <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
                    <div className="flex-1">
                        <p className="text-xs font-semibold tracking-widest uppercase mb-3 text-[#0D9488]">
                            {demo.homeVisit.eyebrow}
                        </p>
                        <h2
                            className="font-bold mb-5 text-[#0F1E3C]"
                            style={{ fontSize: 'clamp(1.9rem, 4vw, 2.85rem)', letterSpacing: '-0.025em' }}
                        >
                            {demo.homeVisit.titleLine1}
                            <span
                                className="block font-serif-accent text-[#2D5BE3]"
                                style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.1rem)' }}
                            >
                                {demo.homeVisit.titleAccent}
                            </span>
                        </h2>
                        <p className="leading-relaxed mb-7 max-w-md text-[#475569] text-sm sm:text-base">
                            {demo.homeVisit.description}
                        </p>
                        <Link
                            href={demo.id === 'dental' || demo.id === 'wable' ? bookingHref : `/booking?demo=${demo.id}&type=home`}
                            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm sm:text-base text-white whitespace-nowrap transition-all shadow-lg hover:opacity-95"
                            style={{ backgroundColor: '#0D9488' }}
                        >
                            {demo.homeVisit.ctaLabel} →
                        </Link>
                    </div>

                    <div className="flex-1 w-full flex flex-col gap-3">
                        {demo.homeVisit.points.map((point) => (
                            <div
                                key={point}
                                className="flex items-center gap-3 bg-white rounded-2xl px-5 py-4 border border-[#E2E8F0] shadow-xs"
                            >
                                <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 bg-[#CCFBF1] text-[#0D9488]">
                                    <CheckCircle2 size={14} />
                                </div>
                                <p className="text-sm text-[#0F1E3C]">{point}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── FAQ (#faq) ────────────────────────────────────────────── */}
            <section id="faq" className="py-24 px-5 bg-[#FAF7F2] scroll-mt-20">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-12">
                        <p className="text-xs font-semibold tracking-widest uppercase mb-3 text-[#475569]">
                            Common Questions
                        </p>
                        <h2
                            className="font-bold text-[#0F1E3C]"
                            style={{ fontSize: 'clamp(1.85rem, 3.8vw, 2.6rem)', letterSpacing: '-0.025em' }}
                        >
                            Frequently Asked Questions
                        </h2>
                    </div>

                    <div className="space-y-3">
                        {demo.faqs.map((item, idx) => {
                            const isOpen = openFaq === idx;
                            return (
                                <div
                                    key={item.q}
                                    className="rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden"
                                >
                                    <button
                                        type="button"
                                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                                        className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left font-semibold text-sm sm:text-base text-[#0F1E3C] cursor-pointer"
                                        aria-expanded={isOpen}
                                    >
                                        <span>{item.q}</span>
                                        <ChevronDown
                                            size={18}
                                            className={`shrink-0 text-[#2D5BE3] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                                        />
                                    </button>
                                    {isOpen && (
                                        <div className="px-6 pb-5 text-sm text-[#475569] leading-relaxed border-t border-[#F1F5F9] pt-3">
                                            {item.a}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ─── FINAL CTA ─────────────────────────────────────────────── */}
            <section className="py-20 px-5" style={{ backgroundColor: '#0D9488' }}>
                <div className="max-w-3xl mx-auto text-center">
                    <h2
                        className="font-bold text-white mb-4"
                        style={{ fontSize: 'clamp(1.9rem, 4vw, 2.75rem)', letterSpacing: '-0.025em' }}
                    >
                        {demo.ctaTitle}
                    </h2>
                    <p className="mb-8 text-base sm:text-lg text-white/90">
                        {demo.ctaSubtitle}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                        <Link
                            href={`/booking?demo=${demo.id}`}
                            className="inline-flex items-center justify-center gap-2 bg-white font-bold px-8 py-4 rounded-full text-sm sm:text-base shadow-xl whitespace-nowrap transition-transform hover:scale-[1.02] text-[#0F766E]"
                        >
                            {demo.ctaButton} →
                        </Link>
                        <button
                            type="button"
                            onClick={() => window.dispatchEvent(new CustomEvent('open-clinic-chatbot', { detail: { startBooking: true } }))}
                            className="inline-flex items-center justify-center gap-2 bg-[#0F1E3C] font-bold px-8 py-4 rounded-full text-sm sm:text-base text-white whitespace-nowrap transition-transform hover:scale-[1.02] cursor-pointer"
                        >
                            Try AI Receptionist
                        </button>
                    </div>
                </div>
            </section>

            {/* ─── FOOTER ────────────────────────────────────────────────── */}
            <footer className="py-16 px-5" style={{ backgroundColor: '#0F1E3C' }}>
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start gap-10">
                    <div>
                        <p className="font-bold mb-2 text-2xl">
                            <span className="text-white">{demo.wordmark.first}</span>
                            <span className="text-[#60A5FA]">{demo.wordmark.second}</span>
                            <span className="text-[#2DD4BF]">{demo.wordmark.dot}</span>
                        </p>
                        <p className="text-sm mb-1 text-[#CBD5E1]">{demo.tagline}</p>
                        <p className="text-xs text-[#94A3B8]">
                            {demo.isCustomBrand
                                ? 'Custom website preview prepared for Dr. Wable’s Dental Clinic, Baramati.'
                                : 'Interactive Demo Preview — branded with your real details on launch.'}
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-10 sm:gap-14">
                        <div>
                            <p className="font-semibold text-white text-sm mb-3">Quick Links</p>
                            <div className="flex flex-col gap-2 text-sm text-[#CBD5E1]">
                                <Link href={`${homeBase}#services`} className="hover:text-[#5EEAD4] transition-colors">Services</Link>
                                <Link href={`${homeBase}#automation`} className="hover:text-[#5EEAD4] transition-colors">Automation Flow</Link>
                                <Link href={`${homeBase}#clinic`} className="hover:text-[#5EEAD4] transition-colors">Clinic &amp; Hours</Link>
                                <Link href={bookingHref} className="hover:text-[#5EEAD4] transition-colors">Book Appointment</Link>
                            </div>
                        </div>

                        <div>
                            <p className="font-semibold text-white text-sm mb-3">Contact</p>
                            <div className="flex flex-col gap-2 text-sm text-[#CBD5E1]">
                                <a
                                    href={`mailto:${demo.clinicInfo.email}`}
                                    className="inline-flex items-center gap-2 hover:text-[#5EEAD4] transition-colors"
                                >
                                    <Mail size={14} /> {demo.clinicInfo.email}
                                </a>
                                {demo.clinicInfo.phoneHref ? (
                                    <a
                                        href={`tel:${demo.clinicInfo.phoneHref}`}
                                        className="inline-flex items-center gap-2 font-mono-clean hover:text-[#5EEAD4] transition-colors"
                                    >
                                        <Phone size={14} /> {demo.clinicInfo.phoneDisplay}
                                    </a>
                                ) : (
                                    <span className="inline-flex items-center gap-2 text-[#94A3B8]">
                                        <Phone size={14} /> {demo.clinicInfo.phoneDisplay}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div
                    className="max-w-6xl mx-auto mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-[#94A3B8]"
                    style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
                >
                    <p>© 2026 {demo.fullName} (Demo Preview). All rights reserved.</p>
                    <p>Medical disclaimer: demo content only — not clinical advice or a live booking.</p>
                </div>
            </footer>
        </>
    );
}
