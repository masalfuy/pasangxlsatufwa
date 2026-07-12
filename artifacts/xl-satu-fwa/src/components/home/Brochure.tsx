import { motion } from "framer-motion";

export function Brochure() {
  return (
    <section className="relative pt-24 pb-0 bg-[#020617] overflow-hidden flex justify-center">
      {/* Ambient glow behind the image */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-600/20 rounded-full blur-[140px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 w-full max-w-lg px-4"
      >
        <div className="rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(0,100,255,0.3)] border border-white/10">
          <img
            src="/brosur.png"
            alt="Promo XL SATU FWA Smart 50 Mbps"
            className="w-full h-auto block"
            loading="eager"
          />
        </div>
      </motion.div>
    </section>
  );
}
