import React, { useContext, useEffect } from "react";
import { LanguageContext } from "../context/LanguageContext";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";

const images = [
  "/vijay-agro-agency-agriculture-farming.jpeg",

  "/vijay-agro-agency-farmer.jpeg",

  "/vijay-agro-agency-seeds.jpeg",

  "/vijay-agro-agency-fertilizers.jpeg",

  "/vijay-agro-agency-pesticides.jpeg",

  "/vijay-agro-agency-crop-protection.jpeg",

  "/vijay-agro-agency-modern-farming.jpeg",

  "/vijay-agro-agency-agricultural-products.jpeg",

  "/vijay-agro-agency-crop-guidance.jpeg",

  "/vijay-agro-agency-agriculture-products.jpeg",

  "/vijay-agro-agency-farming-solutions.jpeg",

  "/vijay-agro-agency-agricultural-services.jpeg",

  "/vijay-agro-agency-sustainable-farming.jpeg",

  "/vijay-agro-agency-farm-management.jpeg",

  "/vijay-agro-agency-farmers.jpeg"
];

const Gallery = () => {
  const { language } = useContext(LanguageContext);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
    });
  }, []);

  const content = {
    en: {
      badge: "VIJAY AGRO AGENCY",
      heroTitle: "Our Gallery",
      heroDesc:
        "Discover our farms, quality products, and modern agricultural practices.",

      explore: "EXPLORE",
      sectionTitle: "Our Work Showcase",
      sectionDesc:
        "A glimpse of our agricultural journey, farming solutions, products, and modern farming practices.",

      viewImage: "View Image",
      agriculture: "Agriculture",
    },

    mr: {
      badge: "विजय ॲग्रो एजन्सी",
      heroTitle: "आमची गॅलरी",
      heroDesc:
        "आमची शेती, दर्जेदार उत्पादने आणि आधुनिक कृषी पद्धतींची माहिती जाणून घ्या.",

      explore: "पहा",
      sectionTitle: "आमच्या कार्याची झलक",
      sectionDesc:
        "आमचा कृषी प्रवास, शेतीविषयक उपाय, उत्पादने आणि आधुनिक शेती पद्धतींची एक झलक.",

      viewImage: "फोटो पहा",
      agriculture: "कृषी",
    },

    hi: {
      badge: "विजय एग्रो एजेंसी",
      heroTitle: "हमारी गैलरी",
      heroDesc:
        "हमारे खेतों, गुणवत्तापूर्ण उत्पादों और आधुनिक कृषि पद्धतियों की झलक देखें।",

      explore: "देखें",
      sectionTitle: "हमारे कार्य की झलक",
      sectionDesc:
        "हमारी कृषि यात्रा, खेती के समाधान, उत्पादों और आधुनिक कृषि पद्धतियों की एक झलक।",

      viewImage: "फोटो देखें",
      agriculture: "कृषि",
    },
  };

  // जर language value en / mr / hi पैकी नसेल तर English वापरेल
  const t = content[language] || content.en;

  return (
    <section className="bg-[#f7f9f5]">
      {/* ================= HERO ================= */}
      <div className="relative h-[55vh] min-h-[400px] flex items-center justify-center text-white overflow-hidden">
        {/* Background */}
        <img
          src="https://www.bighaat.com/_next/image?url=https%3A%2F%2Fmedia.bighaat.com%2Fkvplus%2Farticles%2Fb886e517-6500-4342-a119-d2c7e28a26c8.png&w=828&q=75"
          alt="Agriculture Gallery"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-green-900/50 to-black/65" />

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-5"
        >
          <p className="text-green-300 uppercase tracking-[5px] text-sm mb-4">
            {t.badge}
          </p>

          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-5">
            {t.heroTitle}
          </h1>

          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-yellow-400 mx-auto rounded-full mb-5" />

          <p className="text-base md:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
            {t.heroDesc}
          </p>
        </motion.div>
      </div>

      {/* ================= GALLERY ================= */}
      <div className="py-16 px-5 sm:px-6 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12" data-aos="fade-up">
          

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
            {t.sectionTitle}
          </h2>

          <div className="w-24 h-[3px] bg-gradient-to-r from-green-500 to-yellow-400 mx-auto my-4 rounded-full" />

          <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base leading-7">
            {t.sectionDesc}
          </p>
        </div>

        {/* Gallery Grid */}
        {/* ================= GALLERY GRID ================= */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 md:gap-6">
          {images.map((img, index) => (
            <motion.div
              key={index}
              data-aos="zoom-in"
              data-aos-delay={index * 50}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              transition={{
                duration: 0.3,
              }}
              className="
        relative
        h-44
        sm:h-56
        md:h-68
        rounded-xl
        sm:rounded-2xl
        lg:rounded-3xl
        overflow-hidden
        shadow-lg
        bg-gray-200
        group
        cursor-pointer
      "
            >
              {/* ================= IMAGE ================= */}
              <img
                src={img}
                alt={`${t.agriculture} ${index + 1}`}
                loading="lazy"
                className="
          w-full
          h-full
          object-cover
          transition-transform
          duration-700
          group-hover:scale-110
        "
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />

              {/* ================= DARK OVERLAY ================= */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-all duration-500" />

              {/* ================= GLASS CONTENT ================= */}
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                <div className="bg-white/20 backdrop-blur-md px-3 py-2 sm:px-5 sm:py-3 rounded-xl sm:rounded-2xl border border-white/30">
                  <p className="text-white font-semibold text-xs sm:text-lg">
                    {t.viewImage}
                  </p>

                  
                </div>
              </div>

              {/* ================= BOTTOM GRADIENT ================= */}
              <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-24 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />

              {/* ================= IMAGE NUMBER ================= */}
              <span className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 text-white text-[10px] sm:text-xs font-medium bg-black/30 backdrop-blur-md px-2 py-1 sm:px-3 sm:py-1 rounded-full">
                {String(index + 1).padStart(2, "0")}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
