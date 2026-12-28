import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Map, MessageCircle } from "lucide-react";

export function Coverage() {
  const waLink = "https://wa.me/6283128613838?text=Halo%20Admin%20XL%20SATU,%20tolong%20cek%20coverage%20di%20alamat%20saya%20berikut:%20...";

  return (
    <section id="coverage" className="py-24 bg-[#050B14] relative overflow-hidden">
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-[#00F0FF]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center bg-gradient-to-r from-[#020617] to-[#0a192f] p-10 md:p-16 rounded-3xl border border-[#00F0FF]/30 shadow-[0_0_30px_rgba(0,240,255,0.15)]"
        >
          <div className="mx-auto bg-[#00F0FF]/20 w-20 h-20 rounded-full flex items-center justify-center mb-8 shadow-[0_0_15px_rgba(0,240,255,0.4)]">
            <Map className="w-10 h-10 text-[#00F0FF]" />
          </div>

          <h2 className="text-4xl font-bold text-white mb-6">Cek Area Coverage</h2>
          <p className="text-xl text-gray-300 mb-10 max-w-xl mx-auto leading-relaxed">
            Layanan tersedia untuk semua wilayah yang sudah tercover jaringan <span className="text-[#00F0FF] font-semibold">5G XL SATU</span>.
          </p>

          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg" className="bg-[#00F0FF] hover:bg-[#00F0FF]/90 text-[#020617] px-10 py-6 text-xl font-bold rounded-xl shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all hover:scale-105">
                CEK AREA
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-[#0f172a] border-[#00F0FF]/30 text-white sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-white mb-2">Cek Ketersediaan Jaringan</DialogTitle>
                <DialogDescription className="text-gray-300 text-base">
                  Masukkan alamat Anda atau hubungi Admin untuk pengecekan coverage secara akurat.
                </DialogDescription>
              </DialogHeader>
              <div className="flex justify-center mt-6">
                <Button
                  onClick={() => window.open(waLink, "_blank")}
                  className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-6 text-lg font-bold rounded-xl shadow-[0_0_15px_rgba(37,211,102,0.3)] transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-6 h-6" /> Chat Admin Sekarang
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </motion.div>
      </div>
    </section>
  );
}
