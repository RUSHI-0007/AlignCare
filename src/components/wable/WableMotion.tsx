'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
    motion,
    useScroll,
    useSpring,
    useTransform,
    useMotionValue,
    useMotionValueEvent,
} from 'framer-motion';
import {
    WABLE_EASE,
    WABLE_HOURS,
    WableService,
    getClinicOpenStatusIST,
} from '@/lib/wableData';

/**
 * Palamós-exact scroll-gilded kintsugi ceramic crack (matching all 5 reference shots).
 *  - Authentic angular straight-segment polyline (`L` corners, subtle ±8px jogs — NO wavy S-curve!).
 *  - Full-page-height absolute crack starting at the hero bottom, scrolling naturally past sections.
 *  - Faint cool-grey raw crack & Y-fork twigs visible BELOW the glowing dot.
 *  - Metallic antique gold-leaf gradient filling the crack & twigs ABOVE the dot as you scroll.
 */
const KINTSUGI_CRACK_PATH = [
    'M30 0',
    'L32 22',
    'L31 50',
    'L34 74',
    'L31 86',
    'L33 102',
    'L28 134',
    'L30 164',
    'L27 188',
    'L32 212',
    'L29 224',
    'L31 246',
    'L30 282',
    'L33 312',
    'L29 334',
    'L26 358',
    'L28 392',
    'L31 416',
    'L27 432',
    'L30 462',
    'L32 496',
    'L28 524',
    'L25 546',
    'L29 566',
    'L33 590',
    'L30 618',
    'L27 642',
    'L30 668',
    'L33 686',
    'L29 706',
    'L31 736',
    'L27 768',
    'L30 798',
    'L34 824',
    'L29 856',
    'L31 888',
    'L28 924',
    'L30 962',
    'L30 1000',
].join(' ');

const KINTSUGI_TWIGS = [
    { at: 0.086, d: 'M31 86 L46 82 L53 80 M39 84 L42 93' },
    { at: 0.246, d: 'M31 246 L44 242 M37 244 L41 251' },
    { at: 0.432, d: 'M27 432 L42 433 L49 431 M34 432 L38 424' },
    { at: 0.618, d: 'M30 618 L15 621 M22 619 L19 611' },
    { at: 0.798, d: 'M30 798 L45 802 L52 799 M39 800 L42 791' },
];

export function GoldKintsugiSeam() {
    const trackRef = useRef<HTMLDivElement>(null);
    const pathRef = useRef<SVGPathElement>(null);

    const { scrollYProgress } = useScroll({
        target: trackRef,
        offset: ['start 52%', 'end 78%'],
    });
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 110,
        damping: 28,
        restDelta: 0.001,
    });

    const nodeX = useMotionValue(30);
    const nodeY = useMotionValue(0);
    const dotSvgY = useMotionValue(0);

    const updateNode = (latest: number) => {
        const el = pathRef.current;
        const wrap = trackRef.current;
        if (!el || !wrap) return;
        const clamped = Math.max(0.002, Math.min(0.998, latest));
        const len = el.getTotalLength();
        const pt = el.getPointAtLength(len * clamped);
        dotSvgY.set(pt.y);
        nodeX.set((pt.x / 60) * wrap.clientWidth);
        nodeY.set((pt.y / 1000) * wrap.clientHeight);
    };

    useEffect(() => {
        updateNode(smoothProgress.get());
        const onResize = () => updateNode(smoothProgress.get());
        window.addEventListener('resize', onResize, { passive: true });
        return () => window.removeEventListener('resize', onResize);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useMotionValueEvent(smoothProgress, 'change', updateNode);

    return (
        <div
            ref={trackRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-[88svh] bottom-0 left-1 sm:left-3 lg:left-7 z-20 w-[60px] select-none hidden sm:block"
        >
            <svg
                viewBox="0 0 60 1000"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full overflow-visible"
            >
                <defs>
                    <linearGradient id="kintsugiLeaf" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#A97F43" />
                        <stop offset="16%" stopColor="#F0D8A6" />
                        <stop offset="34%" stopColor="#B88D4E" />
                        <stop offset="52%" stopColor="#E6C88C" />
                        <stop offset="70%" stopColor="#A67C43" />
                        <stop offset="88%" stopColor="#F2DFB4" />
                        <stop offset="100%" stopColor="#C19A63" />
                    </linearGradient>
                    {/* Exact SVG-space clip lock: guarantees gold terminates dead-center at dotSvgY! */}
                    <clipPath id="kintsugiRevealClip">
                        <motion.rect x="-24" y="0" width="110" height={dotSvgY} />
                    </clipPath>
                </defs>

                {/* Un-gilded delicate grey hairline crack ahead (below the dot) */}
                <path
                    ref={pathRef}
                    d={KINTSUGI_CRACK_PATH}
                    fill="none"
                    stroke="#6B726E"
                    strokeWidth="0.95"
                    opacity="0.34"
                    strokeLinejoin="miter"
                    vectorEffect="non-scaling-stroke"
                />

                {/* Un-gilded side-twig hairline branches */}
                {KINTSUGI_TWIGS.map((twig) => (
                    <path
                        key={twig.at}
                        d={twig.d}
                        fill="none"
                        stroke="#6B726E"
                        strokeWidth="0.85"
                        opacity="0.28"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                    />
                ))}

                {/* Repaired metallic antique gold crack & twigs locked exactly above the glowing dot */}
                <g clipPath="url(#kintsugiRevealClip)">
                    <path
                        d={KINTSUGI_CRACK_PATH}
                        fill="none"
                        stroke="url(#kintsugiLeaf)"
                        strokeWidth="1.95"
                        strokeLinejoin="miter"
                        vectorEffect="non-scaling-stroke"
                    />
                    {KINTSUGI_TWIGS.map((twig) => (
                        <path
                            key={`gold-${twig.at}`}
                            d={twig.d}
                            fill="none"
                            stroke="#C89E5C"
                            strokeWidth="1.05"
                            strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                        />
                    ))}
                </g>
            </svg>

            {/* Warm translucent peach-gold node right at the crack repair tip */}
            <motion.div
                style={{ x: nodeX, y: nodeY }}
                className="pointer-events-none absolute left-0 top-0 -ml-4 -mt-4 h-8 w-8 flex items-center justify-center"
            >
                <span className="absolute h-7 w-7 rounded-full bg-[#E5BA7A]/26" />
                <span className="relative h-3 w-3 rounded-full bg-[#DFB473] flex items-center justify-center shadow-[0_0_10px_rgba(229,186,122,0.55)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FFF7E6]" />
                </span>
            </motion.div>
        </div>
    );
}

/**
 * Gold-edged organic SVG wave divider separating ivory bands from deep obsidian-sage sections.
 */
export function GoldWaveDivider({
    topColor = '#F5F1E8',
    bottomColor = '#151E1A',
    flip = false,
}: {
    topColor?: string;
    bottomColor?: string;
    flip?: boolean;
}) {
    return (
        <div
            aria-hidden="true"
            className="relative w-full overflow-hidden leading-none -mb-px"
            style={{ backgroundColor: topColor, transform: flip ? 'scaleY(-1)' : undefined }}
        >
            <svg
                viewBox="0 0 1440 74"
                preserveAspectRatio="none"
                className="block w-full h-[38px] sm:h-[56px] lg:h-[72px]"
            >
                <path
                    d="M0,26 C240,68 480,2 760,30 C1040,58 1240,12 1440,34 L1440,74 L0,74 Z"
                    fill={bottomColor}
                />
                <path
                    d="M0,26 C240,68 480,2 760,30 C1040,58 1240,12 1440,34"
                    fill="none"
                    stroke="#C19A63"
                    strokeWidth="1.6"
                    opacity="0.72"
                    vectorEffect="non-scaling-stroke"
                />
                {/* Tiny hairline branch marks along the gold ridge */}
                <path d="M405 18 L412 31" stroke="#C19A63" strokeWidth="0.9" opacity="0.55" vectorEffect="non-scaling-stroke" />
                <path d="M842 38 L835 50" stroke="#C19A63" strokeWidth="0.9" opacity="0.55" vectorEffect="non-scaling-stroke" />
                <path d="M1136 28 L1144 40" stroke="#C19A63" strokeWidth="0.9" opacity="0.5" vectorEffect="non-scaling-stroke" />
            </svg>
        </div>
    );
}

/**
 * Aventura-inspired scroll-growing real photograph frame.
 * Scales smoothly upward and flattens its radius as it enters the center viewport.
 */
export function ScrollGrowFrame({
    src,
    alt,
    aspectClass = 'aspect-[16/10]',
    caption,
    className = '',
    priority = false,
}: {
    src: string;
    alt: string;
    aspectClass?: string;
    caption?: string;
    className?: string;
    priority?: boolean;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'center center'],
    });
    const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
    const imgScale = useTransform(scrollYProgress, [0, 1], [1.16, 1.0]);
    const radius = useTransform(scrollYProgress, [0, 1], [30, 20]);
    const smoothScale = useSpring(scale, { stiffness: 120, damping: 26, restDelta: 0.001 });

    return (
        <div ref={ref} className={`w-full ${className}`}>
            <motion.div
                style={{ scale: smoothScale, borderRadius: radius }}
                className={`relative w-full ${aspectClass} overflow-hidden bg-[#E6ECE8] shadow-[0_26px_70px_-28px_rgba(21,30,26,0.28)] transform-gpu will-change-transform`}
            >
                <motion.img
                    src={src}
                    alt={alt}
                    loading={priority ? 'eager' : 'lazy'}
                    style={{ scale: imgScale }}
                    className="h-full w-full object-cover transform-gpu will-change-transform"
                />
                {caption && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#151E1A]/92 via-[#151E1A]/52 to-transparent px-5 py-4 sm:px-7 sm:py-6">
                        <p className="text-[11px] sm:text-xs font-mono-clean uppercase tracking-[0.18em] text-[#F5F1E8]">
                            {caption}
                        </p>
                    </div>
                )}
            </motion.div>
        </div>
    );
}

/**
 * Aventura-inspired split horizontal text scroll.
 * Top line glides smoothly LEFT while bottom line glides smoothly RIGHT as you scroll.
 */
export function SplitScrollHeadline({
    leftText,
    rightText,
    leftSub = '',
    rightSub = '',
    dark = false,
}: {
    leftText: string;
    rightText: string;
    leftSub?: string;
    rightSub?: string;
    dark?: boolean;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    });
    const xLeft = useTransform(scrollYProgress, [0, 1], ['7%', '-7%']);
    const xRight = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);

    const textColor = dark ? 'text-[#F5F1E8]' : 'text-[#18201C]';
    const accentColor = dark ? 'text-[#C19A63]' : 'text-[#68786F]';

    return (
        <div
            ref={ref}
            className="w-full overflow-x-clip py-4 sm:py-6 select-none"
        >
            <motion.div
                style={{ x: xLeft }}
                className="flex items-baseline justify-center gap-3 sm:gap-5 whitespace-nowrap will-change-transform"
            >
                <span
                    className={`font-[family-name:var(--font-cormorant)] text-[clamp(2.25rem,7.2vw,6.4rem)] font-medium leading-[0.95] tracking-[-0.03em] ${textColor}`}
                >
                    {leftText}
                </span>
                {leftSub && (
                    <span className={`hidden sm:inline font-mono-clean text-xs uppercase tracking-[0.2em] ${accentColor}`}>
                        {leftSub}
                    </span>
                )}
            </motion.div>
            <motion.div
                style={{ x: xRight }}
                className="flex items-baseline justify-center gap-3 sm:gap-5 whitespace-nowrap mt-1 will-change-transform"
            >
                {rightSub && (
                    <span className={`hidden sm:inline font-mono-clean text-xs uppercase tracking-[0.2em] ${accentColor}`}>
                        {rightSub}
                    </span>
                )}
                <span
                    className={`font-[family-name:var(--font-cormorant)] italic text-[clamp(2.25rem,7.2vw,6.4rem)] font-normal leading-[0.95] tracking-[-0.03em] ${dark ? 'text-[#DFC18F]' : 'text-[#8A5D3B]'}`}
                >
                    {rightText}
                </span>
            </motion.div>
        </div>
    );
}

/**
 * Exact Nova Dental Treatment Card Hover Animation:
 * Resting: Crisp white card, top-left rounded thumbnail, top-right ( + ), (01) + mixed sans/italic serif title.
 * Hover:
 *   1. Thumbnail slides UP and vanishes (translateY(-24px), opacity: 0)
 *   2. Deep clinic sage-pine (#24312B) rises smoothly bottom → top (scaleY: 0 → 1)
 *   3. "Book an Appointment" slides RIGHT → LEFT next to ( + )
 *   4. Concise 2-line clinical summary fades in beneath the title
 * Click navigates to dedicated /wable/service/[slug] page!
 */
export function NovaTreatmentCard({ service }: { service: WableService }) {
    const router = useRouter();
    const [hovered, setHovered] = useState(false);

    return (
        <div
            role="article"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={() => router.push(`/wable/service/${service.slug}`)}
            className="group relative flex flex-col justify-between min-h-[285px] sm:min-h-[340px] rounded-[22px] bg-white p-5 sm:p-6 cursor-pointer overflow-hidden border border-[#18201C]/[0.08] shadow-[0_12px_36px_-22px_rgba(21,30,26,0.22)] transition-all duration-300 sm:duration-500 active:scale-[0.985] touch-manipulation [-webkit-tap-highlight-color:transparent] hover:shadow-[0_24px_60px_-24px_rgba(21,30,26,0.45)]"
        >
            {/* Bottom-to-top dark sage-pine rising curtain */}
            <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-[#24312B] origin-bottom transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    hovered ? 'scale-y-100' : 'scale-y-0'
                }`}
            />

            {/* Top row: vanishing thumbnail left | sliding Book an Appointment + ( + ) right */}
            <div className="relative z-10 flex items-start justify-between gap-3">
                <div
                    className={`w-[116px] h-[88px] sm:w-[132px] sm:h-[98px] rounded-[14px] overflow-hidden bg-[#E6ECE8] shrink-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        hovered
                            ? '-translate-y-8 opacity-0 scale-95'
                            : 'translate-y-0 opacity-100 scale-100'
                    }`}
                >
                    <img
                        src={service.image}
                        alt={service.fullTitle}
                        loading="lazy"
                        className="h-full w-full object-cover"
                    />
                </div>

                {/* Top-right action cluster */}
                <div className="flex items-center gap-2.5 ml-auto pt-0.5 overflow-hidden">
                    <Link
                        href={`/wable/book?service=${service.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className={`hidden sm:inline-flex whitespace-nowrap text-[13px] font-medium tracking-[-0.01em] text-[#F5F1E8] hover:text-[#DFC18F] underline-offset-4 hover:underline transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            hovered
                                ? 'translate-x-0 opacity-100'
                                : 'translate-x-10 opacity-0 pointer-events-none'
                        }`}
                    >
                        Book an Appointment
                    </Link>
                    <span
                        className={`font-mono-clean text-sm tracking-wide transition-colors duration-300 shrink-0 ${
                            hovered ? 'text-[#F5F1E8]' : 'text-[#18201C]'
                        }`}
                    >
                        ( + )
                    </span>
                </div>
            </div>

            {/* Bottom row: (01) + mixed sans & italic serif title + revealed summary */}
            <div className="relative z-10 mt-auto pt-8">
                <p
                    className={`font-mono-clean text-xs mb-2 transition-colors duration-300 ${
                        hovered ? 'text-[#C19A63]' : 'text-[#68786F]'
                    }`}
                >
                    ({service.num})
                </p>
                <h3
                    className={`text-[clamp(1.4rem,2.2vw,1.9rem)] leading-[1.08] tracking-[-0.03em] transition-colors duration-300 ${
                        hovered ? 'text-[#FFFFFF]' : 'text-[#18201C]'
                    }`}
                >
                    <span className="font-[family-name:var(--font-dm-sans)] font-medium">
                        {service.titleLead}{' '}
                    </span>
                    <span className="font-[family-name:var(--font-cormorant)] italic font-normal text-[1.16em]">
                        {service.titleItalic}
                    </span>
                </h3>

                {/* Hover description slides cleanly upward */}
                <div
                    className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        hovered ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0 mt-0'
                    }`}
                >
                    <div className="overflow-hidden">
                        <p className="text-[13px] leading-[1.52] text-[#E6ECE8]/90 line-clamp-2">
                            {service.hoverSummary}
                        </p>
                        <div className="mt-3 flex items-center justify-between text-[11px] font-mono-clean uppercase tracking-[0.14em] text-[#DFC18F]">
                            <span>View treatment →</span>
                            <span className="sm:hidden">Book</span>
                        </div>
                    </div>
                </div>

                {/* Mobile subtle helper line so touch users know it's tappable */}
                <div className="sm:hidden mt-2.5 flex items-center justify-between text-[11px] font-mono-clean uppercase tracking-[0.12em] text-[#68786F]">
                    <span>{service.tag}</span>
                    <span className="text-[#8A5D3B]">Details →</span>
                </div>
            </div>
        </div>
    );
}

/**
 * Exact Palamós 7-Day Horizontal OPENING HOURS card (media_1798478321586_68d67fee.png)
 * Synced to Dr. Wable's verified Monday–Sunday schedule: 10:00–14:30 & 16:00–20:00 IST.
 */
export function OpeningHoursCard({ className = '' }: { className?: string }) {
    const [status, setStatus] = useState({
        open: true,
        text: 'Open daily · 10:00–20:00',
        sub: 'Walk-in & booked visits welcome',
        dayIndex: -1,
    });

    useEffect(() => {
        const initId = setTimeout(() => setStatus(getClinicOpenStatusIST()), 0);
        const id = setInterval(() => setStatus(getClinicOpenStatusIST()), 60000);
        return () => {
            clearTimeout(initId);
            clearInterval(id);
        };
    }, []);

    return (
        <div
            className={`relative rounded-[24px] bg-[#FCFBF7] border border-[#18201C]/[0.09] shadow-[0_22px_60px_-28px_rgba(21,30,26,0.2)] px-5 py-5 sm:px-7 sm:py-6 ${className}`}
        >
            <div className="flex flex-col xl:flex-row xl:items-center gap-5 xl:gap-8">
                {/* Left summary column */}
                <div className="shrink-0 xl:w-[225px] space-y-1.5">
                    <p className="font-mono-clean text-[11px] uppercase tracking-[0.2em] text-[#8A5D3B] font-medium">
                        Opening Hours
                    </p>
                    <p className="text-sm text-[#55615B]">Walk-in &amp; by appointment</p>
                    <div className="pt-1 flex items-center gap-2 text-[13.5px]">
                        <span className="relative flex h-3 w-3 shrink-0 items-center justify-center">
                            {status.open && (
                                <span className="absolute inline-flex h-full w-full rounded-full bg-[#3A845C] opacity-40 animate-ping" />
                            )}
                            <span
                                className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                                    status.open ? 'bg-[#2C6E49]' : 'bg-[#8A5D3B]'
                                }`}
                            />
                        </span>
                        <span className="font-semibold text-[#18201C]">{status.text}</span>
                    </div>
                    <p className="xl:hidden font-mono-clean text-[10px] uppercase tracking-[0.16em] text-[#8A5D3B]/80 pt-1">
                        Swipe days →
                    </p>
                </div>

                {/* Right 7-day horizontal strip */}
                <div className="flex-1 overflow-x-auto pb-1 -mb-1 touch-pan-x snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    <div className="grid grid-cols-7 min-w-[630px] items-stretch">
                        {WABLE_HOURS.map((d, i) => {
                            const isToday = status.dayIndex === d.dayIndex;
                            return (
                                <div
                                    key={d.day}
                                    className={`relative snap-start flex flex-col items-center justify-center text-center px-2 py-3 transition-colors ${
                                        isToday
                                            ? 'rounded-[16px] bg-[#F1E8DA] border border-[#C19A63]/65 shadow-[0_6px_18px_-12px_rgba(138,93,59,0.45)]'
                                            : ''
                                    }`}
                                >
                                    {!isToday && i !== 0 && status.dayIndex !== WABLE_HOURS[i - 1].dayIndex && (
                                        <span
                                            aria-hidden="true"
                                            className="absolute left-0 top-3 bottom-3 w-px bg-[#18201C]/10"
                                        />
                                    )}
                                    <span
                                        className={`text-[13px] font-semibold tracking-[-0.01em] mb-1.5 ${
                                            isToday ? 'text-[#8A5D3B]' : 'text-[#18201C]'
                                        }`}
                                    >
                                        {d.day}
                                    </span>
                                    <span className="font-mono-clean text-[11px] leading-[1.45] text-[#55615B] whitespace-nowrap">
                                        {d.morning}
                                    </span>
                                    <span className="font-mono-clean text-[11px] leading-[1.45] text-[#55615B] whitespace-nowrap">
                                        {d.evening}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}

/**
 * Rolling vertical text reveal helper for editorial nav links & CTAs.
 */
export function RollingText({ label }: { label: string }) {
    return (
        <span className="relative inline-flex overflow-hidden leading-none h-[1.15em]">
            <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                {label}
            </span>
            <span
                aria-hidden="true"
                className="inline-block absolute left-0 top-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
            >
                {label}
            </span>
        </span>
    );
}

export const WABLE_REVEAL = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.16 },
    transition: { duration: 0.65, ease: WABLE_EASE },
} as const;
