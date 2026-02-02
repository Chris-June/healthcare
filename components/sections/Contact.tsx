"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

export function Contact() {
    return (
        <section id="contact" className="section-padding bg-muted/30">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <span className="caption mb-4 block text-primary font-bold">05 / Connection</span>
                        <h2 className="mb-8">Start your journey toward optimal health.</h2>
                        <p className="text-foreground/60 mb-12 max-w-lg font-light leading-relaxed">
                            We are currently accepting new patients for primary care and specialist
                            consultations. Reach out today to schedule your initial assessment.
                        </p>

                        <div className="space-y-8">
                            {[
                                { icon: Phone, label: "001 234 567 890", sub: "Mon - Fri, 8am - 6pm" },
                                { icon: Mail, label: "hello@luminahealth.com", sub: "General inquiries" },
                                { icon: MapPin, label: "219 Medical Plaza, SF", sub: "Healthcare District" }
                            ].map((item) => (
                                <div key={item.label} className="flex gap-6 items-start">
                                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0">
                                        <item.icon className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-lg">{item.label}</p>
                                        <p className="text-sm text-foreground/40">{item.sub}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="glass p-12 rounded-[2rem]"
                    >
                        <form className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 ml-1">Name</label>
                                    <input type="text" className="w-full bg-white/50 border border-border px-5 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 ml-1">Email</label>
                                    <input type="email" className="w-full bg-white/50 border border-border px-5 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 ml-1">Service of Interest</label>
                                <select className="w-full bg-white/50 border border-border px-5 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all appearance-none cursor-pointer">
                                    <option>Primary Care</option>
                                    <option>Cardiology</option>
                                    <option>Neurology</option>
                                    <option>General Inquiry</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 ml-1">Message</label>
                                <textarea rows={4} className="w-full bg-white/50 border border-border px-5 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"></textarea>
                            </div>
                            <button className="w-full py-5 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                                Send Request
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
