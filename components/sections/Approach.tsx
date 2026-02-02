"use client";

import { motion } from "framer-motion";

const principles = [
    {
        num: "01",
        title: "Root Cause Discovery",
        desc: "We look beyond symptoms to understand the biological and environmental drivers of your health state."
    },
    {
        num: "02",
        title: "Compassionate Integrated Care",
        desc: "Treatment plans that respect your lifestyle, values, and time while utilizing advanced clinical protocols."
    },
    {
        num: "03",
        title: "Continuous Health Partnership",
        desc: "Healthcare is a journey, not a transaction. We provide ongoing support to maintain your peak vitality."
    }
];

export function Approach() {
    return (
        <section id="approach" className="section-padding bg-accent/5">
            <div className="max-w-5xl mx-auto">
                <div className="max-w-2xl mb-24">
                    <span className="caption mb-4 block text-primary font-bold">03 / Philosophy</span>
                    <h2 className="mb-6 italic">A Quietly Advanced Methodology.</h2>
                    <p className="text-foreground/60 font-light">
                        Our approach blends traditional medical wisdom with modern scientific precision,
                        creating a healthcare experience that feels human and focused.
                    </p>
                </div>

                <div className="space-y-32">
                    {principles.map((principle, i) => (
                        <motion.div
                            key={principle.num}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            className="flex flex-col md:flex-row gap-12 items-start"
                        >
                            <div className="text-6xl md:text-8xl font-heading font-bold text-primary/10 select-none">
                                {principle.num}
                            </div>
                            <div className="pt-4 md:pt-12">
                                <h3 className="text-3xl mb-6">{principle.title}</h3>
                                <p className="text-xl text-foreground/70 max-w-xl font-light leading-relaxed">
                                    {principle.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
