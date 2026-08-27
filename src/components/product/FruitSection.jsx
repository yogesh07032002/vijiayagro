import React, { useState, useEffect, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LanguageContext } from "../../context/LanguageContext";

const FruitSection = () => {
  const { language } = useContext(LanguageContext);

  const fruitsData = [
    {
      img: "/vijay-agro-agency-crop-protection.jpeg",

      en: {
        title: "Pomegranate",
        desc: "High-quality pomegranate seeds suitable for healthy plant growth, excellent fruit quality, attractive color, and better yield. Ideal for modern fruit farming.",
        points: [
          "Excellent fruit quality and attractive color",
          "Strong plant growth",
          "Better fruit size and yield",
          "Suitable for commercial farming",
          "Supports profitable fruit production",
        ],
      },

      mr: {
        title: "डाळिंब",
        desc: "निरोगी झाडांची वाढ, उत्तम फळांची गुणवत्ता, आकर्षक रंग आणि चांगले उत्पादन मिळवण्यासाठी उच्च दर्जाची डाळिंबाची बियाणे.",
        points: [
          "उत्तम फळ गुणवत्ता आणि आकर्षक रंग",
          "झाडांची मजबूत वाढ",
          "चांगला फळ आकार आणि उत्पादन",
          "व्यावसायिक शेतीसाठी योग्य",
          "फळ उत्पादनातून चांगला नफा",
        ],
      },

      hi: {
        title: "अनार",
        desc: "स्वस्थ पौधों की वृद्धि, बेहतर फल गुणवत्ता, आकर्षक रंग और अच्छी पैदावार के लिए उच्च गुणवत्ता वाले अनार के बीज।",
        points: [
          "बेहतर फल गुणवत्ता और आकर्षक रंग",
          "पौधों की मजबूत वृद्धि",
          "अच्छा फल आकार और उत्पादन",
          "व्यावसायिक खेती के लिए उपयुक्त",
          "लाभदायक फल उत्पादन में सहायक",
        ],
      },
    },

    {
      img: "https://www.asiafarming.com/wp-content/uploads/2015/09/Watermelon-Farming.png",

      en: {
        title: "Watermelon",
        desc: "Quality watermelon seeds developed for healthy crop growth, good fruit size, sweetness, and consistent production under suitable farming conditions.",
        points: [
          "Good fruit size and quality",
          "Healthy plant growth",
          "Sweet and attractive fruits",
          "Suitable for commercial cultivation",
          "Good yield potential",
        ],
      },

      mr: {
        title: "कलिंगड",
        desc: "निरोगी पिकांची वाढ, चांगला फळ आकार, गोडवा आणि सातत्यपूर्ण उत्पादनासाठी दर्जेदार कलिंगड बियाणे.",
        points: [
          "चांगला फळ आकार आणि गुणवत्ता",
          "निरोगी पिकांची वाढ",
          "गोड आणि आकर्षक फळे",
          "व्यावसायिक लागवडीसाठी योग्य",
          "चांगल्या उत्पादनाची क्षमता",
        ],
      },

      hi: {
        title: "तरबूज",
        desc: "स्वस्थ फसल वृद्धि, अच्छे फल आकार, मिठास और बेहतर उत्पादन के लिए उच्च गुणवत्ता वाले तरबूज के बीज।",
        points: [
          "अच्छा फल आकार और गुणवत्ता",
          "स्वस्थ फसल वृद्धि",
          "मीठे और आकर्षक फल",
          "व्यावसायिक खेती के लिए उपयुक्त",
          "अच्छी उत्पादन क्षमता",
        ],
      },
    },

    {
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvnfVMSZmpOtG50hxuJSJVR7q2V_jYGvubOAljXytIueqQylICVWKzLC0&s=10",

      en: {
        title: "Banana",
        desc: "Quality banana planting material selected for strong growth, healthy bunch development, better fruit quality, and reliable production.",
        points: [
          "Strong and healthy plant growth",
          "Better bunch development",
          "Good fruit size and quality",
          "Suitable for commercial farming",
          "Reliable production",
        ],
      },

      mr: {
        title: "केळी",
        desc: "मजबूत वाढ, निरोगी घडांची निर्मिती, चांगली फळ गुणवत्ता आणि सातत्यपूर्ण उत्पादनासाठी दर्जेदार केळी लागवड साहित्य.",
        points: [
          "मजबूत आणि निरोगी झाडांची वाढ",
          "चांगली घड निर्मिती",
          "उत्तम फळ आकार आणि गुणवत्ता",
          "व्यावसायिक शेतीसाठी योग्य",
          "सातत्यपूर्ण उत्पादन",
        ],
      },

      hi: {
        title: "केला",
        desc: "मजबूत पौधों की वृद्धि, स्वस्थ गुच्छों का विकास, बेहतर फल गुणवत्ता और अच्छे उत्पादन के लिए उच्च गुणवत्ता वाली केले की रोपण सामग्री।",
        points: [
          "मजबूत और स्वस्थ पौधों की वृद्धि",
          "बेहतर गुच्छा विकास",
          "अच्छा फल आकार और गुणवत्ता",
          "व्यावसायिक खेती के लिए उपयुक्त",
          "विश्वसनीय उत्पादन",
        ],
      },
    },

    {
      img: "https://i.ytimg.com/vi/5ICKxXORzjI/hq720.jpg",

      en: {
        title: "Guava",
        desc: "Selected guava varieties designed for healthy plant growth, quality fruits, good size, attractive appearance, and better productivity.",
        points: [
          "Good fruit size and quality",
          "Healthy plant development",
          "Better fruit appearance",
          "Suitable for different farming conditions",
          "Improves overall productivity",
        ],
      },

      mr: {
        title: "पेरू",
        desc: "निरोगी झाडांची वाढ, उत्तम दर्जाची फळे, चांगला आकार आणि अधिक उत्पादनासाठी निवडक पेरूच्या जाती.",
        points: [
          "चांगला फळ आकार आणि गुणवत्ता",
          "निरोगी झाडांची वाढ",
          "आकर्षक फळे",
          "विविध शेती परिस्थितीसाठी योग्य",
          "एकूण उत्पादनात वाढ",
        ],
      },

      hi: {
        title: "अमरूद",
        desc: "स्वस्थ पौधों की वृद्धि, बेहतर फल गुणवत्ता, अच्छा आकार और अधिक उत्पादन के लिए चयनित अमरूद की किस्में।",
        points: [
          "अच्छा फल आकार और गुणवत्ता",
          "स्वस्थ पौधों का विकास",
          "आकर्षक फल",
          "विभिन्न कृषि परिस्थितियों के लिए उपयुक्त",
          "उत्पादन में सुधार",
        ],
      },
    },

    {
      img: "https://cdn.britannica.com/95/126995-050-101B8B8D/Sweetsop.jpg",

      en: {
        title: "Custard Apple",
        desc: "Quality custard apple planting material suitable for healthy plant growth, good fruit development, attractive quality, and better farm productivity.",
        points: [
          "Healthy plant growth",
          "Better fruit development",
          "Good fruit quality",
          "Suitable for orchard farming",
          "Supports better productivity",
        ],
      },

      mr: {
        title: "सीताफळ",
        desc: "निरोगी झाडांची वाढ, चांगली फळ निर्मिती आणि उत्तम गुणवत्ता मिळवण्यासाठी दर्जेदार सीताफळ लागवड साहित्य.",
        points: [
          "निरोगी झाडांची वाढ",
          "चांगली फळ निर्मिती",
          "उत्तम फळ गुणवत्ता",
          "बागायती शेतीसाठी योग्य",
          "उत्पादन वाढीसाठी उपयुक्त",
        ],
      },

      hi: {
        title: "सीताफल",
        desc: "स्वस्थ पौधों की वृद्धि, बेहतर फल विकास और अच्छी गुणवत्ता के लिए उच्च गुणवत्ता वाली सीताफल रोपण सामग्री।",
        points: [
          "स्वस्थ पौधों की वृद्धि",
          "बेहतर फल विकास",
          "अच्छी फल गुणवत्ता",
          "बागवानी खेती के लिए उपयुक्त",
          "बेहतर उत्पादन में सहायक",
        ],
      },
    },

    {
      img: "https://static.vecteezy.com/system/resources/previews/009/327/453/large_2x/dragon-fruit-on-the-dragon-fruit-tree-waiting-for-the-harvest-in-the-agriculture-farm-at-asian-pitahaya-plantation-dragon-fruit-in-thailand-in-the-summer-free-photo.JPG",

      en: {
        title: "Dragon Fruit",
        desc: "Quality dragon fruit planting material selected for healthy growth, strong plants, attractive fruits, and modern commercial farming.",
        points: [
          "Healthy and strong plant growth",
          "Attractive fruit quality",
          "Suitable for modern farming",
          "Good commercial potential",
          "Supports long-term productivity",
        ],
      },

      mr: {
        title: "ड्रॅगन फ्रूट",
        desc: "निरोगी वाढ, मजबूत झाडे, आकर्षक फळे आणि आधुनिक व्यावसायिक शेतीसाठी दर्जेदार ड्रॅगन फ्रूट लागवड साहित्य.",
        points: [
          "निरोगी आणि मजबूत झाडांची वाढ",
          "आकर्षक फळांची गुणवत्ता",
          "आधुनिक शेतीसाठी योग्य",
          "चांगली व्यावसायिक क्षमता",
          "दीर्घकालीन उत्पादनासाठी उपयुक्त",
        ],
      },

      hi: {
        title: "ड्रैगन फ्रूट",
        desc: "स्वस्थ वृद्धि, मजबूत पौधों, आकर्षक फलों और आधुनिक व्यावसायिक खेती के लिए उच्च गुणवत्ता वाली ड्रैगन फ्रूट रोपण सामग्री।",
        points: [
          "स्वस्थ और मजबूत पौधों की वृद्धि",
          "आकर्षक फल गुणवत्ता",
          "आधुनिक खेती के लिए उपयुक्त",
          "अच्छी व्यावसायिक क्षमता",
          "लंबी अवधि के उत्पादन में सहायक",
        ],
      },
    },
  ];

  const [index, setIndex] = useState(0);

  /* ================= AUTO SLIDER ================= */

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => {
        if (fruitsData.length === 0) return 0;
        return (prev + 1) % fruitsData.length;
      });
    }, 3500);

    return () => clearInterval(interval);
  }, [fruitsData.length]);

  /* ================= SAFE CURRENT FRUIT ================= */

  const currentFruit = fruitsData[index] || fruitsData[0];

  const current =
    currentFruit?.[language] ||
    currentFruit?.en ||
    fruitsData[0]?.en;

  /* ================= WHATSAPP ================= */

  const whatsappLink =
    "https://wa.me/919503921596?text=Hello%2C%20I%20want%20more%20information%20about%20your%20fruit%20crops";

  /* ================= LABELS ================= */

  const labels = {
    en: {
      tag: "Our Fruit Crops",
      button: "Know More",
    },

    mr: {
      tag: "आमची फळ पिके",
      button: "अधिक माहिती",
    },

    hi: {
      tag: "हमारी फल फसलें",
      button: "अधिक जानकारी",
    },
  };

  const l = labels[language] || labels.en;

  /* ================= SAFETY CHECK ================= */

  if (!currentFruit || !current) {
    return null;
  }

  return (
    <section
      id="fruit-crops"
      className="py-16 md:py-16 bg-gradient-to-br from-white via-green-50/30 to-yellow-50/30 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center">

          {/* ================= LEFT IMAGE ================= */}

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative h-[320px] sm:h-[380px] md:h-[430px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={index}
                src={currentFruit?.img}
                alt={current?.title || "Fruit crop"}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />

            <div className="absolute bottom-5 left-5 bg-black/50 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm">
              {index + 1} / {fruitsData.length}
            </div>
          </motion.div>

          {/* ================= RIGHT CONTENT ================= */}

          <motion.div
            key={`${index}-${language}`}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* TAG */}

            <p className="text-green-600 uppercase tracking-[3px] mb-3 text-sm font-semibold">
              🍎 {l.tag}
            </p>

            {/* TITLE */}

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
              {current.title}
            </h2>

            {/* DIVIDER */}

            <div className="w-20 h-1 bg-gradient-to-r from-green-500 to-yellow-400 rounded-full mb-5" />

            {/* DESCRIPTION */}

            <p className="text-gray-600 leading-7 mb-6 text-sm sm:text-base">
              {current.desc}
            </p>

            {/* POINTS */}

            <ul className="space-y-3 mb-7">
              {current.points?.map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 15 }}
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
              {fruitsData.map((_, i) => (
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

export default FruitSection;