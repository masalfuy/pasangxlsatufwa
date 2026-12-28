import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle, Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      if (mobileOpen) setMobileOpen(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileOpen]);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    // Tunggu animasi close selesai sebelum scroll
    setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;
      const navHeight = 72; // tinggi navbar fixed
      const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: "smooth" });
    }, 150);
  };

  const navLinks = [
    { name: "Beranda", id: "home" },
    { name: "Promo", id: "promo" },
    { name: "Coverage", id: "coverage" },
    { name: "Kontak", id: "contact" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? "bg-[#050B14]/95 backdrop-blur-md border-b border-white/10 shadow-[0_4px_30px_rgba(0,240,255,0.1)] py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => scrollTo("home")}
          >
            <img
              src="/logo.jpg"
              alt="XL Satu"
              className="h-10 rounded-md object-contain"
            />
          </div>

          {/* Desktop nav */}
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

          {/* Desktop CTA */}
          <Button
            onClick={() => window.open("https://wa.me/62817744425", "_blank")}
            className="hidden md:flex bg-green-500 hover:bg-green-600 text-white border-none transition-all duration-300 rounded-full px-6 font-semibold shadow-[0_0_15px_rgba(34,197,94,0.4)] hover:shadow-[0_0_25px_rgba(34,197,94,0.6)] items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </Button>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="fixed top-[60px] left-0 right-0 z-40 bg-[#050B14]/98 backdrop-blur-md border-b border-white/10 shadow-lg"
          >
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="text-gray-200 hover:text-[#00F0FF] hover:bg-white/5 transition-colors text-base font-medium tracking-wide uppercase py-3 px-4 rounded-lg text-left"
                >
                  {link.name}
                </button>
              ))}
              <Button
                onClick={() => {
                  setMobileOpen(false);
                  window.open("https://wa.me/6283128613838", "_blank");
                }}
                className="mt-3 bg-green-500 hover:bg-green-600 text-white border-none rounded-full px-6 py-5 font-semibold flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
