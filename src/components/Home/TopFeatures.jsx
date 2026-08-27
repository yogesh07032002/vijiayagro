
import React, { useContext, useEffect, useRef, useState } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import { Tractor, Leaf, Settings } from "lucide-react";

const TopFeatures = () => {
  const { language } = useContext(LanguageContext);

  const sectionRef = useRef(null);
  const [animate, setAnimate] = useState(false);

  // ================= SCROLL TRIGGER =================
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const currentScrollY = window.scrollY;
        const isScrollingDown = currentScrollY > lastScrollY;

        if (entry.isIntersecting && isScrollingDown) {
          setAnimate(true);
          observer.disconnect();
        }

        lastScrollY = currentScrollY;
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // ================= MULTI LANGUAGE DATA =================
  const data = {
    mr: [
      {
        id: "01",
        title: "नवीन तंत्रज्ञानाचा\nवापर",
        icon: <Tractor size={20} />,
      },
      {
        id: "02",
        title: "आरोग्यदायी अन्न\nउत्पादन",
        icon: <Leaf size={20} />,
      },
      {
        id: "03",
        title: "शेती व्यवस्थेत\nसुधारणा",
        icon: <Settings size={20} />,
      },
    ],

    en: [
      {
        id: "01",
        title: "We Use\nNew Technology",
        icon: <Tractor size={20} />,
      },
      {
        id: "02",
        title: "Making\nHealthy Foods",
        icon: <Leaf size={20} />,
      },
      {
        id: "03",
        title: "Reforming\nin the Systems",
        icon: <Settings size={20} />,
      },
    ],

    hi: [
      {
        id: "01",
        title: "नई तकनीक का\nउपयोग",
        icon: <Tractor size={20} />,
      },
      {
        id: "02",
        title: "स्वस्थ भोजन का\nउत्पादन",
        icon: <Leaf size={20} />,
      },
      {
        id: "03",
        title: "कृषि व्यवस्था में\nसुधार",
        icon: <Settings size={20} />,
      },
    ],
  };

  // ================= SAFE LANGUAGE FALLBACK =================
  const activeData = data[language] || data.en;

  return (
    <section
      ref={sectionRef}
      className="relative py-0 sm:py-10 lg:py-2 bg-gray-50 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================= FEATURES ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">

          {activeData.map((item, index) => (
            <div
              key={index}
              className={`group flex items-center justify-between
              bg-white px-4 sm:px-5 py-5 sm:py-6 rounded-xl
              shadow-md hover:shadow-xl
              transition duration-300 hover:-translate-y-1
              ${animate ? "card-animate" : "card-hidden"}`}
              style={{
                animationDelay: `${index * 150}ms`,
              }}
            >
              {/* ================= TEXT ================= */}
              <div className="flex-1 pr-2">

                <p className="text-[9px] sm:text-[10px] text-gray-400 uppercase tracking-widest">
                  FEATURE {item.id}
                </p>

                <h3
                  className="text-xs sm:text-sm md:text-base
                  font-semibold text-gray-800 mt-1 leading-snug
                  whitespace-pre-line
                  group-hover:text-green-700 transition"
                >
                  {item.title}
                </h3>

              </div>

              {/* ================= ICON ================= */}
              <div
                className="flex items-center justify-center
                w-8 h-8 sm:w-10 sm:h-10
                rounded-full
                bg-yellow-100 text-yellow-600
                group-hover:scale-110 transition shrink-0"
              >
                {item.icon}
              </div>
            </div>
          ))}

        </div>
      </div>

      {/* ================= ANIMATION STYLES ================= */}
      <style>
        {`
          .card-hidden {
            opacity: 0;
            transform: translateY(60px) rotate(-5deg) scale(0.95);
          }

          .card-animate {
            animation: cardEntry 0.8s ease forwards;
          }

          @keyframes cardEntry {
            0% {
              opacity: 0;
              transform: translateY(60px) rotate(-5deg) scale(0.95);
            }

            60% {
              transform: translateY(-8px) rotate(1deg) scale(1.02);
            }

            100% {
              opacity: 1;
              transform: translateY(0) rotate(0deg) scale(1);
            }
          }
        `}
      </style>
    </section>
  );
};

export default TopFeatures;

