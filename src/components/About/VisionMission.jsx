
import React, { useContext, useEffect, useRef, useState } from "react";
import { LanguageContext } from "../../context/LanguageContext";

const VisionMission = () => {
  const { language } = useContext(LanguageContext);

  const sectionRef = useRef(null);
  const [animate, setAnimate] = useState(false);

  // ✅ SCROLL ANIMATION
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.5,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const content = {
    // ================= ENGLISH =================
    en: {
      vision: {
        title: "Our Vision",
        desc: "Our vision is to become a trusted and leading agricultural partner for farmers by delivering modern, sustainable, and result-oriented farming solutions. We aim to transform traditional agriculture into a more productive, efficient, and profitable system through the use of advanced technology, quality inputs, and expert guidance. By building long-term relationships with farmers, we strive to create a future where agriculture is not only a livelihood but a thriving and respected profession.",
      },

      mission: {
        title: "Our Mission",
        desc: "Our mission is to empower farmers at every stage of their farming journey by providing high-quality seeds, fertilizers, and crop protection products along with accurate technical guidance. We focus on helping farmers make informed decisions regarding crop planning, soil management, irrigation, and pest control. Through continuous support, innovation, and knowledge sharing, we aim to increase productivity, reduce input costs, and ensure better profitability while promoting sustainable and environmentally friendly farming practices.",
      },
    },

    // ================= MARATHI =================
    mr: {
      vision: {
        title: "आमची दृष्टी",
        desc: "आमची दृष्टी म्हणजे शेतकऱ्यांसाठी एक विश्वासार्ह आणि अग्रगण्य कृषी भागीदार बनणे. आधुनिक तंत्रज्ञान, दर्जेदार निविष्ठा आणि परिणामकारक शेती उपायांच्या माध्यमातून पारंपरिक शेतीला अधिक उत्पादक, कार्यक्षम आणि फायदेशीर बनवणे हे आमचे उद्दिष्ट आहे. शेतकऱ्यांशी दीर्घकालीन विश्वासाचे नाते निर्माण करून शेती हा केवळ व्यवसाय न राहता एक सन्माननीय आणि प्रगतीशील व्यवसाय बनवणे हे आमचे ध्येय आहे.",
      },

      mission: {
        title: "आमचे ध्येय",
        desc: "शेतकऱ्यांना त्यांच्या शेतीच्या प्रत्येक टप्प्यावर सक्षम बनवणे हे आमचे मुख्य ध्येय आहे. आम्ही दर्जेदार बियाणे, खते, कीटकनाशके आणि तांत्रिक मार्गदर्शन पुरवून योग्य निर्णय घेण्यास मदत करतो. पीक नियोजन, माती व्यवस्थापन, सिंचन आणि कीड नियंत्रण याबाबत अचूक मार्गदर्शन देऊन उत्पादन वाढवणे, खर्च कमी करणे आणि शेती अधिक फायदेशीर बनवणे हा आमचा प्रयत्न आहे. त्याचबरोबर पर्यावरणपूरक आणि शाश्वत शेती पद्धतींचा प्रसार करून भविष्यातील शेती अधिक सक्षम बनवण्याचा आमचा संकल्प आहे.",
      },
    },

    // ================= HINDI =================
    hi: {
      vision: {
        title: "हमारा दृष्टिकोण",
        desc: "हमारा दृष्टिकोण किसानों के लिए एक विश्वसनीय और अग्रणी कृषि भागीदार बनना है, जो आधुनिक, टिकाऊ और परिणाम-केंद्रित कृषि समाधान प्रदान करता है। उन्नत तकनीक, गुणवत्तापूर्ण कृषि इनपुट और विशेषज्ञ मार्गदर्शन के माध्यम से पारंपरिक खेती को अधिक उत्पादक, कुशल और लाभदायक बनाना हमारा उद्देश्य है। किसानों के साथ लंबे समय तक विश्वासपूर्ण संबंध बनाकर हम ऐसा भविष्य बनाना चाहते हैं, जहाँ कृषि केवल आजीविका का साधन न रहकर एक समृद्ध, सम्मानजनक और प्रगतिशील व्यवसाय बने।",
      },

      mission: {
        title: "हमारा मिशन",
        desc: "हमारा मिशन किसानों की खेती की यात्रा के हर चरण में उन्हें सशक्त बनाना है। इसके लिए हम उच्च गुणवत्ता वाले बीज, उर्वरक, कीटनाशक और फसल सुरक्षा उत्पादों के साथ सटीक तकनीकी मार्गदर्शन प्रदान करते हैं। हम किसानों को फसल नियोजन, मिट्टी प्रबंधन, सिंचाई और कीट नियंत्रण से जुड़े सही निर्णय लेने में सहायता करते हैं। निरंतर सहयोग, नवाचार और कृषि संबंधी ज्ञान के माध्यम से हमारा लक्ष्य उत्पादकता बढ़ाना, खेती की लागत कम करना और किसानों की लाभप्रदता में सुधार करना है। साथ ही, हम टिकाऊ और पर्यावरण-अनुकूल कृषि पद्धतियों को बढ़ावा देने के लिए प्रतिबद्ध हैं।",
      },
    },
  };

  // ✅ FALLBACK LANGUAGE
  const currentContent = content[language] || content.en;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden min-h-[650px] flex items-center"
    >
      {/* 🌾 BACKGROUND */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef')",
        }}
      ></div>

      {/* 🌑 OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80"></div>

      {/* 🌿 CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto w-full py-20 px-4 sm:px-6 md:px-10 text-white">

        {/* ================= VISION ================= */}
        <div
          className={`max-w-3xl ${
            animate ? "slide-left" : "hidden-init"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-green-400">
            {currentContent.vision.title}
          </h2>

          <p className="text-white/85 leading-relaxed text-sm sm:text-base md:text-lg">
            {currentContent.vision.desc}
          </p>
        </div>

        {/* 🌊 WAVE LINE */}
        <div className="my-10 sm:my-12 flex justify-center">
          <div
            className={`w-full h-[1px] bg-gradient-to-r from-transparent via-green-400 to-transparent ${
              animate ? "fade-in delay-2" : "hidden-init"
            }`}
          ></div>
        </div>

        {/* ================= MISSION ================= */}
        <div
          className={`max-w-3xl ml-auto text-left md:text-right ${
            animate ? "slide-right delay-2" : "hidden-init"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-yellow-400">
            {currentContent.mission.title}
          </h2>

          <p className="text-white/85 leading-relaxed text-sm sm:text-base md:text-lg">
            {currentContent.mission.desc}
          </p>
        </div>
      </div>

      {/* 🌿 BOTTOM FADE */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#f7f5f1] to-transparent pointer-events-none"></div>

      {/* ================= ANIMATIONS ================= */}
      <style>
        {`
          .hidden-init {
            opacity: 0;
            transform: translateY(40px);
          }

          .slide-left {
            animation: slideLeft 0.9s ease forwards;
          }

          .slide-right {
            animation: slideRight 0.9s ease forwards;
          }

          .fade-in {
            animation: fadeIn 0.8s ease forwards;
          }

          .delay-2 {
            animation-delay: 0.2s;
          }

          @keyframes slideLeft {
            from {
              opacity: 0;
              transform: translateX(-80px);
            }

            to {
              opacity: 1;
              transform: translateX(0);
            }
          }

          @keyframes slideRight {
            from {
              opacity: 0;
              transform: translateX(80px);
            }

            to {
              opacity: 1;
              transform: translateX(0);
            }
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
            }

            to {
              opacity: 1;
            }
          }
        `}
      </style>
    </section>
  );
};

export default VisionMission;

