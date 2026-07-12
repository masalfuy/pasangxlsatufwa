import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const navLinks = [
    { name: "Beranda", id: "home" },
    { name: "Promo", id: "promo" },
    { name: "Coverage", id: "coverage" },
    { name: "Kontak", id: "contact" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#050B14]/90 backdrop-blur-md border-b border-white/10 shadow-[0_4px_30px_rgba(0,240,255,0.1)] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo("home")}>
          <img src="/logo.jpg" alt="XL Satu" className="h-10 rounded-md object-contain" />
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="text-gray-300 hover:text-[#00F0FF] transition-colors text-sm font-medium tracking-wide uppercase"
            >
              {link.name}
            </button>
          ))}
        </nav>

        <Button
          onClick={() => window.open("https://wa.me/62817744425", "_blank")}
          className="bg-green-500 hover:bg-green-600 text-white border-none transition-all duration-300 rounded-full px-6 font-semibold shadow-[0_0_15px_rgba(34,197,94,0.4)] hover:shadow-[0_0_25px_rgba(34,197,94,0.6)] flex items-center gap-2"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </Button>
      </div>
    </motion.header>
  );
}
