import React, { useContext, useState, useEffect } from "react";
import { LanguageContext } from "../../context/LanguageContext";

const AgroTestimonials = () => {
  const { language } = useContext(LanguageContext);
  const [index, setIndex] = useState(0);

  // ================= MULTI LANGUAGE CONTENT =================
  const content = {
    en: {
      title: "What our farmers are saying",
      role: "Farmer",

      testimonials: [
        {
          name: "Rahul Patil",
          text: "Great experience working with the team. Their farming guidance, especially in crop planning and fertilizer usage, significantly improved my yield and overall farm productivity this season.",
        },
        {
          name: "Sneha Joshi",
          text: "Very helpful and supportive team. They guided me properly about irrigation systems and fertilizer management, which helped me maintain better crop health and reduce unnecessary expenses.",
        },
        {
          name: "Amit Shinde",
          text: "One of the best agricultural services in our area. Their modern farming techniques and timely advice helped me improve both quality and quantity of my crops.",
        },
        {
          name: "Vikas Jadhav",
          text: "Excellent quality seeds and proper technical guidance made a big difference in my farming results. I have seen noticeable improvement in production and soil health.",
        },
        {
          name: "Pooja More",
          text: "Their support in crop planning and fertilizer usage is very practical and easy to follow. It helped me take better decisions and achieve consistent results in my farm.",
        },
        {
          name: "Suresh Pawar",
          text: "Very reliable and trustworthy service. They always provide the right solutions at the right time, which is very important in farming. Highly recommended.",
        },
        {
          name: "Kiran Deshmukh",
          text: "With their modern farming techniques and expert advice, I was able to reduce my costs and increase profit margins. Truly beneficial for progressive farmers.",
        },
      ],
    },

    mr: {
      title: "आमचे शेतकरी काय म्हणतात",
      role: "शेतकरी",

      testimonials: [
        {
          name: "राहुल पाटील",
          text: "खूप छान अनुभव! पीक नियोजन आणि खत व्यवस्थापनाबाबत मिळालेल्या मार्गदर्शनामुळे माझ्या उत्पादनात लक्षणीय वाढ झाली आणि शेती अधिक फायदेशीर झाली.",
        },
        {
          name: "स्नेहा जोशी",
          text: "खूप मदत करणारी टीम आहे. त्यांनी सिंचन आणि खत व्यवस्थापनाबद्दल योग्य मार्गदर्शन केले, ज्यामुळे पीक निरोगी राहिले आणि खर्चही कमी झाला.",
        },
        {
          name: "अमित शिंदे",
          text: "आमच्या भागातील सर्वोत्तम कृषी सेवा. आधुनिक शेती तंत्रज्ञान आणि वेळेवर दिलेल्या सल्ल्यामुळे उत्पादन आणि गुणवत्ता दोन्ही सुधारले.",
        },
        {
          name: "विकास जाधव",
          text: "दर्जेदार बियाणे आणि तांत्रिक मार्गदर्शनामुळे माझ्या शेतीत खूप फरक पडला. उत्पादन वाढले आणि मातीची गुणवत्ता सुधारली.",
        },
        {
          name: "पूजा मोरे",
          text: "पीक नियोजन आणि खत वापराबाबत दिलेली मदत खूप उपयोगी ठरली. त्यामुळे योग्य निर्णय घेता आले आणि उत्पादनात सातत्य मिळाले.",
        },
        {
          name: "सुरेश पवार",
          text: "विश्वासार्ह सेवा आणि योग्य वेळी योग्य सल्ला मिळतो. शेतीमध्ये वेळेचे खूप महत्त्व असते, आणि ते त्यांनी सिद्ध केले.",
        },
        {
          name: "किरण देशमुख",
          text: "आधुनिक शेती तंत्रज्ञान आणि तज्ज्ञ मार्गदर्शनामुळे खर्च कमी झाला आणि नफा वाढला. प्रगत शेतकऱ्यांसाठी खूप उपयुक्त सेवा.",
        },
      ],
    },

    hi: {
      title: "हमारे किसान क्या कहते हैं",
      role: "किसान",

      testimonials: [
        {
          name: "राहुल पाटील",
          text: "टीम के साथ काम करने का बहुत अच्छा अनुभव रहा। फसल नियोजन और उर्वरक उपयोग के बारे में मिले मार्गदर्शन से मेरी फसल का उत्पादन और खेत की उत्पादकता काफी बढ़ी।",
        },
        {
          name: "स्नेहा जोशी",
          text: "बहुत मददगार और सहयोगी टीम है। सिंचाई व्यवस्था और उर्वरक प्रबंधन के बारे में सही मार्गदर्शन मिला, जिससे फसल का स्वास्थ्य बेहतर हुआ और अनावश्यक खर्च कम हुआ।",
        },
        {
          name: "अमित शिंदे",
          text: "हमारे क्षेत्र की बेहतरीन कृषि सेवाओं में से एक। आधुनिक खेती की तकनीकों और समय पर मिली सलाह से मेरी फसल की गुणवत्ता और उत्पादन दोनों में सुधार हुआ।",
        },
        {
          name: "विकास जाधव",
          text: "उच्च गुणवत्ता वाले बीज और सही तकनीकी मार्गदर्शन से मेरी खेती के परिणामों में काफी सुधार हुआ। उत्पादन बढ़ा और मिट्टी की गुणवत्ता भी बेहतर हुई।",
        },
        {
          name: "पूजा मोरे",
          text: "फसल नियोजन और उर्वरक उपयोग के बारे में मिली सहायता बहुत उपयोगी और आसान थी। इससे मुझे बेहतर निर्णय लेने और लगातार अच्छे परिणाम प्राप्त करने में मदद मिली।",
        },
        {
          name: "सुरेश पवार",
          text: "बहुत भरोसेमंद और विश्वसनीय सेवा। सही समय पर सही समाधान मिलता है, जो खेती में बहुत महत्वपूर्ण है। मैं इस सेवा की जरूर सिफारिश करूंगा।",
        },
        {
          name: "किरण देशमुख",
          text: "आधुनिक खेती की तकनीकों और विशेषज्ञ सलाह से मैं अपनी लागत कम करने और मुनाफा बढ़ाने में सफल रहा। प्रगतिशील किसानों के लिए यह बहुत उपयोगी सेवा है।",
        },
      ],
    },
  };

  // ================= SAFE FALLBACK =================
  const activeContent = content[language] || content.en;
  const data = activeContent.testimonials;

  const visibleCards = 3;

  // ================= RESET SLIDER WHEN LANGUAGE CHANGES =================
  useEffect(() => {
    setIndex(0);
  }, [language]);

  // ================= AUTO SLIDE =================
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) =>
        prev >= data.length - visibleCards ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [data.length]);

  // ================= NEXT =================
  const nextSlide = () => {
    setIndex((prev) =>
      prev >= data.length - visibleCards ? 0 : prev + 1
    );
  };

  // ================= PREVIOUS =================
  const prevSlide = () => {
    setIndex((prev) =>
      prev === 0 ? data.length - visibleCards : prev - 1
    );
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#f7faf7] overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-center">

        {/* ================= LEFT ================= */}
        <div>
          <div className="text-6xl text-green-700 opacity-30">
            “
          </div>

          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mt-4 leading-snug">
            {activeContent.title}
          </h2>

          <div className="flex items-center gap-4 mt-6">

            <div className="h-[2px] w-16 bg-green-600"></div>

            <div className="flex gap-3 text-green-700">

              {/* PREVIOUS */}
              <button
                onClick={prevSlide}
                aria-label="Previous testimonial"
                className="w-10 h-10 border border-green-600 rounded-full
                hover:bg-green-600 hover:text-white
                transition duration-300"
              >
                ←
              </button>

              {/* NEXT */}
              <button
                onClick={nextSlide}
                aria-label="Next testimonial"
                className="w-10 h-10 border border-green-600 rounded-full
                hover:bg-green-600 hover:text-white
                transition duration-300"
              >
                →
              </button>

            </div>
          </div>
        </div>

        {/* ================= RIGHT ================= */}
        <div className="md:col-span-2 overflow-hidden">

          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${index * (100 / visibleCards)}%)`,
            }}
          >

            {data.map((item, i) => (
              <div
                key={`${language}-${i}`}
                className="w-full md:w-1/2 lg:w-1/3 p-3 flex-shrink-0"
              >

                <div className="bg-white rounded-2xl shadow-md p-5 h-full
                hover:shadow-xl transition duration-300">

                  {/* TESTIMONIAL */}
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.text}
                  </p>

                  {/* STARS */}
                  <div className="text-green-600 mt-4 tracking-wide">
                    ★★★★★
                  </div>

                  {/* USER */}
                  <div className="flex items-center gap-3 mt-5">

                    <div
                      className="w-10 h-10 flex items-center justify-center
                      rounded-full bg-green-100 text-green-700 font-semibold"
                    >
                      {item.name.charAt(0)}
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        {item.name}
                      </p>

                      <p className="text-xs text-gray-400">
                        {activeContent.role}
                      </p>
                    </div>

                  </div>
                </div>

              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
};

export default AgroTestimonials;

