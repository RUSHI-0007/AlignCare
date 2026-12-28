'use client';

import { useState } from 'react';
import { useActiveDemo } from '@/store/useDemoStore';
import { Bot, CalendarCheck2, MessageSquareText, DatabaseZap, ArrowRight, CheckCircle2 } from 'lucide-react';

const FLOW_STEPS = [
    {
        id: 'capture',
        icon: Bot,
        title: '24/7 AI Receptionist Captures Lead',
        desc: 'Answers fees, hours, insurance, and urgent triage on your website at 11 PM when the front desk is closed.',
        badge: 'Zero Missed Inquiries',
        sample: 'Patient asks: "Do you have a morning slot tomorrow for pain relief?" -> AI checks open times instantly.',
    },
    {
        id: 'book',
        icon: CalendarCheck2,
        title: 'Instant Slot Booking & Sync',
        desc: 'Writes straight into your existing scheduling tool or Google Calendar — no double bookings or sticky notes.',
        badge: 'Works With Existing Tools',
        sample: 'Slot reserved in calendar + patient intake form link prepared automatically.',
    },
    {
        id: 'remind',
        icon: MessageSquareText,
        title: 'WhatsApp / SMS Confirm & Reminders',
        desc: 'Sends instant confirmation, 24-hour reminder, and one-tap reschedule — cutting no-shows automatically.',
        badge: 'Lower No-Shows',
        sample: '"Hi! Confirmed for tomorrow 10:30 AM. Reply 1 to confirm or 2 to reschedule." (Simulated demo)',
    },
    {
        id: 'crm',
        icon: DatabaseZap,
        title: 'CRM Follow-Up & Review Loop',
        desc: 'Syncs Meta Ads / website leads to GoHighLevel or Google Sheets, follows up inactive leads, and asks happy patients for Google reviews.',
        badge: 'More Repeat Patients',
        sample: 'Lead logged -> Visit completed -> Polite Google review link queued 2 hours later.',
    },
];

export default function AutomationShowcase() {
    const demo = useActiveDemo();
    const [activeIdx, setActiveIdx] = useState(0);
    const current = FLOW_STEPS[activeIdx];
    const dynamicSample =
        activeIdx === 0
            ? demo.id === 'dental' || demo.id === 'wable'
                ? 'Patient asks: "Do you have a slot tomorrow for kids care, wisdom tooth pain, or consultation?" -> AI checks open chairs instantly.'
                : demo.id === 'vet'
                  ? 'Pet owner asks: "Do you have a vaccine appointment for my puppy this week?" -> AI checks open vet slots instantly.'
                  : 'Patient asks: "Do you have a morning slot tomorrow for back pain relief?" -> AI checks open times instantly.'
            : current.sample;

    return (
        <section id="automation" className="py-24 px-6 scroll-mt-20" style={{ backgroundColor: '#FAF7F2' }}>
            <div className="max-w-6xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-14">
                    <p className="text-xs font-semibold tracking-widest uppercase mb-3 text-[#0D9488]">
                        Built-In Automation Demo
                    </p>
                    <h2
                        className="font-bold text-[#0F1E3C] mb-4"
                        style={{ fontSize: 'clamp(1.9rem, 4vw, 2.85rem)', letterSpacing: '-0.025em' }}
                    >
                        More Than a Website —{' '}
                        <span className="font-serif-accent text-[#2D5BE3]">An Automated Front Desk.</span>
                    </h2>
                    <p className="text-sm md:text-base text-[#475569] leading-relaxed">
                        {demo.isCustomBrand
                            ? 'Click each step to see how every Google, Instagram, and website inquiry automatically turns into a confirmed chair appointment.'
                            : 'Reusable across physiotherapy, dental, veterinary, and local service businesses. Click each step to see what happens automatically after a visitor lands on your site.'}
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {FLOW_STEPS.map((step, i) => {
                        const Icon = step.icon;
                        const isActive = i === activeIdx;
                        return (
                            <button
                                key={step.id}
                                type="button"
                                onClick={() => setActiveIdx(i)}
                                className="text-left rounded-2xl p-5 border transition-all duration-200 cursor-pointer"
                                style={{
                                    backgroundColor: isActive ? '#0F1E3C' : '#FFFFFF',
                                    borderColor: isActive ? '#0F1E3C' : '#E2E8F0',
                                    boxShadow: isActive ? '0 14px 32px rgba(15,30,60,0.18)' : '0 2px 10px rgba(15,30,60,0.04)',
                                }}
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div
                                        className="flex h-10 w-10 items-center justify-center rounded-xl"
                                        style={{
                                            backgroundColor: isActive ? 'rgba(94,234,212,0.16)' : '#EEF2FF',
                                            color: isActive ? '#5EEAD4' : '#2D5BE3',
                                        }}
                                    >
                                        <Icon size={20} />
                                    </div>
                                    <span
                                        className="text-xs font-bold font-mono-clean"
                                        style={{ color: isActive ? '#93C5FD' : '#64748B' }}
                                    >
                                        0{i + 1}
                                    </span>
                                </div>
                                <h3
                                    className="font-bold text-sm mb-2 leading-snug"
                                    style={{ color: isActive ? '#FFFFFF' : '#0F1E3C' }}
                                >
                                    {step.title}
                                </h3>
                                <p
                                    className="text-xs leading-relaxed"
                                    style={{ color: isActive ? '#CBD5E1' : '#475569' }}
                                >
                                    {step.desc}
                                </p>
                            </button>
                        );
                    })}
                </div>

                {/* Live Interactive Preview Strip */}
                <div className="rounded-3xl bg-white border border-[#E2E8F0] p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xs">
                    <div className="space-y-2 max-w-2xl">
                        <div className="inline-flex items-center gap-2 rounded-full bg-[#CCFBF1] px-3 py-1 text-xs font-bold text-[#0F766E]">
                            <CheckCircle2 size={14} /> {current.badge} · Simulated Flow
                        </div>
                        <p className="text-sm md:text-base font-medium text-[#0F1E3C] leading-relaxed">
                            {dynamicSample}
                        </p>
                        <div className="flex flex-wrap gap-2 pt-2">
                            {demo.clinicInfo.ehrIntegrations.map((tool) => (
                                <span
                                    key={tool}
                                    className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#334155]"
                                >
                                    {tool}
                                </span>
                            ))}
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => window.dispatchEvent(new CustomEvent('open-clinic-chatbot', { detail: { startBooking: true } }))}
                        className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white whitespace-nowrap shrink-0 transition-transform hover:scale-[1.02]"
                        style={{ backgroundColor: '#2D5BE3', boxShadow: '0 8px 24px rgba(45,91,227,0.28)' }}
                    >
                        Try AI Booking Live
                        <ArrowRight size={16} />
                    </button>
                </div>
            </div>
        </section>
    );
}
