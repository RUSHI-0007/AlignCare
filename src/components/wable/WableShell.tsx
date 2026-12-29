'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Phone,
    MessageCircle,
    Menu,
    X,
    Calendar,
    AlertCircle,
    ArrowUpRight,
    Star,
    Sparkles,
} from 'lucide-react';
import { WABLE_CLINIC, WABLE_EASE, WABLE_SERVICES } from '@/lib/wableData';
import { GoldKintsugiSeam, RollingText } from './WableMotion';
import { WableReceptionist } from './WableReceptionist';

interface WableShellProps {
    children: React.ReactNode;
    heroOverDark?: boolean;
    hideFooterForm?: boolean;
    showKintsugi?: boolean;
}

const NAV_LINKS = [
    { label: 'Treatments', href: '/wable#treatments' },
    { label: 'Clinic', href: '/wable#technology' },
    { label: 'Doctors', href: '/wable#doctors' },
    { label: 'Reviews', href: '/wable#reviews' },
    { label: 'Visit', href: '/wable#location' },
];

/**
 * Shared luxury shell for ALL /wable routes:
 *  - Palamós-inspired frosted editorial navbar (light text on hero, dark ink on ivory!)
 *  - Scroll-drawn molten-gold kintsugi vertical left seam
 *  - Monumental Aventura-style "Book a call" WhatsApp footer
 *  - Crisp mobile 3-pill dock [Book | Urgent | WhatsApp]
 */
export function WableShell({
    children,
    heroOverDark = false,
    hideFooterForm = false,
    showKintsugi = true,
}: WableShellProps) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [chatOpen, setChatOpen] = useState(false);

    // Direct WhatsApp callback state (zero backend needed)
    const [cbDept, setCbDept] = useState('Kids Dental');
    const [cbName, setCbName] = useState('');
    const [cbPhone, setCbPhone] = useState('');
    const [cbMsg, setCbMsg] = useState('');
    const [cbSent, setCbSent] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        if (!menuOpen && !chatOpen) return;
        const shouldLock = menuOpen || (chatOpen && window.innerWidth < 768);
        if (!shouldLock) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setMenuOpen(false);
                setChatOpen(false);
            }
        };
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKey);
        };
    }, [menuOpen, chatOpen]);

    const overDark = heroOverDark && !scrolled;

    const handleCallbackSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!cbName.trim() || !cbPhone.trim()) return;
        const text = encodeURIComponent(
            `Hello Dr. Wable's Dental Clinic,\nI'd like to request a callback regarding: ${cbDept}.\nName: ${cbName.trim()}\nPhone: ${cbPhone.trim()}${
                cbMsg.trim() ? `\nNote: ${cbMsg.trim()}` : ''
            }`
        );
        setCbSent(true);
        window.open(`${WABLE_CLINIC.whatsappHref}?text=${text}`, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className="relative min-h-screen bg-[#F5F1E8] text-[#18201C] overflow-x-clip">
            {/* Scroll-drawn molten-gold kintsugi vertical left seam */}
            {showKintsugi && <GoldKintsugiSeam />}

            {/* Palamós-inspired Navbar */}
            <header
                className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    scrolled
                        ? 'bg-[#F5F1E8]/90 backdrop-blur-xl border-b border-[#18201C]/[0.09] shadow-[0_10px_30px_-24px_rgba(21,30,26,0.35)] py-3'
                        : overDark
                        ? 'bg-gradient-to-b from-[#151E1A]/55 to-transparent py-4 sm:py-5'
                        : 'bg-[#F5F1E8]/85 backdrop-blur-md border-b border-[#18201C]/[0.07] py-3.5'
                }`}
            >
                <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14 flex items-center justify-between gap-4">
                    {/* Left Brand Emblem + Uppercase Wordmark */}
                    <Link
                        href="/wable"
                        className="flex items-center gap-3 shrink-0 group"
                    >
                        <span
                            className={`h-9 w-9 sm:h-10 sm:w-10 rounded-full flex items-center justify-center overflow-hidden border transition-colors ${
                                overDark
                                    ? 'bg-white/95 border-white/40'
                                    : 'bg-white border-[#18201C]/12 shadow-xs'
                            }`}
                        >
                            <img
                                src={WABLE_CLINIC.logo}
                                alt="Dr. Wable's Dental emblem"
                                className="h-7 w-7 sm:h-8 sm:w-8 object-contain"
                            />
                        </span>
                        <div className="flex flex-col leading-none">
                            <span
                                className={`font-[family-name:var(--font-cormorant)] font-semibold uppercase tracking-[0.14em] text-[15px] sm:text-[17px] transition-colors ${
                                    overDark ? 'text-[#F5F1E8]' : 'text-[#18201C]'
                                }`}
                            >
                                Dr. Wable&apos;s
                            </span>
                            <span
                                className={`font-mono-clean uppercase tracking-[0.22em] text-[9px] sm:text-[10px] mt-0.5 transition-colors ${
                                    overDark ? 'text-[#DFC18F]' : 'text-[#68786F]'
                                }`}
                            >
                                Dental · Baramati
                            </span>
                        </div>
                    </Link>

                    {/* Center Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-7">
                        {NAV_LINKS.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`group font-mono-clean text-[11px] uppercase tracking-[0.16em] transition-colors ${
                                    overDark
                                        ? 'text-[#F5F1E8]/85 hover:text-[#DFC18F]'
                                        : 'text-[#3A4640] hover:text-[#18201C]'
                                }`}
                            >
                                <RollingText label={item.label} />
                            </Link>
                        ))}
                    </nav>

                    {/* Right CTA Group */}
                    <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
                        <a
                            href={WABLE_CLINIC.phoneHref}
                            aria-label="Call Dr. Wable's Dental"
                            className={`h-9 w-9 sm:h-10 sm:w-10 rounded-full flex items-center justify-center border transition-all ${
                                overDark
                                    ? 'border-white/25 bg-white/10 text-[#F5F1E8] hover:bg-white/20'
                                    : 'border-[#18201C]/12 bg-white text-[#18201C] hover:border-[#68786F]'
                            }`}
                        >
                            <Phone size={15} />
                        </a>

                        <Link
                            href="/wable/book"
                            className={`group hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-[family-name:var(--font-dm-sans)] text-[13px] font-semibold transition-all duration-300 ${
                                overDark
                                    ? 'bg-[#142F2A]/40 border border-white/70 text-white backdrop-blur-md hover:bg-[#FFFAF0] hover:text-[#151E1A]'
                                    : 'bg-[#24312B] text-[#F5F1E8] hover:bg-[#68786F]'
                            }`}
                        >
                            <MessageCircle size={14} className={overDark ? 'text-[#F0DEBC] group-hover:text-[#2C6E49]' : 'text-[#DFC18F]'} />
                            <RollingText label="Book appointment" />
                        </Link>

                        <button
                            type="button"
                            onClick={() => setMenuOpen(true)}
                            aria-label="Open menu"
                            className={`lg:hidden h-9 w-9 sm:h-10 sm:w-10 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                                overDark
                                    ? 'border-white/25 bg-white/10 text-[#F5F1E8]'
                                    : 'border-[#18201C]/12 bg-white text-[#18201C]'
                            }`}
                        >
                            <Menu size={16} />
                        </button>
                    </div>
                </div>
            </header>

            {/* Slide-out Luxury Mobile Drawer */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[70] bg-[#151E1A]/95 backdrop-blur-xl text-[#F5F1E8] flex flex-col justify-between p-6 sm:p-10"
                    >
                        <div className="flex items-center justify-between">
                            <span className="font-[family-name:var(--font-cormorant)] text-xl uppercase tracking-[0.16em]">
                                Dr. Wable&apos;s Dental
                            </span>
                            <button
                                type="button"
                                onClick={() => setMenuOpen(false)}
                                aria-label="Close menu"
                                className="h-10 w-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 cursor-pointer"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <div className="space-y-4 my-auto py-8">
                            {NAV_LINKS.map((item, idx) => (
                                <motion.div
                                    key={item.href}
                                    initial={{ opacity: 0, y: 18 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.05 * idx, duration: 0.45, ease: WABLE_EASE }}
                                >
                                    <Link
                                        href={item.href}
                                        onClick={() => setMenuOpen(false)}
                                        className="block font-[family-name:var(--font-cormorant)] text-4xl sm:text-5xl font-medium tracking-[-0.02em] hover:text-[#DFC18F] transition-colors"
                                    >
                                        <span className="font-mono-clean text-xs text-[#C19A63] mr-4 align-middle">
                                            0{idx + 1}
                                        </span>
                                        {item.label}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>

                        <div className="space-y-4 border-t border-white/10 pt-6">
                            <Link
                                href="/wable/book"
                                onClick={() => setMenuOpen(false)}
                                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C19A63] text-[#151E1A] py-3.5 font-mono-clean text-xs uppercase tracking-[0.16em] font-semibold"
                            >
                                <Calendar size={14} /> Book Appointment
                            </Link>
                            <div className="flex items-center justify-between text-xs text-[#E6ECE8]/75 font-mono-clean">
                                <span>Mon–Sun · 10–2:30 &amp; 4–8 PM</span>
                                <a href={WABLE_CLINIC.phoneHref} className="underline">
                                    {WABLE_CLINIC.phoneDisplay}
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Page Body */}
            <main className="relative">{children}</main>

            {/* Monumental Obsidian-Sage Footer */}
            <footer className="relative bg-[#151E1A] text-[#F5F1E8] pt-16 sm:pt-24 pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:pb-12 overflow-hidden">
                <div className="max-w-[1380px] mx-auto pl-7 pr-5 sm:px-8 lg:px-14">
                    {!hideFooterForm && (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-16 border-b border-white/10">
                            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                                <div>
                                    <p className="font-mono-clean text-[11px] uppercase tracking-[0.22em] text-[#C19A63] mb-4">
                                        Direct Concierge
                                    </p>
                                    <h2 className="font-[family-name:var(--font-cormorant)] text-[clamp(2.8rem,5.8vw,4.9rem)] leading-[0.95] tracking-[-0.03em] font-medium">
                                        Book a <span className="italic text-[#DFC18F]">call</span>
                                    </h2>
                                    <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#E6ECE8]/75 max-w-md">
                                        Have a question about your child&apos;s milk teeth, wisdom tooth surgery, or an urgent swelling? Message our clinic desk directly on WhatsApp.
                                    </p>
                                </div>
                                <div className="inline-flex items-center gap-2.5 text-xs font-mono-clean text-[#E6ECE8]/80">
                                    <Star size={14} className="fill-[#C19A63] text-[#C19A63]" />
                                    <span>
                                        {WABLE_CLINIC.rating} Google Rating · {WABLE_CLINIC.reviewCount} Verified Reviews
                                    </span>
                                </div>
                            </div>

                            <form
                                onSubmit={handleCallbackSubmit}
                                className="lg:col-span-7 rounded-[26px] bg-[#1E2924] border border-white/10 p-6 sm:p-8 space-y-5"
                            >
                                <div className="flex flex-wrap gap-2">
                                    {['Kids Dental', 'Wisdom Tooth', 'Jaw Surgery', 'Implants', 'Urgent Pain'].map((dept) => (
                                        <button
                                            key={dept}
                                            type="button"
                                            onClick={() => setCbDept(dept)}
                                            className={`px-3.5 py-1.5 rounded-full font-mono-clean text-[11px] uppercase tracking-[0.1em] border transition-colors cursor-pointer ${
                                                cbDept === dept
                                                    ? 'bg-[#68786F] border-[#8FA196] text-white'
                                                    : 'bg-transparent border-white/15 text-[#E6ECE8]/70 hover:border-white/35'
                                            }`}
                                        >
                                            {dept}
                                        </button>
                                    ))}
                                </div>

                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="wable-cb-name" className="block font-mono-clean text-[10px] uppercase tracking-[0.16em] text-[#C19A63] mb-1.5">
                                            Your Name *
                                        </label>
                                        <input
                                            id="wable-cb-name"
                                            name="name"
                                            type="text"
                                            required
                                            autoComplete="name"
                                            value={cbName}
                                            onChange={(e) => setCbName(e.target.value)}
                                            placeholder="e.g. Sneha Patil"
                                            className="w-full rounded-xl bg-[#151E1A] border border-white/15 px-4 py-3 text-[16px] sm:text-sm text-[#F5F1E8] placeholder:text-[#E6ECE8]/35 focus:outline-none focus:border-[#C19A63]"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="wable-cb-phone" className="block font-mono-clean text-[10px] uppercase tracking-[0.16em] text-[#C19A63] mb-1.5">
                                            Phone Number *
                                        </label>
                                        <input
                                            id="wable-cb-phone"
                                            name="phone"
                                            type="tel"
                                            required
                                            autoComplete="tel"
                                            value={cbPhone}
                                            onChange={(e) => setCbPhone(e.target.value)}
                                            placeholder="10-digit mobile number"
                                            className="w-full rounded-xl bg-[#151E1A] border border-white/15 px-4 py-3 text-[16px] sm:text-sm text-[#F5F1E8] placeholder:text-[#E6ECE8]/35 focus:outline-none focus:border-[#C19A63]"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="wable-cb-note" className="block font-mono-clean text-[10px] uppercase tracking-[0.16em] text-[#C19A63] mb-1.5">
                                        Quick Note (Optional)
                                    </label>
                                    <textarea
                                        id="wable-cb-note"
                                        name="note"
                                        rows={2}
                                        value={cbMsg}
                                        onChange={(e) => setCbMsg(e.target.value)}
                                        placeholder="Preferred morning/evening time or symptom..."
                                        className="w-full rounded-xl bg-[#151E1A] border border-white/15 px-4 py-3 text-[16px] sm:text-sm text-[#F5F1E8] placeholder:text-[#E6ECE8]/35 focus:outline-none focus:border-[#C19A63] resize-none"
                                    />
                                </div>

                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                                    <button
                                        type="submit"
                                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C19A63] hover:bg-[#DFC18F] text-[#151E1A] px-7 py-3.5 font-mono-clean text-[11px] uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer"
                                    >
                                        <MessageCircle size={15} /> Send via WhatsApp
                                    </button>
                                    {cbSent && (
                                        <span className="text-xs font-mono-clean text-[#98C1A8]">
                                            Opening WhatsApp chat with Dr. Wable&apos;s desk…
                                        </span>
                                    )}
                                </div>
                            </form>
                        </div>
                    )}

                    {/* Lower Footer Directory */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-12 border-b border-white/10 text-sm">
                        <div className="md:col-span-5 space-y-3">
                            <p className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl font-medium tracking-[-0.02em]">
                                Dr. Wable&apos;s <span className="italic text-[#DFC18F]">Dental.</span>
                            </p>
                            <p className="text-[#E6ECE8]/70 leading-relaxed max-w-sm">
                                {WABLE_CLINIC.addressLine1}
                                <br />
                                {WABLE_CLINIC.addressLine2}
                            </p>
                            <div className="pt-2 flex flex-wrap gap-3 font-mono-clean text-xs text-[#DFC18F]">
                                <a href={WABLE_CLINIC.phoneHref} className="hover:underline">
                                    {WABLE_CLINIC.phoneDisplay}
                                </a>
                                <span className="text-white/25">·</span>
                                <a href={`mailto:${WABLE_CLINIC.email}`} className="hover:underline">
                                    {WABLE_CLINIC.email}
                                </a>
                            </div>
                        </div>

                        <div className="md:col-span-4">
                            <p className="font-mono-clean text-[11px] uppercase tracking-[0.18em] text-[#C19A63] mb-4">
                                Specialities
                            </p>
                            <ul className="space-y-2.5 text-[#E6ECE8]/75">
                                {WABLE_SERVICES.map((s) => (
                                    <li key={s.slug}>
                                        <Link
                                            href={`/wable/service/${s.slug}`}
                                            className="inline-flex items-center gap-1.5 hover:text-[#DFC18F] transition-colors"
                                        >
                                            <span>{s.titleLead} {s.titleItalic}</span>
                                            <ArrowUpRight size={13} className="opacity-50" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="md:col-span-3 space-y-3">
                            <p className="font-mono-clean text-[11px] uppercase tracking-[0.18em] text-[#C19A63] mb-4">
                                Hours &amp; Registry
                            </p>
                            <p className="text-[#E6ECE8]/80 font-mono-clean text-xs leading-relaxed">
                                Monday – Sunday
                                <br />
                                10:00 AM – 2:30 PM
                                <br />
                                4:00 PM – 8:00 PM
                            </p>
                            <div className="pt-2 text-xs text-[#E6ECE8]/55 space-y-1">
                                <p>Dr. Darshan S. Wable · A-42038</p>
                                <p>Dr. Pallavi D. Wable · A-42039</p>
                            </div>
                        </div>
                    </div>

                    <div className="pt-7 md:pr-64 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono-clean uppercase tracking-[0.14em] text-[#E6ECE8]/50">
                        <span>© {new Date().getFullYear()} {WABLE_CLINIC.fullName}</span>
                        <span>Since {WABLE_CLINIC.since} · Baramati, Maharashtra</span>
                    </div>
                </div>
            </footer>

            {/* Bespoke Luxury AI Receptionist (sage + gold + ivory — zero old blue!) */}
            <WableReceptionist
                open={chatOpen}
                onOpen={() => setChatOpen(true)}
                onClose={() => setChatOpen(false)}
            />

            {/* Palamós-inspired Mobile 4-Pill Dock [Book | AI Chat | Urgent | WA] */}
            {!chatOpen && (
                <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] inset-x-3 z-40 md:hidden flex justify-center pointer-events-none">
                    <div className="pointer-events-auto grid grid-cols-4 w-full max-w-[366px] rounded-full bg-[#151E1A]/95 backdrop-blur-xl border border-[#C19A63]/35 shadow-[0_18px_40px_rgba(0,0,0,0.45)] p-1.5 gap-1">
                        <Link
                            href="/wable/book"
                            className="flex items-center justify-center gap-1 rounded-full bg-[#C19A63] text-[#151E1A] min-h-[42px] py-2 text-[10.5px] font-mono-clean uppercase tracking-[0.04em] font-semibold touch-manipulation active:scale-[0.97]"
                        >
                            <Calendar size={12} /> Book
                        </Link>
                        <button
                            type="button"
                            onClick={() => setChatOpen(true)}
                            className="flex items-center justify-center gap-1 rounded-full bg-[#24312B] text-[#DFC18F] min-h-[42px] py-2 text-[10.5px] font-mono-clean uppercase tracking-[0.04em] cursor-pointer touch-manipulation active:scale-[0.97]"
                        >
                            <Sparkles size={12} /> AI Chat
                        </button>
                        <a
                            href={WABLE_CLINIC.phoneHref}
                            className="flex items-center justify-center gap-1 rounded-full text-[#F5F1E8] hover:bg-white/10 min-h-[42px] py-2 text-[10.5px] font-mono-clean uppercase tracking-[0.04em] touch-manipulation active:scale-[0.97]"
                        >
                            <AlertCircle size={12} className="text-[#DFC18F]" /> Urgent
                        </a>
                        <a
                            href={WABLE_CLINIC.whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-1 rounded-full text-[#F5F1E8] hover:bg-white/10 min-h-[42px] py-2 text-[10.5px] font-mono-clean uppercase tracking-[0.04em] touch-manipulation active:scale-[0.97]"
                        >
                            <MessageCircle size={12} className="text-[#95C4A9]" /> WA
                        </a>
                    </div>
                </div>
            )}
        </div>
    );
}
