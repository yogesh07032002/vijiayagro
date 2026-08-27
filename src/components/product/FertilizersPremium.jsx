
import React, { useState, useEffect, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LanguageContext } from "../../context/LanguageContext";

const FertilizersPremium = () => {
  const { language } = useContext(LanguageContext);

  const fertilizersData = [
    {
      img: "https://m.media-amazon.com/images/I/71TNMkdFojS.AC_UF1000,1000_QL80.jpg",

      en: {
        title: "Organic Fertilizers",
        desc: "Organic fertilizers improve soil health naturally and enhance crop growth without harmful chemicals. Ideal for sustainable farming.",
        points: [
          "Improves soil fertility naturally",
          "Eco-friendly and safe for crops",
          "Enhances microbial activity in soil",
          "Supports long-term agricultural sustainability",
          "Boosts crop quality and nutrition",
        ],
      },

      mr: {
        title: "सेंद्रिय खते",
        desc: "सेंद्रिय खते जमिनीची सुपीकता नैसर्गिकरित्या वाढवतात आणि हानिकारक रसायनांशिवाय पिकांच्या वाढीस मदत करतात.",
        points: [
          "जमिनीची सुपीकता नैसर्गिकरित्या वाढवते",
          "पर्यावरणपूरक आणि पिकांसाठी सुरक्षित",
          "जमिनीतील सूक्ष्मजीवांची क्रिया वाढवते",
          "दीर्घकालीन शाश्वत शेतीसाठी उपयुक्त",
          "पिकांची गुणवत्ता आणि पोषण वाढवते",
        ],
      },

      hi: {
        title: "जैविक खाद",
        desc: "जैविक खाद मिट्टी की उर्वरता को प्राकृतिक रूप से बढ़ाता है और हानिकारक रसायनों के बिना फसल की वृद्धि में मदद करता है। यह टिकाऊ खेती के लिए उपयुक्त है।",
        points: [
          "मिट्टी की उर्वरता प्राकृतिक रूप से बढ़ाता है",
          "पर्यावरण के अनुकूल और फसलों के लिए सुरक्षित",
          "मिट्टी में सूक्ष्मजीवों की गतिविधि बढ़ाता है",
          "लंबे समय तक टिकाऊ खेती के लिए उपयोगी",
          "फसल की गुणवत्ता और पोषण बढ़ाता है",
        ],
      },
    },

    {
      img: "https://syntron.in/wp-content/uploads/2021/03/agro.jpg",

      en: {
        title: "Chemical Fertilizers",
        desc: "High-quality chemical fertilizers that provide essential nutrients for faster plant growth and higher yield.",
        points: [
          "Immediate nutrient supply to crops",
          "Faster plant growth and development",
          "High yield potential",
          "Suitable for large-scale farming",
          "Balanced nutrient composition",
        ],
      },

      mr: {
        title: "रासायनिक खते",
        desc: "जलद वाढ आणि जास्त उत्पादनासाठी आवश्यक पोषकद्रव्ये देणारी उच्च दर्जाची रासायनिक खते.",
        points: [
          "पिकांना तत्काळ पोषण पुरवठा",
          "जलद वाढ आणि विकास",
          "जास्त उत्पादनाची क्षमता",
          "मोठ्या प्रमाणातील शेतीसाठी योग्य",
          "संतुलित पोषकद्रव्यांची रचना",
        ],
      },

      hi: {
        title: "रासायनिक खाद",
        desc: "उच्च गुणवत्ता वाले रासायनिक खाद जो पौधों की तेज़ वृद्धि और अधिक उत्पादन के लिए आवश्यक पोषक तत्व प्रदान करते हैं।",
        points: [
          "फसलों को तुरंत पोषक तत्व प्रदान करता है",
          "तेज़ पौधों की वृद्धि और विकास",
          "अधिक उत्पादन की क्षमता",
          "बड़े पैमाने की खेती के लिए उपयुक्त",
          "संतुलित पोषक तत्वों की संरचना",
        ],
      },
    },

    {
      img: "https://5.imimg.com/data5/SELLER/Default/2023/9/346710542/FG/EQ/VX/160982261/herbicides-500x500.jpg",

      en: {
        title: "Liquid Fertilizers",
        desc: "Liquid fertilizers are easy to apply and quickly absorbed by plants, ensuring efficient nutrient delivery.",
        points: [
          "Quick absorption by plants",
          "Easy to apply with spray systems",
          "Improves nutrient efficiency",
          "Reduces fertilizer wastage",
          "Suitable for all crops",
        ],
      },

      mr: {
        title: "द्रव खते",
        desc: "द्रव खते सहजपणे वापरता येतात आणि पिकांमध्ये लवकर शोषले जाऊन प्रभावी पोषण पुरवतात.",
        points: [
          "पिकांमध्ये जलद शोषण",
          "स्प्रे प्रणालीद्वारे वापरण्यास सोपे",
          "पोषणाची कार्यक्षमता वाढवते",
          "खताचा अपव्यय कमी करते",
          "सर्व प्रकारच्या पिकांसाठी योग्य",
        ],
      },

      hi: {
        title: "तरल खाद",
        desc: "तरल खाद आसानी से उपयोग किए जा सकते हैं और पौधों द्वारा जल्दी अवशोषित होते हैं, जिससे पोषक तत्वों की बेहतर आपूर्ति होती है।",
        points: [
          "पौधों द्वारा तेजी से अवशोषण",
          "स्प्रे सिस्टम से उपयोग करना आसान",
          "पोषक तत्वों की दक्षता बढ़ाता है",
          "खाद की बर्बादी कम करता है",
          "सभी फसलों के लिए उपयुक्त",
        ],
      },
    },

    {
      img: "https://www.yuvabiotech.com/assets/img/cropped-bio.jpg",

      en: {
        title: "Bio Fertilizers",
        desc: "Bio fertilizers contain living microorganisms that help plants absorb nutrients and improve soil health.",
        points: [
          "Enhances soil biological activity",
          "Improves nutrient availability",
          "Eco-friendly farming solution",
          "Reduces chemical fertilizer dependency",
          "Promotes healthy plant growth",
        ],
      },

      mr: {
        title: "जैविक खते",
        desc: "जैविक खते उपयुक्त सूक्ष्मजीवांच्या मदतीने पिकांना पोषण देतात आणि जमिनीची गुणवत्ता सुधारण्यास मदत करतात.",
        points: [
          "जमिनीतील जैविक क्रिया वाढवते",
          "पोषकद्रव्यांची उपलब्धता वाढवते",
          "पर्यावरणपूरक शेतीचा उपाय",
          "रासायनिक खतांवरील अवलंबित्व कमी करते",
          "निरोगी पिकांच्या वाढीस प्रोत्साहन देते",
        ],
      },

      hi: {
        title: "जैव उर्वरक",
        desc: "जैव उर्वरकों में लाभकारी सूक्ष्मजीव होते हैं जो पौधों को पोषक तत्वों को अवशोषित करने में मदद करते हैं और मिट्टी के स्वास्थ्य में सुधार करते हैं।",
        points: [
          "मिट्टी की जैविक गतिविधि बढ़ाता है",
          "पोषक तत्वों की उपलब्धता बढ़ाता है",
          "पर्यावरण के अनुकूल कृषि समाधान",
          "रासायनिक खाद पर निर्भरता कम करता है",
          "स्वस्थ पौधों की वृद्धि को बढ़ावा देता है",
        ],
      },
    },

    {
      img: "https://vasukiagro.com/wp-content/uploads/2025/06/Vridhi-1-scaled.jpeg",

      en: {
        title: "Micronutrient Fertilizers",
        desc: "Special fertilizers that provide essential micronutrients required for plant growth and development.",
        points: [
          "Supplies essential micronutrients",
          "Prevents nutrient deficiencies",
          "Improves crop health",
          "Enhances yield and quality",
          "Supports balanced plant growth",
        ],
      },

      mr: {
        title: "सूक्ष्म अन्नद्रव्य खते",
        desc: "पिकांच्या वाढीसाठी आणि विकासासाठी आवश्यक सूक्ष्म अन्नद्रव्ये पुरवणारी विशेष खते.",
        points: [
          "आवश्यक सूक्ष्म अन्नद्रव्यांचा पुरवठा",
          "अन्नद्रव्यांची कमतरता टाळते",
          "पिकांचे आरोग्य सुधारते",
          "उत्पादन आणि गुणवत्ता वाढवते",
          "संतुलित पिकांच्या वाढीस मदत करते",
        ],
      },

      hi: {
        title: "सूक्ष्म पोषक तत्व खाद",
        desc: "पौधों की वृद्धि और विकास के लिए आवश्यक सूक्ष्म पोषक तत्व प्रदान करने वाले विशेष खाद।",
        points: [
          "आवश्यक सूक्ष्म पोषक तत्व प्रदान करता है",
          "पोषक तत्वों की कमी को रोकता है",
          "फसल के स्वास्थ्य में सुधार करता है",
          "उत्पादन और गुणवत्ता बढ़ाता है",
          "संतुलित पौधों की वृद्धि में सहायक",
        ],
      },
    },
  ];

  const [index, setIndex] = useState(0);

  /* ================= AUTO SLIDER ================= */

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % fertilizersData.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  /* ================= CURRENT LANGUAGE ================= */

  const current =
    fertilizersData[index][language] || fertilizersData[index].en;

  /* ================= LANGUAGE LABELS ================= */

  const labels = {
    en: {
      tag: "Our Fertilizers",
      button: "Know More",
    },

    mr: {
      tag: "आमची खते",
      button: "अधिक माहिती",
    },

    hi: {
      tag: "हमारे उर्वरक",
      button: "अधिक जानकारी",
    },
  };

  const l = labels[language] || labels.en;

  /* ================= WHATSAPP ================= */

  const whatsappLink =
    "https://wa.me/919503921596?text=Hello%2C%20I%20want%20more%20information%20about%20your%20fertilizers";

  return (
    <section className="py-16 md:py-10 bg-gradient-to-br from-white via-green-50/30 to-yellow-50/30 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">

        <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center">

          {/* ================= LEFT CONTENT ================= */}

          <motion.div
            key={`${index}-${language}`}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 md:order-1"
          >
            <p className="text-green-600 uppercase tracking-[3px] mb-3 text-sm font-semibold">
              🌿 {l.tag}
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
              {fertilizersData.map((_, i) => (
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

          {/* ================= RIGHT IMAGE ================= */}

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
                src={fertilizersData[index].img}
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
              {index + 1} / {fertilizersData.length}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FertilizersPremium;

