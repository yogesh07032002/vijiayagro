import React, { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import { Phone, Mail, MapPin } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  const { language } = useContext(LanguageContext);

  const content = {
    mr: {
      about:
        "Vijay Agro Agency हे शेतकऱ्यांसाठी विश्वासार्ह कृषी सेवा केंद्र असून दर्जेदार बियाणे, खते, औषधे व तांत्रिक मार्गदर्शन प्रदान करते.",

      quick: "त्वरित दुवे",
      services: "आमच्या सेवा",
      contact: "संपर्क माहिती",

      links: [
        "मुख्य",
        "आमच्याबद्दल",
        "सेवा",
        "गॅलरी",
        "उत्पादने",
        "एजन्सी",
        "प्रत्यक्ष प्लॉट विजिट",
        "संपर्क",
      ],

      serviceList: [
        "बियाणे व खते",
        "कीटकनाशके",
        "पीक मार्गदर्शन",
        "माती परीक्षण",
        "शासकीय योजना",
      ],

      rights: "सर्व हक्क राखीव",
      developed: "डिझाइन व विकसित केले",
    },

    en: {
      about:
        "Vijay Agro Agency is a trusted agricultural service center providing quality seeds, fertilizers, crop protection products, and expert guidance.",

      quick: "Quick Links",
      services: "Our Services",
      contact: "Contact Info",

      links: [
        "Home",
        "About Us",
        "Services",
        "Gallery",
        "Products",
        "Agency",
        "Plot Visit Booking",
        "Contact",
      ],

      serviceList: [
        "Seeds & Fertilizers",
        "Pesticides",
        "Crop Guidance",
        "Soil Testing",
        "Government Schemes",
      ],

      rights: "All Rights Reserved",
      developed: "Designed & Developed by",
    },

    hi: {
      about:
        "Vijay Agro Agency किसानों के लिए एक विश्वसनीय कृषि सेवा केंद्र है, जो गुणवत्तापूर्ण बीज, उर्वरक, कीटनाशक और विशेषज्ञ कृषि मार्गदर्शन प्रदान करता है.",

      quick: "त्वरित लिंक",
      services: "हमारी सेवाएँ",
      contact: "संपर्क जानकारी",

      links: [
        "मुख्य पृष्ठ",
        "हमारे बारे में",
        "सेवाएँ",
        "गैलरी",
        "उत्पाद",
        "एजेंसी",
        "प्रत्यक्ष प्लॉट विजिट",
        "संपर्क",
      ],

      serviceList: [
        "बीज और उर्वरक",
        "कीटनाशक",
        "फसल मार्गदर्शन",
        "मृदा परीक्षण",
        "सरकारी योजनाएँ",
      ],

      rights: "सर्वाधिकार सुरक्षित",
      developed: "डिज़ाइन और विकसित किया गया",
    },
  };

  // ================= SAFETY FALLBACK =================

  const currentContent = content[language] || content.en;

  // ================= HOVER EFFECT =================

  const hoverEffect =
    "transition-all duration-300 hover:text-green-400 hover:translate-x-1 hover:drop-shadow-[0_0_10px_rgba(34,197,94,0.8)]";

  // ================= LINK PATHS =================

  const linkPaths = [
    "/",
    "/about",
    "/services",
    "/gallery",
    "/products",
    "/agency",
    "/book-farm-visit",
    "/contact",
  ];

  return (
    <footer className="bg-[#071a12] text-gray-300 pt-12 pb-5 px-5 sm:px-8">
      
      {/* ================= MAIN FOOTER ================= */}

      <div
        className="
          max-w-7xl
          mx-auto
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-4
          gap-10
          lg:gap-12
        "
      >

        {/* ================= ABOUT ================= */}

        <div>
          <h2 className="text-2xl font-bold text-white mb-3">
            Vijay Agro Agency
          </h2>

          <p className="text-sm text-gray-400 leading-relaxed">
            {currentContent.about}
          </p>

          {/* ================= SOCIAL ================= */}

          <div className="flex gap-3 mt-5">

            {/* FACEBOOK */}

            <a
              href="https://www.facebook.com/share/18qcH8Akcx/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="
                p-2.5
                rounded-full
                bg-white/10
                hover:bg-green-600
                hover:shadow-[0_0_10px_green]
                transition
              "
            >
              <FaFacebookF />
            </a>

            {/* INSTAGRAM */}

            <a
              href="https://www.instagram.com/vijay_agro_agency?igsh=MTRzeTUwMXk0bXB6bw=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="
                p-2.5
                rounded-full
                bg-white/10
                hover:bg-green-600
                hover:shadow-[0_0_10px_green]
                transition
              "
            >
              <FaInstagram />
            </a>

            {/* WHATSAPP */}

            <a
              href="https://wa.me/919503921596"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="
                p-2.5
                rounded-full
                bg-white/10
                hover:bg-green-600
                hover:shadow-[0_0_10px_green]
                transition
              "
            >
              <FaWhatsapp />
            </a>

            {/* YOUTUBE */}

            <a
              href="https://youtube.com/@vijayagroagencyconsultancy5522?si=WMNNhBpyWP6YMAM3"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="
                p-2.5
                rounded-full
                bg-white/10
                hover:bg-green-600
                hover:shadow-[0_0_10px_green]
                transition
              "
            >
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* ================= QUICK LINKS ================= */}

        <div>
          <h3
            className="
              text-lg
              font-semibold
              text-white
              mb-4
              relative
              inline-block
            "
          >
            {currentContent.quick}

            <span
              className="
                absolute
                left-0
                -bottom-1
                w-12
                h-[2px]
                bg-green-500
              "
            />
          </h3>

          <ul className="space-y-3 text-sm">
            {currentContent.links.map((item, i) => (
              <li key={i}>
                <Link
                  to={linkPaths[i]}
                  className={`inline-flex items-center ${hoverEffect}`}
                >
                  <span className="text-green-500 mr-2">
                    ➤
                  </span>

                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ================= SERVICES ================= */}

        <div>
          <h3
            className="
              text-lg
              font-semibold
              text-white
              mb-4
              relative
              inline-block
            "
          >
            {currentContent.services}

            <span
              className="
                absolute
                left-0
                -bottom-1
                w-12
                h-[2px]
                bg-yellow-400
              "
            />
          </h3>

          <ul className="space-y-3 text-sm">
            {currentContent.serviceList.map((item, i) => (
              <li
                key={i}
                className="
                  hover:text-yellow-300
                  transition
                  flex
                  items-center
                  gap-2
                "
              >
                <span>🌱</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ================= CONTACT ================= */}

        <div>
          <h3
            className="
              text-lg
              font-semibold
              text-white
              mb-4
              relative
              inline-block
            "
          >
            {currentContent.contact}

            <span
              className="
                absolute
                left-0
                -bottom-1
                w-12
                h-[2px]
                bg-green-500
              "
            />
          </h3>

          <div className="space-y-4 text-sm">

            {/* ================= ADDRESS ================= */}

            <div
              className="
                flex
                items-start
                gap-3
                hover:text-green-400
                transition
              "
            >
              <MapPin
                size={18}
                className="
                  text-green-500
                  mt-1
                  shrink-0
                "
              />

              <p className="leading-relaxed">
                Pune-Pandharpur Road, Natepute
                <br />
                Tal - Malshiras
                <br />
                Dist - Solapur
                <br />
                PIN - 413109
              </p>
            </div>

            {/* ================= PHONE 1 ================= */}

            <a
              href="tel:9503921596"
              className="
                flex
                items-center
                gap-3
                hover:text-green-400
                transition
              "
            >
              <Phone
                size={18}
                className="text-green-500 shrink-0"
              />

              <span>9503921596</span>
            </a>

            {/* ================= PHONE 2 ================= */}

            <a
              href="tel:8432409900"
              className="
                flex
                items-center
                gap-3
                hover:text-green-400
                transition
              "
            >
              <Phone
                size={18}
                className="text-green-500 shrink-0"
              />

              <span>8432409900</span>
            </a>
          </div>
        </div>
      </div>

      {/* ================= BOTTOM ================= */}

      <div
        className="
          max-w-7xl
          mx-auto
          border-t
          border-green-500/20
          mt-12
          pt-5
          text-center
          text-xs
          text-gray-500
        "
      >
        <p>
          © {new Date().getFullYear()} Vijay Agro Agency.{" "}
          {currentContent.rights}
        </p>

        <p className="mt-2">
          {currentContent.developed}{" "}

          <a
            href="https://hashgridtech.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="
              text-green-400
              hover:text-yellow-300
              transition
            "
          >
            Hashgrid Technologies Pvt. Ltd.
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
