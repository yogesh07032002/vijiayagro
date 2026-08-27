
import React, { useState, useEffect, useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import AOS from "aos";
import "aos/dist/aos.css";

const slidesData = [
  {
    image:
      "https://st2.depositphotos.com/1102976/7712/i/450/depositphotos_77125177-stock-photo-pomegranate-trees-with-fruits.jpg",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66604a97df59732aab43fcc8/67375b6b5810a78a7b2f9728_types_of_fertilizers.webp",
  },
  {
    image:
      "https://media.istockphoto.com/id/543212762/photo/tractor-cultivating-field-at-spring.jpg?s=612x612&w=0&k=20&c=uJDy7MECNZeHDKfUrLNeQuT7A1IqQe89lmLREhjIJYU=",
  },
  {
    image:
      "https://agropro-iq.com/wp-content/uploads/2024/11/pexels-photo-1443867-1443867-scaled.jpg",
  },
  {
    image:
      "https://img.freepik.com/premium-photo/agricultural-plants-grow-ground-natural-organic-food-crop-rich-black-soil-sunlight_262730-3123.jpg",
  },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const { language } = useContext(LanguageContext);

  // ================= SLIDER AUTO CHANGE =================
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slidesData.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // ================= AOS INIT =================
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  // ================= MULTI LANGUAGE CONTENT =================
  const content = {
    mr: {
      badge: "विश्वासार्ह आणि आधुनिक कृषी सेवा",

      title: "सेंद्रिय शेती आणि आधुनिक कृषी उपाय",

      desc:
        "Vijay Agro येथे आम्ही शेतकऱ्यांसाठी दर्जेदार बियाणे, खते, कीटकनाशके आणि अत्याधुनिक शेतीसाठी तांत्रिक मार्गदर्शन पुरवतो. आमचे उद्दिष्ट म्हणजे शेतकऱ्यांना अधिक उत्पादन, कमी खर्च आणि शाश्वत शेतीकडे मार्गदर्शन करणे. माती परीक्षण, पाणी व्यवस्थापन, पीक नियोजन आणि शासनाच्या योजनांबद्दल संपूर्ण माहिती देऊन आम्ही तुमच्या शेतीला अधिक सक्षम बनवतो.",

      btn1: "सेवा पहा",
      btn2: "संपर्क करा",
    },

    en: {
      badge: "Trusted & Modern Agricultural Services",

      title: "Organic Farming & Smart Agriculture Solutions",

      desc:
        "At Vijay Agro, we provide farmers with high-quality seeds, fertilizers, crop protection products, and expert technical guidance for modern farming. Our goal is to help farmers achieve higher productivity, reduce costs, and adopt sustainable agriculture practices. From soil testing and water management to crop planning and government schemes, we support every step of your farming journey.",

      btn1: "View Services",
      btn2: "Contact Us",
    },

    hi: {
      badge: "विश्वसनीय और आधुनिक कृषि सेवाएँ",

      title: "जैविक खेती और स्मार्ट कृषि समाधान",

      desc:
        "Vijay Agro में हम किसानों को उच्च गुणवत्ता वाले बीज, उर्वरक, फसल सुरक्षा उत्पाद और आधुनिक खेती के लिए विशेषज्ञ तकनीकी मार्गदर्शन प्रदान करते हैं। हमारा उद्देश्य किसानों को अधिक उत्पादन प्राप्त करने, लागत कम करने और टिकाऊ कृषि पद्धतियों को अपनाने में सहायता करना है। मिट्टी परीक्षण, जल प्रबंधन, फसल नियोजन और सरकारी योजनाओं की जानकारी से हम आपकी खेती को अधिक सक्षम बनाने में मदद करते हैं।",

      btn1: "सेवाएँ देखें",
      btn2: "संपर्क करें",
    },
  };

  // ================= SAFE LANGUAGE FALLBACK =================
  const activeContent = content[language] || content.en;

  return (
    <section className="relative w-full h-[650px] md:h-[800px] overflow-hidden">
      {/* ================= SLIDES ================= */}
      {slidesData.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100 z-10" : "opacity-0"
          }`}
        >
          <div
            className="w-full h-full bg-cover bg-center scale-110 transition-transform duration-[6000ms]"
            style={{
              backgroundImage: `url(${slide.image})`,
            }}
          />

          {/* ================= OVERLAY ================= */}
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/90 via-black/70 to-yellow-700/40"></div>
        </div>
      ))}

      {/* ================= CONTENT ================= */}
      <div className="absolute inset-0 flex items-center px-6 md:px-20 z-20 mt-10">
        <div className="max-w-2xl text-white">

          {/* ================= BADGE ================= */}
          <span
            data-aos="fade-down"
            className="inline-block mb-4 px-4 py-1 text-xs md:text-sm bg-gradient-to-r from-green-500 to-yellow-500 rounded-full shadow-lg"
          >
            {activeContent.badge}
          </span>

          {/* ================= TITLE ================= */}
          <h1
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-3xl md:text-5xl font-extrabold leading-tight"
          >
            {activeContent.title}
          </h1>

          {/* ================= DESCRIPTION ================= */}
          <p
            data-aos="fade-up"
            data-aos-delay="400"
            className="mt-5 text-gray-200 text-sm md:text-lg leading-relaxed"
          >
            {activeContent.desc}
          </p>

          {/* ================= BUTTONS ================= */}
          <div
            data-aos="zoom-in"
            data-aos-delay="600"
            className="mt-7 flex gap-4 flex-wrap"
          >
            <a
              href="/services"
              className="bg-gradient-to-r from-green-500 to-yellow-500 hover:opacity-90 px-6 py-3 rounded-full font-semibold transition shadow-lg"
            >
              {activeContent.btn1}
            </a>

            <a
              href="/contact"
              className="border border-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-black transition"
            >
              {activeContent.btn2}
            </a>
          </div>
        </div>
      </div>

      {/* ================= DOTS ================= */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3 z-20">
        {slidesData.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              current === index
                ? "bg-yellow-400 scale-110"
                : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;

