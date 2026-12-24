
import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sprout, X } from "lucide-react";
import { LanguageContext } from "../context/LanguageContext";

const messages = {
  en: {
    tag: "SPECIAL PLOT VISIT",
    title: "Book Your Plot Visit!",
    button: "Book Now",
  },
  mr: {
    tag: "प्रत्यक्ष प्लॉट व्हिजिट",
    title: "प्रत्यक्ष प्लॉट व्हिजिट बुक करा!",
    button: "आता बुक करा",
  },
  hi: {
    tag: "प्रत्यक्ष प्लॉट विजिट",
    title: "अपनी प्लॉट विजिट बुक करें!",
    button: "अभी बुक करें",
  },
};

export default function FarmVisitAnnouncement() {
  const context = useContext(LanguageContext);
  const language = context?.language || "en";

  const content = messages[language] || messages.en;

  const [isOpen, setIsOpen] = useState(false);

  // Show popup on page load AND whenever language changes
  useEffect(() => {
    setIsOpen(false);

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, [language]);

  // Close popup on scroll or Escape
  useEffect(() => {
    if (!isOpen) return;

    const closeOnScroll = () => {
      setIsOpen(false);
    };

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("scroll", closeOnScroll, {
      passive: true,
    });

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("scroll", closeOnScroll);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/20 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={() => setIsOpen(false)}
        >
          {/* Popup Card */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.5,
              y: 60,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.7,
              y: 40,
            }}
            transition={{
              type: "spring",
              stiffness: 220,
              damping: 16,
            }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-[350px] overflow-hidden rounded-2xl border border-yellow-200 bg-white p-5 shadow-[0_15px_50px_rgba(234,179,8,0.25),0_0_25px_rgba(250,204,21,0.18)] sm:p-6"
          >
            {/* Top Yellow Gradient */}
            <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#244d35] via-[#facc15] to-[#244d35]" />

            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-all duration-300 hover:rotate-90 hover:bg-red-50 hover:text-red-600"
              aria-label="Close popup"
            >
              <X size={17} />
            </button>

            {/* Icon and Content */}
            <div className="flex items-center gap-3 pr-7">
              <motion.div
                animate={{
                  rotate: [0, -10, 10, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 1,
                }}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-yellow-200 bg-gradient-to-br from-yellow-50 to-green-50 text-green-700 shadow-[0_4px_15px_rgba(234,179,8,0.15)]"
              >
                <Sprout size={27} />
              </motion.div>

              <div>
                <span className="text-[10px] font-bold tracking-widest text-[#a18413]">
                  {content.tag}
                </span>

                <h3 className="mt-1 text-base font-bold leading-snug text-[#244d35] sm:text-lg">
                  {content.title}
                </h3>
              </div>
            </div>

            {/* Book Now Button */}
            <Link
              to="/book-farm-visit"
              onClick={() => setIsOpen(false)}
              className="group mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#244d35] px-4 py-3 text-sm font-semibold text-white shadow-[0_5px_18px_rgba(36,77,53,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#347449] hover:shadow-[0_8px_22px_rgba(234,179,8,0.3)]"
            >
              {content.button}

              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                }}
              >
                <ArrowRight size={18} />
              </motion.span>
            </Link>

            {/* Bottom Yellow Glow */}
            <motion.div
              animate={{
                opacity: [0.4, 1, 0.4],
                scaleX: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="absolute bottom-0 left-0 h-1 w-full origin-center bg-gradient-to-r from-[#d4a900] via-[#facc15] to-[#d4a900]"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
