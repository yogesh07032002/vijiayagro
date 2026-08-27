
import React, { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import {
  FiDroplet,
  FiUsers,
  FiShield,
  FiTrendingUp,
} from "react-icons/fi";
import { motion } from "framer-motion";

const WhyChooseUs = () => {
  const { language } = useContext(LanguageContext);

  const content = {
    en: {
      title: "Best Reasons to Choose Our Agro Services",
      points: [
        {
          icon: <FiDroplet size={28} />,
          title: "Advanced Farming Solutions",
          desc: "We provide modern irrigation methods like drip and sprinkler systems to save water and increase crop yield efficiently.",
        },
        {
          icon: <FiUsers size={28} />,
          title: "Expert Farmer Guidance",
          desc: "Our experienced agricultural experts guide farmers with crop planning, fertilizer usage, and pest control strategies.",
        },
        {
          icon: <FiShield size={28} />,
          title: "Quality & Trusted Products",
          desc: "We supply certified seeds, fertilizers, and pesticides ensuring better growth and protection for your crops.",
        },
        {
          icon: <FiTrendingUp size={28} />,
          title: "Increase Productivity",
          desc: "With our services, farmers can achieve higher yield, better quality crops, and improved profitability.",
        },
      ],
    },

    mr: {
      title: "आमच्या सेवा का निवडाव्यात?",
      points: [
        {
          icon: <FiDroplet size={28} />,
          title: "आधुनिक शेती उपाय",
          desc: "पाणी बचत आणि उत्पादन वाढीसाठी ठिबक व तुषार सिंचनासारख्या आधुनिक पद्धती उपलब्ध करून देतो.",
        },
        {
          icon: <FiUsers size={28} />,
          title: "तज्ञ शेतकरी मार्गदर्शन",
          desc: "अनुभवी कृषी तज्ञांकडून पीक नियोजन, खत वापर आणि कीड नियंत्रणाबाबत योग्य मार्गदर्शन दिले जाते.",
        },
        {
          icon: <FiShield size={28} />,
          title: "दर्जेदार व विश्वासार्ह उत्पादने",
          desc: "प्रमाणित बियाणे, खते आणि औषधे पुरवून पिकांची चांगली वाढ आणि संरक्षण सुनिश्चित करतो.",
        },
        {
          icon: <FiTrendingUp size={28} />,
          title: "उत्पादनात वाढ",
          desc: "आमच्या सेवांमुळे शेतकऱ्यांना अधिक उत्पादन, उत्तम दर्जा आणि चांगला नफा मिळवण्यास मदत होते.",
        },
      ],
    },

    hi: {
      title: "हमारी कृषि सेवाएँ चुनने के प्रमुख कारण",
      points: [
        {
          icon: <FiDroplet size={28} />,
          title: "आधुनिक कृषि समाधान",
          desc: "पानी की बचत और फसल उत्पादन बढ़ाने के लिए ड्रिप और स्प्रिंकलर जैसी आधुनिक सिंचाई सुविधाएँ प्रदान करते हैं।",
        },
        {
          icon: <FiUsers size={28} />,
          title: "विशेषज्ञ किसान मार्गदर्शन",
          desc: "हमारे अनुभवी कृषि विशेषज्ञ फसल योजना, उर्वरक उपयोग और कीट नियंत्रण के बारे में किसानों को उचित मार्गदर्शन देते हैं।",
        },
        {
          icon: <FiShield size={28} />,
          title: "गुणवत्तापूर्ण और विश्वसनीय उत्पाद",
          desc: "हम प्रमाणित बीज, उर्वरक और कीटनाशक उपलब्ध कराते हैं, जिससे फसलों की बेहतर वृद्धि और सुरक्षा सुनिश्चित होती है।",
        },
        {
          icon: <FiTrendingUp size={28} />,
          title: "उत्पादन में वृद्धि",
          desc: "हमारी सेवाओं की मदद से किसान अधिक उत्पादन, बेहतर फसल गुणवत्ता और अच्छी आय प्राप्त कर सकते हैं।",
        },
      ],
    },
  };

  // Fallback language
  const t = content[language] || content.en;

  return (
    <section
      className="relative py-20 bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/65"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold"
        >
          {t.title}
        </motion.h2>

        {/* UNDERLINE */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 80 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="h-1 bg-gradient-to-r from-green-400 to-yellow-400 rounded-full mx-auto mt-4"
        ></motion.div>

        {/* POINTS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mt-14">
          {t.points.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.2,
                duration: 0.6,
              }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="flex flex-col items-center group"
            >
              {/* ICON CIRCLE */}
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="w-20 h-20 flex items-center justify-center rounded-full border-2 border-white text-white text-2xl mb-4 bg-white/10 backdrop-blur-sm group-hover:bg-green-600/30 group-hover:border-green-400"
              >
                {item.icon}
              </motion.div>

              {/* TITLE */}
              <h3 className="text-lg font-semibold">
                {item.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-sm text-gray-200 mt-2 max-w-xs leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

