import { motion } from "framer-motion";
import { Star } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Budi Santoso",
      text: "Internet stabil.",
    },
    {
      name: "Siti Aminah",
      text: "Streaming lancar.",
    },
    {
      name: "Andi Saputra",
      text: "Instalasi cepat.",
    }
  ];

  return (
    <section className="py-24 bg-[#020617] relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Apa Kata Pelanggan Kami
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testi, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#050B14] border border-white/10 p-8 rounded-2xl flex flex-col items-center text-center shadow-lg hover:border-[#00F0FF]/30 transition-colors"
            >
              <div className="flex items-center gap-1 mb-6 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-current" />
                ))}
              </div>
              <p className="text-xl font-medium text-white mb-6">"{testi.text}"</p>
              <p className="text-gray-400 font-medium">{testi.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
