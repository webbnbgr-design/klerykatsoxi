import { Scale } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-blue text-white py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-brand-gold rounded-sm flex items-center justify-center">
                <Scale className="text-brand-blue w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-2xl tracking-tight leading-none">
                  Κλαίρη Κατσώχη
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] font-display font-medium text-brand-gold">
                  Δικηγόρος & Διαμεσολαβήτρια
                </span>
              </div>
            </div>
            <p className="text-brand-silver/60 font-sans text-sm max-w-sm leading-relaxed">
              Σύγχρονες νομικές λύσεις και εξειδικευμένη διαμεσολάβηση στη Λάρισα. Εστίαση στην καινοτομία, την ψηφιακή διακυβέρνηση και την τεχνητή νοημοσύνη.
            </p>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-6 text-brand-gold">Σύνδεσμοι</h4>
            <ul className="space-y-4 text-sm font-display font-medium text-brand-silver/80">
              <li><a href="#home" className="hover:text-brand-gold transition-colors">Αρχική</a></li>
              <li><a href="#services" className="hover:text-brand-gold transition-colors">Υπηρεσίες</a></li>
              <li><a href="#profile" className="hover:text-brand-gold transition-colors">Προφίλ</a></li>
              <li><a href="#contact" className="hover:text-brand-gold transition-colors">Επικοινωνία</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-6 text-brand-gold">Επικοινωνία</h4>
            <ul className="space-y-4 text-sm font-display font-medium text-brand-silver/80">
              <li className="flex items-center gap-2">
                <span className="text-brand-gold">T:</span> 2411811952
              </li>
              <li className="flex items-center gap-2">
                <span className="text-brand-gold">E:</span> klerykatsoxi21@gmail.com
              </li>
            </ul>
            <div className="mt-8">
              <p className="text-[10px] uppercase tracking-widest font-display font-bold text-brand-silver/40 mb-2">Μέλος</p>
              <p className="text-xs font-serif font-bold text-brand-silver/80">Δικηγορικός Σύλλογος Λάρισας</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:row justify-between items-center gap-4">
          <p className="text-[10px] uppercase tracking-widest font-display font-medium text-brand-silver/40">
            © {currentYear} Claire Katsochi Law Office. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-[10px] uppercase tracking-widest font-display font-medium text-brand-silver/40">
            <a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
