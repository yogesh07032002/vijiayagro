import React, { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import { FiUsers, FiPackage, FiMapPin, FiTruck } from "react-icons/fi";
import { motion } from "framer-motion";

const AboutFeatures = () => {
  const { language } = useContext(LanguageContext);

  const content = {
    /* ================= MARATHI ================= */
    mr: {
      subtitle: "आम्हाला का निवडावे",
      title: "मुख्य वैशिष्ट्ये",
      desc: "शेतकऱ्यांसाठी विश्वासार्ह कृषी सेवा, दर्जेदार उत्पादने आणि जलद व प्रभावी सेवा प्रदान करणारे तुमचे भरोसेमंद केंद्र.",
      features: [
        {
          icon: <FiUsers size={28} />,
          title: "100% विश्वासार्ह भागीदार",
          desc: "शेतकऱ्यांसाठी दर्जेदार व प्रमाणित कृषी उत्पादने आणि सेवा.",
        },
        {
          icon: <FiPackage size={28} />,
          title: "परवडणारे कृषी उपाय",
          desc: "योग्य दरात बियाणे, खते आणि कीटकनाशकांची सुविधा.",
        },
        {
          icon: <FiMapPin size={28} />,
          title: "संपूर्ण महाराष्ट्र कव्हरेज",
          desc: "ग्रामीण आणि शहरी भागात जलद सेवा उपलब्ध.",
        },
        {
          icon: <FiTruck size={28} />,
          title: "जलद वितरण सेवा",
          desc: "वेळेत शेतकऱ्यांपर्यंत उत्पादने पोहोचवण्याची हमी.",
        },
      ],
    },

    /* ================= ENGLISH ================= */
    en: {
      subtitle: "Why Choose Us",
      title: "THE MAIN FEATURES",
      desc: "A trusted agricultural service center providing quality products, reliable support, and fast delivery for farmers.",
      features: [
        {
          icon: <FiUsers size={28} />,
          title: "100% Trusted Partners",
          desc: "Certified and reliable agricultural products and services.",
        },
        {
          icon: <FiPackage size={28} />,
          title: "Affordable Farming Solutions",
          desc: "Best quality seeds, fertilizers, and pesticides at fair prices.",
        },
        {
          icon: <FiMapPin size={28} />,
          title: "Wide Regional Coverage",
          desc: "Serving rural and urban areas with strong network reach.",
        },
        {
          icon: <FiTruck size={28} />,
          title: "Fast Delivery System",
          desc: "Ensuring timely delivery of farm essentials.",
        },
      ],
    },

    /* ================= HINDI ================= */
    hi: {
      subtitle: "हमें क्यों चुनें",
      title: "मुख्य विशेषताएँ",
      desc: "किसानों के लिए गुणवत्तापूर्ण उत्पाद, विश्वसनीय सहायता और तेज़ सेवा प्रदान करने वाला आपका भरोसेमंद कृषि सेवा केंद्र।",
      features: [
        {
          icon: <FiUsers size={28} />,
          title: "100% भरोसेमंद भागीदार",
          desc: "किसानों के लिए गुणवत्तापूर्ण और प्रमाणित कृषि उत्पाद एवं सेवाएँ।",
        },
        {
          icon: <FiPackage size={28} />,
          title: "किफायती कृषि समाधान",
          desc: "उचित कीमत पर गुणवत्तापूर्ण बीज, उर्वरक और कीटनाशक उपलब्ध।",
        },
        {
          icon: <FiMapPin size={28} />,
          title: "व्यापक क्षेत्रीय सेवा",
          desc: "ग्रामीण और शहरी क्षेत्रों में तेज़ एवं विश्वसनीय सेवा उपलब्ध।",
        },
        {
          icon: <FiTruck size={28} />,
          title: "तेज़ डिलीवरी सेवा",
          desc: "कृषि संबंधी आवश्यक उत्पाद किसानों तक समय पर पहुँचाने की सुविधा।",
        },
      ],
    },
  };

  // Fallback language
  const currentContent = content[language] || content.en;
  const features = currentContent.features;

  /* ================= ANIMATIONS ================= */

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      x: -30,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="relative py-16 sm:py-20 md:py-24 bg-gradient-to-br from-white via-green-50/30 to-yellow-50/30 overflow-hidden">
      {/* BACKGROUND DECORATION */}
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-green-200/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-yellow-200/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================= HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-green-600 uppercase tracking-[4px] sm:tracking-[5px] text-xs sm:text-sm font-medium">
            {currentContent.subtitle}
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mt-2">
            {currentContent.title}
          </h2>

          <div className="w-24 h-[3px] bg-gradient-to-r from-green-500 to-yellow-400 mx-auto my-4 rounded-full"></div>

          <p className="max-w-2xl mx-auto text-gray-500 text-sm sm:text-base leading-7">
            {currentContent.desc}
          </p>
        </motion.div>

        {/* ================= CONTENT ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* ================= LEFT FEATURES ================= */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-5"
          >
            {features.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 0 25px rgba(34,197,94,0.25)",
                }}
                className="group flex gap-4 p-5 rounded-2xl bg-white border border-gray-200 hover:border-green-300 transition-all duration-300"
              >
                {/* ICON */}
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-green-100 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-all duration-300">
                    {item.icon}
                  </div>
                </div>

                {/* TEXT */}
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-800 uppercase group-hover:text-green-700 transition">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 text-sm mt-1 leading-6">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* ================= RIGHT IMAGE ================= */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03 }}
            className="flex justify-center"
          >
            <motion.img
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              src="https://media.licdn.com/dms/image/v2/C4E12AQE0oJYi-Fu1og/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1520174427075?e=2147483647&v=beta&t=U8npgMigJ3sIpiliO5HOzoqovs0V_V4FKTYgkaaIjBU"
              alt="Agriculture"
              className="w-full max-w-xs sm:max-w-md md:max-w-lg object-contain drop-shadow-xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutFeatures;
