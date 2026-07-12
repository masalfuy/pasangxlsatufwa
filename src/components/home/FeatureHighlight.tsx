import { motion } from "framer-motion";
import { Clapperboard, Gamepad2, Video, Home, Laptop } from "lucide-react";

export function FeatureHighlight() {
  const highlights = [
    { icon: <Clapperboard className="w-6 h-6" />, label: "Streaming 4K" },
    { icon: <Gamepad2 className="w-6 h-6" />, label: "Gaming" },
    { icon: <Video className="w-6 h-6" />, label: "Video Call" },
    { icon: <Home className="w-6 h-6" />, label: "Smart Home" },
    { icon: <Laptop className="w-6 h-6" />, label: "Kerja dari Rumah" },
  ];

  return (
    <section className="py-20 bg-[#050B14] relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-gradient-to-br from-[#020617] to-[#0a192f] border border-[#00F0FF]/20 rounded-3xl p-8 md:p-12 shadow-[0_0_40px_rgba(0,240,255,0.1)] relative overflow-hidden"
        >
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#00F0FF]/10 rounded-full blur-[80px]" />

          <div className="text-center mb-12 relative z-10">
            <h2 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-[#00F0FF] mb-4 drop-shadow-lg">
              50 Mbps
            </h2>
            <p className="text-2xl md:text-3xl font-bold text-gray-300">
              Cepat, Stabil, Tanpa Kabel.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 md:gap-8 relative z-10">
            {highlights.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/10 hover:border-[#00F0FF]/50 transition-colors hover:bg-white/10 min-w-[120px]"
              >
                <div className="text-[#00F0FF]">
                  {item.icon}
                </div>
                <span className="text-sm font-medium text-gray-300 text-center">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
