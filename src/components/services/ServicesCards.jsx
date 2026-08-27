
import React, { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import { motion } from "framer-motion";

const ServicesCards = () => {
  const { language } = useContext(LanguageContext);

  const whatsappLink =
    "https://wa.me/919503921596?text=Hi%2C%20I%20want%20more%20information%20about%20your%20services";

  const content = {
    /* ================= ENGLISH ================= */
    en: {
      title: "Our Agricultural Services",
      desc:
        "Complete farming solutions with quality products, expert guidance, and modern technology.",

      services: [
        {
          title: "Quality Input Supply",
          img: "/agricultural-input-supply-farming.png",
          desc:
            "We provide all essential agricultural inputs to ensure healthy crop growth and maximum yield.",
          points: [
            "Hybrid seeds for Kharif, Rabi & Summer seasons",
            "Organic, chemical & water-soluble fertilizers",
            "Pesticides & fungicides for crop protection",
          ],
        },

        {
          title: "Technical Guidance",
          img: "/farmer-agriculture-input-products.jpg",
          desc:
            "Expert farming advice to help farmers make better decisions and increase productivity.",
          points: [
            "Crop planning based on soil and climate",
            "Spraying schedule before and after pest attack",
            "Accurate fertilizer dosage recommendations",
          ],
        },

        {
          title: "Soil & Water Testing",
          img: "/soil-and-water-testing-farming.avif",
          desc:
            "Scientific analysis of soil and water to improve crop quality and yield.",
          points: [
            "Soil sample collection and testing support",
            "Identification of nutrient deficiencies",
            "Micronutrient recommendations",
          ],
        },

        {
          title: "Modern Farming Technology",
          img: "/modern-farming-technology.jpg",
          desc:
            "Adoption of modern tools and irrigation systems for efficient farming.",
          points: [
            "Drip & sprinkler irrigation systems",
            "Guidance on farming equipment",
            "Sprayers, seeders & machinery support",
          ],
        },

        {
          title: "Government Schemes Support",
          img: "/government-schemes-for-farmers.jpg",
          desc:
            "Helping farmers benefit from government schemes, subsidies, and insurance.",
          points: [
            "Information about subsidies & schemes",
            "Crop insurance guidance",
            "Application and documentation support",
          ],
        },
      ],

      btn: "Know More",
    },

    /* ================= MARATHI ================= */
    mr: {
      title: "आमच्या सेवा",
      desc:
        "शेतकऱ्यांसाठी संपूर्ण कृषी सेवा – दर्जेदार साहित्य, तज्ञ मार्गदर्शन आणि आधुनिक तंत्रज्ञान.",

      services: [
        {
          title: "दर्जेदार निविष्ठा पुरवठा",
          img: "/agricultural-input-supply-farming.png",
          desc:
            "शेतीसाठी लागणारी सर्व आवश्यक निविष्ठा योग्य दर्जात उपलब्ध करून देतो.",
          points: [
            "खरीप, रब्बी व उन्हाळी बियाणे",
            "रासायनिक व सेंद्रिय खते",
            "कीटकनाशके व बुरशीनाशके",
          ],
        },

        {
          title: "तांत्रिक मार्गदर्शन",
          img: "/farmer-agriculture-input-products.jpg",
          desc:
            "तज्ञ मार्गदर्शनामुळे शेतीत योग्य निर्णय घेता येतात.",
          points: [
            "पीक नियोजन",
            "फवारणी वेळापत्रक",
            "खतांचे योग्य प्रमाण",
          ],
        },

        {
          title: "माती व पाणी परीक्षण",
          img: "/soil-and-water-testing-farming.avif",
          desc:
            "माती व पाणी तपासणीमुळे उत्पादन वाढवण्यास मदत होते.",
          points: [
            "माती तपासणी मदत",
            "अन्नद्रव्यांची ओळख",
            "सूक्ष्म अन्नद्रव्य सल्ला",
          ],
        },

        {
          title: "आधुनिक शेती तंत्रज्ञान",
          img: "/modern-farming-technology.jpg",
          desc:
            "आधुनिक तंत्रज्ञानामुळे शेती अधिक सोपी व फायदेशीर होते.",
          points: [
            "ठिबक सिंचन",
            "शेती अवजारांची माहिती",
            "फवारणी यंत्र मार्गदर्शन",
          ],
        },

        {
          title: "शासकीय योजना मदत",
          img: "/government-schemes-for-farmers.jpg",
          desc:
            "शासनाच्या विविध योजनांचा लाभ मिळवण्यासाठी मदत.",
          points: [
            "अनुदानाची माहिती",
            "पीक विमा मार्गदर्शन",
            "अर्ज व कागदपत्रांची मदत",
          ],
        },
      ],

      btn: "अधिक माहिती",
    },

    /* ================= HINDI ================= */
    hi: {
      title: "हमारी कृषि सेवाएँ",
      desc:
        "किसानों के लिए गुणवत्तापूर्ण उत्पाद, विशेषज्ञ मार्गदर्शन और आधुनिक तकनीक के साथ संपूर्ण कृषि समाधान।",

      services: [
        {
          title: "गुणवत्तापूर्ण कृषि सामग्री",
          img: "/agricultural-input-supply-farming.png",
          desc:
            "स्वस्थ फसल और बेहतर उत्पादन के लिए सभी आवश्यक कृषि सामग्री उपलब्ध कराते हैं।",
          points: [
            "खरीफ, रबी और ग्रीष्म ऋतु के लिए हाइब्रिड बीज",
            "जैविक, रासायनिक और पानी में घुलनशील उर्वरक",
            "फसल सुरक्षा के लिए कीटनाशक और फफूंदनाशक",
          ],
        },

        {
          title: "तकनीकी मार्गदर्शन",
          img: "/farmer-agriculture-input-products.jpg",
          desc:
            "बेहतर निर्णय लेने और उत्पादकता बढ़ाने के लिए किसानों को विशेषज्ञ कृषि सलाह।",
          points: [
            "मिट्टी और जलवायु के आधार पर फसल नियोजन",
            "कीट प्रकोप से पहले और बाद में छिड़काव का समय",
            "उर्वरकों की सही मात्रा की जानकारी",
          ],
        },

        {
          title: "मिट्टी और पानी की जाँच",
          img: "/soil-and-water-testing-farming.avif",
          desc:
            "फसल की गुणवत्ता और उत्पादन बेहतर करने के लिए मिट्टी और पानी का वैज्ञानिक परीक्षण।",
          points: [
            "मिट्टी के नमूने लेने और परीक्षण में सहायता",
            "पोषक तत्वों की कमी की पहचान",
            "सूक्ष्म पोषक तत्वों के लिए सुझाव",
          ],
        },

        {
          title: "आधुनिक कृषि तकनीक",
          img: "/modern-farming-technology.jpg",
          desc:
            "कुशल और आधुनिक खेती के लिए नई तकनीकों एवं सिंचाई प्रणालियों का उपयोग।",
          points: [
            "ड्रिप और स्प्रिंकलर सिंचाई प्रणाली",
            "कृषि उपकरणों के उपयोग की जानकारी",
            "स्प्रेयर, सीडर और मशीनरी सहायता",
          ],
        },

        {
          title: "सरकारी योजनाओं में सहायता",
          img: "/government-schemes-for-farmers.jpg",
          desc:
            "सरकारी योजनाओं, सब्सिडी और फसल बीमा का लाभ प्राप्त करने में किसानों की सहायता।",
          points: [
            "सब्सिडी और सरकारी योजनाओं की जानकारी",
            "फसल बीमा मार्गदर्शन",
            "आवेदन और दस्तावेज़ संबंधी सहायता",
          ],
        },
      ],

      btn: "अधिक जानकारी",
    },
  };

  // Fallback language
  const t = content[language] || content.en;

  /* ================= CARD ================= */

  const Card = ({ service, index }) => (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        delay: index * 0.15,
        duration: 0.6,
        ease: "easeOut",
      }}
      whileHover={{
        y: -8,
      }}
      className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 group border border-gray-100"
    >
      {/* IMAGE */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={service.img}
          alt={service.title}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
      </div>

      {/* CONTENT */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-800 group-hover:text-green-700 transition">
          {service.title}
        </h3>

        <p className="text-gray-600 text-sm mt-3 leading-6">
          {service.desc}
        </p>

        {/* POINTS */}
        <ul className="mt-4 space-y-2 text-gray-600 text-sm">
          {service.points.map((point, i) => (
            <li
              key={i}
              className="flex gap-2 items-start"
            >
              <span className="text-green-600 font-bold mt-[1px]">
                ✔
              </span>

              <span>{point}</span>
            </li>
          ))}
        </ul>

        {/* WHATSAPP BUTTON */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-6 bg-gradient-to-r from-green-600 to-yellow-500 hover:from-green-700 hover:to-yellow-600 text-white px-6 py-2.5 rounded-full text-sm font-medium shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
        >
          {t.btn}
        </a>
      </div>
    </motion.div>
  );

  return (
    <section className="relative py-16 sm:py-20 md:py-24 bg-gradient-to-br from-green-50/40 via-white to-yellow-50/30 overflow-hidden">

      {/* BACKGROUND DECORATION */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-green-200/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-yellow-200/20 rounded-full blur-3xl pointer-events-none"></div>

      {/* HEADER */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">

        <motion.h2
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
          className="text-center text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800"
        >
          {t.title}
        </motion.h2>

        <motion.div
          initial={{
            opacity: 0,
            scaleX: 0,
          }}
          whileInView={{
            opacity: 1,
            scaleX: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
          }}
          className="w-24 h-[3px] bg-gradient-to-r from-green-500 to-yellow-400 mx-auto mt-4 rounded-full"
        ></motion.div>

        <motion.p
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
            delay: 0.15,
          }}
          className="text-center text-gray-600 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-7"
        >
          {t.desc}
        </motion.p>

        {/* ================= ROWS ================= */}
        <div className="mt-14 space-y-10">

          {/* ROW 1 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {t.services.slice(0, 3).map((service, index) => (
              <Card
                key={index}
                service={service}
                index={index}
              />
            ))}
          </div>

          {/* ROW 2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10 max-w-4xl mx-auto">
            {t.services.slice(3, 5).map((service, index) => (
              <Card
                key={index}
                service={service}
                index={index + 3}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ServicesCards;

