
import React, { useState, useEffect, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LanguageContext } from "../../context/LanguageContext";

const SeedsSection = () => {
  const { language } = useContext(LanguageContext);

  const seedsData = [
    {
      img: "https://img.freepik.com/free-photo/hands-holding-fresh-grain-harvest_53876-139753.jpg?semt=ais_hybrid&w=740&q=80",

      en: {
        title: "Hybrid Seeds",
        desc: "Our hybrid seeds are scientifically developed to deliver superior yield, faster growth, and excellent resistance to pests and diseases. These seeds are ideal for modern agriculture and ensure consistent crop performance.",
        points: [
          "High germination rate with faster crop establishment",
          "Strong resistance against pests and diseases",
          "Uniform crop growth and consistent quality",
          "Suitable for multiple soil and climatic conditions",
          "Improves overall farm productivity and profit",
        ],
      },

      mr: {
        title: "हायब्रिड बियाणे",
        desc: "आमची हायब्रिड बियाणे उच्च उत्पादन, जलद वाढ आणि रोग-कीटकांपासून संरक्षण देण्यासाठी तयार केली आहेत. आधुनिक शेतीसाठी ही बियाणे अत्यंत उपयुक्त आहेत.",
        points: [
          "उच्च अंकुरण क्षमता आणि जलद वाढ",
          "रोग व कीटकांपासून संरक्षण",
          "एकसारखी आणि दर्जेदार वाढ",
          "विविध प्रकारच्या जमिनीसाठी योग्य",
          "शेतीचे उत्पादन आणि नफा वाढवते",
        ],
      },

      hi: {
        title: "हाइब्रिड बीज",
        desc: "हमारे हाइब्रिड बीज बेहतर उत्पादन, तेज़ वृद्धि और कीट एवं रोगों से मजबूत सुरक्षा प्रदान करने के लिए वैज्ञानिक रूप से विकसित किए गए हैं। ये आधुनिक खेती के लिए उपयुक्त हैं।",
        points: [
          "उच्च अंकुरण दर और तेज़ फसल वृद्धि",
          "कीट एवं रोगों के प्रति बेहतर प्रतिरोध",
          "एकसमान फसल वृद्धि और गुणवत्ता",
          "विभिन्न मिट्टी और जलवायु के लिए उपयुक्त",
          "उत्पादन और किसान की आय बढ़ाने में सहायक",
        ],
      },
    },

    {
      img: "https://static.vecteezy.com/system/resources/thumbnails/036/215/572/small/ai-generated-healthy-eating-wholegrain-cereal-plant-organic-food-vegetarian-meal-generated-by-ai-photo.jpg",

      en: {
        title: "Grain Seeds",
        desc: "Premium quality grain seeds including wheat, rice, and maize designed to provide strong plant structure and higher yield. These seeds are selected for better adaptability and long-term productivity.",
        points: [
          "Stronger root system for better nutrient absorption",
          "High yield potential for better profitability",
          "Adaptable to different weather conditions",
          "Improved grain quality and size",
          "Trusted by farmers across regions",
        ],
      },

      mr: {
        title: "धान्य बियाणे",
        desc: "गहू, तांदूळ आणि मका यांसारख्या पिकांसाठी उच्च दर्जाची बियाणे जी मजबूत वाढ आणि जास्त उत्पादन देतात.",
        points: [
          "मजबूत मुळे आणि पोषण शोषण क्षमता",
          "जास्त उत्पादन देणारी बियाणे",
          "हवामानानुसार अनुकूल",
          "उत्तम धान्य गुणवत्ता",
          "शेतकऱ्यांचा विश्वास",
        ],
      },

      hi: {
        title: "अनाज के बीज",
        desc: "गेहूं, चावल और मक्का जैसी फसलों के लिए उच्च गुणवत्ता वाले बीज, जो मजबूत पौधों की वृद्धि और बेहतर उत्पादन प्रदान करते हैं।",
        points: [
          "मजबूत जड़ प्रणाली और बेहतर पोषक तत्व अवशोषण",
          "अधिक उत्पादन की क्षमता",
          "विभिन्न मौसम के लिए अनुकूल",
          "बेहतर अनाज की गुणवत्ता और आकार",
          "किसानों के बीच विश्वसनीय",
        ],
      },
    },

    {
      img: "https://images.jdmagicbox.com/quickquotes/images_main/natural-fruit-seed-802685902-4n5aot94.png",

      en: {
        title: "Fruit Seeds",
        desc: "Carefully selected fruit seeds that ensure healthy plant growth and superior fruit quality. These seeds are suitable for orchards and small-scale farming.",
        points: [
          "Better fruit size, color, and taste",
          "Strong plant growth and durability",
          "High success rate in germination",
          "Suitable for different seasons and climates",
          "Improves overall fruit yield and quality",
        ],
      },

      mr: {
        title: "फळांची बियाणे",
        desc: "उत्तम वाढ आणि दर्जेदार फळ उत्पादनासाठी निवडक बियाणे जी बागायती शेतीसाठी उपयुक्त आहेत.",
        points: [
          "मोठी, रंगीत आणि चवदार फळे",
          "मजबूत वनस्पती वाढ",
          "उच्च अंकुरण यश दर",
          "विविध ऋतूंमध्ये योग्य",
          "फळांचे उत्पादन आणि गुणवत्ता वाढवते",
        ],
      },

      hi: {
        title: "फलों के बीज",
        desc: "स्वस्थ पौधों की वृद्धि और बेहतर फलों की गुणवत्ता के लिए चुने गए उच्च गुणवत्ता वाले फलों के बीज। ये बीज बागवानी और छोटे स्तर की खेती के लिए उपयुक्त हैं।",
        points: [
          "बेहतर फल आकार, रंग और स्वाद",
          "मजबूत पौधों की वृद्धि",
          "उच्च अंकुरण सफलता दर",
          "विभिन्न मौसम के लिए उपयुक्त",
          "फल उत्पादन और गुणवत्ता में सुधार",
        ],
      },
    },

    {
      img: "https://images.jdmagicbox.com/quickquotes/images_main/organic-agriculture-seed-2229725786-viy1vtot.jpg",

      en: {
        title: "Organic Seeds",
        desc: "Eco-friendly organic seeds cultivated without harmful chemicals. These seeds promote sustainable agriculture and help maintain soil fertility while producing healthy crops.",
        points: [
          "Chemical-free and environmentally safe",
          "Improves soil fertility and health",
          "Ideal for organic farming practices",
          "Produces healthier and natural crops",
          "Supports sustainable agriculture",
        ],
      },

      mr: {
        title: "सेंद्रिय बियाणे",
        desc: "रसायनमुक्त सेंद्रिय बियाणे जी पर्यावरणपूरक शेतीसाठी उपयुक्त आहेत आणि जमिनीची सुपीकता टिकवून ठेवतात.",
        points: [
          "रसायनमुक्त आणि सुरक्षित",
          "जमिनीची सुपीकता वाढवते",
          "सेंद्रिय शेतीसाठी योग्य",
          "नैसर्गिक आणि आरोग्यदायी उत्पादन",
          "शाश्वत शेतीला प्रोत्साहन",
        ],
      },

      hi: {
        title: "जैविक बीज",
        desc: "हानिकारक रसायनों के बिना तैयार किए गए पर्यावरण के अनुकूल जैविक बीज। ये बीज मिट्टी की उर्वरता बनाए रखने और स्वस्थ फसल उत्पादन में सहायक हैं।",
        points: [
          "रसायन मुक्त और पर्यावरण के लिए सुरक्षित",
          "मिट्टी की उर्वरता और स्वास्थ्य में सुधार",
          "जैविक खेती के लिए उपयुक्त",
          "स्वस्थ और प्राकृतिक फसल उत्पादन",
          "टिकाऊ कृषि को बढ़ावा देता है",
        ],
      },
    },

    {
      img: "https://images.jdmagicbox.com/quickquotes/images_main/-ekrv1jvv.jpg",

      en: {
        title: "Vegetable Seeds",
        desc: "High-quality vegetable seeds suitable for different types of farming. These seeds ensure faster growth, better yield, and superior quality vegetables for commercial and home gardening.",
        points: [
          "Fast growth and early harvesting",
          "High productivity and better returns",
          "Suitable for greenhouse and open farming",
          "Improved vegetable size and quality",
          "Widely used for commercial farming",
        ],
      },

      mr: {
        title: "भाजीपाला बियाणे",
        desc: "सर्व प्रकारच्या शेतीसाठी योग्य उच्च दर्जाची भाजीपाला बियाणे जी जलद वाढ आणि चांगले उत्पादन देतात.",
        points: [
          "जलद वाढ आणि लवकर कापणी",
          "जास्त उत्पादन आणि नफा",
          "ग्रीनहाऊस आणि खुल्या शेतीसाठी योग्य",
          "उत्तम भाजीपाला गुणवत्ता",
          "व्यावसायिक शेतीसाठी उपयुक्त",
        ],
      },

      hi: {
        title: "सब्जियों के बीज",
        desc: "विभिन्न प्रकार की खेती के लिए उपयुक्त उच्च गुणवत्ता वाले सब्जियों के बीज। ये बीज तेज़ वृद्धि, बेहतर उत्पादन और अच्छी गुणवत्ता वाली सब्जियां प्रदान करते हैं।",
        points: [
          "तेज़ वृद्धि और जल्दी फसल",
          "अधिक उत्पादन और बेहतर लाभ",
          "ग्रीनहाउस और खुले खेतों के लिए उपयुक्त",
          "बेहतर सब्जी आकार और गुणवत्ता",
          "व्यावसायिक खेती के लिए उपयोगी",
        ],
      },
    },
  ];

  const [index, setIndex] = useState(0);

  // Automatic slider
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % seedsData.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  // If language changes, content automatically updates
  const current = seedsData[index][language] || seedsData[index].en;

  const whatsappLink =
    "https://wa.me/919503921596?text=Hello%2C%20I%20want%20more%20information%20about%20your%20seeds";

  const labels = {
    en: {
      tag: "Our Seeds",
      button: "Know More",
      previous: "Previous",
      next: "Next",
    },

    mr: {
      tag: "आमची बियाणे",
      button: "अधिक माहिती",
      previous: "मागील",
      next: "पुढील",
    },

    hi: {
      tag: "हमारे बीज",
      button: "अधिक जानकारी",
      previous: "पिछला",
      next: "अगला",
    },
  };

  const l = labels[language] || labels.en;

  return (
    <section id="products" className="py-16 md:py-16 bg-gradient-to-br from-white via-green-50/30 to-yellow-50/30 overflow-hidden">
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
                src={seedsData[index].img}
                alt={current.title}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />

            {/* Image Counter */}
            <div className="absolute bottom-5 left-5 bg-black/50 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm">
              {index + 1} / {seedsData.length}
            </div>
          </motion.div>

          {/* ================= RIGHT CONTENT ================= */}
          <motion.div
            key={`${index}-${language}`}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-green-600 uppercase tracking-[3px] mb-3 text-sm font-semibold">
              🌱 {l.tag}
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
              {current.title}
            </h2>

            <div className="w-20 h-1 bg-gradient-to-r from-green-500 to-yellow-400 rounded-full mb-5" />

            <p className="text-gray-600 leading-7 mb-6 text-sm sm:text-base">
              {current.desc}
            </p>

            {/* Points */}
            <ul className="space-y-3 mb-7">
              {current.points.map((point, i) => (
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

            {/* Dots */}
            <div className="flex items-center gap-2 mb-7">
              {seedsData.map((_, i) => (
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

            {/* CTA */}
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

export default SeedsSection;

