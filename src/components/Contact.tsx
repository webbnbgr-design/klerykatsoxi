import { motion } from "motion/react";
import { Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-display font-bold uppercase tracking-[0.3em] text-brand-gold mb-4">
              Επικοινωνία
            </h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-brand-blue mb-8 leading-tight">
              Είμαστε στη <span className="italic">Διάθεσή</span> σας
            </h3>
            
            <p className="text-brand-slate font-sans mb-12 leading-relaxed max-w-md">
              Επισκεφθείτε το γραφείο μας στο κέντρο της Λάρισας ή επικοινωνήστε μαζί μας για να προγραμματίσουμε μια συνάντηση ή διαμεσολάβηση.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-full bg-brand-blue/5 flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-all duration-300">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-brand-blue text-lg">Διεύθυνση</h4>
                  <p className="text-brand-slate">Παπαναστασίου 70, Λάρισα, 41222</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-full bg-brand-blue/5 flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-all duration-300">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-brand-blue text-lg">Τηλέφωνο</h4>
                  <p className="text-brand-slate">2411811952</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-full bg-brand-blue/5 flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-all duration-300">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-brand-blue text-lg">Email</h4>
                  <p className="text-brand-slate">klerykatsoxi21@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-full bg-brand-blue/5 flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-all duration-300">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-brand-blue text-lg">Ωράριο</h4>
                  <p className="text-brand-slate">Δευτέρα - Παρασκευή: 09:00 - 18:00</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[500px] rounded-sm overflow-hidden shadow-2xl border border-brand-silver"
          >
            {/* Placeholder for Google Map */}
            <iframe
              title="Office Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3101.4444!2d22.416!3d39.639!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13588df!2sPapanastasiou%2070%2C%20Larisa%20412%2022!5e0!3m2!1sen!2sgr!4v1620000000000!5m2!1sen!2sgr"
              className="w-full h-full grayscale contrast-[1.2] invert-[0.05]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            
            <div className="absolute bottom-6 left-6 right-6 p-6 glass-card rounded-sm flex justify-between items-center">
              <div>
                <h5 className="font-serif font-bold text-brand-blue">Βρείτε μας στο χάρτη</h5>
                <p className="text-[10px] text-brand-slate uppercase tracking-widest font-display font-bold">Παπαναστασίου 70, Λάρισα</p>
              </div>
              <a
                href="https://goo.gl/maps/placeholder"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 blue-gradient rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
              >
                <ExternalLink size={18} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
