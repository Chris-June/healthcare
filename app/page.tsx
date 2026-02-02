import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Practitioners } from "@/components/sections/Practitioners";
import { Approach } from "@/components/sections/Approach";
import { PatientInfo } from "@/components/sections/PatientInfo";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div>
      <Hero />
      <div className="relative bg-background/80 backdrop-blur-sm">
        <Services />
        <Practitioners />
        <Approach />
        <PatientInfo />
        <Contact />
      </div>

      <footer className="py-20 px-6 border-t border-border bg-muted/20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-heading font-bold">
                L
              </div>
              <span className="font-heading font-medium tracking-tight text-xl">Lumina</span>
            </div>
            <p className="text-sm text-foreground/40 text-center md:text-left">
              © 2026 Lumina Healthcare Practices. <br className="hidden md:block" />
              Human-centric clinical excellence.
            </p>
          </div>

          <div className="flex gap-12 text-sm text-foreground/40 font-medium tracking-widest uppercase">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Accessibility</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
