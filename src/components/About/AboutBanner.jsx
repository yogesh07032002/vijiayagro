
import React, { useContext, useEffect, useRef, useState } from "react";
import { LanguageContext } from "../../context/LanguageContext";

const AboutBanner = () => {
  const { language } = useContext(LanguageContext);

  const sectionRef = useRef(null);
  const [animate, setAnimate] = useState(false);

  // ================= SCROLL ANIMATION =================
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // ================= MULTI LANGUAGE CONTENT =================
  const content = {
    en: {
      title: "About",
      breadcrumb: "Home / About",
    },

    mr: {
      title: "आमच्याबद्दल",
      breadcrumb: "मुख्यपृष्ठ / आमच्याबद्दल",
    },

    hi: {
      title: "हमारे बारे में",
      breadcrumb: "मुख्य पृष्ठ / हमारे बारे में",
    },
  };

  // Safe language fallback
  const activeContent = content[language] || content.en;

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[280px] sm:h-[320px] md:h-[360px] lg:h-[400px] overflow-hidden"
    >
      {/* ================= BACKGROUND IMAGE ================= */}
      <img
        src="https://www.happysprout.com/tachyon/sites/4/2021/04/pomegranate-tree.jpg?fit=1200%2C800"
        alt="about-banner"
        className={`w-full h-full object-cover transition duration-[2000ms] ease-out ${
          animate ? "scale-100" : "scale-110"
        }`}
      />

      {/* ================= DARK OVERLAY ================= */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/60"></div>

      {/* ================= CONTENT ================= */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">

        {/* TITLE */}
        <h1
          className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-16 sm:mt-20 ${
            animate ? "fade-up delay-1" : "hidden-init"
          }`}
        >
          {activeContent.title}
        </h1>

        {/* BREADCRUMB */}
        <p
          className={`mt-2 text-xs sm:text-sm md:text-base text-gray-200 ${
            animate ? "fade-up delay-2" : "hidden-init"
          }`}
        >
          {activeContent.breadcrumb}
        </p>
      </div>

      {/* ================= ANIMATIONS ================= */}
      <style>
        {`
          .hidden-init {
            opacity: 0;
            transform: translateY(40px);
          }

          .fade-up {
            animation: fadeUp 0.8s ease forwards;
          }

          .delay-1 {
            animation-delay: 0.2s;
          }

          .delay-2 {
            animation-delay: 0.4s;
          }

          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(40px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .fade-up {
              animation: none !important;
              opacity: 1 !important;
              transform: none !important;
            }
          }
        `}
      </style>
    </section>
  );
};

export default AboutBanner;

