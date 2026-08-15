"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { waLink } from "@/config/site";

/**
 * Floating WhatsApp button. Hidden during the hero (first viewport),
 * fades in after the user scrolls past it, and pulses once on first appearance.
 */
export default function WhatsAppFab() {
  const [visible, setVisible] = useState(false);
  const [pulsed, setPulsed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const past = window.scrollY > window.innerHeight * 0.9;
      setVisible(past);
      if (past && !pulsed) setPulsed(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pulsed]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor
          aria-label="Chat with us on WhatsApp"
          className="fixed bottom-5 right-5 z-[70] flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 font-sans text-sm font-medium text-white shadow-[0_16px_40px_-16px_rgba(0,0,0,0.5)]"
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.9 }}
          transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.5 }}
          style={pulsed ? { animation: "pulse-ring 2s ease-out 1" } : undefined}
        >
          <MessageCircle size={18} />
          <span className="hidden sm:inline">Chat with us</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
