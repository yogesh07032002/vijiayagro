
import React, { useState, useEffect, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LanguageContext } from "../../context/LanguageContext";

const EquipmentPremium = () => {
  const { language } = useContext(LanguageContext);

  const equipmentData = [
    {
      img: "https://thumbs.dreamstime.com/b/agricultural-machinery-farm-equipment-tractor-standing-field-banner-copy-space-191796431.jpg",
      en: {
        title: "Tractors & Machinery",
        desc: "Modern tractors and agricultural machinery designed to improve farming efficiency and reduce manual effort. Ideal for large-scale farming operations.",
        points: [
          "High performance and durability",
          "Reduces manual labor",
          "Suitable for large farms",
          "Advanced technology integration",
          "Improves overall productivity",
        ],
      },
      mr: {
        title: "ट्रॅक्टर आणि यंत्रसामग्री",
        desc: "आधुनिक ट्रॅक्टर आणि शेतीसाठी यंत्रे जी कार्यक्षमता वाढवतात आणि मेहनत कमी करतात.",
        points: [
          "उच्च कार्यक्षमता",
          "मानवी श्रम कमी",
          "मोठ्या शेतीसाठी योग्य",
          "आधुनिक तंत्रज्ञान",
          "उत्पादन वाढवते",
        ],
      },
    },

    {
      img: "https://media.istockphoto.com/id/2153027017/photo/agricultural-irrigation-sprinkler-gun-spraying-water-over-tulips.jpg?s=612x612&w=0&k=20&c=_8IifPWO2C2m1PNKhP6BzEj-nueQekkduuJvNGHmnAE=",
      en: {
        title: "Irrigation Equipment",
        desc: "Efficient irrigation systems that ensure proper water distribution, helping crops grow healthier while conserving water resources.",
        points: [
          "Water-saving technology",
          "Uniform water distribution",
          "Improves crop growth",
          "Reduces water wastage",
          "Suitable for all crop types",
        ],
      },
      mr: {
        title: "सिंचन उपकरणे",
        desc: "पिकांना योग्य प्रमाणात पाणी देणारी आणि पाण्याची बचत करणारी आधुनिक सिंचन साधने.",
        points: [
          "पाण्याची बचत",
          "समान पाणी वितरण",
          "पिकांची वाढ सुधारते",
          "अपव्यय कमी",
          "सर्व पिकांसाठी योग्य",
        ],
      },
    },

    {
      img: "https://www.oem-india.com/wp-content/uploads/2024/09/IMG-20240913-WA0012.jpg",
      en: {
        title: "Sprayers & Tools",
        desc: "High-quality sprayers and farming tools designed for easy application of fertilizers and pesticides, ensuring better coverage and efficiency.",
        points: [
          "Easy to use and maintain",
          "Uniform spray coverage",
          "Saves time and effort",
          "Durable and reliable",
          "Suitable for multiple uses",
        ],
      },
      mr: {
        title: "स्प्रेयर आणि साधने",
        desc: "खते आणि कीटकनाशके फवारण्यासाठी उपयुक्त आणि सोपी साधने.",
        points: [
          "वापरण्यास सोपे",
          "समान फवारणी",
          "वेळ आणि श्रम वाचवते",
          "टिकाऊ आणि विश्वासार्ह",
          "अनेक उपयोग",
        ],
      },
    },

    {
      img: "https://5.imimg.com/data5/WC/IE/YH/ANDROID-86040604/prod-20200810-2031297210080910753376724-jpg.jpg",
      en: {
        title: "Harvesting Equipment",
        desc: "Advanced harvesting tools that help farmers collect crops quickly and efficiently, reducing post-harvest losses.",
        points: [
          "Faster harvesting process",
          "Reduces crop loss",
          "Improves efficiency",
          "Easy operation",
          "Suitable for various crops",
        ],
      },
      mr: {
        title: "कापणी उपकरणे",
        desc: "जलद आणि कार्यक्षम कापणीसाठी उपयुक्त आधुनिक साधने.",
        points: [
          "जलद कापणी",
          "नुकसान कमी",
          "कार्यक्षमता वाढवते",
          "सोपे ऑपरेशन",
          "विविध पिकांसाठी योग्य",
        ],
      },
    },

    {
      img: "https://newagro.net/wp-content/uploads/2020/08/handtools.jpg",
      en: {
        title: "Hand Tools",
        desc: "Essential hand tools for everyday farming activities, providing convenience and efficiency for small-scale farmers.",
        points: [
          "Lightweight and easy to handle",
          "Cost-effective tools",
          "Suitable for small farms",
          "Improves daily farming tasks",
          "Long-lasting quality",
        ],
      },
      mr: {
        title: "हाताने वापरण्याची साधने",
        desc: "दैनंदिन शेतीसाठी उपयुक्त आणि सोपी साधने.",
        points: [
          "हलकी आणि सोपी",
          "किफायतशीर",
          "लहान शेतांसाठी योग्य",
          "दैनंदिन काम सोपे करते",
          "टिकाऊ गुणवत्ता",
        ],
      },
    },
  ];

  const [index, setIndex] = useState(0);

  /* ================= AUTO SLIDER ================= */
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % equipmentData.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  /* ================= CURRENT CONTENT ================= */
  const current =
    equipmentData[index][language] || equipmentData[index].en;

  /* ================= WHATSAPP ================= */
  const whatsappLink =
    "https://wa.me/919503921596?text=Hello%2C%20I%20want%20more%20information%20about%20your%20agricultural%20equipment";

  return (
    <section className="relative py-16 md:py-20 bg-gradient-to-br from-white via-green-50/40 to-yellow-50/30 overflow-hidden">

      {/* ================= BACKGROUND DECORATION ================= */}

      <div className="absolute -top-20 -left-20 w-72 h-72 bg-green-100 rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-yellow-100 rounded-full blur-3xl opacity-40 pointer-events-none" />

      {/* ================= MAIN CONTAINER ================= */}

      <div className="relative max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ================= LEFT CONTENT ================= */}

          <motion.div
            key={`content-${index}-${language}`}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >

            {/* Small Heading */}

            <p className="text-green-600 uppercase tracking-[3px] mb-3 text-sm font-semibold">
              🚜{" "}
              {language === "en"
                ? "Our Equipment"
                : "आमची उपकरणे"}
            </p>

            {/* Title */}

            <AnimatePresence mode="wait">
              <motion.h2
                key={`${current.title}-${language}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-5 leading-tight"
              >
                {current.title}
              </motion.h2>
            </AnimatePresence>

            {/* Description */}

            <AnimatePresence mode="wait">
              <motion.p
                key={`${current.desc}-${language}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="text-gray-600 leading-7 mb-7"
              >
                {current.desc}
              </motion.p>
            </AnimatePresence>

            {/* ================= POINTS ================= */}

            <AnimatePresence mode="wait">
              <motion.ul
                key={`${index}-${language}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-3 mb-8"
              >
                {current.points.map((point, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-gray-700"
                  >
                    <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-green-100 text-green-600 text-sm font-bold">
                      ✓
                    </span>

                    <span className="text-sm md:text-base">
                      {point}
                    </span>
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>

            {/* ================= DOTS ================= */}

            <div className="flex items-center gap-2 mb-7">
              {equipmentData.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to equipment slide ${i + 1}`}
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
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-7 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {language === "en"
                ? "Know More"
                : "अधिक माहिती"}

              <span className="text-lg">→</span>
            </a>

          </motion.div>

          {/* ================= RIGHT IMAGE ================= */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative h-[350px] md:h-[430px] rounded-3xl overflow-hidden shadow-2xl group"
          >

            <AnimatePresence mode="wait">

              <motion.img
                key={index}
                src={equipmentData[index].img}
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

            {/* Image Overlay */}

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

            {/* Category Badge */}

            <div className="absolute top-5 left-5 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg">
              <span className="text-green-700 text-sm font-semibold">
                🚜{" "}
                {language === "en"
                  ? "Agricultural Equipment"
                  : "कृषी उपकरणे"}
              </span>
            </div>

            {/* Slide Number */}

            <div className="absolute bottom-5 right-5 bg-black/40 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(equipmentData.length).padStart(2, "0")}
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default EquipmentPremium;

