"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";

const doctors = [
    {
        name: "Dr. Julian Vance",
        role: "Chief of Medicine",
        specialty: "Internal Medicine & Diagnostics",
        edu: "Johns Hopkins University",
        img: "/practitioners/doctor1.png",
        bio: "Dr. Vance focus on root-cause analysis and integrated treatment pathways, bringing over 20 years of clinical excellence."
    },
    {
        name: "Dr. Elara Sterling",
        role: "Senior Practitioner",
        specialty: "Neurology & Wellness",
        edu: "Stanford Medical School",
        img: "/practitioners/doctor2.png",
        bio: "Specializing in the intersection of neurological health and preventative wellness, Dr. Sterling offers a uniquely holistic approach."
    }
];

export function Practitioners() {
    return (
        <section id="practitioners" className="section-padding">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-24">
                    <span className="caption mb-4 block text-accent font-bold">02 / Clinical Team</span>
                    <h2 className="mb-6">The People Behind the Care</h2>
                    <div className="w-24 h-[1px] bg-border mx-auto" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    {doctors.map((doctor, i) => (
                        <motion.div
                            key={doctor.name}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex flex-col md:flex-row gap-10 items-center md:items-start"
                        >
                            <div className="w-full md:w-1/2 aspect-[4/5] rounded-3xl overflow-hidden relative group">
                                <img
                                    src={doctor.img}
                                    alt={doctor.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                            </div>

                            <div className="w-full md:w-1/2 space-y-6">
                                <div>
                                    <h3 className="text-2xl mb-1">{doctor.name}</h3>
                                    <p className="text-primary font-medium text-sm">{doctor.role}</p>
                                </div>

                                <p className="text-foreground/60 leading-relaxed italic">
                                    "{doctor.bio}"
                                </p>

                                <div className="space-y-4 pt-4 border-t border-border">
                                    <div className="flex items-center gap-3 text-sm text-foreground/80 font-medium">
                                        <Award className="w-4 h-4 text-accent" />
                                        <span>{doctor.specialty}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-foreground/60">
                                        <GraduationCap className="w-4 h-4" />
                                        <span>{doctor.edu}</span>
                                    </div>
                                </div>

                                <button className="text-xs uppercase tracking-widest font-bold text-foreground/40 hover:text-primary transition-colors">
                                    View Full Credentials
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
