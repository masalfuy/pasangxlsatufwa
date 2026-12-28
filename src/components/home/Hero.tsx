import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, MessageCircle, ArrowRight } from "lucide-react";

export function Hero() {
  const waLink = "https://wa.me/6283128613838?text=Halo%20Admin%20XL%20SATU,%20Saya%20ingin%20berlangganan%20Paket%20FWA%20Smart%2050%20Mbps.";

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-[#020617]">
      {/* Background Elements */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-[#00F0FF]/10 rounded-full blur-[100px] pointer-events-none z-0" />
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 z-0 mix-blend-screen"
        style={{ backgroundImage: 'url(/hero-bg.jpg)' }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="flex flex-wrap gap-2 mb-6">
              {["Ultra 5G", "Tanpa Kabel", "Unlimited", "Gratis Instalasi"].map((badge, i) => (
                <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-gray-300 backdrop-blur-sm">
                  <Check className="w-4 h-4 text-[#00F0FF]" /> {badge}
                </span>
              ))}
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-[1.1] tracking-tight mb-4">
              Wifi Rumah Terbaru<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-blue-500">
                Yang Selalu Bisa Diandalkan
              </span>
            </h1>

            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              Internet rumah tanpa kabel menggunakan jaringan XL SATU Ultra 5G.
              Cocok untuk rumah, UMKM, kantor, kos, dan usaha.
            </p>

            <div className="mb-10 p-6 rounded-2xl bg-gradient-to-r from-[#00F0FF]/10 to-blue-600/10 border border-[#00F0FF]/30 neon-glow inline-block backdrop-blur-md">
              <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-wider text-center leading-tight">
                Bayar 3 Bulan<br/>
                <span className="text-[#00F0FF]">Dapat 4 Bulan</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white px-8 py-6 rounded-xl text-lg font-bold shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all hover:scale-105"
                onClick={() => window.open(waLink, "_blank")}
              >
                Daftar Sekarang
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-[#00F0FF]/50 text-[#00F0FF] hover:bg-[#00F0FF]/10 px-8 py-6 rounded-xl text-lg font-bold transition-all hover:scale-105 bg-[#020617]/50 backdrop-blur-sm"
                onClick={() => window.open(waLink, "_blank")}
              >
                <MessageCircle className="mr-2 w-5 h-5" />
                Chat WhatsApp
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.2)] border border-[#00F0FF]/30 group hover:border-[#00F0FF]/60 transition-all duration-500 hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-transparent to-transparent opacity-60 z-10" />
              <img
                src="/hero-bg.jpg"
                alt="XL Satu FWA"
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                loading="eager"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
