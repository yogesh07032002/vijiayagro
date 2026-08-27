import React, { useEffect, useState, useContext } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ChevronDown, Check } from "lucide-react";
import { LanguageContext } from "../context/LanguageContext";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);

  const { language, changeLanguage } = useContext(LanguageContext);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ================= NAVIGATION LINKS =================
  const links = [
    {
      path: "/",
      name: {
        en: "Home",
        mr: "मुख्य",
        hi: "मुख्य",
      },
    },
    {
      path: "/about",
      name: {
        en: "About",
        mr: "आमच्याबद्दल",
        hi: "हमारे बारे में",
      },
    },
    {
      path: "/services",
      name: {
        en: "Services",
        mr: "सेवा",
        hi: "सेवाएँ",
      },
    },
    {
      path: "/gallery",
      name: {
        en: "Gallery",
        mr: "गॅलरी",
        hi: "गैलरी",
      },
    },
    {
      path: "/products",
      name: {
        en: "Products",
        mr: "उत्पादने",
        hi: "उत्पाद",
      },
    },
    {
      path: "/agency",
      name: {
        en: "Agency",
        mr: "एजन्सी",
        hi: "एजेंसी",
      },
    },
    {
      path: "/contact",
      name: {
        en: "Contact",
        mr: "संपर्क",
        hi: "संपर्क",
      },
    },
  ];

  // ================= LANGUAGES =================
  const languages = [
    {
      code: "mr",
      name: "मराठी",
      short: "मर",
      icon: "🇮🇳",
    },
    {
      code: "hi",
      name: "हिंदी",
      short: "हि",
      icon: "🇮🇳",
    },
    {
      code: "en",
      name: "English",
      short: "EN",
      icon: "🌐",
    },
  ];

  const currentLanguage =
    languages.find((item) => item.code === language) || languages[2];

  // ================= CHANGE LANGUAGE =================
  const handleLanguageChange = (code) => {
    changeLanguage(code);
    setLanguageOpen(false);
  };

  // ================= NAV LINK STYLE =================
  const navClass = ({ isActive }) =>
    `relative inline-block whitespace-nowrap px-1.5 xl:px-2 py-1
    transition-all duration-300
    ${
      isActive
        ? "text-green-600"
        : "text-gray-700 hover:text-green-600"
    }
    after:content-[''] after:absolute after:left-0 after:-bottom-1
    after:h-[2px]
    after:bg-gradient-to-r after:from-green-500 after:to-yellow-400
    after:transition-all after:duration-300
    ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"}`;

  // ================= CALL BUTTON =================
  const callText = {
    en: "Call Us",
    mr: "कॉल करा",
    hi: "कॉल करें",
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50
      transition-all duration-300
      ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-lg py-2"
          : "bg-white py-3 shadow-sm"
      }`}
    >
      {/* =====================================================
          MAIN NAVBAR
      ===================================================== */}
      <div
        className="
          w-full
          max-w-[1440px]
          mx-auto
          px-4
          sm:px-6
          lg:px-8
          xl:px-10
        "
      >
        <div className="flex items-center justify-between gap-4">

          {/* =================================================
              LOGO
          ================================================= */}
          <Link
            to="/"
            className="flex items-center gap-2 sm:gap-3
            shrink-0 min-w-0 group"
          >
            <img
              src="/logo.png"
              alt="Vijay Agro Agency Logo"
              className="
                h-9
                sm:h-10
                lg:h-11
                xl:h-12
                w-auto
                object-contain
                shrink-0
              "
            />

            <div className="leading-tight min-w-0">
              <h1
                className="
                  text-[12px]
                  sm:text-sm
                  lg:text-base
                  xl:text-lg
                  font-bold
                  text-gray-800
                  group-hover:text-green-600
                  transition
                  whitespace-nowrap
                "
              >
                {language === "mr"
                  ? "विजय अ‍ॅग्रो एजन्सी"
                  : language === "hi"
                  ? "विजय एग्रो एजेंसी"
                  : "Vijay Agro Agency"}
              </h1>

              <p
                className="
                  text-[8px]
                  sm:text-[10px]
                  lg:text-[11px]
                  xl:text-xs
                  text-green-600
                  font-medium
                  whitespace-nowrap
                "
              >
                {language === "mr"
                  ? "शेती सुधारा, जीवन सुधारेल"
                  : language === "hi"
                  ? "समृद्ध खेती, बेहतर जीवन।"
                  : "Improving Farming, Improving Life"}
              </p>
            </div>
          </Link>

          {/* =================================================
              DESKTOP MENU
              lg = 1024px+
          ================================================= */}
          <div className="hidden lg:flex items-center flex-1 justify-end gap-3 xl:gap-5">

            {/* ================= NAVIGATION ================= */}
            <ul
              className="
                flex
                items-center
                justify-end
                gap-2
                xl:gap-4
                text-[11px]
                xl:text-sm
                font-semibold
                uppercase
                shrink-0
              "
            >
              {links.map((link) => (
                <li key={link.path} className="shrink-0">
                  <NavLink
                    to={link.path}
                    end={link.path === "/"}
                    className={navClass}
                  >
                    {link.name[language]}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* ================= CALL BUTTON ================= */}
            <a
              href="tel:+918432409900"
              className="
                shrink-0
                whitespace-nowrap
                px-3
                xl:px-5
                py-2
                rounded-full
                text-[11px]
                xl:text-sm
                font-semibold
                bg-gradient-to-r
                from-green-600
                to-yellow-500
                text-white
                hover:shadow-lg
                hover:scale-105
                transition
              "
            >
              {callText[language]} · 8432409900
            </a>

            {/* =================================================
                LANGUAGE DROPDOWN
            ================================================= */}
            <div className="relative shrink-0">

              {/* SELECTED LANGUAGE */}
              <button
                type="button"
                onClick={() =>
                  setLanguageOpen(!languageOpen)
                }
                className={`
                  w-[112px]
                  xl:w-[128px]
                  h-[42px]
                  flex
                  items-center
                  justify-center
                  gap-2
                  rounded-full
                  border
                  border-gray-200
                  bg-white
                  shadow-sm
                  hover:shadow-md
                  transition-all
                  duration-300
                  ${
                    languageOpen
                      ? "ring-2 ring-green-400/30 border-green-400"
                      : ""
                  }
                `}
              >
                <span className="text-base xl:text-lg shrink-0">
                  {currentLanguage.icon}
                </span>

                {/* FIXED WIDTH */}
                <span
                  className="
                    w-[52px]
                    xl:w-[62px]
                    text-center
                    text-xs
                    xl:text-sm
                    font-semibold
                    text-gray-700
                  "
                >
                  {currentLanguage.name}
                </span>

                <ChevronDown
                  size={15}
                  className={`
                    text-gray-500
                    shrink-0
                    transition-transform
                    duration-300
                    ${
                      languageOpen
                        ? "rotate-180"
                        : ""
                    }
                  `}
                />
              </button>

              {/* ================= DROPDOWN ================= */}
              <div
                className={`
                  absolute
                  right-0
                  top-[calc(100%+10px)]
                  w-44
                  transition-all
                  duration-300
                  origin-top-right
                  ${
                    languageOpen
                      ? "opacity-100 scale-100 translate-y-0 visible"
                      : "opacity-0 scale-95 -translate-y-2 invisible"
                  }
                `}
              >
                <div
                  className="
                    p-2
                    rounded-2xl
                    bg-white/95
                    backdrop-blur-xl
                    border
                    border-gray-100
                    shadow-2xl
                  "
                >
                  <div
                    className="
                      px-3
                      py-2
                      text-[10px]
                      uppercase
                      tracking-[2px]
                      text-gray-400
                      font-semibold
                    "
                  >
                    Select Language
                  </div>

                  {languages.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() =>
                        handleLanguageChange(item.code)
                      }
                      className={`
                        w-full
                        flex
                        items-center
                        gap-3
                        px-3
                        py-2.5
                        rounded-xl
                        text-left
                        transition-all
                        duration-200
                        ${
                          language === item.code
                            ? "bg-gradient-to-r from-green-50 to-yellow-50 text-green-700"
                            : "hover:bg-gray-50 text-gray-700"
                        }
                      `}
                    >
                      <span
                        className="
                          w-8
                          h-8
                          rounded-full
                          bg-gray-50
                          flex
                          items-center
                          justify-center
                          text-base
                          shrink-0
                        "
                      >
                        {item.icon}
                      </span>

                      <span className="flex-1 text-sm font-semibold">
                        {item.name}
                      </span>

                      {language === item.code && (
                        <Check
                          size={17}
                          className="text-green-600 shrink-0"
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
              MOBILE MENU BUTTON
          ================================================= */}
          <button
            type="button"
            onClick={() => {
              setOpen(!open);
              setLanguageOpen(false);
            }}
            className="
              lg:hidden
              shrink-0
              w-10
              h-10
              flex
              items-center
              justify-center
              rounded-lg
              text-green-700
              hover:bg-green-50
              transition
            "
            aria-label="Toggle Menu"
          >
            {open ? (
              <X size={26} />
            ) : (
              <Menu size={26} />
            )}
          </button>
        </div>
      </div>

      {/* =====================================================
          MOBILE MENU
      ===================================================== */}
      <div
        className={`
          lg:hidden
          overflow-hidden
          transition-all
          duration-300
          bg-white
          border-t
          border-gray-100
          ${
            open
              ? "max-h-[1000px] opacity-100 shadow-lg"
              : "max-h-0 opacity-0"
          }
        `}
      >
        <div className="max-w-7xl mx-auto px-5 py-5">

          {/* ================= MOBILE LINKS ================= */}
          <ul className="flex flex-col gap-1">

            {links.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.path === "/"}
                  onClick={() => {
                    setOpen(false);
                    setLanguageOpen(false);
                  }}
                  className={({ isActive }) => `
                    block
                    w-full
                    px-4
                    py-3
                    rounded-xl
                    text-sm
                    font-semibold
                    uppercase
                    transition-all
                    ${
                      isActive
                        ? "bg-green-50 text-green-600"
                        : "text-gray-700 hover:bg-gray-50 hover:text-green-600"
                    }
                  `}
                >
                  {link.name[language]}
                </NavLink>
              </li>
            ))}

          </ul>

          {/* ================= MOBILE CALL ================= */}
          <a
            href="tel:+918432409900"
            className="
              block
              w-full
              mt-4
              text-center
              py-3
              rounded-full
              bg-gradient-to-r
              from-green-600
              to-yellow-500
              text-white
              font-semibold
              text-sm
              shadow-md
              hover:shadow-lg
              transition
            "
          >
            {callText[language]} · 8432409900
          </a>

          {/* =================================================
              MOBILE LANGUAGE
          ================================================= */}
          <div className="relative mt-4">

            {/* LANGUAGE BUTTON */}
            <button
              type="button"
              onClick={() =>
                setLanguageOpen(!languageOpen)
              }
              className={`
                w-full
                h-12
                flex
                items-center
                gap-3
                px-4
                rounded-2xl
                border
                border-gray-200
                bg-white
                shadow-sm
                transition-all
                ${
                  languageOpen
                    ? "border-green-400 ring-2 ring-green-400/20"
                    : ""
                }
              `}
            >
              <span className="text-xl shrink-0">
                {currentLanguage.icon}
              </span>

              <span
                className="
                  flex-1
                  text-left
                  text-sm
                  font-semibold
                  text-gray-700
                "
              >
                {currentLanguage.name}
              </span>

              <ChevronDown
                size={18}
                className={`
                  text-gray-500
                  transition-transform
                  duration-300
                  ${
                    languageOpen
                      ? "rotate-180"
                      : ""
                  }
                `}
              />
            </button>

            {/* MOBILE DROPDOWN */}
            <div
              className={`
                overflow-hidden
                transition-all
                duration-300
                ${
                  languageOpen
                    ? "max-h-60 opacity-100 mt-2"
                    : "max-h-0 opacity-0"
                }
              `}
            >
              <div
                className="
                  p-2
                  rounded-2xl
                  bg-gray-50
                  border
                  border-gray-100
                "
              >
                {languages.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() =>
                      handleLanguageChange(item.code)
                    }
                    className={`
                      w-full
                      flex
                      items-center
                      gap-3
                      px-4
                      py-3
                      rounded-xl
                      transition-all
                      ${
                        language === item.code
                          ? "bg-white shadow-sm text-green-700"
                          : "text-gray-700 hover:bg-white"
                      }
                    `}
                  >
                    <span className="text-lg shrink-0">
                      {item.icon}
                    </span>

                    <span className="flex-1 text-left font-semibold">
                      {item.name}
                    </span>

                    {language === item.code && (
                      <Check
                        size={17}
                        className="text-green-600"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;