import { motion, useScroll, useTransform } from "motion/react";
import { useState, useEffect } from "react";
import { Menu, X, Scale } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Αρχική", href: "#home" },
    { name: "Υπηρεσίες", href: "#services" },
    { name: "Προφίλ", href: "#profile" },
    { name: "Κριτικές", href: "#reviews" },
    { name: "Επικοινωνία", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled ? "bg-white/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 blue-gradient rounded-sm flex items-center justify-center">
            <Scale className="text-brand-gold w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className={`font-serif font-bold text-xl tracking-tight leading-none ${scrolled ? "text-brand-blue" : "text-brand-blue"}`}>
              Κλαίρη Κατσώχη
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-display font-medium text-brand-slate">
              Δικηγόρος & Διαμεσολαβήτρια
            </span>
          </div>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-display font-medium text-brand-blue hover:text-brand-gold transition-colors tracking-wide"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.a
            href="#contact"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-6 py-2.5 blue-gradient text-white text-xs font-display font-bold uppercase tracking-widest rounded-sm hover:shadow-lg transition-all"
          >
            Ραντεβού
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-brand-blue">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-white shadow-xl py-8 flex flex-col items-center gap-6 md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-serif font-medium text-brand-blue"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="px-8 py-3 blue-gradient text-white font-display font-bold uppercase tracking-widest rounded-sm"
          >
            Επικοινωνία
          </a>
        </motion.div>
      )}
    </nav>
  );
}
