
import React, { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import {
  FiUsers,
  FiPackage,
  FiMapPin,
  FiTruck,
} from "react-icons/fi";
import { motion } from "framer-motion";

const HeroService = () => {
  const { language } = useContext(LanguageContext);

  const content = {
    /* ================= ENGLISH ================= */
    en: {
      badge: "Smart Farming Solutions",
      title: "We Help Farmers Grow Better",
      desc:
        "Providing high-quality agricultural products and reliable services to improve farming productivity.",
      cards: [
        {
          icon: <FiUsers size={28} />,
          title: "Trusted Farmers Network",
          desc:
            "We connect with verified farmers and partners for reliable services.",
        },
        {
          icon: <FiPackage size={28} />,
          title: "Quality Products",
          desc:
            "Premium seedlings, fertilizers, and farming essentials.",
        },
        {
          icon: <FiMapPin size={28} />,
          title: "Wide Coverage",
          desc:
            "Serving multiple regions with efficient delivery.",
        },
        {
          icon: <FiTruck size={28} />,
          title: "Fast Delivery",
          desc:
            "Quick and safe transportation for all products.",
        },
      ],
    },

    /* ================= MARATHI ================= */
    mr: {
      badge: "स्मार्ट शेती उपाय",
      title: "आम्ही शेतकऱ्यांना उत्तम शेतीसाठी मदत करतो",
      desc:
        "उच्च दर्जाची कृषी उत्पादने आणि विश्वासार्ह सेवा देऊन शेतीची उत्पादकता वाढवण्यास मदत करतो.",
      cards: [
        {
          icon: <FiUsers size={28} />,
          title: "विश्वासू शेतकरी नेटवर्क",
          desc:
            "विश्वसनीय सेवा देण्यासाठी शेतकरी आणि भागीदारांशी मजबूत नेटवर्क.",
        },
        {
          icon: <FiPackage size={28} />,
          title: "दर्जेदार उत्पादने",
          desc:
            "उत्तम दर्जाची रोपे, खते आणि आवश्यक शेती साहित्य.",
        },
        {
          icon: <FiMapPin size={28} />,
          title: "विस्तृत सेवा क्षेत्र",
          desc:
            "अनेक भागांमध्ये कार्यक्षम आणि विश्वासार्ह सेवा उपलब्ध.",
        },
        {
          icon: <FiTruck size={28} />,
          title: "जलद वितरण",
          desc:
            "सर्व कृषी उत्पादनांची सुरक्षित आणि जलद वितरण सेवा.",
        },
      ],
    },

    /* ================= HINDI ================= */
    hi: {
      badge: "स्मार्ट कृषि समाधान",
      title: "हम किसानों को बेहतर खेती करने में मदद करते हैं",
      desc:
        "उच्च गुणवत्ता वाले कृषि उत्पाद और विश्वसनीय सेवाएँ प्रदान करके खेती की उत्पादकता बढ़ाने में किसानों की सहायता करते हैं।",
      cards: [
        {
          icon: <FiUsers size={28} />,
          title: "विश्वसनीय किसान नेटवर्क",
          desc:
            "विश्वसनीय सेवाओं के लिए किसानों और भागीदारों के साथ मजबूत नेटवर्क।",
        },
        {
          icon: <FiPackage size={28} />,
          title: "गुणवत्तापूर्ण उत्पाद",
          desc:
            "उच्च गुणवत्ता वाले पौधे, उर्वरक और आवश्यक कृषि सामग्री।",
        },
        {
          icon: <FiMapPin size={28} />,
          title: "व्यापक सेवा क्षेत्र",
          desc:
            "कई क्षेत्रों में प्रभावी और विश्वसनीय कृषि सेवाएँ उपलब्ध।",
        },
        {
          icon: <FiTruck size={28} />,
          title: "तेज़ डिलीवरी",
          desc:
            "सभी कृषि उत्पादों की सुरक्षित और तेज़ डिलीवरी सेवा।",
        },
      ],
    },
  };

  // Fallback to English
  const t = content[language] || content.en;

  /* ================= TEXT ANIMATION ================= */

  const textVariant = {
    hidden: {
      opacity: 0,
      y: 40,
    },

    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.7,
        ease: "easeOut",
      },
    }),
  };

  /* ================= CARD ANIMATION ================= */

  const cardVariant = {
    hidden: {
      opacity: 0,
      y: 60,
      scale: 0.9,
    },

    visible: (i) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: i * 0.15,
        type: "spring",
        stiffness: 120,
      },
    }),
  };

  return (
    <section className="relative">

      {/* ================= HERO SECTION ================= */}
      <div
        className="relative h-[60vh] sm:h-[85vh] lg:h-[80vh] bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
            "url('https://img.magnific.com/free-photo/fresh-pomegranate-tree_140725-2386.jpg?semt=ais_hybrid&w=740&q=80')",
        }}
      >

        {/* OVERLAY */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-[1px]"
        />

        {/* CONTENT */}
        <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-6 text-white">

          {/* BADGE */}
          <motion.span
            variants={textVariant}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-block bg-gradient-to-r from-green-500 to-yellow-500 px-4 py-1.5 rounded-full text-xs sm:text-sm shadow-lg"
          >
            {t.badge}
          </motion.span>

          {/* TITLE */}
          <motion.h1
            variants={textVariant}
            initial="hidden"
            animate="visible"
            custom={1}
            className="text-3xl md:text-5xl font-extrabold mt-4 leading-tight max-w-4xl"
          >
            {t.title}
          </motion.h1>

          {/* DESCRIPTION */}
          <motion.p
            variants={textVariant}
            initial="hidden"
            animate="visible"
            custom={2}
            className="mt-4 max-w-xl text-gray-200 text-sm sm:text-base leading-relaxed"
          >
            {t.desc}
          </motion.p>

        </div>
      </div>

      {/* ================= FLOATING CARDS ================= */}
      <div className="relative z-20 -mt-16 sm:-mt-20 lg:-mt-24 max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 pb-10">

        {t.cards.map((card, index) => (
          <motion.div
            key={index}
            variants={cardVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.2,
            }}
            custom={index}
            whileHover={{
              rotateX: 5,
              rotateY: -5,
              scale: 1.05,
            }}
            transition={{
              duration: 0.3,
            }}
            className="group bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl p-5 sm:p-6 border border-white/50 cursor-pointer"
          >

            {/* ICON */}
            <motion.div
              whileHover={{
                rotate: 360,
              }}
              transition={{
                duration: 0.6,
              }}
              className="w-12 h-12 flex items-center justify-center rounded-xl bg-green-100 text-green-600 mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300"
            >
              {card.icon}
            </motion.div>

            {/* TITLE */}
            <h3 className="text-base sm:text-lg font-semibold text-gray-800">
              {card.title}
            </h3>

            {/* DESCRIPTION */}
            <p className="text-gray-600 mt-2 text-sm leading-6">
              {card.desc}
            </p>

          </motion.div>
        ))}

      </div>
    </section>
  );
};

export default HeroService;

