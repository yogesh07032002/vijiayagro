
import React, { useContext, useEffect, useRef, useState } from "react";
import { LanguageContext } from "../../context/LanguageContext";

const AgroSolutions = () => {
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
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // ================= MULTI LANGUAGE CONTENT =================
  const content = {
    en: {
      title: "Let us find the right solution for your farm.",
      btn: "Contact Us",

      data: [
        {
          title: "Agri Consultation",
          desc: "Expert advice for crop planning and better yield.",
          img: "https://images.stockcake.com/public/5/d/8/5d88a986-4463-43a4-8b86-93806fb84da8_large/green-corn-seedlings-stockcake.jpg",
        },
        {
          title: "Agri Input Supply",
          desc: "Quality seeds, fertilizers & pesticides.",
          img: "https://agrotech.space/wp-content/uploads/2025/07/digital-backbone-india.webp",
        },
        {
          title: "Agricultural Services",
          desc: "Modern farming and field support.",
          img: "https://zercominfotech.com/wp-content/uploads/2024/02/Digital-Marketing-Transforming-Agriculture-and-Allied-Sectors.jpg",
        },
      ],
    },

    mr: {
      title: "तुमच्या शेतीसाठी योग्य उपाय आम्ही शोधून देऊ.",
      btn: "संपर्क करा",

      data: [
        {
          title: "कृषी सल्ला",
          desc: "पीक नियोजन आणि उत्पादन वाढीसाठी तज्ज्ञ मार्गदर्शन.",
          img: "https://images.stockcake.com/public/5/d/8/5d88a986-4463-43a4-8b86-93806fb84da8_large/green-corn-seedlings-stockcake.jpg",
        },
        {
          title: "कृषी निविष्ठा पुरवठा",
          desc: "दर्जेदार बियाणे, खते व कीटकनाशकांचा विश्वासार्ह पुरवठा.",
          img: "https://agrotech.space/wp-content/uploads/2025/07/digital-backbone-india.webp",
        },
        {
          title: "कृषी सेवा",
          desc: "आधुनिक शेती उपाय आणि शेतकऱ्यांना आवश्यक सहाय्य.",
          img: "https://zercominfotech.com/wp-content/uploads/2024/02/Digital-Marketing-Transforming-Agriculture-and-Allied-Sectors.jpg",
        },
      ],
    },

    hi: {
      title: "आपके खेत के लिए सही समाधान खोजने में हम आपकी मदद करेंगे।",
      btn: "संपर्क करें",

      data: [
        {
          title: "कृषि परामर्श",
          desc: "फसल नियोजन और बेहतर उत्पादन के लिए विशेषज्ञ सलाह।",
          img: "https://images.stockcake.com/public/5/d/8/5d88a986-4463-43a4-8b86-93806fb84da8_large/green-corn-seedlings-stockcake.jpg",
        },
        {
          title: "कृषि इनपुट की आपूर्ति",
          desc: "उच्च गुणवत्ता वाले बीज, उर्वरक और कीटनाशकों की विश्वसनीय आपूर्ति।",
          img: "https://agrotech.space/wp-content/uploads/2025/07/digital-backbone-india.webp",
        },
        {
          title: "कृषि सेवाएँ",
          desc: "आधुनिक खेती के समाधान और खेतों के लिए आवश्यक सहायता।",
          img: "https://zercominfotech.com/wp-content/uploads/2024/02/Digital-Marketing-Transforming-Agriculture-and-Allied-Sectors.jpg",
        },
      ],
    },
  };

  // ================= SAFE LANGUAGE FALLBACK =================
  const activeContent = content[language] || content.en;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-12 sm:py-16 lg:py-20"
    >
      {/* ================= BACKGROUND ================= */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://static.vecteezy.com/system/resources/thumbnails/016/807/601/small/beautiful-green-leaf-background-watercolor-vector.jpg')",
        }}
      />

      {/* ================= OVERLAY ================= */}
      <div className="absolute inset-0 bg-white/90"></div>

      {/* ================= CONTENT ================= */}
      <div className="relative z-10 md:mt-90">

        {/* ================= TITLE ================= */}
        <div
          className={`max-w-4xl mx-auto text-center mb-8 sm:mb-10
          ${animate ? "fade-up delay-1" : "hidden-init"}`}
        >
          <h2 className="text-lg sm:text-2xl md:text-3xl font-semibold text-gray-800 leading-snug">
            {activeContent.title}
          </h2>
        </div>

        {/* ================= GRID ================= */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">

          {/* ================= LEFT BIG CARD ================= */}
          <div
            className={`relative h-[280px] sm:h-[350px] lg:h-[500px]
            overflow-hidden rounded-xl lg:rounded-tl-[120px]
            ${animate ? "slide-left delay-2" : "hidden-init"}`}
          >
            <img
              src={activeContent.data[0].img}
              className="w-full h-full object-cover"
              alt={activeContent.data[0].title}
            />

            <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-4 sm:p-6 text-white">
              <h3 className="text-base sm:text-lg lg:text-xl font-semibold">
                {activeContent.data[0].title}
              </h3>

              <p className="text-xs sm:text-sm mt-2">
                {activeContent.data[0].desc}
              </p>
            </div>
          </div>

          {/* ================= RIGHT SIDE ================= */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-6">

            {/* ================= TOP RIGHT ================= */}
            <div
              className={`relative h-[200px] sm:h-[220px] lg:h-[250px]
              overflow-hidden rounded-xl
              ${animate ? "slide-right delay-3" : "hidden-init"}`}
            >
              <img
                src={activeContent.data[1].img}
                className="w-full h-full object-cover"
                alt={activeContent.data[1].title}
              />

              <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-4 text-white">
                <h3 className="text-sm sm:text-base font-semibold">
                  {activeContent.data[1].title}
                </h3>

                <p className="text-xs mt-1">
                  {activeContent.data[1].desc}
                </p>
              </div>
            </div>

            {/* ================= BOTTOM RIGHT ================= */}
            <div
              className={`relative h-[200px] sm:h-[220px] lg:h-[230px]
              overflow-hidden rounded-xl lg:rounded-br-[80px]
              ${animate ? "slide-right delay-4" : "hidden-init"}`}
            >
              <img
                src={activeContent.data[2].img}
                className="w-full h-full object-cover"
                alt={activeContent.data[2].title}
              />

              <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-4 text-white">
                <h3 className="text-sm sm:text-base font-semibold">
                  {activeContent.data[2].title}
                </h3>

                <p className="text-xs mt-1">
                  {activeContent.data[2].desc}
                </p>
              </div>
            </div>

          </div>
        </div>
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

          .slide-left {
            animation: slideLeft 0.9s ease forwards;
          }

          .slide-right {
            animation: slideRight 0.9s ease forwards;
          }

          .delay-1 {
            animation-delay: 0.1s;
          }

          .delay-2 {
            animation-delay: 0.2s;
          }

          .delay-3 {
            animation-delay: 0.3s;
          }

          .delay-4 {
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

          @keyframes slideLeft {
            from {
              opacity: 0;
              transform: translateX(-60px);
            }

            to {
              opacity: 1;
              transform: translateX(0);
            }
          }

          @keyframes slideRight {
            from {
              opacity: 0;
              transform: translateX(60px);
            }

            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
        `}
      </style>
    </section>
  );
};

export default AgroSolutions;

