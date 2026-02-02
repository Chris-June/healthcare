"use client";

import { motion } from "framer-motion";
import {
    Stethoscope,
    HeartPulse,
    Brain,
    Dna,
    Users,
    Microscope
} from "lucide-react";

const services = [
    {
        title: "Primary Care",
        desc: "Comprehensive health maintenance and preventative screenings.",
        icon: Stethoscope,
        color: "bg-blue-500/10",
    },
    {
        title: "Cardiology",
        desc: "Advanced heart health diagnostics and treatment plans.",
        icon: HeartPulse,
        color: "bg-red-500/10",
    },
    {
        title: "Neurology",
        desc: "Expert care for neurological conditions and wellness.",
        icon: Brain,
        color: "bg-purple-500/10",
    },
    {
        title: "Genetics",
        desc: "Personalized medicine based on your unique genetic profile.",
        icon: Dna,
        color: "bg-green-500/10",
    },
    {
        title: "Family Health",
        desc: "Integrated care models for all stages of family life.",
        icon: Users,
        color: "bg-orange-500/10",
    },
    {
        title: "Diagnostics",
        desc: "In-house laboratory services for rapid clinical insights.",
        icon: Microscope,
        color: "bg-cyan-500/10",
    },
];

export function Services() {
    return (
        <section id="services" className="section-padding bg-muted/50">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div className="max-w-2xl">
                        <span className="caption mb-4 block text-primary font-bold">01 / Services</span>
                        <h2 className="mb-6">Areas of Specialist Care</h2>
                        <p className="text-foreground/60 leading-relaxed font-light">
                            We provide a broad spectrum of medical services focused on precision,
                            longevity, and patient comfort. Our specialists work together to provide
                            seamless, integrated care.
                        </p>
                    </div>
                    <button className="text-sm font-semibold text-primary hover:underline underline-offset-8 transition-all">
                        View All Specialties
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, i) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="glass p-8 rounded-3xl group hover:border-primary/30 transition-all duration-500 cursor-pointer"
                        >
                            <div className={`w-12 h-12 rounded-2xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                                <service.icon className="w-6 h-6 text-foreground/80" />
                            </div>
                            <h3 className="text-xl mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                            <p className="text-sm text-foreground/60 font-light leading-relaxed">
                                {service.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
