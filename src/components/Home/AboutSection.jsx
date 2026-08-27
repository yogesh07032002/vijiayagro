import React, { useContext, useEffect, useRef, useState } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import { Leaf } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AboutSection = () => {
  const { language } = useContext(LanguageContext);
  const navigate = useNavigate();

  const sectionRef = useRef(null);
  const [animate, setAnimate] = useState(false);

  // ================= SCROLL TRIGGER =================
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.2,
      },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // ================= MULTI LANGUAGE CONTENT =================
  const content = {
    mr: {
      tag: "आमच्याबद्दल",
      title: "आधुनिक तंत्रज्ञानासह उत्कृष्ट शेती सेवा",
      desc: "Vijay Agro येथे आम्ही शेतकऱ्यांना दर्जेदार बियाणे, खते, औषधे आणि तांत्रिक मार्गदर्शन पुरवतो. आधुनिक तंत्रज्ञान आणि पारंपरिक ज्ञान यांचा समतोल साधून शेती अधिक फायदेशीर, टिकाऊ आणि उत्पादनक्षम बनवणे हे आमचे उद्दिष्ट आहे.",
      points: ["आधुनिक शेती तंत्रज्ञान", "तज्ञ मार्गदर्शन व सल्ला"],
      btn: "अधिक जाणून घ्या",
    },

    en: {
      tag: "About Us",
      title: "Excellence in Farming with Technology Integration",
      desc: "At Vijay Agro, we provide high-quality seeds, fertilizers, agricultural medicines, and expert technical guidance to help farmers achieve better productivity and sustainable growth. Our goal is to make farming more profitable, productive, and sustainable through the right balance of modern technology and traditional knowledge.",
      points: ["Modern Farming Technology", "Expert Guidance & Support"],
      btn: "Learn More",
    },

    hi: {
      tag: "हमारे बारे में",
      title: "आधुनिक तकनीक के साथ उत्कृष्ट कृषि सेवाएँ",
      desc: "Vijay Agro में हम किसानों को उच्च गुणवत्ता वाले बीज, उर्वरक, कृषि दवाइयाँ और विशेषज्ञ तकनीकी मार्गदर्शन प्रदान करते हैं। आधुनिक तकनीक और पारंपरिक ज्ञान के संतुलन के माध्यम से खेती को अधिक लाभदायक, टिकाऊ और उत्पादक बनाना हमारा उद्देश्य है।",
      points: ["आधुनिक कृषि तकनीक", "विशेषज्ञ मार्गदर्शन और सहायता"],
      btn: "और जानें",
    },
  };

  // ================= SAFE LANGUAGE =================
  const activeContent = content[language] || content.en;

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden bg-white py-10 sm:py-12 md:py-16 lg:py-20 xl:py-24"
    >
      <div
        className="
          mx-auto
          w-full
          max-w-7xl
          px-4
          sm:px-6
          md:px-8
          lg:px-10
          xl:px-12
        "
      >
        {/* ================= MAIN GRID ================= */}
        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-2
            items-center
            gap-10
            sm:gap-12
            md:gap-14
            lg:gap-12
            xl:gap-20
          "
        >
          {/* ================= LEFT IMAGE ================= */}
          <div
            className="
              relative
              flex
              justify-center
              items-center
              w-full
              min-w-0
              px-3
              sm:px-6
              md:px-8
              lg:px-0
            "
          >
            {/* Decorative Background */}
            <div
              className="
                absolute
                -z-10
                top-[-10px]
                right-[2%]
                sm:right-[5%]
                md:right-[8%]
                lg:right-[-5%]
                xl:right-[0%]
                w-28
                h-28
                sm:w-36
                sm:h-36
                md:w-44
                md:h-44
                lg:w-52
                lg:h-52
                xl:w-60
                xl:h-60
                bg-green-100
                rounded-2xl
                blur-2xl
              "
            />

            {/* Main Image */}
            <img
              src="shop.jpeg"
              alt="Vijay Agro Farmer"
              className={`
                block
                w-full
                max-w-[290px]
                xs:max-w-[320px]
                sm:max-w-[400px]
                md:max-w-[480px]
                lg:max-w-[500px]
                xl:max-w-[550px]
                aspect-[4/3]
                object-cover
                rounded-xl
                sm:rounded-2xl
                shadow-xl
                ${animate ? "rotate-once" : "hidden-image"}
              `}
            />

            {/* ================= LOGO OVERLAY ================= */}
            <div
              className="
                absolute
                bottom-[-12px]
                left-[5%]
                sm:bottom-[-18px]
                sm:left-[8%]
                md:bottom-[-20px]
                md:left-[10%]
                lg:bottom-[-20px]
                lg:left-[2%]
                xl:left-[5%]
              "
            >
              <img
                src="/logo.png"
                alt="Vijay Agro Logo"
                className="
                  w-16
                  h-16
                  sm:w-20
                  sm:h-20
                  md:w-24
                  md:h-24
                  lg:w-28
                  lg:h-28
                  xl:w-32
                  xl:h-32
                  object-contain
                  rounded-lg
                  sm:rounded-xl
                  shadow-lg
                  border-2
                  sm:border-4
                  border-white
                  bg-white
                "
              />
            </div>
          </div>

          {/* ================= RIGHT CONTENT ================= */}
          <div
            className="
              w-full
              min-w-0
              text-left
              lg:text-left
              flex
              flex-col
              items-center
              lg:items-start
            "
          >
            {/* ================= TAG ================= */}
            <span
              className={`
                inline-block
                text-green-600
                font-semibold
                text-[10px]
                sm:text-xs
                md:text-sm
                uppercase
                tracking-[0.15em]
                ${animate ? "fade-up delay-1" : "hidden-init"}
              `}
            >
              {activeContent.tag}
            </span>

            {/* ================= TITLE ================= */}
            <h2
              className={`
                mt-2
                sm:mt-3
                w-full
                max-w-2xl
                text-xl
                sm:text-2xl
                md:text-3xl
                lg:text-3xl
                xl:text-4xl
                2xl:text-4xl
                font-bold
                text-gray-800
                leading-[1.25]
                ${animate ? "fade-up delay-2" : "hidden-init"}
              `}
            >
              {activeContent.title}
            </h2>

            {/* ================= DESCRIPTION ================= */}
            <p
              className={`
                mt-4
                sm:mt-5
                md:mt-6
                w-full
                max-w-2xl
                text-gray-600
                text-xs
                sm:text-sm
                md:text-base
                lg:text-base
                xl:text-lg
                leading-6
                sm:leading-7
                md:leading-8
                ${animate ? "fade-up delay-3" : "hidden-init"}
              `}
            >
              {activeContent.desc}
            </p>

            {/* ================= POINTS ================= */}
            <div
              className="
    mt-5
    sm:mt-6
    md:mt-7
    w-full
    max-w-xl
    flex
    flex-row
    items-center
    justify-between
    gap-2
    sm:gap-4
  "
            >
              {activeContent.points.map((item, index) => (
                <div
                  key={index}
                  className={`
        flex
        flex-row
        items-center
        justify-start
        gap-1.5
        sm:gap-2
        flex-1
        min-w-0
        text-gray-700
        text-xs
        sm:text-sm
        md:text-base
        lg:text-base
        xl:text-lg
        whitespace-nowrap
        ${animate ? `fade-up delay-${4 + index}` : "hidden-init"}
      `}
                >
                  {/* Leaf Icon */}
                  <span
                    className="
          flex
          items-center
          justify-center
          flex-shrink-0
          w-6
          h-6
          sm:w-8
          sm:h-8
          rounded-full
          bg-green-50
        "
                  >
                    <Leaf
                      size={13}
                      className="
            text-green-600
            sm:w-[17px]
            sm:h-[17px]
          "
                    />
                  </span>

                  <span className="font-medium whitespace-nowrap">{item}</span>
                </div>
              ))}
            </div>

            {/* ================= BUTTON ================= */}
            <div
  className={`
    mt-6
    sm:mt-7
    md:mt-8
    flex
    justify-center
    lg:justify-start
    w-full
    ${animate ? "zoom-in delay-6" : "hidden-init"}
  `}
>
              <button
                onClick={() => navigate("/about")}
                className="
                  inline-flex
                  items-center
                  justify-center
                  bg-gradient-to-r
                  from-green-600
                  to-yellow-500
                  hover:from-green-700
                  hover:to-yellow-600
                  text-white
                  font-semibold
                  px-5
                  sm:px-6
                  md:px-7
                  lg:px-8
                  py-2.5
                  sm:py-3
                  md:py-3.5
                  rounded-md
                  sm:rounded-lg
                  shadow-lg
                  hover:shadow-xl
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  active:scale-95
                  text-xs
                  sm:text-sm
                  md:text-base
                  whitespace-nowrap
                "
              >
                {activeContent.btn}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ================= ANIMATIONS ================= */}
      <style>
        {`
          /* Initial states */
          .hidden-init {
            opacity: 0;
            transform: translateY(40px);
          }

          .hidden-image {
            opacity: 0;
            transform: scale(0.9);
          }

          /* Fade Up */
          .fade-up {
            animation: fadeUp 0.8s ease forwards;
          }

          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(40px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          /* Zoom In */
          .zoom-in {
            animation: zoomIn 0.6s ease forwards;
          }

          @keyframes zoomIn {
            from {
              opacity: 0;
              transform: scale(0.8);
            }

            to {
              opacity: 1;
              transform: scale(1);
            }
          }

          /* Image Animation */
          .rotate-once {
            animation: rotateOnce 1.5s ease forwards;
          }

          @keyframes rotateOnce {
            0% {
              transform: rotate(-8deg) scale(0.9);
              opacity: 0;
            }

            50% {
              transform: rotate(3deg) scale(1.03);
              opacity: 1;
            }

            100% {
              transform: rotate(0deg) scale(1);
              opacity: 1;
            }
          }

          /* Animation Delays */
          .delay-1 {
            animation-delay: 0.1s;
          }

          .delay-2 {
            animation-delay: 0.2s;
          }

          .delay-3 {
            animation-delay: 0.3s;
          }

          .delay-4 {
            animation-delay: 0.4s;
          }

          .delay-5 {
            animation-delay: 0.5s;
          }

          .delay-6 {
            animation-delay: 0.6s;
          }

          /* ================= TABLET ================= */
          @media (min-width: 640px) and (max-width: 1023px) {
            .rotate-once {
              animation-duration: 1.3s;
            }
          }

          /* ================= MOBILE ================= */
          @media (max-width: 639px) {
            .rotate-once {
              animation-duration: 1.2s;
            }

            .fade-up {
              animation-duration: 0.7s;
            }

            .zoom-in {
              animation-duration: 0.5s;
            }
          }

          /* ================= REDUCED MOTION ================= */
          @media (prefers-reduced-motion: reduce) {
            .fade-up,
            .zoom-in,
            .rotate-once {
              animation: none !important;
              opacity: 1 !important;
              transform: none !important;
            }
          }
        `}
      </style>
    </section>
  );
};

export default AboutSection;
