import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export function FloatingWA() {
  const waLink = "https://wa.me/6283128613838";

  return (
    <motion.a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.5)] hover:bg-[#20bd5a] transition-colors"
      style={{
        animation: "bounce 2s infinite"
      }}
      title="Hubungi Admin XL SATU via WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />
    </motion.a>
  );
}
