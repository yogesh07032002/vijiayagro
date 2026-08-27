import React, { useEffect, useContext } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { LanguageContext } from "../../context/LanguageContext";

const ProductHero = () => {
  const { language } = useContext(LanguageContext);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }, []);

  // ================= LANGUAGE CONTENT =================
  const content = {
    en: {
      tag: "🌿 OUR PRODUCTS",
      title: "Advanced Agro Products for Modern Farming",
      desc: "We provide high-quality seeds, fertilizers, pesticides, and modern farming equipment to ensure better yield and sustainable agriculture.",
      btn1: "Our Products",
      btn2: "Learn More",
      stat1: "Products Sold",
      stat2: "Quality Assurance",
    },

    mr: {
      tag: "🌿 आमची उत्पादने",
      title: "आधुनिक शेतीसाठी प्रगत कृषी उत्पादने",
      desc: "आम्ही उच्च दर्जाचे बियाणे, खते, कीटकनाशके आणि आधुनिक शेती साधने पुरवतो, ज्यामुळे उत्तम उत्पादन आणि शाश्वत शेती सुनिश्चित होते.",
      btn1: "उत्पादने पहा",
      btn2: "अधिक जाणून घ्या",
      stat1: "विक्री केलेली उत्पादने",
      stat2: "गुणवत्तेची हमी",
    },

    hi: {
      tag: "🌿 हमारे उत्पाद",
      title: "आधुनिक खेती के लिए उन्नत कृषि उत्पाद",
      desc: "हम बेहतर उत्पादन और टिकाऊ खेती के लिए उच्च गुणवत्ता वाले बीज, उर्वरक, कीटनाशक और आधुनिक कृषि उपकरण उपलब्ध कराते हैं।",
      btn1: "उत्पाद देखें",
      btn2: "और जानें",
      stat1: "बेचे गए उत्पाद",
      stat2: "गुणवत्ता की गारंटी",
    },
  };

  // ================= SAFE LANGUAGE FALLBACK =================
  const t = content[language] || content.en;

  return (
    <section className="relative w-full min-h-[650px] sm:min-h-[700px] md:min-h-[750px] lg:min-h-[85vh] overflow-hidden flex items-center">
      {/* ================= BACKGROUND IMAGE ================= */}
      <img
        src="https://ksnmdrip.com/uploads/blogs/Blogs_6610d466c9326_78.png"
        alt="Agro Products"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* ================= DARK OVERLAY ================= */}
      <div className="absolute inset-0 bg-black/65 sm:bg-black/60 md:bg-black/65" />

      {/* ================= GREEN GLOW ================= */}
      <div className="absolute top-0 right-0 w-40 h-40 sm:w-60 sm:h-60 md:w-72 md:h-72 bg-green-500/20 blur-[80px] sm:blur-[100px] md:blur-[110px] rounded-full pointer-events-none" />

      {/* ================= YELLOW GLOW ================= */}
      <div className="absolute bottom-0 left-0 w-40 h-40 sm:w-60 sm:h-60 md:w-72 md:h-72 bg-yellow-400/10 blur-[80px] sm:blur-[100px] md:blur-[110px] rounded-full pointer-events-none" />

      {/* ================= MAIN CONTENT ================= */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-8 lg:px-10 py-20 sm:py-24 md:py-28 lg:py-20">
        <div className="w-full max-w-3xl text-white">
          {/* ================= TAG ================= */}
          <p
            className="text-yellow-400 tracking-[2px] sm:tracking-[3px] md:tracking-[4px] mb-4 text-xs sm:text-sm md:text-base font-semibold"
            data-aos="fade-right"
          >
            {t.tag}
          </p>

          {/* ================= TITLE ================= */}
          <h1
            className="text-3xl md:text-5xl font-extrabold leading-tight sm:leading-[1.15] md:leading-[1.1] mb-5 sm:mb-6"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {t.title}
          </h1>

          {/* ================= LINE ================= */}
          <div
            className="w-16 sm:w-20 md:w-24 h-1 bg-gradient-to-r from-green-400 to-yellow-400 rounded-full mb-5 sm:mb-6"
            data-aos="fade-right"
            data-aos-delay="200"
          />

          {/* ================= DESCRIPTION ================= */}
          <p
            className="text-gray-200 text-sm sm:text-base md:text-lg leading-6 sm:leading-7 md:leading-8 max-w-2xl mb-7 sm:mb-8"
            data-aos="fade-up"
            data-aos-delay="250"
          >
            {t.desc}
          </p>

          {/* ================= BUTTONS ================= */}
          <div
            className="flex flex-col xs:flex-row sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto"
            data-aos="fade-up"
            data-aos-delay="350"
          >
            {/* OUR PRODUCTS */}
            <button
              type="button"
              onClick={() => {
                document.getElementById("products")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
              className="w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-3.5 rounded-full
  bg-gradient-to-r from-green-600 to-green-500
  text-white text-sm sm:text-base font-semibold
  shadow-lg hover:scale-105 hover:shadow-green-500/30
  active:scale-95 transition-all duration-300 cursor-pointer"
            >
              {t.btn1}
            </button>

            {/* LEARN MORE */}
            {/* <button
              type="button"
              onClick={() => {
                document.getElementById("about-products")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
              className="w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-3.5 rounded-full
  border border-white/60 bg-white/10 backdrop-blur-md
  text-white text-sm sm:text-base font-semibold
  hover:bg-white hover:text-green-700
  active:scale-95 transition-all duration-300 cursor-pointer"
            >
              {t.btn2}
            </button> */}
          </div>
        </div>
      </div>

      {/* ================= BOTTOM FADE ================= */}
      <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-20 md:h-24 bg-gradient-to-t from-[#f7f9f5] to-transparent pointer-events-none" />
    </section>
  );
};

export default ProductHero;
