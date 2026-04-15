import { motion } from "motion/react";
import { Scale, Users, FileText, Globe, Landmark, Gavel } from "lucide-react";

const services = [
  {
    title: "Δικηγορική Εκπροσώπηση",
    description: "Πλήρης νομική υποστήριξη σε υποθέσεις Αστικού και Εμπορικού Δικαίου, με έμφαση στην αποτελεσματικότητα και τη στρατηγική.",
    icon: Gavel,
    features: ["Αστικό Δίκαιο", "Εμπορικό Δίκαιο", "Εταιρικό Δίκαιο"],
  },
  {
    title: "Διαπιστευμένη Διαμεσολάβηση",
    description: "Εξειδικευμένη επίλυση διαφορών (Κτηματολογικές, Οικογενειακές, Εμπορικές) εκτός δικαστηρίων, εξοικονομώντας χρόνο και πόρους.",
    icon: Scale,
    features: ["Κτηματολογικές Διαφορές", "Οικογενειακή Διαμεσολάβηση", "Εμπορικές Διαφορές"],
  },
  {
    title: "Επίσημες Μεταφράσεις",
    description: "Επίσημες και έγκυρες μεταφράσεις νομικών εγγράφων, συμβάσεων και πιστοποιητικών για κάθε νόμιμη χρήση.",
    icon: Globe,
    features: ["Νομικά Έγγραφα", "Συμβάσεις", "Πιστοποιητικά"],
  },
  {
    title: "Ψηφιακή Διακυβέρνηση & AI",
    description: "Συμβουλευτική υποστήριξη σε θέματα Τεχνητής Νοημοσύνης, Προστασίας Δεδομένων και Ψηφιακού Μετασχηματισμού.",
    icon: FileText,
    features: ["GDPR Compliance", "AI Ethics & Law", "Digital Governance"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-brand-silver/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-display font-bold uppercase tracking-[0.3em] text-brand-gold mb-4">
              Υπηρεσίες
            </h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-brand-blue leading-tight">
              Εξειδικευμένες Νομικές Υπηρεσίες & <span className="italic">Σύγχρονη</span> Διαμεσολάβηση
            </h3>
          </div>
          <p className="text-brand-slate font-sans max-w-sm text-sm leading-relaxed">
            Προσφέρουμε ολοκληρωμένες λύσεις που συνδυάζουν την παραδοσιακή νομική επιστήμη με τις προκλήσεις της ψηφιακής εποχής.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-sm border border-brand-silver/50 hover:border-brand-gold/50 transition-all group hover:shadow-xl"
            >
              <div className="w-12 h-12 blue-gradient rounded-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <service.icon className="text-brand-gold w-6 h-6" />
              </div>
              <h4 className="text-xl font-serif font-bold text-brand-blue mb-4">
                {service.title}
              </h4>
              <p className="text-sm text-brand-slate mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-[11px] font-display font-bold uppercase tracking-wider text-brand-blue/70">
                    <div className="w-1 h-1 bg-brand-gold rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
