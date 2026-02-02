"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
    return (
        <section className="min-h-screen flex items-center section-padding pt-32 relative overflow-hidden">
            <div className="max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent-foreground text-xs font-semibold uppercase tracking-wider mb-6">
                        Expert Care • Human Connection
                    </span>
                    <h1 className="mb-6">
                        Healthcare designed for <br />
                        <span className="text-primary italic">humanity.</span>
                    </h1>
                    <p className="max-w-xl mb-10 text-lg md:text-xl text-foreground/70">
                        Expert medical care delivered with empathy and precision. We combine advanced clinical knowledge with a calm, supportive approach to your health.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <button className="px-8 py-4 bg-primary text-white rounded-full font-medium hover:scale-105 transition-transform flex items-center gap-2 shadow-lg shadow-primary/25">
                            Book Appointment <ArrowRight className="w-4 h-4" />
                        </button>
                        <button className="px-8 py-4 bg-white/50 backdrop-blur-sm border border-border rounded-full font-medium hover:bg-white transition-colors">
                            Meet the Team
                        </button>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1.5 }}
                    className="absolute right-[5%] top-1/2 -translate-y-1/2 hidden lg:block"
                >
                    <div className="w-96 h-96 relative">
                        {/* Decorative element */}
                        <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl animate-pulse" />
                        <div className="absolute inset-10 border border-primary/10 rounded-full animate-[spin_20s_linear_infinite]" />
                        <div className="absolute inset-20 border border-accent/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/40"
            >
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Scroll to explore</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-primary/40 to-transparent" />
            </motion.div>
        </section>
    );
}
