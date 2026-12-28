import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight } from "lucide-react";

export function CTA() {
  const waLink = "https://wa.me/6283128613838?text=Halo%20Admin%20XL%20SATU,%20Saya%20tertarik%20dengan%20Promo%20Terbatas%20Bayar%203%20Bulan%20Gratis%201%20Bulan.";

  return (
    <section id="contact" className="py-24 bg-[#020617] relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-gradient-to-r from-blue-900/80 to-[#050B14]/80 backdrop-blur-xl border border-[#00F0FF]/40 rounded-3xl p-10 md:p-16 text-center shadow-[0_0_50px_rgba(0,100,255,0.3)] neon-glow"
        >
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-tight">Promo Terbatas!</h2>
            <p className="text-3xl md:text-4xl font-bold text-[#00F0FF] mb-12">
              Bayar 3 Bulan<br/>Gratis 1 Bulan.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-[#00F0FF] hover:bg-[#00F0FF]/90 text-[#020617] px-10 py-7 text-xl font-bold rounded-xl shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all hover:scale-105"
                onClick={() => window.open(waLink, "_blank")}
              >
                Daftar Sekarang
                <ArrowRight className="ml-2 w-6 h-6" />
              </Button>
              <Button
                size="lg"
                className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20bd5a] text-white px-10 py-7 text-xl font-bold rounded-xl shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-all hover:scale-105 flex items-center justify-center gap-2"
                onClick={() => window.open(waLink, "_blank")}
              >
                <MessageCircle className="w-6 h-6" />
                Chat WhatsApp
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
