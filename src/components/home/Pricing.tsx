import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";

const packages = [
  {
    id: "fwa-50",
    name: "FWA Smart",
    speed: "50 Mbps",
    subtitle: "Unlimited • Ultra 5G • Tanpa Kabel",
    promoText: "Bayar 3 Bulan\nGratis 1 Bulan",
    originalPrice: "Rp222.000",
    promoPrice: "Rp180.375",
    promoPeriod: "/bulan",
    note: "Sudah termasuk 4 bulan pertama",
    totalPrice: "Rp721.500",
    popular: true,
    discountBadge: "HEMAT 19%",
    features: [
      "Gratis Instalasi",
      "Gratis 1 Bulan",
      "Unlimited",
      "Tanpa Kabel",
      "Ultra 5G",
      "Cocok untuk Rumah",
      "Streaming 4K",
      "Gaming",
      "Video Call",
      "Work From Home",
    ],
    message: "Halo Admin XL SATU,%0ASaya ingin berlangganan Paket FWA Smart 50 Mbps.%0AMohon informasi pemasangan di lokasi saya."
  },
  {
    id: "fwa-100",
    name: "FWA Smart",
    speed: "100 Mbps",
    subtitle: "Unlimited • Ultra 5G • Tanpa Kabel",
    promoText: "Bayar 3 Bulan\nGratis 1 Bulan",
    originalPrice: "Rp233.100",
    promoPrice: "Rp219.225",
    promoPeriod: "/bulan",
    note: "Setara selama promo\nBayar 3 bulan untuk mendapatkan 4 bulan layanan.",
    totalPrice: "Rp876.900",
    popular: false,
    discountBadge: "HEMAT 6%",
    features: [
      "Gratis Instalasi",
      "Gratis 1 Bulan",
      "Unlimited",
      "Ultra 5G",
      "Cocok Rumah & Usaha",
      "Streaming 4K",
      "Gaming",
      "Banyak Perangkat",
    ],
    message: "Halo Admin XL SATU,%0ASaya ingin berlangganan Paket FWA Smart 100 Mbps.%0AMohon informasi pemasangan di lokasi saya."
  }
];

export function Pricing() {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);

  const handleSelect = (id: string, message: string) => {
    if (selectedPackage === id) {
      window.open(`https://wa.me/6283128613838?text=${message}`, "_blank");
    } else {
      setSelectedPackage(id);
    }
  };

  return (
    <section id="promo" className="py-24 relative overflow-hidden bg-[#020617]">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Pilih Paket Internet Rumah
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {packages.map((pkg, index) => {
            const isSelected = selectedPackage === pkg.id;

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                className={`relative group rounded-3xl p-8 transition-all duration-300 bg-[#050B14]/80 backdrop-blur-xl border cursor-pointer
                  ${isSelected ? 'border-[#FFD700] shadow-[0_0_30px_rgba(255,215,0,0.3)] scale-[1.02]' : 'border-[#00F0FF]/30 hover:border-[#00F0FF] hover:shadow-[0_0_30px_rgba(0,240,255,0.2)] hover:-translate-y-2'}
                `}
                onClick={() => setSelectedPackage(pkg.id)}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 right-8 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1 shadow-lg">
                    <Flame className="w-4 h-4" /> PALING LARIS
                  </div>
                )}

                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-bold text-white">{pkg.name}</h3>
                    <span className="bg-[#00F0FF]/20 text-[#00F0FF] px-3 py-1 rounded-full text-sm font-bold border border-[#00F0FF]/30">
                      {pkg.discountBadge}
                    </span>
                  </div>
                  <p className="text-4xl font-black text-[#00F0FF]">{pkg.speed}</p>
                  <p className="text-gray-400 text-sm mt-1">{pkg.subtitle}</p>
                </div>

                <div className="mb-6 p-4 rounded-2xl bg-gradient-to-br from-[#00F0FF]/10 to-blue-900/30 border border-[#00F0FF]/20">
                  <p className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-2">Harga Promo</p>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-3xl font-black text-white">{pkg.promoPrice}</span>
                    <span className="text-gray-400 text-sm">{pkg.promoPeriod}</span>
                  </div>
                  <p className="text-gray-500 text-sm line-through">{pkg.originalPrice}/bulan</p>
                  <div className="mt-3 pt-3 border-t border-white/10">
                    <p className="text-[#00F0FF] font-bold text-sm whitespace-pre-line">{pkg.promoText}</p>
                    <p className="text-gray-400 text-xs mt-1 whitespace-pre-line">{pkg.note}</p>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-gray-400 text-xs">Total bayar:</span>
                    <span className="text-white font-bold text-sm">{pkg.totalPrice}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-300">
                      <div className="bg-[#00F0FF]/20 p-1 rounded-full text-[#00F0FF] shrink-0">
                        <Check className="w-4 h-4" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full py-6 text-lg font-bold rounded-xl transition-all duration-300 relative overflow-hidden ${
                    isSelected
                      ? "bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-[0_0_20px_rgba(37,211,102,0.4)]"
                      : "bg-[#00F0FF] hover:bg-[#00F0FF]/90 text-[#020617] shadow-[0_0_15px_rgba(0,240,255,0.4)]"
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelect(pkg.id, pkg.message);
                  }}
                >
                  {isSelected ? (
                    <span className="flex items-center justify-center gap-2">
                      <Check className="w-5 h-5" /> Lanjut WhatsApp
                    </span>
                  ) : (
                    "Pilih Paket"
                  )}
                </Button>

                <AnimatePresence>
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FFD700] text-[#020617] px-4 py-1 rounded-full text-sm font-bold shadow-lg flex items-center gap-1"
                    >
                      <Check className="w-4 h-4" /> Paket Dipilih
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
