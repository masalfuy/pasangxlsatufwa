import { motion } from "framer-motion";
import { Check } from "lucide-react";

export function WhyFwa() {
  const reasons = [
    "Tidak perlu tarik kabel.",
    "Instalasi cepat.",
    "Unlimited tanpa batas.",
    "Latency rendah.",
    "Jaringan Ultra 5G XL SATU.",
    "Cocok untuk seluruh keluarga."
  ];

  return (
    <section className="py-20 bg-[#020617]">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#050B14] rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute left-0 top-0 w-2 h-full bg-gradient-to-b from-[#00F0FF] to-blue-600" />

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-10 text-center">
            Kenapa Memilih FWA?
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {reasons.map((reason, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5 hover:border-[#00F0FF]/30 transition-all"
              >
                <div className="bg-[#00F0FF]/20 p-2 rounded-full text-[#00F0FF] shrink-0">
                  <Check className="w-5 h-5" />
                </div>
                <span className="text-lg text-gray-200 font-medium">{reason}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
