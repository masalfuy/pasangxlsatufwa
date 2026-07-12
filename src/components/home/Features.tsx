import { motion } from "framer-motion";
import { Shield, Users, MapPin, Gauge } from "lucide-react";

const features = [
  {
    icon: <Shield className="w-8 h-8 text-[#00F0FF]" />,
    title: "Anti Kendala Kabel Putus",
    description: "Internet tanpa kabel sehingga lebih praktis dan minim gangguan."
  },
  {
    icon: <Users className="w-8 h-8 text-[#00F0FF]" />,
    title: "Unlimited untuk Keluarga",
    description: "Streaming, belajar, bekerja dan bermain lebih nyaman."
  },
  {
    icon: <MapPin className="w-8 h-8 text-[#00F0FF]" />,
    title: "Coverage 5G XL SATU",
    description: "Bisa digunakan di semua wilayah yang sudah tercover jaringan 5G XL SATU."
  },
  {
    icon: <Gauge className="w-8 h-8 text-[#00F0FF]" />,
    title: "Jaringan Stabil",
    description: "Kecepatan stabil untuk kebutuhan sehari-hari."
  }
];

export function Features() {
  return (
    <section id="keunggulan" className="py-24 bg-[#050B14] relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Keunggulan XL SATU FWA
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg"
          >
            Internet rumah masa kini, tanpa ribet, tanpa kabel.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#020617] border border-white/10 rounded-2xl p-6 hover:border-[#00F0FF]/40 transition-all hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(0,240,255,0.1)] group"
            >
              <div className="bg-[#00F0FF]/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-[#00F0FF]/20 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
