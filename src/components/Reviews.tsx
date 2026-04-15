import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Ιωάννης Παπαδόπουλος",
    role: "Επιχειρηματίας",
    text: "Η κα Κατσώχη επέδειξε εξαιρετικό επαγγελματισμό και βαθιά γνώση του εμπορικού δικαίου. Η καθοδήγησή της ήταν καθοριστική για την επιχείρησή μου.",
    rating: 5,
  },
  {
    name: "Μαρία Γεωργίου",
    role: "Ιδιώτης",
    text: "Η διαδικασία της διαμεσολάβησης ήταν μια αποκάλυψη. Λύσαμε μια χρόνια οικογενειακή διαφορά μέσα σε λίγες ώρες, χάρη στην ψυχραιμία και την εμπειρία της.",
    rating: 5,
  },
  {
    name: "Νικόλαος Σταματίου",
    role: "CEO, Tech Solutions",
    text: "Εντυπωσιάστηκα από την εξειδίκευσή της σε θέματα AI και ψηφιακής διακυβέρνησης. Είναι η μοναδική δικηγόρος στη Λάρισα που κατανοεί πραγματικά την τεχνολογία.",
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-brand-blue text-white overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 border border-white rounded-full" />
        <div className="absolute bottom-10 right-10 w-96 h-96 border border-white rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-display font-bold uppercase tracking-[0.3em] text-brand-gold mb-4">
            Κριτικές
          </h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Τι λένε οι <span className="italic">Πελάτες</span> μας
          </h3>
          <div className="w-24 h-1 bg-brand-gold mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 backdrop-blur-sm p-10 rounded-sm border border-white/10 relative group hover:bg-white/10 transition-all"
            >
              <Quote className="absolute top-6 right-6 text-brand-gold/20 w-12 h-12 group-hover:text-brand-gold/40 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                ))}
              </div>

              <p className="text-lg font-serif italic mb-8 leading-relaxed opacity-90">
                "{review.text}"
              </p>

              <div>
                <h4 className="font-serif font-bold text-xl text-brand-gold">{review.name}</h4>
                <p className="text-[10px] uppercase tracking-widest font-display font-medium opacity-60">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
