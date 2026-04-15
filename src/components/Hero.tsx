import { motion } from "motion/react";
import { ArrowRight, Shield, Cpu, Scale } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-silver/30 -skew-x-12 translate-x-1/4 z-0" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-blue/5 rounded-full mb-6">
            <span className="w-2 h-2 bg-brand-gold rounded-full animate-pulse" />
            <span className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-blue">
              Tech-Forward Legal Practice
            </span>
          </div>
          
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-brand-blue leading-[0.9] mb-8">
            Σύγχρονες <br />
            <span className="text-brand-gold italic">Νομικές</span> Λύσεις
          </h1>
          
          <p className="text-xl text-brand-slate font-sans font-light max-w-lg mb-10 leading-relaxed">
            Εξειδικευμένη Διαμεσολάβηση και Νομική Εκπροσώπηση με έμφαση στην καινοτομία, την Ψηφιακή Διακυβέρνηση και την Τεχνητή Νοημοσύνη.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="px-8 py-4 blue-gradient text-white font-display font-bold uppercase tracking-widest rounded-sm flex items-center gap-3 hover:shadow-2xl transition-all group"
            >
              Κλείστε Ραντεβού
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#services"
              className="px-8 py-4 border border-brand-blue/20 text-brand-blue font-display font-bold uppercase tracking-widest rounded-sm hover:bg-brand-blue/5 transition-all"
            >
              Υπηρεσίες
            </a>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-brand-silver pt-8">
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-serif font-bold text-brand-blue">15+</span>
              <span className="text-[10px] uppercase tracking-wider font-display font-medium text-brand-slate">Έτη Εμπειρίας</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-serif font-bold text-brand-blue">500+</span>
              <span className="text-[10px] uppercase tracking-wider font-display font-medium text-brand-slate">Υποθέσεις</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-serif font-bold text-brand-blue">100%</span>
              <span className="text-[10px] uppercase tracking-wider font-display font-medium text-brand-slate">Αφοσίωση</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="aspect-[4/5] rounded-sm overflow-hidden shadow-2xl relative">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200"
              alt="Modern Law Office"
              className="w-full h-full object-cover grayscale-[0.2] hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-blue/10 mix-blend-multiply" />
          </div>

          {/* Floating Cards */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-12 top-1/4 p-6 glass-card rounded-sm max-w-[200px]"
          >
            <Scale className="text-brand-gold mb-3" />
            <h3 className="font-serif font-bold text-brand-blue mb-1">Διαμεσολάβηση</h3>
            <p className="text-[10px] text-brand-slate leading-tight">Εξειδικευμένη επίλυση διαφορών με κύρος.</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-8 bottom-1/4 p-6 glass-card rounded-sm max-w-[200px]"
          >
            <Cpu className="text-brand-gold mb-3" />
            <h3 className="font-serif font-bold text-brand-blue mb-1">AI & Law</h3>
            <p className="text-[10px] text-brand-slate leading-tight">Νομική υποστήριξη στην ψηφιακή εποχή.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
