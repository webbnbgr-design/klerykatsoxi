import { motion } from "motion/react";
import { Award, BookOpen, ShieldCheck, Zap } from "lucide-react";

export default function Profile() {
  return (
    <section id="profile" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-sm overflow-hidden shadow-2xl relative z-10">
              <img
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=1200"
                alt="Modern Law Office Interior"
                className="w-full h-full object-cover grayscale"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-blue/20 mix-blend-multiply" />
            </div>
            {/* Decorative background box */}
            <div className="absolute -top-8 -left-8 w-full h-full border-2 border-brand-gold/20 rounded-sm z-0" />
            
            <div className="absolute -bottom-8 -right-8 p-8 blue-gradient text-white rounded-sm shadow-2xl z-20 max-w-[280px]">
              <Zap className="text-brand-gold mb-4 w-8 h-8" />
              <h4 className="text-xl font-serif font-bold mb-2">Καινοτομία & AI</h4>
              <p className="text-xs font-sans font-light opacity-80 leading-relaxed">
                Ενεργή συμμετοχή στο "Rythmisis", εξερευνώντας τα όρια της Τεχνητής Νοημοσύνης στη Νομική Επιστήμη.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-display font-bold uppercase tracking-[0.3em] text-brand-gold mb-4">
              Το Προφίλ
            </h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-brand-blue mb-8 leading-tight">
              Κλαίρη Κατσώχη <br />
              <span className="text-brand-slate text-2xl font-sans font-light italic">Δικηγόρος & Διαμεσολαβήτρια</span>
            </h3>
            
            <div className="space-y-6 text-brand-slate font-sans leading-relaxed">
              <p>
                Απόφοιτος της Νομικής Σχολής και ενεργό μέλος του Δικηγορικού Συλλόγου Λάρισας (ΔΣΛ), η Κλαίρη Κατσώχη συνδυάζει την πολυετή εμπειρία στη μάχιμη δικηγορία με μια σύγχρονη, τεχνολογικά προηγμένη προσέγγιση.
              </p>
              <p>
                Ως Διαπιστευμένη Διαμεσολαβήτρια, εξειδικεύεται στην εξωδικαστική επίλυση διαφορών, προσφέροντας λύσεις που χαρακτηρίζονται από ταχύτητα, εχεμύθεια και νομική αρτιότητα.
              </p>
              <p>
                Η ενασχόλησή της με την Ψηφιακή Διακυβέρνηση και τη συμμετοχή της σε πρωτοβουλίες όπως το "Rythmisis" υπογραμμίζουν τη δέσμευσή της στην ενσωμάτωση της Τεχνητής Νοημοσύνης και των νέων τεχνολογιών στην καθημερινή νομική πρακτική.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-brand-gold/10 rounded-sm">
                  <Award className="text-brand-gold w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-serif font-bold text-brand-blue text-sm">Πιστοποιήσεις</h5>
                  <p className="text-[10px] text-brand-slate uppercase tracking-wider font-display font-bold">ΔΣΛ & Διαμεσολάβηση</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-brand-gold/10 rounded-sm">
                  <BookOpen className="text-brand-gold w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-serif font-bold text-brand-blue text-sm">Εκπαίδευση</h5>
                  <p className="text-[10px] text-brand-slate uppercase tracking-wider font-display font-bold">Νομική Σχολή</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
