import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
  const faqs = [
    {
      question: "Apakah unlimited?",
      answer: "Ya, paket XL SATU FWA menawarkan koneksi internet unlimited untuk kenyamanan seluruh anggota keluarga."
    },
    {
      question: "Apakah ada FUP?",
      answer: "Terdapat kebijakan Fair Usage Policy (FUP) sesuai dengan syarat dan ketentuan yang berlaku untuk menjaga kualitas jaringan bagi semua pengguna."
    },
    {
      question: "Berapa lama instalasi?",
      answer: "Proses instalasi biasanya memakan waktu 1-2 jam setelah teknisi tiba di lokasi Anda."
    },
    {
      question: "Apakah perangkat bisa dipindah ke lokasi lain?",
      answer: "Tidak. XL SATU FWA adalah layanan internet fixed (tetap) yang terdaftar pada satu alamat instalasi. Perangkat tidak dapat dipindahkan ke lokasi lain."
    },
    {
      question: "Bagaimana cara mendaftar?",
      answer: "Hubungi Admin kami melalui WhatsApp, informasikan alamat dan kebutuhan Anda, dan kami akan mengatur jadwal instalasi."
    },
    {
      question: "Apakah promo berlaku di seluruh Indonesia?",
      answer: "Promo berlaku di wilayah yang sudah tercover jaringan 5G XL SATU. Hubungi Admin untuk cek ketersediaan di lokasi Anda."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-[#050B14] relative">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Pertanyaan Umum
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-[#020617] border border-white/10 rounded-xl px-6 hover:border-[#00F0FF]/30 transition-colors data-[state=open]:border-[#00F0FF]/40"
              >
                <AccordionTrigger className="text-white font-semibold text-left py-5 hover:text-[#00F0FF] hover:no-underline transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-400 pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
