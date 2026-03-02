"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CalendlyModalProps {
  isOpen: boolean;
  onClose: () => void;
  url: string;
}

export default function CalendlyModal({
  isOpen,
  onClose,
  url,
}: CalendlyModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.9, y: 40 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 40 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-4xl rounded-3xl overflow-hidden "
          >
            {/* Custom Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:scale-110 transition"
            >
              <X size={18} />
            </button>

            {/* Calendly Inline Widget */}
            <div
              className="calendly-inline-widget w-full h-[700px]"
              data-url={url}
              style={{ minWidth: "320px", height: "700px" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}