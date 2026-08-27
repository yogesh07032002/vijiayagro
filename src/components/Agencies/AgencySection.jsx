import React, { useContext, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { LanguageContext } from "../../context/LanguageContext";

const AgencySection = () => {
  const { language } = useContext(LanguageContext);

  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      offset: 60,
    });
  }, []);

  // ================= LANGUAGE CONTENT =================

  const content = {
    en: {
      tag: "🌿 OUR AGENCY PARTNERS",
      title: "Trusted Brands. Quality Products.",
      desc: "We are associated with leading agricultural brands to provide farmers with reliable crop protection and farming solutions.",
      bottom: "Authorized Agency & Distribution",
    },

    mr: {
      tag: "🌿 आमचे एजन्सी पार्टनर्स",
      title: "विश्वासू ब्रँड्स. दर्जेदार उत्पादने.",
      desc: "शेतकऱ्यांना विश्वासार्ह कृषी उत्पादने आणि शेतीविषयक उपाय उपलब्ध करून देण्यासाठी आम्ही आघाडीच्या ब्रँड्ससोबत कार्यरत आहोत.",
      bottom: "अधिकृत एजन्सी आणि वितरण",
    },

    hi: {
      tag: "🌿 हमारे एजेंसी पार्टनर्स",
      title: "विश्वसनीय ब्रांड्स। गुणवत्तापूर्ण उत्पाद।",
      desc: "किसानों को विश्वसनीय कृषि उत्पाद और खेती के समाधान उपलब्ध कराने के लिए हम प्रमुख ब्रांड्स के साथ जुड़े हैं।",
      bottom: "अधिकृत एजेंसी और वितरण",
    },
  };

  const t = content[language] || content.en;

  // ================= AGENCY DATA =================

  const agencies = [
    {
      name: "Syngenta",
      image: "/syngenta.png",
    },
    {
      name: "Dhanuka",
      image: "/dhanuka.png",
    },
    {
      name: "Advance Pesticides",
      image: "/advance-pesticides.png",
    },
    {
      name: "UPL",
      image: "/UPL.jpg",
    },
    {
      name: "Corteva",
      image: "/corteva.png",
    },
    {
      name: "Crystal",
      image: "/crystal.jpg",
    },
    {
      name: "ADAMA",
      image: "/adama.jpg",
    },
    {
      name: "BASF",
      image: "/basf.png",
    },
    {
      name: "Bayer",
      image: "/bayer.svg",
    },
    {
      name: "SWAL",
      image: "/swal.jpg",
    },
    {
      name: "Indofil",
      image: "/indofil.jpg",
    },
    {
      name: "Mahafid Fertilizer",
      image: "/mahafid.png",
    },
    {
      name: "Biofactor",
      image: "/biofactor.webp",
    },
    {
      name: "Coromandel",
      image: "/coromandal.png",
    },
    {
      name: "Sumitomo",
      image: "/sumitomo.png",
    },
    {
      name: "Nagarjuna",
      image: "/nagarjuna.png",
    },
    {
      name: "Damman",
      image: "/damman.jpg",
    },
  ];

  return (
    <section
      className="
        relative
        w-full
        overflow-hidden
        bg-[#f7f9f5]
        py-12
        sm:py-16
        md:py-20
        lg:py-24
      "
    >
      {/* =====================================================
          BACKGROUND DECORATION
      ===================================================== */}

      <div
        className="
          absolute
          -top-20
          -left-20
          w-48
          h-48
          sm:w-64
          sm:h-64
          md:w-80
          md:h-80
          bg-green-200/25
          blur-[70px]
          sm:blur-[90px]
          md:blur-[110px]
          rounded-full
          pointer-events-none
        "
      />

      <div
        className="
          absolute
          -bottom-20
          -right-20
          w-52
          h-52
          sm:w-72
          sm:h-72
          md:w-96
          md:h-96
          bg-yellow-200/25
          blur-[80px]
          sm:blur-[100px]
          md:blur-[120px]
          rounded-full
          pointer-events-none
        "
      />

      {/* =====================================================
          MAIN CONTAINER
      ===================================================== */}

      <div
        className="
          relative
          z-10
          w-full
          max-w-7xl
          mx-auto
          px-4
          min-[375px]:px-5
          sm:px-6
          md:px-8
          lg:px-10
        "
      >
        {/* =====================================================
            SECTION HEADING
        ===================================================== */}

        <div
          className="
            w-full
            max-w-3xl
            mx-auto
            text-center
            mb-8
            sm:mb-10
            md:mb-14
            lg:mb-16
          "
          data-aos="fade-up"
        >
          {/* TAG */}

          <p
            className="
              text-green-600
              text-[10px]
              min-[375px]:text-xs
              sm:text-sm
              font-bold
              tracking-[1.5px]
              sm:tracking-[2px]
              uppercase
              mb-2
              sm:mb-3
            "
          >
            {t.tag}
          </p>

          {/* TITLE */}

          <h2
            className="
              text-xl
              min-[375px]:text-2xl
              sm:text-3xl
              md:text-4xl
              lg:text-[42px]
              font-extrabold
              text-gray-800
              leading-tight
              px-2
            "
          >
            {t.title}
          </h2>

          {/* LINE */}

          <div
            className="
              w-12
              sm:w-16
              h-[3px]
              sm:h-1
              bg-gradient-to-r
              from-green-500
              to-yellow-400
              rounded-full
              mx-auto
              mt-3
              sm:mt-4
              mb-3
              sm:mb-4
            "
          />

          {/* DESCRIPTION */}

          <p
            className="
              text-gray-500
              text-[11px]
              min-[375px]:text-xs
              sm:text-sm
              md:text-base
              leading-5
              sm:leading-6
              md:leading-7
              px-1
              sm:px-3
            "
          >
            {t.desc}
          </p>
        </div>

        {/* =====================================================
            AGENCY GRID
        ===================================================== */}

        <div
          className="
            grid
            grid-cols-2
            sm:grid-cols-3
            lg:grid-cols-4
            gap-3
            min-[375px]:gap-4
            sm:gap-5
            md:gap-6
            lg:gap-7
          "
        >
          {agencies.map((agency, index) => (
            <div
              key={agency.name}
              data-aos="fade-up"
              data-aos-delay={Math.min((index % 8) * 40, 280)}
              className="
                group
                relative
                w-full
                min-w-0
                bg-white
                rounded-xl
                sm:rounded-2xl
                border
                border-gray-100
                shadow-sm
                hover:shadow-xl
                hover:-translate-y-1
                sm:hover:-translate-y-2
                transition-all
                duration-300
                overflow-hidden
                flex
                flex-col
              "
            >
              {/* =================================================
                  TOP GREEN LINE
              ================================================= */}

              <div
                className="
                  absolute
                  top-0
                  left-0
                  w-full
                  h-[2px]
                  sm:h-1
                  bg-gradient-to-r
                  from-green-500
                  to-yellow-400
                  scale-x-0
                  group-hover:scale-x-100
                  transition-transform
                  duration-300
                  origin-left
                  z-10
                "
              />

              {/* =================================================
                  LOGO AREA
              ================================================= */}

              <div
                className="
                  w-full
                  h-24
                  min-[375px]:h-28
                  sm:h-32
                  md:h-36
                  lg:h-40
                  flex
                  items-center
                  justify-center
                  px-2
                  min-[375px]:px-3
                  sm:px-5
                  md:px-6
                  lg:px-7
                  bg-white
                  overflow-hidden
                "
              >
                <img
                  src={agency.image}
                  alt={`${agency.name} logo`}
                  loading="lazy"
                  className="
                    block
                    w-auto
                    h-auto
                    max-w-full
                    max-h-[58px]
                    min-[375px]:max-h-[65px]
                    sm:max-h-[78px]
                    md:max-h-[90px]
                    lg:max-h-[105px]
                    object-contain
                    transition-transform
                    duration-300
                    group-hover:scale-105
                    sm:group-hover:scale-110
                  "
                  onError={(e) => {
                    e.currentTarget.style.display = "none";

                    if (e.currentTarget.nextSibling) {
                      e.currentTarget.nextSibling.style.display = "flex";
                    }
                  }}
                />

                {/* =================================================
                    FALLBACK
                ================================================= */}

                <div
                  className="
                    hidden
                    w-full
                    h-full
                    items-center
                    justify-center
                    text-center
                    text-green-700
                    font-bold
                    text-[10px]
                    min-[375px]:text-xs
                    sm:text-sm
                    px-2
                  "
                >
                  {agency.name}
                </div>
              </div>

              {/* =================================================
                  COMPANY NAME
              ================================================= */}

              <div
                className="
                  w-full
                  min-h-[40px]
                  sm:min-h-[46px]
                  border-t
                  border-gray-100
                  px-2
                  min-[375px]:px-3
                  py-2
                  sm:py-3
                  flex
                  items-center
                  justify-center
                  text-center
                  bg-white
                "
              >
                <h3
                  className="
                    w-full
                    text-[10px]
                    min-[375px]:text-xs
                    sm:text-sm
                    md:text-base
                    font-bold
                    text-gray-700
                    group-hover:text-green-600
                    transition-colors
                    duration-300
                    leading-tight
                    break-words
                  "
                >
                  {agency.name}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* =====================================================
            BOTTOM MESSAGE
        ===================================================== */}

        <div
          className="
            w-full
            flex
            justify-center
            mt-8
            sm:mt-10
            md:mt-14
          "
          data-aos="fade-up"
        >
          <div
            className="
              max-w-full
              inline-flex
              items-center
              justify-center
              gap-1.5
              sm:gap-2
              px-3
              min-[375px]:px-4
              sm:px-5
              py-2
              sm:py-2.5
              rounded-full
              bg-green-50
              border
              border-green-100
              text-green-700
              text-[10px]
              min-[375px]:text-xs
              sm:text-sm
              font-semibold
              text-center
            "
          >
            <span className="text-green-500 text-sm sm:text-base flex-shrink-0">
              ✓
            </span>

            <span className="break-words">
              {t.bottom}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgencySection;