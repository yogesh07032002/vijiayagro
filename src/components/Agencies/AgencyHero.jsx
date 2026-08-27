import React, { useEffect, useContext } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { LanguageContext } from "../../context/LanguageContext";

const AgencyHero = () => {
  const { language } = useContext(LanguageContext);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 80,
    });
  }, []);

  const content = {
    en: {
      tag: "🌿 Agencies We Have",
      title: "Your Trusted Partner in Modern Farming",
      desc: "Quality agricultural products and reliable farming solutions.",
      btn: "Explore Products",
    },

    mr: {
      tag: "🌿 विजय अ‍ॅग्रो एजन्सी",
      title: "आधुनिक शेतीसाठी तुमचा विश्वासू साथीदार",
      desc: "दर्जेदार कृषी उत्पादने आणि विश्वासार्ह शेतीविषयक उपाय.",
      btn: "उत्पादने पहा",
    },

    hi: {
      tag: "🌿 विजय एग्रो एजेंसी",
      title: "आधुनिक खेती के लिए आपका विश्वसनीय साथी",
      desc: "गुणवत्तापूर्ण कृषि उत्पाद और विश्वसनीय कृषि समाधान।",
      btn: "उत्पाद देखें",
    },
  };

  const t = content[language] || content.en;

  return (
    <section
      className="
        relative
        w-full
        min-h-[520px]
        sm:min-h-[560px]
        md:min-h-[600px]
        lg:min-h-[650px]
        overflow-hidden
        flex
        items-center
      "
    >
      {/* BACKGROUND */}
      <img
        src="agencyhero.jpg"
        alt="Vijay Agro Agency"
        className="
          absolute inset-0
          w-full h-full
          object-cover
          object-center
        "
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/55" />

      {/* CONTENT */}
      <div
        className="
          relative z-10
          w-full max-w-7xl mx-auto
          px-5 sm:px-6 md:px-8 lg:px-10
        "
      >
        <div className="max-w-xl text-white">
          {/* TAG */}
          <p
            className="
              text-yellow-400 tracking-[2px] sm:tracking-[3px] md:tracking-[4px] text-xs sm:text-sm md:text-base font-semibold
              mb-3
            "
            data-aos="fade-right"
          >
            {t.tag}
          </p>

          {/* TITLE */}
          <h1
            className="
              text-3xl md:text-5xl font-extrabold leading-tight sm:leading-[1.15] md:leading-[1.1]
              mb-4
            "
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {t.title}
          </h1>

          {/* LINE */}
          <div
            className="
              w-14
              h-[3px]
              bg-gradient-to-r
              from-green-400
              to-yellow-400
              rounded-full
              mb-4
            "
            data-aos="fade-right"
            data-aos-delay="150"
          />

          {/* DESCRIPTION */}
          <p
            className="
             text-gray-200 text-sm sm:text-base md:text-lg leading-6 sm:leading-7 md:leading-8 max-w-2xl
              mb-6
            "
            data-aos="fade-up"
            data-aos-delay="200"
          >
            {t.desc}
          </p>
        </div>
      </div>

      {/* BOTTOM FADE */}
      <div
        className="
          absolute
          bottom-0 left-0 right-0
          h-14
          bg-gradient-to-t
          from-[#f7f9f5]
          to-transparent
          pointer-events-none
        "
      />
    </section>
  );
};

export default AgencyHero;
