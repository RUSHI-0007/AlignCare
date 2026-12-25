"use client";
import { useActiveDemo } from "@/store/useDemoStore";
import { TestimonialsColumn } from "./testimonials-columns-1";

export default function TestimonialMarquee() {
    const demo = useActiveDemo();
    const firstColumn = demo.testimonials.slice(0, 2);
    const secondColumn = demo.testimonials.slice(2, 4);
    const thirdColumn = demo.testimonials.slice(4, 6);

    return (
        <section className="relative overflow-hidden py-24 px-6" style={{ backgroundColor: "#0F1E3C" }}>
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col items-center text-center mb-12">
                    <div
                        className="mb-4 px-4 py-1 rounded-full border text-xs font-semibold tracking-widest uppercase"
                        style={{ borderColor: "rgba(96,165,250,0.45)", color: "#BFDBFE" }}
                    >
                        Sample Reviews Layout
                    </div>
                    <h2
                        className="font-bold text-white"
                        style={{ fontSize: "clamp(1.85rem, 3.5vw, 2.65rem)" }}
                    >
                        {demo.testimonialsHeading.lead}{" "}
                        <span style={{ color: "#60A5FA" }}>{demo.testimonialsHeading.accent}</span>
                    </h2>
                    <p className="mt-3 text-sm max-w-lg text-[#CBD5E1]">
                        {demo.testimonialsHeading.sub}
                    </p>
                </div>

                <div
                    className="flex justify-center gap-6 max-h-[540px] overflow-hidden"
                    style={{ maskImage: "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)" }}
                >
                    <TestimonialsColumn testimonials={firstColumn} duration={20} />
                    <TestimonialsColumn testimonials={secondColumn} duration={24} className="hidden md:block" />
                    <TestimonialsColumn testimonials={thirdColumn} duration={22} className="hidden lg:block" />
                </div>
            </div>
        </section>
    );
}
