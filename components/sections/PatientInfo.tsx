"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown, FileText, Calendar, CreditCard } from "lucide-react";

const faqs = [
    {
        q: "How do I prepare for my first visit?",
        a: "Please arrive 15 minutes early and bring your insurance card, photo ID, and a list of any current medications. We also recommend bringing any previous recent medical records.",
        category: "Preparation",
        icon: FileText
    },
    {
        q: "Do you accept my insurance provider?",
        a: "We accept most major PPO plans and select HMOs. Please contact our front desk with your policy details for a complimentary coverage verification.",
        category: "Insurance",
        icon: CreditCard
    },
    {
        q: "How long are standard appointments?",
        a: "Initial consultations typically last 60 minutes. Follow-up visits range from 20 to 45 minutes depending on the complexity of care needed.",
        category: "Scheduling",
        icon: Calendar
    }
];

export function PatientInfo() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="info" className="section-padding">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-20">
                    <span className="caption mb-4 block text-accent font-bold">04 / Clarity</span>
                    <h2 className="mb-6">Patient Resources</h2>
                    <p className="text-foreground/60 font-light">
                        Everything you need to know before stepping into our clinic.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <div
                            key={faq.q}
                            className="glass rounded-2xl overflow-hidden transition-all duration-300"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-primary/5 transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="p-2 rounded-lg bg-white shadow-sm">
                                        <faq.icon className="w-5 h-5 text-primary" />
                                    </div>
                                    <span className="font-semibold text-lg">{faq.q}</span>
                                </div>
                                <ChevronDown className={`w-5 h-5 transition-transform duration-500 ${openIndex === i ? 'rotate-180' : ''}`} />
                            </button>

                            <AnimatePresence>
                                {openIndex === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-8 pb-8 pt-2 text-foreground/60 leading-relaxed font-light ml-14">
                                            {faq.a}
                                            <div className="mt-6">
                                                <button className="text-xs font-bold text-primary flex items-center gap-2 hover:translate-x-2 transition-transform">
                                                    Learn More about {faq.category}
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
