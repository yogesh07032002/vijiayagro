import React, { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LanguageContext } from "../../context/LanguageContext";
import {
  Leaf,
  Tractor,
  Settings,
  Sprout,
  Droplets,
} from "lucide-react";

const ServicesPreview = () => {
  const { language } = useContext(LanguageContext);
  const navigate = useNavigate();

  const sectionRef = useRef(null);
  const [animate, setAnimate] = useState(false);
  const [activeCard, setActiveCard] = useState(null);

  // ================= SCROLL ANIMATION =================
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // ================= ICONS =================
  const icons = [
    Tractor,
    Leaf,
    Sprout,
    Settings,
    Droplets,
  ];

  // ================= MULTI LANGUAGE CONTENT =================
  const content = {
    mr: {
      tag: "आमच्या सेवा",
      title: "आम्ही देत असलेल्या सेवा",
      btn: "सर्व सेवा पहा",

      services: [
        {
          title: "निविष्ठांचा पुरवठा",
          desc: "दर्जेदार बियाणे, खते आणि कीटकनाशकांचा विश्वासार्ह पुरवठा.",
          img: "/agricultural-input-supply-farming.png",
        },
        {
          title: "तांत्रिक मार्गदर्शन",
          desc: "पीक नियोजन, फवारणी आणि खत व्यवस्थापन सल्ला.",
          img: "/farmer-agriculture-input-products.jpg",
        },
        {
          title: "माती व पाणी परीक्षण",
          desc: "माती तपासणी व सूक्ष्म अन्नद्रव्य मार्गदर्शन.",
          img: "/soil-and-water-testing-farming.avif",
        },
        {
          title: "आधुनिक शेती तंत्रज्ञान",
          desc: "ठिबक सिंचन आणि आधुनिक शेती उपाय.",
          img: "/modern-farming-technology.jpg",
        },
        {
          title: "शासकीय योजना मार्गदर्शन",
          desc: "अनुदान, पीक विमा व योजना अर्जासाठी मदत.",
          img: "/government-schemes-for-farmers.jpg",
        },
      ],
    },

    en: {
      tag: "Our Services",
      title: "What We're Offering",
      btn: "View All Services",

      services: [
        {
          title: "Input Supply",
          desc: "High-quality seeds, fertilizers & crop protection products.",
          img: "https://africaforinvestors.com/media/blogs/Agro_Processing_Opportunities_in_Africa_Africa_For_Investors_BIrzxIk.webp",
        },
        {
          title: "Technical Guidance",
          desc: "Crop planning, spraying schedules & fertilizer management.",
          img: "https://plantvoice.farm/wp-content/uploads/2026/01/Pressione-barometrica-influenza-su-piante-e-meteo-1024x683.jpg",
        },
        {
          title: "Soil & Water Testing",
          desc: "Soil analysis with micronutrient recommendations.",
          img: "https://img.freepik.com/free-photo/smart-agriculture-iot-with-hand-planting-tree-background_53876-124627.jpg?semt=ais_hybrid&w=740&q=80",
        },
        {
          title: "Modern Farming Tech",
          desc: "Drip irrigation and advanced farming solutions.",
          img: "https://cdn.wikifarmer.com/images/detailed/2024/12/Digital%20Marketing%20for%20Agro-Products%20Key%20Strategies%20and%20Best%20Practices.jpg",
        },
        {
          title: "Government Schemes",
          desc: "Guidance on subsidies, crop insurance & applications.",
          img: "https://media.istockphoto.com/id/1091940998/photo/sunrise-strawberry-farm-landscape-agricultural-agriculture.jpg?s=612x612&w=0&k=20&c=PY6nR5kk5T4RwHd-aYBRCXA3Se3qYtflSKnJqjFu-PM=",
        },
      ],
    },

    hi: {
      tag: "हमारी सेवाएँ",
      title: "हमारी प्रमुख कृषि सेवाएँ",
      btn: "सभी सेवाएँ देखें",

      services: [
        {
          title: "कृषि इनपुट की आपूर्ति",
          desc:
            "उच्च गुणवत्ता वाले बीज, उर्वरक और फसल सुरक्षा उत्पादों की विश्वसनीय आपूर्ति।",
          img: "https://africaforinvestors.com/media/blogs/Agro_Processing_Opportunities_in_Africa_Africa_For_Investors_BIrzxIk.webp",
        },
        {
          title: "तकनीकी मार्गदर्शन",
          desc:
            "फसल नियोजन, छिड़काव और उर्वरक प्रबंधन के लिए विशेषज्ञ सलाह।",
          img: "https://plantvoice.farm/wp-content/uploads/2026/01/Pressione-barometrica-influenza-su-piante-e-meteo-1024x683.jpg",
        },
        {
          title: "मिट्टी और पानी की जाँच",
          desc:
            "मिट्टी की जाँच और सूक्ष्म पोषक तत्वों के लिए उचित मार्गदर्शन।",
          img: "https://img.freepik.com/free-photo/smart-agriculture-iot-with-hand-planting-tree-background_53876-124627.jpg?semt=ais_hybrid&w=740&q=80",
        },
        {
          title: "आधुनिक कृषि तकनीक",
          desc:
            "ड्रिप सिंचाई और आधुनिक खेती के लिए उन्नत कृषि समाधान।",
          img: "https://cdn.wikifarmer.com/images/detailed/2024/12/Digital%20Marketing%20for%20Agro-Products%20Key%20Strategies%20and%20Best%20Practices.jpg",
        },
        {
          title: "सरकारी योजनाओं का मार्गदर्शन",
          desc:
            "सब्सिडी, फसल बीमा और सरकारी योजनाओं के आवेदन में सहायता।",
          img: "https://media.istockphoto.com/id/1091940998/photo/sunrise-strawberry-farm-landscape-agricultural-agriculture.jpg?s=612x612&w=0&k=20&c=PY6nR5kk5T4RwHd-aYBRCXA3Se3qYtflSKnJqjFu-PM=",
        },
      ],
    },
  };

  // ================= SAFE LANGUAGE FALLBACK =================
  const activeContent = content[language] || content.en;

  return (
    <section
      ref={sectionRef}
      className="
        relative
        w-full
        overflow-hidden
        bg-gray-50
        py-16
        sm:py-12
        md:py-14
        lg:py-16
        xl:py-20
      "
    >
      {/* ================= CONTAINER ================= */}
      <div
  className="
    relative
    z-10
    mx-auto
    w-full
    max-w-[1600px]
    px-4
    sm:px-6
    md:px-8
    lg:px-10
    xl:px-12
    2xl:px-16
  "
>
        {/* ================= HEADER ================= */}
        <div className="text-center">
          {/* TAG */}
          <p
            className={`
              text-green-700
              text-[10px]
              sm:text-xs
              md:text-sm
              font-semibold
              tracking-[0.18em]
              uppercase
              ${animate ? "fade-up delay-1" : "hidden-init"}
            `}
          >
            {activeContent.tag}
          </p>

          {/* TITLE */}
          <h2
            className={`
              mt-2
              sm:mt-3
              text-xl
              sm:text-2xl
              md:text-3xl
              lg:text-4xl
              xl:text-4xl
              font-bold
              text-gray-800
              leading-tight
              px-2
              ${animate ? "fade-up delay-2" : "hidden-init"}
            `}
          >
            {activeContent.title}
          </h2>
        </div>

        {/* ================= SERVICES GRID ================= */}
        <div
          className="
            mt-8
            sm:mt-10
            md:mt-12
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-5
            gap-5
            sm:gap-6
            lg:gap-6
            xl:gap-5
          "
        >
          {activeContent.services.map((item, index) => {
            const Icon = icons[index % icons.length];

            return (
              <div
                key={index}
                onTouchStart={() => setActiveCard(index)}
                onMouseEnter={() => setActiveCard(index)}
                onMouseLeave={() => setActiveCard(null)}
                className={`
                  group
                  relative
                  w-full
                  min-w-0
                  overflow-hidden
                  rounded-xl
                  sm:rounded-2xl
                  bg-white/80
                  backdrop-blur-md
                  border
                  border-white/60
                  shadow-md
                  hover:shadow-2xl
                  transition-all
                  duration-500
                  hover:-translate-y-2
                  ${animate ? "card-animate" : "hidden-init"}
                `}
                style={{
                  animationDelay: `${index * 120}ms`,
                }}
              >
                {/* ================= IMAGE ================= */}
                <div
                  className="
                    relative
                    w-full
                    h-40
                    sm:h-44
                    md:h-48
                    lg:h-44
                    xl:h-40
                    overflow-hidden
                  "
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    loading="lazy"
                    className="
                      block
                      w-full
                      h-full
                      object-cover
                      transition-transform
                      duration-700
                      group-hover:scale-110
                    "
                  />

                  {/* Image Overlay */}
                  <div
                    className="
                      absolute
                      inset-0
                      bg-gradient-to-t
                      from-black/60
                      via-black/10
                      to-transparent
                      opacity-80
                    "
                  />
                </div>

                {/* ================= ICON ================= */}
                <div className="relative z-10 flex justify-center -mt-6">
                  <div
                    className={`
                      flex
                      items-center
                      justify-center
                      w-11
                      h-11
                      sm:w-12
                      sm:h-12
                      md:w-13
                      md:h-13
                      rounded-full
                      bg-green-600
                      text-white
                      shadow-lg
                      border-2
                      border-white
                      transition-all
                      duration-500
                      ${
                        activeCard === index
                          ? "rotate-180 scale-105"
                          : ""
                      }
                      group-hover:rotate-180
                      group-hover:scale-105
                    `}
                  >
                    <Icon
                      size={18}
                      className="sm:w-5 sm:h-5"
                    />
                  </div>
                </div>

                {/* ================= CONTENT ================= */}
                <div
                  className="
                    p-4
                    sm:p-5
                    md:p-5
                    text-left
                  "
                >
                  {/* Service Title */}
                  <h3
                    className="
                      font-semibold
                      text-sm
                      sm:text-base
                      md:text-base
                      lg:text-sm
                      xl:text-base
                      text-gray-800
                      leading-snug
                      group-hover:text-green-700
                      transition-colors
                      duration-300
                    "
                  >
                    {item.title}
                  </h3>

                  {/* Service Description */}
                  <p
                    className="
                      mt-2
                      text-gray-600
                      text-xs
                      sm:text-sm
                      leading-5
                      sm:leading-6
                    "
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* ================= BUTTON ================= */}
        <div
          className={`
            mt-8
            sm:mt-10
            md:mt-12
            flex
            justify-center
            ${animate ? "zoom-in delay-6" : "hidden-init"}
          `}
        >
          <button
            onClick={() => navigate("/services")}
            className="
              inline-flex
              items-center
              justify-center
              bg-gradient-to-r
              from-green-700
              to-yellow-500
              hover:from-green-800
              hover:to-yellow-600
              text-white
              px-5
              sm:px-6
              md:px-7
              lg:px-8
              py-2.5
              sm:py-3
              md:py-3.5
              rounded-full
              shadow-lg
              hover:shadow-xl
              transition-all
              duration-300
              hover:scale-105
              active:scale-95
              text-xs
              sm:text-sm
              md:text-base
              font-medium
              tracking-wide
              whitespace-nowrap
            "
          >
            {activeContent.btn}
          </button>
        </div>
      </div>

      {/* ================= ANIMATION STYLES ================= */}
      <style>
        {`
          /* ================= INITIAL STATE ================= */

          .hidden-init {
            opacity: 0;
            transform: translateY(50px);
          }

          .hidden-image {
            opacity: 0;
            transform: scale(0.9);
          }

          /* ================= FADE UP ================= */

          .fade-up {
            animation: fadeUp 0.8s ease forwards;
          }

          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(50px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          /* ================= CARD ANIMATION ================= */

          .card-animate {
            animation: cardPop 0.8s ease forwards;
          }

          @keyframes cardPop {
            0% {
              opacity: 0;
              transform: translateY(60px) scale(0.95);
            }

            60% {
              opacity: 1;
              transform: translateY(-8px) scale(1.02);
            }

            100% {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          /* ================= ZOOM ================= */

          .zoom-in {
            animation: zoomIn 0.6s ease forwards;
          }

          @keyframes zoomIn {
            from {
              opacity: 0;
              transform: scale(0.8);
            }

            to {
              opacity: 1;
              transform: scale(1);
            }
          }

          /* ================= MOBILE ================= */

          @media (max-width: 639px) {
            .fade-up {
              animation-duration: 0.7s;
            }

            .card-animate {
              animation-duration: 0.7s;
            }

            .zoom-in {
              animation-duration: 0.5s;
            }
          }

          /* ================= TABLET ================= */

          @media (min-width: 640px) and (max-width: 1023px) {
            .card-animate {
              animation-duration: 0.75s;
            }
          }

          /* ================= REDUCED MOTION ================= */

          @media (prefers-reduced-motion: reduce) {
            .fade-up,
            .card-animate,
            .zoom-in {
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

export default ServicesPreview;

