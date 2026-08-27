import React, {
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { LanguageContext } from "../../context/LanguageContext";
import {
  Leaf,
  Droplets,
  Tractor,
  Sprout,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const AgroAbout = () => {
  const { language } = useContext(LanguageContext);
  const navigate = useNavigate();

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
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // ================= CONTENT =================
  const content = {
    en: {
      tag: "ABOUT US",

      title: "Modern Agriculture for a Sustainable Future",

      desc:
        "We deliver innovative agricultural solutions that help farmers improve crop productivity, enhance soil fertility, and adopt sustainable farming practices. By combining modern technology with practical field experience, we empower farmers to make smarter decisions, reduce costs, and achieve long-term growth in agriculture.",

      btn: "Contact Us",

      badge: "100% Organic",

      features: [
        {
          icon: <Leaf size={26} />,
          title: "Healthy Crops",
          desc:
            "Improving crop quality through balanced nutrition and expert care.",
        },
        {
          icon: <Tractor size={26} />,
          title: "Modern Farming",
          desc:
            "Advanced tools and smart techniques for better productivity.",
        },
        {
          icon: <Droplets size={26} />,
          title: "Smart Irrigation",
          desc:
            "Efficient water usage with modern irrigation systems.",
        },
        {
          icon: <Sprout size={26} />,
          title: "Sustainable Growth",
          desc:
            "Eco-friendly farming practices for long-term benefits.",
          highlight: true,
        },
      ],
    },

    mr: {
      tag: "आमच्याबद्दल",

      title: "आधुनिक शेती, शाश्वत भविष्य",

      desc:
        "आम्ही शेतकऱ्यांना उत्पादन वाढवण्यासाठी, मातीची गुणवत्ता सुधारण्यासाठी आणि शाश्वत शेतीसाठी आधुनिक उपाय व तज्ज्ञ मार्गदर्शन देतो. आधुनिक तंत्रज्ञान आणि प्रत्यक्ष अनुभव यांच्या मदतीने शेतकऱ्यांना योग्य निर्णय घेण्यासाठी सक्षम करणे, खर्च कमी करणे आणि दीर्घकालीन यश मिळवून देणे हे आमचे ध्येय आहे.",

      btn: "संपर्क करा",

      badge: "100% सेंद्रिय",

      features: [
        {
          icon: <Leaf size={26} />,
          title: "निरोगी पीक",
          desc:
            "संतुलित पोषणामुळे पिकांची गुणवत्ता वाढवणे.",
        },
        {
          icon: <Tractor size={26} />,
          title: "आधुनिक शेती",
          desc:
            "नवीन तंत्रज्ञानाद्वारे उत्पादन वाढवणे.",
        },
        {
          icon: <Droplets size={26} />,
          title: "स्मार्ट सिंचन",
          desc:
            "पाण्याचा कार्यक्षम वापर.",
        },
        {
          icon: <Sprout size={26} />,
          title: "शाश्वत शेती",
          desc:
            "पर्यावरणपूरक शेती पद्धतींचा वापर.",
          highlight: true,
        },
      ],
    },

    hi: {
      tag: "हमारे बारे में",

      title: "आधुनिक कृषि, टिकाऊ भविष्य",

      desc:
        "हम किसानों को फसल उत्पादकता बढ़ाने, मिट्टी की गुणवत्ता सुधारने और टिकाऊ कृषि पद्धतियों को अपनाने के लिए आधुनिक कृषि समाधान और विशेषज्ञ मार्गदर्शन प्रदान करते हैं। आधुनिक तकनीक और व्यावहारिक कृषि अनुभव के संयोजन से हम किसानों को बेहतर निर्णय लेने, लागत कम करने और कृषि में दीर्घकालीन विकास प्राप्त करने में सक्षम बनाते हैं।",

      btn: "संपर्क करें",

      badge: "100% जैविक",

      features: [
        {
          icon: <Leaf size={26} />,
          title: "स्वस्थ फसल",
          desc:
            "संतुलित पोषण और विशेषज्ञ देखभाल के माध्यम से फसल की गुणवत्ता में सुधार।",
        },
        {
          icon: <Tractor size={26} />,
          title: "आधुनिक खेती",
          desc:
            "बेहतर उत्पादकता के लिए आधुनिक उपकरण और स्मार्ट कृषि तकनीकों का उपयोग।",
        },
        {
          icon: <Droplets size={26} />,
          title: "स्मार्ट सिंचाई",
          desc:
            "आधुनिक सिंचाई प्रणालियों द्वारा पानी का कुशल उपयोग।",
        },
        {
          icon: <Sprout size={26} />,
          title: "टिकाऊ विकास",
          desc:
            "दीर्घकालीन लाभ के लिए पर्यावरण-अनुकूल कृषि पद्धतियों को बढ़ावा देना।",
          highlight: true,
        },
      ],
    },
  };

  // ================= SAFE FALLBACK =================
  const currentContent =
    content[language] || content.en;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-14 sm:py-16 md:py-20 px-4 sm:px-6"
    >
      {/* ================= TOP ================= */}
      <div className="max-w-7xl mx-auto">

        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* ================= IMAGE ================= */}
          <div
            className={`relative group ${
              animate ? "fade-left" : "hidden-init"
            }`}
          >
            <img
              src="/aboutsection.png"
              alt="Modern Agriculture"
              className="w-full h-[280px] md:h-[340px] object-cover rounded-3xl shadow-lg transition duration-700 group-hover:scale-105"
            />

            {/* ================= BADGE ================= */}
            <div
              className={`absolute top-4 right-4 bg-gradient-to-r from-green-600 to-yellow-500 text-white text-sm px-4 py-1 rounded-full shadow-lg ${
                animate
                  ? "zoom-in delay-2"
                  : "hidden-init"
              }`}
            >
              {currentContent.badge}
            </div>
          </div>

          {/* ================= CONTENT ================= */}
          <div>

            {/* TAG */}
            <p
              className={`text-green-600 text-xs font-semibold tracking-widest uppercase ${
                animate
                  ? "fade-up delay-1"
                  : "hidden-init"
              }`}
            >
              {currentContent.tag}
            </p>

            {/* TITLE */}
            <h2
              className={`text-2xl md:text-4xl font-bold text-gray-800 mt-2 leading-snug ${
                animate
                  ? "fade-up delay-2"
                  : "hidden-init"
              }`}
            >
              {currentContent.title}
            </h2>

            {/* DESCRIPTION */}
            <p
              className={`text-gray-600 mt-4 text-sm md:text-base leading-relaxed ${
                animate
                  ? "fade-up delay-3"
                  : "hidden-init"
              }`}
            >
              {currentContent.desc}
            </p>

            {/* BUTTON */}
            <button
              onClick={() => navigate("/contact")}
              className={`mt-6 bg-gradient-to-r from-green-600 to-yellow-500 text-white px-6 py-2 rounded-full shadow-lg transition hover:scale-105 ${
                animate
                  ? "zoom-in delay-4"
                  : "hidden-init"
              }`}
            >
              {currentContent.btn}
            </button>
          </div>
        </div>

        {/* ================= FEATURES ================= */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-14">

          {currentContent.features.map((item, i) => (
            <div
              key={i}
              className={`group p-4 sm:p-5 rounded-2xl backdrop-blur-md border transition duration-500 hover:-translate-y-2 hover:shadow-xl ${
                item.highlight
                  ? "bg-gradient-to-br from-green-600 to-yellow-500 text-white border-transparent"
                  : "bg-white/80 border-gray-200 text-gray-800"
              } ${
                animate
                  ? "card-pop"
                  : "hidden-init"
              }`}
              style={{
                animationDelay: `${i * 120}ms`,
              }}
            >

              {/* ICON */}
              <div className="mb-3">
                <div
                  className={`w-11 h-11 flex items-center justify-center rounded-full transition duration-500 group-hover:rotate-180 ${
                    item.highlight
                      ? "bg-white/20"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {item.icon}
                </div>
              </div>

              {/* TITLE */}
              <h3 className="font-semibold text-sm md:text-base">
                {item.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-xs mt-2 opacity-80 leading-relaxed">
                {item.desc}
              </p>

            </div>
          ))}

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

          .fade-left {
            animation: fadeLeft 0.9s ease forwards;
          }

          .zoom-in {
            animation: zoomIn 0.6s ease forwards;
          }

          .card-pop {
            animation: cardPop 0.7s ease forwards;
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

          @keyframes fadeLeft {
            from {
              opacity: 0;
              transform: translateX(-60px);
            }

            to {
              opacity: 1;
              transform: translateX(0);
            }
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

          @keyframes cardPop {
            0% {
              opacity: 0;
              transform: translateY(60px) scale(0.9);
            }

            60% {
              transform: translateY(-8px) scale(1.02);
            }

            100% {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
        `}
      </style>
    </section>
  );
};

export default AgroAbout;