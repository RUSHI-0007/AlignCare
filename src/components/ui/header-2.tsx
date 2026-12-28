'use client';

import React from 'react';
import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { MenuToggleIcon } from '@/components/ui/menu-toggle-icon';
import { useScroll } from '@/components/ui/use-scroll';
import { useDemoStore, useActiveDemo } from '@/store/useDemoStore';
import { CLINIC_DEMOS, DEMO_ORDER } from '@/lib/clinicDemos';

const links = [
    { label: 'Services', href: '/#services' },
    { label: 'Automation', href: '/#automation' },
    { label: 'Clinic', href: '/#clinic' },
    { label: 'FAQ', href: '/#faq' },
];

export function Header() {
    const [open, setOpen] = React.useState(false);
    const scrolled = useScroll(10);
    const demoId = useDemoStore((s) => s.demoId);
    const setDemoId = useDemoStore((s) => s.setDemoId);
    const demo = useActiveDemo();
    const homeBase = demo.id === 'wable' ? '/wable' : `/?demo=${demo.id}`;
    const bookingHref = demo.id === 'wable' ? '/booking?demo=wable' : `/booking?demo=${demo.id}`;
    const navLinks = [
        { label: 'Services', href: `${homeBase}#services` },
        { label: 'Automation', href: `${homeBase}#automation` },
        { label: 'Clinic', href: `${homeBase}#clinic` },
        { label: 'FAQ', href: `${homeBase}#faq` },
    ];

    React.useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [open]);

    const glassStyle: React.CSSProperties = {
        background: scrolled ? 'rgba(250, 247, 242, 0.88)' : 'rgba(250, 247, 242, 0.78)',
        backdropFilter: 'blur(20px) saturate(1.5)',
        borderColor: scrolled ? 'rgba(45, 91, 227, 0.22)' : 'rgba(15, 30, 60, 0.08)',
        boxShadow: scrolled
            ? '0 10px 30px rgba(15, 30, 60, 0.12)'
            : '0 2px 12px rgba(15, 30, 60, 0.06)',
    };

    return (
        <>
            <div className="sticky top-0 z-50 px-0 md:px-4 md:pt-3 transition-all duration-300">
                <header
                    className={cn(
                        'mx-auto w-full max-w-6xl border-b md:border md:rounded-full transition-all duration-300 ease-out',
                    )}
                    style={glassStyle}
                >
                    <nav className="flex h-14 w-full items-center justify-between px-4 md:px-6 gap-2">
                        {/* Wordmark */}
                        <Link
                            href={homeBase}
                            className="inline-flex items-center gap-2 font-bold text-lg sm:text-xl select-none shrink-0 tracking-tight"
                        >
                            {demo.logoSrc && (
                                <img src={demo.logoSrc} alt={demo.fullName} className="h-8 w-8 rounded-lg object-contain bg-white" />
                            )}
                            <span>
                                <span style={{ color: '#0F1E3C' }}>{demo.wordmark.first}</span>
                                <span style={{ color: '#2D5BE3' }}>{demo.wordmark.second}</span>
                                <span style={{ color: '#0D9488' }}>{demo.wordmark.dot}</span>
                            </span>
                        </Link>

                        {/* Desktop nav */}
                        <div className="hidden lg:flex items-center gap-0.5">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    className={buttonVariants({ variant: 'ghost', size: 'sm' })}
                                    style={{ color: '#0F1E3C', fontSize: '0.875rem', fontWeight: 500 }}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        {/* Niche Demo Switcher + Book CTA */}
                        <div className="hidden md:flex items-center gap-2.5">
                            {!demo.hideDemoSwitcher && (
                                <div
                                    className="flex items-center rounded-full border border-[#CBD5E1] bg-white/90 p-0.5"
                                    role="group"
                                    aria-label="Switch clinic demo niche"
                                >
                                    {DEMO_ORDER.map((id) => {
                                        const active = demoId === id;
                                        return (
                                            <button
                                                key={id}
                                                type="button"
                                                onClick={() => setDemoId(id)}
                                                className="rounded-full px-3 py-1 text-xs font-semibold transition-all cursor-pointer"
                                                style={{
                                                    backgroundColor: active ? '#0F1E3C' : 'transparent',
                                                    color: active ? '#FFFFFF' : '#475569',
                                                }}
                                            >
                                                {CLINIC_DEMOS[id].label}
                                            </button>
                                        );
                                    })}
                                </div>
                            )}

                            <Link href={bookingHref}>
                                <Button className="rounded-full px-5 font-semibold text-sm bg-[#2D5BE3] hover:bg-[#1E40AF] text-white">
                                    Book Now
                                </Button>
                            </Link>
                        </div>

                        {/* Mobile hamburger */}
                        <Button
                            size="icon"
                            variant="outline"
                            onClick={() => setOpen((v) => !v)}
                            className="md:hidden rounded-full bg-white/80"
                            aria-label="Toggle menu"
                            aria-expanded={open}
                            style={{ borderColor: 'rgba(45,91,227,0.3)', color: '#2D5BE3' }}
                        >
                            <MenuToggleIcon open={open} className="size-5" duration={250} />
                        </Button>
                    </nav>
                </header>
            </div>

            {/* Mobile drawer rendered OUTSIDE header so backdrop-filter never clips position:fixed */}
            {open && (
                <div
                    className="fixed inset-x-0 top-14 bottom-0 z-[70] md:hidden flex flex-col justify-between p-6 overflow-y-auto"
                    style={{
                        background: 'rgba(250, 247, 242, 0.98)',
                        backdropFilter: 'blur(20px)',
                        borderTop: '1px solid #E2E8F0',
                    }}
                >
                    <div className="space-y-6">
                        {!demo.hideDemoSwitcher && (
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-[#64748B] mb-2">
                                    Switch Demo Clinic
                                </p>
                                <div className="grid grid-cols-3 gap-2">
                                    {DEMO_ORDER.map((id) => {
                                        const active = demoId === id;
                                        return (
                                            <button
                                                key={id}
                                                type="button"
                                                onClick={() => setDemoId(id)}
                                                className="rounded-xl border py-2.5 text-sm font-semibold transition-all"
                                                style={{
                                                    backgroundColor: active ? '#0F1E3C' : '#FFFFFF',
                                                    borderColor: active ? '#0F1E3C' : '#CBD5E1',
                                                    color: active ? '#FFFFFF' : '#0F1E3C',
                                                }}
                                            >
                                                {CLINIC_DEMOS[id].label}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        <div className="grid gap-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setOpen(false)}
                                    className="rounded-xl px-4 py-3 text-base font-semibold text-[#0F1E3C] hover:bg-[#EEF2FF] transition-colors"
                                >
                                    {link.label}
                                </Link>
                            ))}
                            {demo.id !== 'dental' && demo.id !== 'wable' && (
                                <Link
                                    href={`${homeBase}#home-visit`}
                                    onClick={() => setOpen(false)}
                                    className="rounded-xl px-4 py-3 text-base font-semibold text-[#0F1E3C] hover:bg-[#EEF2FF] transition-colors"
                                >
                                    Home Visit
                                </Link>
                            )}
                        </div>
                    </div>

                    <div className="space-y-2.5 pt-6 border-t border-[#E2E8F0]">
                        <button
                            type="button"
                            onClick={() => {
                                setOpen(false);
                                window.dispatchEvent(new CustomEvent('open-clinic-chatbot', { detail: { startBooking: true } }));
                            }}
                            className="w-full h-12 rounded-full font-semibold text-sm border border-[#0F1E3C] text-[#0F1E3C] bg-white"
                        >
                            Chat With AI Receptionist
                        </button>
                        <Link href={bookingHref} onClick={() => setOpen(false)} className="block">
                            <Button className="w-full h-12 rounded-full font-semibold text-base bg-[#2D5BE3] hover:bg-[#1E40AF] text-white">
                                Book Appointment
                            </Button>
                        </Link>
                    </div>
                </div>
            )}
        </>
    );
}
