'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useActiveDemo } from '@/store/useDemoStore';
import { usePathname } from 'next/navigation';
import { Bot, X, Send, Calendar, CheckCircle2, MessageCircle, Sparkles, Clock, PhoneCall } from 'lucide-react';
import Link from 'next/link';
import { addDays, format } from 'date-fns';

type ChatRole = 'bot' | 'user';
type BookingStage = 'idle' | 'service' | 'date' | 'slot' | 'contact' | 'done';

interface ChatMessage {
    id: string;
    role: ChatRole;
    text: string;
    chips?: string[];
    confirmation?: {
        refId: string;
        service: string;
        dateLabel: string;
        time: string;
        name: string;
        phone: string;
    };
}

const DEMO_SLOTS = ['09:30 AM', '10:30 AM', '11:30 AM', '04:00 PM', '05:00 PM', '06:00 PM'];

function makeUpcomingDays() {
    const today = new Date();
    return [1, 2, 3].map((offset) => {
        const d = addDays(today, offset);
        return {
            value: format(d, 'yyyy-MM-dd'),
            label: offset === 1 ? `Tomorrow (${format(d, 'EEE d MMM')})` : format(d, 'EEE d MMM'),
        };
    });
}

export default function ClinicChatbot() {
    const demo = useActiveDemo();
    const pathname = usePathname();
    const isBookingRoute = pathname?.startsWith('/booking');
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState('');
    const [typing, setTyping] = useState(false);
    const [stage, setStage] = useState<BookingStage>('idle');
    const [draft, setDraft] = useState({ service: '', dateLabel: '', time: '', name: '', phone: '' });
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const endRef = useRef<HTMLDivElement>(null);

    // Reset conversation cleanly when switching Physio / Dental / Vet demo
    useEffect(() => {
        setStage('idle');
        setDraft({ service: '', dateLabel: '', time: '', name: '', phone: '' });
        setMessages([
            {
                id: `welcome-${demo.id}`,
                role: 'bot',
                text: demo.chatbot.greeting,
                chips: demo.chatbot.quickReplies,
            },
        ]);
    }, [demo.id, demo.chatbot.greeting, demo.chatbot.quickReplies]);

    // Allow other buttons (e.g. sticky mobile bar or Automation CTA) to open chat
    useEffect(() => {
        const handler = (e: Event) => {
            const custom = e as CustomEvent<{ startBooking?: boolean }>;
            setOpen(true);
            if (custom.detail?.startBooking) {
                setTimeout(() => startBookingFlow(), 150);
            }
        };
        window.addEventListener('open-clinic-chatbot', handler);
        return () => window.removeEventListener('open-clinic-chatbot', handler);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [demo.id]);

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
        }, 280);
    };

    const pushUser = (text: string) => {
        setMessages((prev) => [...prev, { id: `u-${Date.now()}-${Math.random()}`, role: 'user', text }]);
    };

    const startBookingFlow = () => {
        setStage('service');
        pushBot({
            text: `Sure! Let's book a demo appointment at ${demo.fullName}. Which service do you need?`,
            chips: demo.services.map((s) => s.shortLabel),
        });
    };

    const answerFromKnowledge = (raw: string) => {
        const q = raw.toLowerCase();

        // Urgent / emergency check
        if (/emergenc|severe pain|bleeding|chest|seizure|swelling|poison|urgent|toothache/.test(q)) {
            pushBot({
                text: `${demo.chatbot.urgentNote}\n\nWant me to check our next priority slot?`,
                chips: ['Book an appointment', 'Hours & insurance'],
            });
            return;
        }

        // Booking intent
        if (/book|appointment|slot|schedule|visit today|tomorrow|reserve/.test(q)) {
            startBookingFlow();
            return;
        }

        // Services / fees
        if (/service|treatment|price|fee|cost|duration|clean|implant|aligner|vaccine|rehab|lymph|back|neck/.test(q)) {
            const list = demo.services.map((s) => `• ${s.shortLabel} (${s.duration} — ${s.feeHint})`).join('\n');
            pushBot({
                text: `Here's what ${demo.fullName} offers:\n${list}\n\n${demo.clinicInfo.feeRange}`,
                chips: ['Book an appointment', 'Hours & insurance', 'EHR / CRM integration'],
            });
            return;
        }

        // Home visit / mobile
        if (/home|doorstep|elderly|house/.test(q)) {
            pushBot({
                text: `${demo.homeVisit.description}\n\nKey highlights:\n• ${demo.homeVisit.points.slice(0, 3).join('\n• ')}`,
                chips: ['Book an appointment', 'Hours & insurance'],
            });
            return;
        }

        // Hours / location / insurance / vaccines
        if (/hour|time|open|close|location|address|where|insurance|claim|vaccine|reminder/.test(q)) {
            pushBot({
                text: `Hours: ${demo.clinicInfo.daysOpen}\nMorning: ${demo.clinicInfo.hoursMorning}\nEvening: ${demo.clinicInfo.hoursEvening}\n\nInsurance: ${demo.clinicInfo.insuranceNote}\nAddress: ${demo.clinicInfo.address}`,
                chips: ['Book an appointment', 'Services & duration'],
            });
            return;
        }

        // Automation / EHR / Open Dental / GHL / Jane / HealthPlix / WhatsApp
        if (/ehr|crm|open dental|ghl|gohighlevel|meta|jane|practo|healthplix|cliniko|integrat|automat|whatsapp|sms|reminder|chatbot/.test(q)) {
            pushBot({
                text: `${demo.chatbot.integrationPitch}\n\nEvery booked slot triggers:\n1. Instant WhatsApp/SMS confirmation\n2. 24-hour reminder (reduces no-shows)\n3. Follow-up & Google review request\n4. Lead synced to CRM / Calendar`,
                chips: ['Book an appointment', 'Services & duration'],
            });
            return;
        }

        pushBot({
            text: `Happy to help! In this live demo I can book a sample slot, share services & hours, or explain how this AI receptionist connects to ${demo.clinicInfo.ehrIntegrations.slice(0, 3).join(', ')}.`,
            chips: demo.chatbot.quickReplies,
        });
    };

    const handleUserText = (raw: string) => {
        const text = raw.trim();
        if (!text) return;
        pushUser(text);
        setInput('');

        if (stage === 'service') {
            const matched = demo.services.find(
                (s) =>
                    s.shortLabel.toLowerCase() === text.toLowerCase() ||
                    s.title.toLowerCase().includes(text.toLowerCase()) ||
                    text.toLowerCase().includes(s.shortLabel.toLowerCase())
            );
            const chosen = matched ? matched.shortLabel : text;
            const days = makeUpcomingDays();
            setDraft((prev) => ({ ...prev, service: chosen }));
            setStage('date');
            pushBot({
                text: `Got it — ${chosen}. Which day works best?`,
                chips: days.map((d) => d.label),
            });
            return;
        }

        if (stage === 'date') {
            setDraft((prev) => ({ ...prev, dateLabel: text }));
            setStage('slot');
            pushBot({
                text: `Here are sample open slots for ${text}:`,
                chips: DEMO_SLOTS,
            });
            return;
        }

        if (stage === 'slot') {
            setDraft((prev) => ({ ...prev, time: text }));
            setStage('contact');
            pushBot({
                text: `Great, holding ${text} (demo). Reply with your Name and Phone (for example: "Priya, +1 555 0100") to confirm.`,
            });
            return;
        }

        if (stage === 'contact') {
            const parts = text.split(/[,|-]/).map((p) => p.trim()).filter(Boolean);
            const name = parts[0] || text;
            const phone = parts[1] || 'Provided at demo confirm';
            const refId = `DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
            setDraft((prev) => ({ ...prev, name, phone }));
            setStage('done');
            pushBot({
                text: `All set! Here is the simulated confirmation (no real appointment or SMS was sent):`,
                confirmation: {
                    refId,
                    service: draft.service || demo.services[0].shortLabel,
                    dateLabel: draft.dateLabel || 'Tomorrow',
                    time: draft.time || '10:30 AM',
                    name,
                    phone,
                },
                chips: ['Book another slot', 'EHR / CRM integration'],
            });
            return;
        }

        if (stage === 'done' && /another|book/i.test(text)) {
            startBookingFlow();
            return;
        }

        answerFromKnowledge(text);
    };

    const hasRealWhatsApp = Boolean(demo.clinicInfo.whatsappNumber);

    return (
        <>
            {/* Floating Launcher — Desktop & Tablet (Mobile uses sticky bar below) */}
            {!open && (
                <div className="hidden md:flex fixed bottom-6 right-6 z-50 items-center gap-3">
                    {hasRealWhatsApp && (
                        <a
                            href={`https://wa.me/${demo.clinicInfo.whatsappNumber}?text=${encodeURIComponent(`Hi! I'd like to ask about ${demo.fullName}.`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Chat on WhatsApp"
                            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
                        >
                            <MessageCircle size={22} />
                        </a>
                    )}
                    <button
                        type="button"
                        onClick={() => setOpen(true)}
                        aria-label="Open AI Receptionist Chat"
                        className="group flex items-center gap-2.5 rounded-full px-5 py-3.5 text-sm font-bold text-white shadow-2xl transition-all hover:scale-[1.03]"
                        style={{
                            background: 'linear-gradient(135deg, #0F1E3C 0%, #2D5BE3 60%, #0D9488 100%)',
                            boxShadow: '0 12px 32px rgba(15,30,60,0.28)',
                        }}
                    >
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5EEAD4] opacity-75" />
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2DD4BF]" />
                        </span>
                        <Bot size={18} />
                        <span>AI Receptionist</span>
                    </button>
                </div>
            )}

            {/* Mobile Sticky Bottom Action Bar */}
            {!open && (
                <div
                    className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-[#E2E8F0] px-3 py-2.5 flex items-center gap-2"
                    style={{ background: 'rgba(250,247,242,0.95)', backdropFilter: 'blur(16px)' }}
                >
                    {demo.clinicInfo.phoneHref ? (
                        <a
                            href={`tel:${demo.clinicInfo.phoneHref}`}
                            className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white py-2.5 text-xs font-semibold text-[#0F1E3C]"
                        >
                            <PhoneCall size={14} /> Call
                        </a>
                    ) : (
                        <button
                            type="button"
                            onClick={() => {
                                setOpen(true);
                                setTimeout(() => {
                                    answerFromKnowledge('clinic hours and address');
                                }, 120);
                            }}
                            className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white py-2.5 text-xs font-semibold text-[#0F1E3C]"
                        >
                            <Clock size={14} /> Hours
                        </button>
                    )}
                    <button
                        type="button"
                        onClick={() => setOpen(true)}
                        className="flex flex-[1.2] items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-bold text-white"
                        style={{ backgroundColor: '#0F1E3C' }}
                    >
                        <Bot size={14} /> AI Chat
                    </button>
                    {!isBookingRoute && (
                        <Link
                            href={`/booking?demo=${demo.id}`}
                            className="flex flex-[1.2] items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-bold text-white"
                            style={{ backgroundColor: '#2D5BE3' }}
                        >
                            <Calendar size={14} /> Book Now
                        </Link>
                    )}
                </div>
            )}

            {/* Chat Drawer */}
            {open && (
                <div
                    className="fixed bottom-0 right-0 md:bottom-6 md:right-6 z-50 flex flex-col w-full md:w-[390px] h-[82vh] md:h-[560px] md:rounded-3xl rounded-t-3xl bg-white border border-[#E2E8F0] overflow-hidden"
                    style={{ boxShadow: '0 24px 64px rgba(15,30,60,0.28)' }}
                    role="dialog"
                    aria-label={demo.chatbot.botName}
                >
                    {/* Header */}
                    <div
                        className="flex items-center justify-between px-5 py-4 text-white shrink-0"
                        style={{ background: 'linear-gradient(135deg, #0F1E3C 0%, #1E3A8A 65%, #0D9488 100%)' }}
                    >
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/15 border border-white/25">
                                <Sparkles size={19} className="text-[#5EEAD4]" />
                            </div>
                            <div className="min-w-0">
                                <p className="text-sm font-bold truncate">{demo.chatbot.botName}</p>
                                <p className="text-[11px] text-[#CCFBF1] flex items-center gap-1.5">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#2DD4BF]" />
                                    {demo.isCustomBrand ? '24/7 AI Preview Assistant' : `24/7 Simulated Demo · ${demo.label}`}
                                </p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            aria-label="Close AI Receptionist"
                            className="rounded-full p-2 text-white/80 hover:bg-white/15 hover:text-white transition-colors"
                        >
                            <X size={18} />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FAF7F2]">
                        {messages.map((m) => (
                            <div key={m.id} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                                <div
                                    className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-sm whitespace-pre-line leading-relaxed ${
                                        m.role === 'user'
                                            ? 'bg-[#2D5BE3] text-white rounded-br-sm'
                                            : 'bg-white text-[#0F1E3C] border border-[#E2E8F0] shadow-xs rounded-bl-sm'
                                    }`}
                                >
                                    {m.text}
                                </div>

                                {m.confirmation && (
                                    <div className="mt-2 w-full max-w-[92%] rounded-2xl border border-emerald-200 bg-white p-4 shadow-xs">
                                        <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase tracking-wider mb-2">
                                            <CheckCircle2 size={15} /> Simulated Booking #{m.confirmation.refId}
                                        </div>
                                        <div className="text-xs text-[#334155] space-y-1 mb-3">
                                            <p><strong>Service:</strong> {m.confirmation.service}</p>
                                            <p><strong>When:</strong> {m.confirmation.dateLabel} · {m.confirmation.time}</p>
                                            <p><strong>Patient:</strong> {m.confirmation.name} ({m.confirmation.phone})</p>
                                        </div>
                                        <div className="border-t border-[#E2E8F0] pt-2.5 space-y-1 text-[11px] text-[#0F766E] font-medium">
                                            <p>✓ Slot reserved in Calendar (simulated)</p>
                                            <p>✓ WhatsApp / SMS confirmation queued (demo)</p>
                                            <p>✓ 24h reminder &amp; CRM lead sync triggered (demo)</p>
                                        </div>
                                    </div>
                                )}

                                {m.chips && m.chips.length > 0 && (
                                    <div className="mt-2 flex flex-wrap gap-1.5 max-w-[95%]">
                                        {m.chips.map((chip) => (
                                            <button
                                                key={chip}
                                                type="button"
                                                onClick={() => handleUserText(chip)}
                                                className="rounded-full border border-[#C7D2FE] bg-[#EEF2FF] px-3 py-1.5 text-xs font-semibold text-[#1E3A8A] hover:bg-[#2D5BE3] hover:text-white hover:border-[#2D5BE3] transition-colors"
                                            >
                                                {chip}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                        {typing && (
                            <div className="inline-flex items-center gap-1 rounded-2xl bg-white border border-[#E2E8F0] px-4 py-3">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#2D5BE3] animate-bounce" />
                                <span className="h-1.5 w-1.5 rounded-full bg-[#2D5BE3] animate-bounce [animation-delay:0.12s]" />
                                <span className="h-1.5 w-1.5 rounded-full bg-[#2D5BE3] animate-bounce [animation-delay:0.24s]" />
                            </div>
                        )}
                        <div ref={endRef} />
                    </div>

                    {/* Input */}
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            handleUserText(input);
                        }}
                        className="flex items-center gap-2 border-t border-[#E2E8F0] bg-white px-3 py-3 shrink-0"
                    >
                        <input
                            id="clinic-chat-input"
                            name="clinic-chat-input"
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder={
                                stage === 'contact'
                                    ? 'Name, Phone (e.g. Alex, +1 555 0100)'
                                    : 'Ask anything or type "book"...'
                            }
                            className="flex-1 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-2.5 text-sm text-[#0F1E3C] placeholder:text-[#64748B] focus:outline-none focus:border-[#2D5BE3]"
                        />
                        <button
                            type="submit"
                            aria-label="Send message"
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2D5BE3] text-white hover:bg-[#1E40AF] transition-colors"
                        >
                            <Send size={16} />
                        </button>
                    </form>
                </div>
            )}
        </>
    );
}
