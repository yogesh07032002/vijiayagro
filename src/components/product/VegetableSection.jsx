import React, { useState, useEffect, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LanguageContext } from "../../context/LanguageContext";

const VegetableSection = () => {
  const { language } = useContext(LanguageContext);

  const vegetablesData = [
    {
      img: "https://images.stockcake.com/public/3/3/b/33bdf777-1cf4-4d4b-bf1a-8d0f59e34556_large/sunlit-vegetable-rows-stockcake.jpg",

      en: {
        title: "Leafy Vegetables",
        desc: "Quality seeds for leafy vegetables selected for fast growth, fresh produce, better leaf quality, and regular harvesting.",
        points: [
          "Fast and healthy growth",
          "Fresh and quality leaves",
          "Suitable for multiple seasons",
          "Quick harvesting",
          "Good market demand",
        ],
      },

      mr: {
        title: "पालेभाज्या",
        desc: "जलद वाढ, ताजे उत्पादन, चांगली पानांची गुणवत्ता आणि नियमित कापणीसाठी दर्जेदार पालेभाज्यांची बियाणे.",
        points: [
          "जलद आणि निरोगी वाढ",
          "ताजी आणि दर्जेदार पाने",
          "विविध ऋतूंसाठी योग्य",
          "लवकर कापणी",
          "बाजारपेठेत चांगली मागणी",
        ],
      },

      hi: {
        title: "पत्तेदार सब्जियां",
        desc: "तेज वृद्धि, ताजा उत्पादन, बेहतर पत्तियों की गुणवत्ता और नियमित कटाई के लिए उच्च गुणवत्ता वाले बीज।",
        points: [
          "तेज और स्वस्थ वृद्धि",
          "ताजी और गुणवत्तापूर्ण पत्तियां",
          "विभिन्न मौसम के लिए उपयुक्त",
          "जल्दी कटाई",
          "बाजार में अच्छी मांग",
        ],
      },
    },

    {
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMkAGBCPduGHnTdb7Qfg4JrUuq_3hJuJTpgSNiPFxVhxzykrEZj3Bxf1U&s=10",

      en: {
        title: "Tomato",
        desc: "High-quality tomato seeds developed for healthy plant growth, uniform fruits, attractive color, better quality, and good yield.",
        points: [
          "Uniform fruit development",
          "Attractive fruit color",
          "Good fruit size and quality",
          "Healthy plant growth",
          "Better yield potential",
        ],
      },

      mr: {
        title: "टोमॅटो",
        desc: "निरोगी झाडांची वाढ, एकसारखी फळे, आकर्षक रंग, चांगली गुणवत्ता आणि अधिक उत्पादनासाठी उच्च दर्जाची टोमॅटो बियाणे.",
        points: [
          "एकसारखी फळांची वाढ",
          "आकर्षक फळांचा रंग",
          "चांगला फळ आकार आणि गुणवत्ता",
          "निरोगी झाडांची वाढ",
          "चांगल्या उत्पादनाची क्षमता",
        ],
      },

      hi: {
        title: "टमाटर",
        desc: "स्वस्थ पौधों की वृद्धि, एकसमान फल, आकर्षक रंग, बेहतर गुणवत्ता और अच्छी पैदावार के लिए उच्च गुणवत्ता वाले टमाटर के बीज।",
        points: [
          "एकसमान फलों का विकास",
          "आकर्षक फल रंग",
          "अच्छा फल आकार और गुणवत्ता",
          "स्वस्थ पौधों की वृद्धि",
          "बेहतर उत्पादन क्षमता",
        ],
      },
    },

    {
      img: "https://safalseeds.in/public/images/brinjal-aman.webp",

      en: {
        title: "Brinjal",
        desc: "Quality brinjal seeds suitable for strong plant growth, attractive fruits, better fruit quality, and consistent production.",
        points: [
          "Strong plant growth",
          "Good fruit size and quality",
          "Attractive fruit appearance",
          "Suitable for different farming conditions",
          "Consistent production",
        ],
      },

      mr: {
        title: "वांगे",
        desc: "मजबूत झाडांची वाढ, आकर्षक फळे, चांगली गुणवत्ता आणि सातत्यपूर्ण उत्पादनासाठी दर्जेदार वांग्याची बियाणे.",
        points: [
          "मजबूत झाडांची वाढ",
          "चांगला फळ आकार आणि गुणवत्ता",
          "आकर्षक फळे",
          "विविध शेती परिस्थितीसाठी योग्य",
          "सातत्यपूर्ण उत्पादन",
        ],
      },

      hi: {
        title: "बैंगन",
        desc: "मजबूत पौधों की वृद्धि, आकर्षक फल, बेहतर गुणवत्ता और अच्छे उत्पादन के लिए उच्च गुणवत्ता वाले बैंगन के बीज।",
        points: [
          "मजबूत पौधों की वृद्धि",
          "अच्छा फल आकार और गुणवत्ता",
          "आकर्षक फल",
          "विभिन्न कृषि परिस्थितियों के लिए उपयुक्त",
          "सातत्यपूर्ण उत्पादन",
        ],
      },
    },

    {
      img: "https://static.vecteezy.com/system/resources/thumbnails/072/428/045/small/an-agricultural-worker-s-hands-carefully-harvest-fresh-green-okra-from-the-lush-garden-showcasing-the-bounty-of-nature-photo.jpeg",

      en: {
        title: "Okra",
        desc: "High-quality okra seeds designed for healthy growth, tender pods, better quality, and continuous harvesting throughout the crop cycle.",
        points: [
          "Fast and healthy plant growth",
          "Tender and quality pods",
          "Continuous harvesting",
          "Good productivity",
          "Suitable for commercial farming",
        ],
      },

      mr: {
        title: "भेंडी",
        desc: "निरोगी वाढ, कोवळ्या शेंगा, चांगली गुणवत्ता आणि सतत कापणीसाठी उच्च दर्जाची भेंडी बियाणे.",
        points: [
          "जलद आणि निरोगी झाडांची वाढ",
          "कोवळ्या आणि दर्जेदार शेंगा",
          "सतत कापणी",
          "चांगले उत्पादन",
          "व्यावसायिक शेतीसाठी योग्य",
        ],
      },

      hi: {
        title: "भिंडी",
        desc: "स्वस्थ वृद्धि, कोमल फलियां, बेहतर गुणवत्ता और लगातार कटाई के लिए उच्च गुणवत्ता वाले भिंडी के बीज।",
        points: [
          "तेज और स्वस्थ पौधों की वृद्धि",
          "कोमल और गुणवत्तापूर्ण फलियां",
          "लगातार कटाई",
          "अच्छा उत्पादन",
          "व्यावसायिक खेती के लिए उपयुक्त",
        ],
      },
    },

    
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % vegetablesData.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  const current = vegetablesData[index][language] || vegetablesData[index].en;

  const whatsappLink =
    "https://wa.me/919503921596?text=Hello%2C%20I%20want%20more%20information%20about%20your%20vegetable%20crops";

  const labels = {
    en: {
      tag: "Our Vegetable Crops",
      button: "Know More",
    },

    mr: {
      tag: "आमची भाजीपाला पिके",
      button: "अधिक माहिती",
    },

    hi: {
      tag: "हमारी सब्जी फसलें",
      button: "अधिक जानकारी",
    },
  };

  const l = labels[language] || labels.en;

  return (
    <section
      id="vegetable-crops"
      className="py-16 md:py-16 bg-gradient-to-br from-white via-green-50/30 to-yellow-50/30 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center">
          {/* ================= RIGHT IMAGE ON LAPTOP ================= */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative h-[320px] sm:h-[380px] md:h-[430px] rounded-3xl overflow-hidden shadow-2xl order-1 md:order-2"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={index}
                src={vegetablesData[index].img}
                alt={current.title}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />

            <div className="absolute bottom-5 left-5 bg-black/50 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm">
              {index + 1} / {vegetablesData.length}
            </div>
          </motion.div>

          {/* ================= LEFT CONTENT ON LAPTOP ================= */}
          <motion.div
            key={`${index}-${language}`}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 md:order-1"
          >
            <p className="text-green-600 uppercase tracking-[3px] mb-3 text-sm font-semibold">
              🥬 {l.tag}
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
              {current.title}
            </h2>

            <div className="w-20 h-1 bg-gradient-to-r from-green-500 to-yellow-400 rounded-full mb-5" />

            <p className="text-gray-600 leading-7 mb-6 text-sm sm:text-base">
              {current.desc}
            </p>

            {/* ================= POINTS ================= */}
            <ul className="space-y-3 mb-7">
              {current.points.map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: i * 0.08,
                    duration: 0.3,
                  }}
                  className="flex items-start gap-3 text-gray-700 text-sm sm:text-base"
                >
                  <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs font-bold">
                    ✓
                  </span>

                  <span>{point}</span>
                </motion.li>
              ))}
            </ul>

            {/* ================= DOTS ================= */}
            <div className="flex items-center gap-2 mb-7">
              {vegetablesData.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Slide ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index
                      ? "bg-green-600 w-8"
                      : "bg-gray-300 w-2 hover:bg-green-400"
                  }`}
                />
              ))}
            </div>

            {/* ================= CTA ================= */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-gradient-to-r from-green-600 to-green-700 text-white px-7 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {l.button}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VegetableSection;
