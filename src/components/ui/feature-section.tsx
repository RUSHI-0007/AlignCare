"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { ArrowRight } from "lucide-react"

interface Feature {
    id?: string
    step: string
    title?: string
    duration?: string
    feeHint?: string
    content: string
    image: string
    imageAlt?: string
    homeOnly?: boolean
}

interface FeatureStepsProps {
    features: Feature[]
    className?: string
    eyebrow?: string
    title?: string
    demoId?: string
    autoPlayInterval?: number
    imageHeight?: string
}

export function FeatureSteps({
    features,
    className,
    eyebrow = "Our Specializations",
    title = "Our Services",
    demoId = "physio",
    autoPlayInterval = 5500,
    imageHeight = "h-[280px] sm:h-[340px] md:h-[440px]",
}: FeatureStepsProps) {
    const [currentFeature, setCurrentFeature] = useState(0)
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        setCurrentFeature(0)
        setProgress(0)
    }, [demoId, features.length])

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev < 100) {
                    return prev + 100 / (autoPlayInterval / 100)
                }
                setCurrentFeature((idx) => (idx + 1) % features.length)
                return 0
            })
        }, 100)
        return () => clearInterval(timer)
    }, [features.length, autoPlayInterval])

    const active = features[currentFeature] || features[0]

    return (
        <section
            id="services"
            className={cn("py-20 px-5 md:px-10 scroll-mt-20", className)}
            style={{ backgroundColor: '#F0F4FF' }}
        >
            <div className="max-w-6xl mx-auto w-full">
                <div className="text-center mb-12">
                    <p className="text-xs font-semibold tracking-widest uppercase mb-3 text-[#475569]">
                        {eyebrow}
                    </p>
                    <h2
                        className="font-bold text-[#0F1E3C]"
                        style={{ fontSize: 'clamp(1.9rem, 4vw, 2.85rem)', letterSpacing: '-0.025em' }}
                    >
                        {title}
                    </h2>
                    <p className="text-sm text-[#475569] mt-2">
                        Tap any treatment to preview details and book directly.
                    </p>
                </div>

                <div className="flex flex-col md:grid md:grid-cols-2 gap-8 md:gap-12 items-start">
                    {/* Left — selectable treatment list with readable contrast */}
                    <div className="order-2 md:order-1 space-y-3 w-full">
                        {features.map((feature, index) => {
                            const isActive = index === currentFeature
                            const bookHref = feature.homeOnly
                                ? `/booking?demo=${demoId}&type=home&service=${encodeURIComponent(feature.id || '')}`
                                : `/booking?demo=${demoId}&service=${encodeURIComponent(feature.id || '')}`

                            return (
                                <div
                                    key={feature.id || feature.step}
                                    onClick={() => { setCurrentFeature(index); setProgress(0); }}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                            e.preventDefault()
                                            setCurrentFeature(index)
                                            setProgress(0)
                                        }
                                    }}
                                    className="rounded-2xl p-3.5 sm:p-5 border transition-all duration-200 cursor-pointer overflow-hidden"
                                    style={{
                                        backgroundColor: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.88)',
                                        borderColor: isActive ? '#2D5BE3' : '#CBD5E1',
                                        boxShadow: isActive ? '0 10px 28px rgba(45,91,227,0.12)' : '0 2px 10px rgba(15,30,60,0.04)',
                                    }}
                                >
                                    {/* Inline photo on mobile so every card shows its image while scrolling */}
                                    <div className="md:hidden relative w-full h-44 rounded-xl overflow-hidden mb-3.5 bg-[#E2E8F0]">
                                        <Image
                                            src={feature.image}
                                            alt={feature.imageAlt || feature.title || feature.step}
                                            className="w-full h-full object-cover object-center"
                                            fill
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            priority={index === 0}
                                        />
                                        <div
                                            className="absolute inset-0"
                                            style={{ background: 'linear-gradient(to top, rgba(15,30,60,0.68) 0%, transparent 55%)' }}
                                        />
                                        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 text-white">
                                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#5EEAD4]">
                                                {feature.feeHint || feature.step}
                                            </span>
                                            {feature.duration && (
                                                <span className="rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-[#0F1E3C]">
                                                    {feature.duration}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3.5">
                                        <div
                                            className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center border-2 font-bold text-xs"
                                            style={{
                                                backgroundColor: isActive ? '#2D5BE3' : '#EEF2FF',
                                                borderColor: isActive ? '#2D5BE3' : '#C7D2FE',
                                                color: isActive ? '#FFFFFF' : '#1E3A8A',
                                            }}
                                        >
                                            {index + 1}
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                                                <h3 className="font-bold text-base text-[#0F1E3C]">
                                                    {feature.title || feature.step}
                                                </h3>
                                                {feature.duration && (
                                                    <span className="rounded-full bg-[#EEF2FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#1E3A8A]">
                                                        {feature.duration}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-sm leading-relaxed text-[#475569]">
                                                {feature.content}
                                            </p>

                                            <div className="mt-3 space-y-2.5">
                                                <Link
                                                    href={bookHref}
                                                    onClick={(e) => e.stopPropagation()}
                                                    className={cn(
                                                        "inline-flex items-center gap-1.5 text-xs font-bold text-[#2D5BE3] hover:text-[#1E40AF]",
                                                        !isActive && "md:hidden"
                                                    )}
                                                >
                                                    Book this service <ArrowRight size={14} />
                                                </Link>
                                                {isActive && (
                                                    <div className="hidden md:block h-1 rounded-full overflow-hidden bg-[#DCE5FC]">
                                                        <div
                                                            className="h-full rounded-full bg-[#2D5BE3] transition-all duration-100"
                                                            style={{ width: `${Math.min(progress, 100)}%` }}
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>

                    {/* Right — sticky preview image on desktop only */}
                    <div
                        className={cn(
                            "hidden md:block order-1 md:order-2 md:sticky md:top-24 relative w-full overflow-hidden rounded-3xl bg-[#E2E8F0]",
                            imageHeight
                        )}
                        style={{ boxShadow: '0 16px 48px rgba(15,30,60,0.16)' }}
                    >
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={`${demoId}-${active.id || active.step}`}
                                className="absolute inset-0"
                                initial={{ opacity: 0.2, scale: 1.03 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0.2 }}
                                transition={{ duration: 0.35, ease: "easeOut" }}
                            >
                                <Image
                                    src={active.image}
                                    alt={active.imageAlt || active.title || active.step}
                                    className="w-full h-full object-cover object-center"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    priority={currentFeature === 0}
                                />
                                <div
                                    className="absolute inset-0"
                                    style={{ background: 'linear-gradient(to top, rgba(15,30,60,0.72) 0%, transparent 55%)' }}
                                />
                                <div className="absolute bottom-5 left-5 right-5 text-white">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5EEAD4]">
                                        {active.feeHint || active.step}
                                    </p>
                                    <p className="text-lg font-bold leading-snug">{active.title || active.step}</p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    )
}
