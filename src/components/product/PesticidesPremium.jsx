import React, { useState, useEffect, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LanguageContext } from "../../context/LanguageContext";

const PesticidesPremium = () => {
  const { language } = useContext(LanguageContext);

  // ================= PESTICIDES DATA =================
  const pesticidesData = [
    {
      img: "https://5.imimg.com/data5/GLADMIN/Default/2023/1/NV/AG/AS/126261120/agriculture-bio-insecticides.jpg",

      en: {
        title: "Insecticides",
        desc:
          "Effective insecticides designed to protect crops from harmful insects and pests. Ensures healthy plant growth and reduces crop damage significantly.",
        points: [
          "Controls a wide range of insects",
          "Protects crops from damage",
          "Improves crop yield",
          "Easy application methods",
          "Safe when used properly",
        ],
      },

      mr: {
        title: "कीटकनाशके",
        desc:
          "पिकांना हानिकारक कीटक आणि किडींपासून संरक्षण देण्यासाठी प्रभावी कीटकनाशके. पिकांची निरोगी वाढ सुनिश्चित करून पिकांचे नुकसान कमी करण्यास मदत करतात.",
        points: [
          "विविध प्रकारच्या कीटकांवर नियंत्रण",
          "पिकांचे कीटकांपासून संरक्षण",
          "पिकांचे उत्पादन वाढवते",
          "वापरण्यास सोपी पद्धत",
          "योग्य वापर केल्यास सुरक्षित",
        ],
      },

      hi: {
        title: "कीटनाशक",
        desc:
          "फसलों को हानिकारक कीड़ों और कीटों से बचाने के लिए प्रभावी कीटनाशक। यह पौधों की स्वस्थ वृद्धि सुनिश्चित करते हैं और फसल के नुकसान को काफी कम करने में मदद करते हैं।",
        points: [
          "विभिन्न प्रकार के कीटों पर नियंत्रण",
          "फसलों को कीटों से बचाता है",
          "फसल उत्पादन में सुधार करता है",
          "आसान उपयोग की विधि",
          "सही उपयोग करने पर सुरक्षित",
        ],
      },
    },

    {
      img: "https://www.agriscienceco.in/assets/img/home/insecticide.jpg",

      en: {
        title: "Herbicides",
        desc:
          "Herbicides help control unwanted weeds that compete with crops for nutrients, ensuring better crop growth and productivity.",
        points: [
          "Eliminates unwanted weeds",
          "Reduces competition for nutrients",
          "Improves crop health",
          "Increases farm efficiency",
          "Suitable for multiple crops",
        ],
      },

      mr: {
        title: "तणनाशके",
        desc:
          "तणनाशके पिकांसोबत पोषक घटकांसाठी स्पर्धा करणारे अवांछित तण नियंत्रित करून पिकांची वाढ आणि उत्पादन सुधारण्यास मदत करतात.",
        points: [
          "अवांछित तण नष्ट करते",
          "पोषक घटकांसाठीची स्पर्धा कमी करते",
          "पिकांचे आरोग्य सुधारते",
          "शेतीची कार्यक्षमता वाढवते",
          "विविध पिकांसाठी उपयुक्त",
        ],
      },

      hi: {
        title: "शाकनाशी",
        desc:
          "शाकनाशी फसलों के साथ पोषक तत्वों के लिए प्रतिस्पर्धा करने वाले अवांछित खरपतवारों को नियंत्रित करने में मदद करते हैं, जिससे फसल की वृद्धि और उत्पादकता बेहतर होती है।",
        points: [
          "अवांछित खरपतवारों को नष्ट करता है",
          "पोषक तत्वों की प्रतिस्पर्धा कम करता है",
          "फसल के स्वास्थ्य में सुधार करता है",
          "खेती की कार्यक्षमता बढ़ाता है",
          "विभिन्न फसलों के लिए उपयुक्त",
        ],
      },
    },

    {
      img: "https://i-media.vyaparify.com/vcards/blogs/282739/1008x512_2_r_69841-(2).jpg",

      en: {
        title: "Fungicides",
        desc:
          "Fungicides protect crops from fungal infections and diseases, ensuring healthy growth and higher yield.",
        points: [
          "Prevents fungal diseases",
          "Improves plant health",
          "Increases crop lifespan",
          "Enhances productivity",
          "Reliable disease control",
        ],
      },

      mr: {
        title: "बुरशीनाशके",
        desc:
          "बुरशीजन्य संसर्ग आणि रोगांपासून पिकांचे संरक्षण करणारी प्रभावी बुरशीनाशके. पिकांची निरोगी वाढ आणि अधिक उत्पादन मिळवण्यास मदत करतात.",
        points: [
          "बुरशीजन्य रोगांपासून संरक्षण",
          "पिकांचे आरोग्य सुधारते",
          "पिकांची वाढीची क्षमता वाढवते",
          "उत्पादनक्षमता वाढवते",
          "विश्वसनीय रोग नियंत्रण",
        ],
      },

      hi: {
        title: "फफूंदनाशक",
        desc:
          "फफूंदनाशक फसलों को फंगल संक्रमण और रोगों से बचाते हैं, जिससे फसल की स्वस्थ वृद्धि और बेहतर उत्पादन सुनिश्चित होता है।",
        points: [
          "फंगल रोगों से बचाव करता है",
          "पौधों के स्वास्थ्य में सुधार करता है",
          "फसल की वृद्धि अवधि बढ़ाता है",
          "उत्पादकता में सुधार करता है",
          "विश्वसनीय रोग नियंत्रण",
        ],
      },
    },

    {
      img: "https://tiimg.tistatic.com/fp/1/009/345/bio-pesticides-466.jpg",

      en: {
        title: "Bio Pesticides",
        desc:
          "Eco-friendly pesticides derived from natural materials, ensuring safe farming and environmental protection.",
        points: [
          "Environment-friendly solution",
          "Safe for humans and animals",
          "Reduces chemical usage",
          "Promotes sustainable farming",
          "Maintains soil health",
        ],
      },

      mr: {
        title: "जैविक कीटकनाशके",
        desc:
          "नैसर्गिक घटकांपासून तयार केलेली पर्यावरणपूरक कीटकनाशके, जी सुरक्षित शेती आणि पर्यावरण संरक्षणास मदत करतात.",
        points: [
          "पर्यावरणपूरक उपाय",
          "मानव आणि प्राण्यांसाठी सुरक्षित",
          "रासायनिक वापर कमी करते",
          "शाश्वत शेतीला प्रोत्साहन देते",
          "जमिनीचे आरोग्य राखण्यास मदत करते",
        ],
      },

      hi: {
        title: "जैविक कीटनाशक",
        desc:
          "प्राकृतिक सामग्री से तैयार पर्यावरण-अनुकूल कीटनाशक, जो सुरक्षित खेती और पर्यावरण संरक्षण को बढ़ावा देते हैं।",
        points: [
          "पर्यावरण के अनुकूल समाधान",
          "मनुष्यों और पशुओं के लिए सुरक्षित",
          "रासायनिक उपयोग को कम करता है",
          "टिकाऊ खेती को बढ़ावा देता है",
          "मिट्टी के स्वास्थ्य को बनाए रखता है",
        ],
      },
    },
  ];

  const [index, setIndex] = useState(0);

  // ================= AUTO SLIDER =================
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % pesticidesData.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  // ================= CURRENT DATA =================
  const current =
    pesticidesData[index][language] || pesticidesData[index].en;

  // ================= GENERAL LANGUAGE =================
  const sectionContent = {
    en: {
      category: "Crop Protection",
      heading: "Our Pesticides",
      button: "Know More",
    },

    mr: {
      category: "पिक संरक्षण",
      heading: "आमची कीटकनाशके",
      button: "अधिक माहिती",
    },

    hi: {
      category: "फसल संरक्षण",
      heading: "हमारे कीटनाशक",
      button: "अधिक जानकारी",
    },
  };

  const t = sectionContent[language] || sectionContent.en;

  // ================= WHATSAPP =================
  const whatsappMessage = encodeURIComponent(
    "Hello, I want more information about your pesticides."
  );

  const whatsappLink = `https://wa.me/919503921596?text=${whatsappMessage}`;

  return (
    <section className="relative w-full overflow-hidden py-16 sm:py-20 md:py-16 bg-gradient-to-b from-white to-green-50">

      {/* ================= BACKGROUND DECORATION ================= */}

      <div className="absolute -top-24 -left-24 w-60 h-60 sm:w-80 sm:h-80 bg-green-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

      <div className="absolute -bottom-24 -right-24 w-60 h-60 sm:w-80 sm:h-80 bg-yellow-100 rounded-full blur-3xl opacity-40 pointer-events-none"></div>

      {/* ================= MAIN CONTAINER ================= */}

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center">

          {/* ================= LEFT IMAGE ================= */}

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative w-full h-[300px] sm:h-[380px] md:h-[430px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl group"
          >

            <AnimatePresence mode="wait">

              <motion.img
                key={index}
                src={pesticidesData[index].img}
                alt={current.title}
                initial={{
                  opacity: 0,
                  scale: 1.08,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  scale: 1.03,
                }}
                transition={{
                  duration: 0.8,
                }}
                className="absolute inset-0 w-full h-full object-cover"
              />

            </AnimatePresence>

            {/* IMAGE OVERLAY */}

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>

            {/* CATEGORY BADGE */}

            <div className="absolute top-4 left-4 sm:top-5 sm:left-5 bg-white/90 backdrop-blur-md px-3 sm:px-4 py-2 rounded-full shadow-lg">

              <span className="text-green-700 text-xs sm:text-sm font-semibold">
                🌿 {t.category}
              </span>

            </div>

            {/* SLIDE NUMBER */}

            <div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 bg-black/40 backdrop-blur-md text-white px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(pesticidesData.length).padStart(2, "0")}
            </div>

          </motion.div>

          {/* ================= RIGHT CONTENT ================= */}

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full"
          >

            {/* SMALL HEADING */}

            <p className="text-green-600 uppercase tracking-[2px] sm:tracking-[3px] mb-3 text-xs sm:text-sm font-semibold">
              🐛 {t.heading}
            </p>

            {/* TITLE */}

            <AnimatePresence mode="wait">

              <motion.h2
                key={current.title}
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -15,
                }}
                transition={{
                  duration: 0.4,
                }}
                className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4 sm:mb-5 leading-tight"
              >
                {current.title}
              </motion.h2>

            </AnimatePresence>

            {/* DESCRIPTION */}

            <AnimatePresence mode="wait">

              <motion.p
                key={current.desc}
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                exit={{
                  opacity: 0,
                }}
                transition={{
                  duration: 0.4,
                }}
                className="text-gray-600 text-sm sm:text-base leading-6 sm:leading-7 mb-6 sm:mb-7"
              >
                {current.desc}
              </motion.p>

            </AnimatePresence>

            {/* POINTS */}

            <AnimatePresence mode="wait">

              <motion.ul
                key={index}
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                }}
                transition={{
                  duration: 0.4,
                }}
                className="space-y-2.5 sm:space-y-3 mb-7 sm:mb-8"
              >

                {current.points.map((point, i) => (

                  <li
                    key={i}
                    className="flex items-start gap-3 text-gray-700"
                  >

                    <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-green-100 text-green-600 text-sm font-bold">
                      ✓
                    </span>

                    <span className="text-sm sm:text-base leading-6">
                      {point}
                    </span>

                  </li>

                ))}

              </motion.ul>

            </AnimatePresence>

            {/* ================= DOTS ================= */}

            <div className="flex items-center gap-2 mb-6 sm:mb-7">

              {pesticidesData.map((_, i) => (

                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to pesticide ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index
                      ? "bg-green-600 w-8"
                      : "bg-gray-300 w-2 hover:bg-green-400"
                  }`}
                ></button>

              ))}

            </div>

            {/* ================= CTA ================= */}

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 sm:px-7 py-3 rounded-xl font-semibold text-sm sm:text-base shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
            >
              {t.button}

              <span className="text-lg">
                →
              </span>

            </a>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default PesticidesPremium;

