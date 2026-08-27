import React, { useContext, useEffect, useRef, useState } from "react";
import { LanguageContext } from "../../context/LanguageContext";

const AboutInfo = () => {
  const { language } = useContext(LanguageContext);

  const sectionRef = useRef(null);
  const [animate, setAnimate] = useState(false);

  // ================= SCROLL ANIMATION =================
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // ================= CONTENT =================
  const content = {
    mr: {
      title: "आम्ही काय करतो",
      text: `
विजय अ‍ॅग्रो एजन्सी हे शेतकऱ्यांसाठी विश्वासार्ह आणि अनुभवी कृषी सेवा केंद्र आहे. आम्ही शेतकऱ्यांना दर्जेदार बियाणे, खते, कीटकनाशके तसेच आधुनिक शेती तंत्रज्ञानाची माहिती आणि मार्गदर्शन पुरवतो.

आमचा मुख्य उद्देश शेतकऱ्यांना योग्य सल्ला देऊन त्यांच्या उत्पादनात सातत्याने वाढ करणे आणि शेती अधिक फायदेशीर बनवणे हा आहे. प्रत्येक शेतकऱ्याच्या गरजेनुसार योग्य उपाय आणि उत्पादने देणे ही आमची खासियत आहे.

खरीप, रब्बी आणि उन्हाळी हंगामासाठी सुधारित व संकरित बियाण्यांची उपलब्धता करून देऊन आम्ही उत्पादनाची गुणवत्ता आणि सातत्य वाढवतो.

पिकांच्या गरजेनुसार रासायनिक, सेंद्रिय व विद्राव्य खतांचा पुरवठा करून पिकांना संतुलित पोषण मिळेल याची काळजी घेतो.

तांत्रिक मार्गदर्शनामध्ये पीक नियोजन, खत व्यवस्थापन, सिंचन पद्धती, औषध फवारणीचे वेळापत्रक याबाबत सविस्तर माहिती दिली जाते.

माती व पाणी परीक्षणाद्वारे जमिनीतील पोषक घटक ओळखून योग्य खतांचा वापर करण्यास आम्ही मदत करतो.

आधुनिक तंत्रज्ञान आणि पारंपरिक अनुभव यांचा समन्वय साधून शाश्वत शेतीला प्रोत्साहन देणे हेच आमचे ध्येय आहे.
`,
    },

    en: {
      title: "What We Do",
      text: `
Vijay Agro Agency is a trusted and experienced agricultural service center dedicated to supporting farmers with high-quality products and expert guidance.

We provide a wide range of agricultural inputs including premium seeds, fertilizers, pesticides, and modern farming solutions that help improve crop productivity and overall quality.

Our primary goal is to empower farmers with the right knowledge and resources so they can consistently increase their yield and make farming more profitable.

We supply improved and hybrid seeds for Kharif, Rabi, and summer seasons, ensuring better performance and consistent results across all farming cycles.

Based on crop requirements, we offer chemical, organic, and water-soluble fertilizers to ensure balanced nutrition and healthy crop growth.

Our technical guidance includes crop planning, fertilizer management, irrigation methods, and proper spraying schedules to help farmers make informed decisions.

By combining modern agricultural technology with traditional farming practices, we are committed to promoting sustainable farming and long-term growth for farmers.
`,
    },

    hi: {
      title: "हम क्या करते हैं",
      text: `
विजय एग्रो एजेंसी किसानों के लिए एक विश्वसनीय और अनुभवी कृषि सेवा केंद्र है। हम किसानों को गुणवत्तापूर्ण बीज, उर्वरक, कीटनाशक तथा आधुनिक कृषि तकनीकों की जानकारी और विशेषज्ञ मार्गदर्शन प्रदान करते हैं।

हमारा मुख्य उद्देश्य किसानों को सही सलाह और आवश्यक संसाधन उपलब्ध कराकर उनकी उत्पादकता में लगातार वृद्धि करना और खेती को अधिक लाभदायक बनाना है। प्रत्येक किसान की आवश्यकताओं के अनुसार सही समाधान और उत्पाद उपलब्ध कराना हमारी विशेषता है।

खरीफ, रबी और ग्रीष्मकालीन मौसम के लिए हम उन्नत और हाइब्रिड बीज उपलब्ध कराते हैं, जिससे फसल की गुणवत्ता और उत्पादन में बेहतर एवं लगातार परिणाम प्राप्त हो सकें।

फसल की आवश्यकता के अनुसार हम रासायनिक, जैविक और पानी में घुलनशील उर्वरकों की आपूर्ति करते हैं, ताकि फसलों को संतुलित पोषण और स्वस्थ विकास मिल सके।

हमारी तकनीकी सलाह में फसल नियोजन, उर्वरक प्रबंधन, सिंचाई पद्धतियां और कीटनाशक छिड़काव का सही समय एवं तरीका शामिल है, जिससे किसान बेहतर निर्णय ले सकें।

मृदा और जल परीक्षण के माध्यम से मिट्टी में मौजूद पोषक तत्वों की पहचान करने तथा सही उर्वरकों के उपयोग में भी हम किसानों की सहायता करते हैं।

आधुनिक कृषि तकनीक और पारंपरिक खेती के अनुभव का समन्वय करके टिकाऊ कृषि को बढ़ावा देना और किसानों की दीर्घकालीन प्रगति में योगदान देना हमारा मुख्य उद्देश्य है।
`,
    },
  };

  // ================= SAFE LANGUAGE FALLBACK =================
  const currentContent = content[language] || content.en;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-14 sm:py-16 md:py-20"
    >
      {/* ================= BACKGROUND ================= */}
      <div
        className={`absolute inset-0 bg-cover bg-center transition duration-[2000ms]
        ${animate ? "scale-100" : "scale-110"}`}
        style={{
          backgroundImage:
            "url('https://t3.ftcdn.net/jpg/04/06/60/72/360_F_406607245_daS9yMQ9g8MMZz3XWf2LVXxFy5cAdLQ7.jpg')",
        }}
      />

      {/* ================= OVERLAY ================= */}
      <div className="absolute inset-0 bg-white/70 backdrop-blur-[1px]"></div>

      {/* ================= CONTENT ================= */}
      {/* ================= CONTENT ================= */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-left sm:text-center">
        {/* ================= TITLE ================= */}
        <div className="flex items-center justify-start sm:justify-center gap-3 sm:gap-4 mb-6">
          <div
            className={`h-[1px] w-8 sm:w-16 bg-gray-400
      ${animate ? "line-grow-left" : ""}`}
          ></div>

          <h2
            className={`text-xl sm:text-2xl md:text-3xl font-semibold
      text-gray-800 tracking-wide uppercase
      ${animate ? "fade-up delay-1" : "hidden-init"}`}
          >
            {currentContent.title}
          </h2>

          <div
            className={`h-[1px] w-8 sm:w-16 bg-gray-400
      ${animate ? "line-grow-right" : ""}`}
          ></div>
        </div>

        {/* ================= TEXT ================= */}
        <div className="text-gray-800 text-sm sm:text-base leading-relaxed space-y-4 max-w-6xl mx-auto text-left sm:text-center">
          {currentContent.text
            .trim()
            .split("\n\n")
            .map((para, i) => (
              <p
                key={i}
                className={`${animate ? "fade-up" : "hidden-init"}`}
                style={{
                  animationDelay: `${i * 0.15}s`,
                }}
              >
                {para.trim()}
              </p>
            ))}
        </div>
      </div>

      {/* ================= ANIMATIONS ================= */}
      <style>
        {`
          .hidden-init {
            opacity: 0;
            transform: translateY(30px);
          }

          .fade-up {
            animation: fadeUp 0.8s ease forwards;
          }

          .delay-1 {
            animation-delay: 0.2s;
          }

          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .line-grow-left {
            animation: growLeft 0.6s ease forwards;
          }

          .line-grow-right {
            animation: growRight 0.6s ease forwards;
          }

          @keyframes growLeft {
            from {
              width: 0;
            }

            to {
              width: 4rem;
            }
          }

          @keyframes growRight {
            from {
              width: 0;
            }

            to {
              width: 4rem;
            }
          }
        `}
      </style>
    </section>
  );
};

export default AboutInfo;
