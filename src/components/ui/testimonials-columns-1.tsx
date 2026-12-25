"use client";
import React from "react";
import { motion } from "framer-motion";
import type { DemoTestimonial } from "@/lib/clinicDemos";

export const TestimonialsColumn = (props: {
    className?: string;
    testimonials: DemoTestimonial[];
    duration?: number;
}) => {
    return (
        <div className={props.className} style={{ overflow: "hidden" }}>
            <motion.div
                animate={{ translateY: "-50%" }}
                transition={{
                    duration: props.duration || 18,
                    repeat: Infinity,
                    ease: "linear",
                    repeatType: "loop",
                }}
                className="flex flex-col gap-5 pb-5"
            >
                {[0, 1].map((dup) => (
                    <div key={dup} aria-hidden={dup === 1} className="flex flex-col gap-5">
                        {props.testimonials.map(({ text, initials, name, role, accent }, i) => (
                            <div
                                key={`${dup}-${i}`}
                                className="rounded-3xl max-w-xs w-full p-7"
                                style={{
                                    background: "rgba(255,255,255,0.06)",
                                    border: "1px solid rgba(255,255,255,0.12)",
                                }}
                            >
                                <div className="flex gap-1 mb-4">
                                    {[...Array(5)].map((_, s) => (
                                        <svg key={s} xmlns="http://www.w3.org/2000/svg" width="14" height="14"
                                            viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" strokeWidth="1">
                                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                        </svg>
                                    ))}
                                </div>

                                <p className="text-sm leading-relaxed mb-5 text-[#E2E8F0]">
                                    &ldquo;{text}&rdquo;
                                </p>

                                <div className="flex items-center gap-3">
                                    <div
                                        className="h-10 w-10 rounded-full flex items-center justify-center font-bold text-xs text-white shrink-0"
                                        style={{ backgroundColor: accent }}
                                    >
                                        {initials}
                                    </div>
                                    <div className="flex flex-col">
                                        <div className="font-semibold text-sm leading-5 text-[#FCD34D]">
                                            {name}
                                        </div>
                                        <div className="text-xs leading-5 text-[#CBD5E1]">
                                            {role}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ))}
            </motion.div>
        </div>
    );
};
