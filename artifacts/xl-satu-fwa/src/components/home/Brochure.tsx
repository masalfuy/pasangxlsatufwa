import { motion } from "framer-motion";
import { Download, ZoomIn } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

export function Brochure() {
  return (
    <section id="brosur" className="py-24 bg-[#020617] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Brosur Promo
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg"
          >
            Lihat detail lengkap paket XL SATU FWA Smart
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex justify-center"
        >
          <Dialog>
            <DialogTrigger asChild>
              <div className="relative group cursor-zoom-in max-w-sm w-full">
                <div className="absolute inset-0 bg-gradient-to-r from-[#00F0FF]/20 to-blue-600/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 scale-105" />
                <div className="relative rounded-3xl overflow-hidden border border-[#00F0FF]/30 group-hover:border-[#00F0FF]/70 transition-all duration-300 shadow-[0_0_30px_rgba(0,240,255,0.1)] group-hover:shadow-[0_0_50px_rgba(0,240,255,0.25)] group-hover:-translate-y-2">
                  <img
                    src="/brosur.png"
                    alt="Brosur XL SATU FWA Smart 50 Mbps"
                    className="w-full h-auto object-cover transform group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-[#020617]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3 flex items-center gap-2 text-white font-semibold">
                      <ZoomIn className="w-5 h-5" />
                      Perbesar
                    </div>
                  </div>
                </div>
              </div>
            </DialogTrigger>

            <DialogContent className="bg-[#020617]/95 backdrop-blur-xl border-[#00F0FF]/30 p-2 max-w-2xl w-full">
              <img
                src="/brosur.png"
                alt="Brosur XL SATU FWA Smart 50 Mbps"
                className="w-full h-auto rounded-2xl"
              />
              <a
                href="/brosur.png"
                download="Brosur-XL-SATU-FWA.png"
                className="mt-3 flex items-center justify-center gap-2 bg-[#00F0FF] hover:bg-[#00F0FF]/90 text-[#020617] font-bold py-3 rounded-xl transition-all hover:scale-105 shadow-[0_0_15px_rgba(0,240,255,0.4)]"
              >
                <Download className="w-5 h-5" />
                Unduh Brosur
              </a>
            </DialogContent>
          </Dialog>
        </motion.div>
      </div>
    </section>
  );
}
