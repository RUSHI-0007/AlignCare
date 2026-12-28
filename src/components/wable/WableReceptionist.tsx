'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Sparkles,
    X,
    Send,
    MessageCircle,
    CheckCircle2,
    Calendar,
    Phone,
} from 'lucide-react';
import { addDays, format } from 'date-fns';
import {
    WABLE_CLINIC,
    WABLE_EASE,
    WABLE_SERVICES,
} from '@/lib/wableData';

type Role = 'bot' | 'user';
type BookingStage = 'idle' | 'service' | 'date' | 'slot' | 'contact' | 'done';

interface ChatMessage {
    id: string;
    role: Role;
    text: string;
    chips?: string[];
    serviceLink?: { label: string; href: string };
    confirmation?: {
        refId: string;
        service: string;
        dateLabel: string;
        time: string;
        name: string;
        phone: string;
        waUrl: string;
    };
}

const VERIFIED_CHAT_SLOTS = [
    '10:30 AM',
    '11:30 AM',
    '12:30 PM',
    '04:30 PM',
    '05:30 PM',
    '06:30 PM',
];

const INITIAL_CHIPS = [
    'Book appointment',
    'Kids Laughing Gas',
    'Wisdom tooth & jaw',
    'Hours & address',
    'Urgent pain',
];

function makeUpcomingDays() {
    const today = new Date();
    return [1, 2, 3].map((offset) => {
        const d = addDays(today, offset);
        return offset === 1 ? `Tomorrow (${format(d, 'EEE d MMM')})` : format(d, 'EEE d MMM');
    });
}

export function WableReceptionist({
    open,
    onClose,
    onOpen,
}: {
    open: boolean;
    onClose: () => void;
    onOpen: () => void;
}) {
    const [input, setInput] = useState('');
    const [typing, setTyping] = useState(false);
    const [stage, setStage] = useState<BookingStage>('idle');
    const [draft, setDraft] = useState({
        service: '',
        dateLabel: '',
        time: '',
        name: '',
        phone: '',
    });
    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            id: 'welcome',
            role: 'bot',
            text: `Namaste! I'm Dr. Wable's 24/7 AI Receptionist.\n\nI can help book an appointment in seconds, explain Dr. Pallavi's tear-free kids care or Dr. Darshan's surgical treatments, or share our Baramati clinic hours.`,
            chips: INITIAL_CHIPS,
        },
    ]);
    const endRef = useRef<HTMLDivElement>(null);
    const refCounter = useRef(1041);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, typing, open]);

    const pushBot = (msg: Omit<ChatMessage, 'id' | 'role'>) => {
        setTyping(true);
        setTimeout(() => {
            setMessages((prev) => [
                ...prev,
                { id: `b-${Date.now()}-${Math.random()}`, role: 'bot', ...msg },
            ]);
            setTyping(false);
        }, 260);
    };

    const pushUser = (text: string) => {
        setMessages((prev) => [
            ...prev,
            { id: `u-${Date.now()}-${Math.random()}`, role: 'user', text },
        ]);
    };

    const startBooking = () => {
        setStage('service');
        pushBot({
            text: 'Happy to reserve a slot! Which treatment would you like to book?',
            chips: WABLE_SERVICES.map((s) => `${s.titleLead} ${s.titleItalic}`),
        });
    };

    const answerQuestion = (raw: string) => {
        const q = raw.toLowerCase();

        if (/emergenc|urgent|severe|swelling|toothache|broken|bleed|injury/.test(q)) {
            pushBot({
                text: `We keep priority urgent slots open every single day (Mon–Sun, 10:00–14:30 & 16:00–20:00).\n\nFor severe swelling, jaw injury, or a knocked-out child tooth, call ${WABLE_CLINIC.phoneDisplay} immediately or book our next triage chair.`,
                chips: ['Book appointment', 'Hours & address'],
                serviceLink: {
                    label: 'View Urgent Care details →',
                    href: '/wable/service/same-day-emergencies',
                },
            });
            return;
        }

        if (/book|appointment|slot|schedule|reserve|tomorrow|visit/.test(q)) {
            startBooking();
            return;
        }

        if (/kid|child|pallavi|laugh|nitrous|bravery|milk/.test(q)) {
            pushBot({
                text: `Dr. Pallavi D. Wable (MDS Pediatric Dentist · Reg. A-42039) specializes in tear-free dental visits using:\n• Play Corner warm-up before the chair\n• Safe Nitrous Oxide (Laughing Gas) sedation\n• Gentle fillings, pulpectomy & fluoride care\n• Our signature Bravery Certificate for every child`,
                chips: ['Book appointment', 'Hours & address'],
                serviceLink: {
                    label: 'Explore Pediatric Dentistry →',
                    href: '/wable/service/pediatric-dentistry',
                },
            });
            return;
        }

        if (/wisdom|jaw|trauma|fracture|implant|darshan|cyst|tmj|surg/.test(q)) {
            pushBot({
                text: `Dr. Darshan S. Wable (MDS Oral & Maxillofacial Surgeon · Reg. A-42038) has observerships at TATA Cancer Hospital (Mumbai) & GSR Institute (Hyderabad) with 200+ trauma surgeries.\n\nTreatments include impacted wisdom tooth removal, jaw fractures, oral cysts/tumors, TMJ pain & titanium dental implants.`,
                chips: ['Book appointment', 'Kids Laughing Gas'],
                serviceLink: {
                    label: 'Explore Jaw & Trauma Care →',
                    href: '/wable/service/jaw-facial-trauma',
                },
            });
            return;
        }

        if (/hour|time|open|sunday|address|location|where|mall|map|parking|phone|number|cost|fee/.test(q)) {
            pushBot({
                text: `Open All 7 Days (Mon–Sun):\n• Morning: 10:00 AM – 2:30 PM\n• Evening: 4:00 PM – 8:00 PM\n\nLocation:\n${WABLE_CLINIC.addressLine1}\n${WABLE_CLINIC.addressLine2}\n\nPhone / WhatsApp: ${WABLE_CLINIC.phoneDisplay}\nGoogle Rating: ★ ${WABLE_CLINIC.rating} (${WABLE_CLINIC.reviewCount} reviews)`,
                chips: ['Book appointment', 'Kids Laughing Gas'],
            });
            return;
        }

        pushBot({
            text: `I can help book a slot right here, share Dr. Pallavi & Dr. Darshan's treatments, or give you directions to Kale Prestige Mall, Baramati.`,
            chips: INITIAL_CHIPS,
        });
    };

    const handleSend = (raw: string) => {
        const text = raw.trim();
        if (!text) return;
        pushUser(text);
        setInput('');

        if (stage === 'service') {
            setDraft((prev) => ({ ...prev, service: text }));
            setStage('date');
            pushBot({
                text: `Noted — ${text}. Which day suits you best?`,
                chips: makeUpcomingDays(),
            });
            return;
        }

        if (stage === 'date') {
            setDraft((prev) => ({ ...prev, dateLabel: text }));
            setStage('slot');
            pushBot({
                text: `Open clinic slots for ${text}:`,
                chips: VERIFIED_CHAT_SLOTS,
            });
            return;
        }

        if (stage === 'slot') {
            setDraft((prev) => ({ ...prev, time: text }));
            setStage('contact');
            pushBot({
                text: `Holding ${text} (preview). Please reply with your Name and Mobile Number (e.g. "Sneha Patil, 9822001122").`,
            });
            return;
        }

        if (stage === 'contact') {
            const parts = text.split(/[,|\-]/).map((p) => p.trim()).filter(Boolean);
            const name = parts[0] || text;
            const phone = parts[1] || 'Shared on WhatsApp';
            const refId = `WBL-${refCounter.current++}`;
            const svc = draft.service || 'Dental Consultation';
            const dateLabel = draft.dateLabel || 'Tomorrow';
            const time = draft.time || '11:30 AM';

            const waMsg = encodeURIComponent(
                `Hello Dr. Wable's Dental Clinic,\nAppointment Request (${refId}):\n• Treatment: ${svc}\n• Date: ${dateLabel}\n• Slot: ${time}\n• Patient: ${name} (${phone})`
            );
            const waUrl = `${WABLE_CLINIC.whatsappHref}?text=${waMsg}`;

            setDraft({ service: svc, dateLabel, time, name, phone });
            setStage('done');
            pushBot({
                text: `Your appointment request is ready! Tap below to lock this slot instantly on WhatsApp.`,
                confirmation: { refId, service: svc, dateLabel, time, name, phone, waUrl },
                chips: ['Book another slot', 'Hours & address'],
            });
            return;
        }

        if (stage === 'done' && /another|book/i.test(text)) {
            startBooking();
            return;
        }

        answerQuestion(text);
    };

    return (
        <>
            {/* Desktop Floating Launcher (Obsidian-Sage + Brushed Gold — zero old blue!) */}
            {!open && (
                <div className="hidden md:flex fixed bottom-6 right-6 z-50 items-center gap-2.5">
                    <a
                        href={`${WABLE_CLINIC.whatsappHref}?text=${encodeURIComponent("Hello Dr. Wable's Dental Clinic, I'd like to ask about an appointment.")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Chat on WhatsApp"
                        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#24312B] border border-[#C19A63]/45 text-[#95C4A9] shadow-[0_14px_30px_-10px_rgba(21,30,26,0.5)] transition-transform duration-300 hover:scale-105 hover:border-[#DFC18F]"
                    >
                        <MessageCircle size={20} />
                    </a>
                    <button
                        type="button"
                        onClick={onOpen}
                        aria-label="Open Dr. Wable's AI Receptionist"
                        className="group flex items-center gap-2.5 rounded-full bg-[#151E1A] border border-[#C19A63]/60 px-5 py-3.5 text-[#F5F1E8] shadow-[0_18px_40px_-14px_rgba(21,30,26,0.6)] transition-all duration-300 hover:scale-[1.03] hover:border-[#DFC18F] cursor-pointer"
                    >
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5EA87D] opacity-65" />
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#5EA87D]" />
                        </span>
                        <Sparkles size={15} className="text-[#DFC18F]" />
                        <span className="font-mono-clean text-[11px] uppercase tracking-[0.15em] font-medium">
                            AI Receptionist
                        </span>
                    </button>
                </div>
            )}

            {/* Luxury Sage & Ivory Chat Drawer (+ mobile tap-to-close backdrop) */}
            <AnimatePresence>
                {open && (
                    <>
                        <motion.div
                            key="wable-ai-scrim"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={onClose}
                            aria-hidden="true"
                            className="md:hidden fixed inset-0 z-[55] bg-[#151E1A]/45 backdrop-blur-[2px]"
                        />
                        <motion.div
                            key="wable-ai-drawer"
                            initial={{ opacity: 0, y: 24, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.96 }}
                            transition={{ duration: 0.28, ease: WABLE_EASE }}
                            role="dialog"
                            aria-label="Dr. Wable's AI Receptionist"
                            className="fixed bottom-0 right-0 md:bottom-6 md:right-6 z-[60] flex flex-col w-full md:w-[395px] h-[84dvh] max-h-[640px] md:h-[575px] md:rounded-[26px] rounded-t-[26px] bg-[#F5F1E8] border border-[#18201C]/15 overflow-hidden shadow-[0_30px_80px_-20px_rgba(21,30,26,0.55)] transform-gpu"
                        >
                        {/* Header */}
                        <div className="flex items-center justify-between px-5 py-4 bg-[#151E1A] text-[#F5F1E8] border-b border-[#C19A63]/30 shrink-0">
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="h-10 w-10 rounded-full bg-[#24312B] border border-[#C19A63]/55 flex items-center justify-center shrink-0">
                                    <Sparkles size={17} className="text-[#DFC18F]" />
                                </div>
                                <div className="min-w-0">
                                    <p className="font-[family-name:var(--font-cormorant)] text-[20px] leading-none font-medium tracking-[-0.01em] truncate">
                                        Dr. Wable&apos;s Concierge
                                    </p>
                                    <p className="mt-1 font-mono-clean text-[10px] uppercase tracking-[0.14em] text-[#95C4A9] flex items-center gap-1.5">
                                        <span className="h-1.5 w-1.5 rounded-full bg-[#5EA87D]" />
                                        24/7 AI Receptionist
                                    </p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="Close AI Receptionist"
                                className="h-9 w-9 rounded-full border border-white/15 flex items-center justify-center text-[#F5F1E8]/80 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                            >
                                <X size={16} />
                            </button>
                        </div>

                        {/* Message Feed */}
                        <div className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-3 bg-[#F5F1E8]">
                            {messages.map((m) => (
                                <div
                                    key={m.id}
                                    className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
                                >
                                    <div
                                        className={`max-w-[88%] rounded-[18px] px-4 py-2.5 text-[13.5px] leading-[1.55] whitespace-pre-line ${
                                            m.role === 'user'
                                                ? 'bg-[#24312B] text-[#F5F1E8] rounded-br-sm'
                                                : 'bg-white text-[#18201C] border border-[#18201C]/[0.09] shadow-[0_6px_18px_-14px_rgba(21,30,26,0.2)] rounded-bl-sm'
                                        }`}
                                    >
                                        {m.text}
                                    </div>

                                    {m.serviceLink && (
                                        <Link
                                            href={m.serviceLink.href}
                                            onClick={onClose}
                                            className="mt-1.5 font-mono-clean text-[10.5px] uppercase tracking-[0.14em] text-[#8A5D3B] hover:text-[#24312B] underline underline-offset-4 pl-1"
                                        >
                                            {m.serviceLink.label}
                                        </Link>
                                    )}

                                    {m.confirmation && (
                                        <div className="mt-2.5 w-full max-w-[94%] rounded-[20px] bg-white border border-[#C7D3CC] p-4 shadow-xs space-y-3">
                                            <div className="flex items-center gap-2 font-mono-clean text-[10.5px] uppercase tracking-[0.14em] text-[#2C6E49] font-semibold">
                                                <CheckCircle2 size={15} /> Preview #{m.confirmation.refId}
                                            </div>
                                            <div className="text-xs text-[#3F4B45] space-y-1">
                                                <p><strong className="text-[#18201C]">Treatment:</strong> {m.confirmation.service}</p>
                                                <p><strong className="text-[#18201C]">When:</strong> {m.confirmation.dateLabel} · {m.confirmation.time}</p>
                                                <p><strong className="text-[#18201C]">Patient:</strong> {m.confirmation.name} ({m.confirmation.phone})</p>
                                            </div>
                                            <div className="flex gap-2 pt-1">
                                                <a
                                                    href={m.confirmation.waUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#C19A63] hover:bg-[#DFC18F] text-[#151E1A] py-2.5 px-3 font-mono-clean text-[10px] uppercase tracking-[0.12em] font-semibold transition-colors"
                                                >
                                                    <MessageCircle size={13} /> Confirm WhatsApp
                                                </a>
                                                <a
                                                    href={WABLE_CLINIC.phoneHref}
                                                    className="inline-flex items-center justify-center gap-1 rounded-full bg-[#24312B] text-[#F5F1E8] py-2.5 px-3.5 font-mono-clean text-[10px] uppercase tracking-[0.12em]"
                                                >
                                                    <Phone size={12} /> Call
                                                </a>
                                            </div>
                                        </div>
                                    )}

                                    {m.chips && m.chips.length > 0 && (
                                        <div className="mt-2 flex flex-wrap gap-1.5 max-w-[96%]">
                                            {m.chips.map((chip) => (
                                                <button
                                                    key={chip}
                                                    type="button"
                                                    onClick={() => handleSend(chip)}
                                                    className="rounded-full bg-[#E6ECE8] border border-[#C7D3CC] hover:bg-[#24312B] hover:border-[#24312B] hover:text-[#F0DEBC] px-3 py-1.5 text-[11.5px] font-medium text-[#24312B] transition-colors cursor-pointer"
                                                >
                                                    {chip}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}

                            {typing && (
                                <div className="inline-flex items-center gap-1 rounded-2xl bg-white border border-[#18201C]/10 px-4 py-3">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#68786F] animate-bounce" />
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#68786F] animate-bounce [animation-delay:0.12s]" />
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#68786F] animate-bounce [animation-delay:0.24s]" />
                                </div>
                            )}
                            <div ref={endRef} />
                        </div>

                        {/* Quick bar + Input (16px on mobile prevents iOS Safari auto-zoom!) */}
                        <div className="border-t border-[#18201C]/10 bg-white px-3 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] shrink-0 space-y-2">
                            <div className="flex items-center justify-between px-1 text-[10px] font-mono-clean uppercase tracking-[0.14em] text-[#68786F]">
                                <span>Mon–Sun · 10–2:30 &amp; 4–8 PM</span>
                                <Link
                                    href="/wable/book"
                                    onClick={onClose}
                                    className="inline-flex items-center gap-1 text-[#8A5D3B] hover:underline"
                                >
                                    <Calendar size={11} /> Full Booking
                                </Link>
                            </div>
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    handleSend(input);
                                }}
                                className="flex items-center gap-2"
                            >
                                <label htmlFor="wable-ai-input" className="sr-only">
                                    Message Dr. Wable&apos;s AI Receptionist
                                </label>
                                <input
                                    id="wable-ai-input"
                                    name="wable-ai-input"
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder={
                                        stage === 'contact'
                                            ? 'Name, Phone (e.g. Sneha, 9822001122)'
                                            : 'Ask anything or type "book"...'
                                    }
                                    className="flex-1 rounded-full bg-[#F5F1E8]/80 border border-[#18201C]/12 px-4 py-2.5 text-[16px] sm:text-[13.5px] text-[#18201C] placeholder:text-[#68786F] focus:outline-none focus:border-[#68786F]"
                                />
                                <button
                                    type="submit"
                                    aria-label="Send message"
                                    className="h-11 w-11 sm:h-10 sm:w-10 rounded-full bg-[#24312B] hover:bg-[#68786F] text-[#F0DEBC] flex items-center justify-center shrink-0 transition-colors cursor-pointer touch-manipulation"
                                >
                                    <Send size={15} />
                                </button>
                            </form>
                        </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
