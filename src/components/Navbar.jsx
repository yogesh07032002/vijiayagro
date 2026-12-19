import React, { useEffect, useLayoutEffect, useState, useContext, useRef } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Check } from "lucide-react";
import { LanguageContext } from "../context/LanguageContext";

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
    path: "/book-farm-visit",
    name: {
      en: "Plot Visit Booking",
      mr: "प्रत्यक्ष प्लॉट विजिट",
      hi: "प्रत्यक्ष प्लॉट विजिट",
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

const callText = { en: "Call Us", mr: "कॉल करा", hi: "कॉल करें" };

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [desktop, setDesktop] = useState(false);
  const { language, changeLanguage } = useContext(LanguageContext);
  const route = useLocation();
  const currentLanguage = languages.find((item) => item.code === language) || languages[2];
  const lang = currentLanguage.code;

  const rowRef = useRef(null);
  const brandRef = useRef(null);
  const linksRef = useRef(null);
  const actionsRef = useRef(null);
  const languageRef = useRef(null);
  const languageButtonRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Measure the actual translated menu, logo and action widths.
  // Only show the full desktop menu when all three fit without overflow.
  useLayoutEffect(() => {
    let frame = 0;
    let active = true;
    const measure = () => {
      if (!active) return;
      const row = rowRef.current;
      const brand = brandRef.current;
      const menu = linksRef.current;
      const actions = actionsRef.current;
      if (!row || !brand || !menu || !actions) return;
      const gap = parseFloat(window.getComputedStyle(row).columnGap) || 12;
      const needed = brand.getBoundingClientRect().width +
        menu.getBoundingClientRect().width + actions.getBoundingClientRect().width + gap * 2 + 8;
      setDesktop(window.innerWidth >= 1024 && row.clientWidth >= Math.ceil(needed));
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    measure();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    [rowRef, brandRef, linksRef, actionsRef].forEach((ref) => {
      if (ref.current) observer?.observe(ref.current);
    });
    window.addEventListener("resize", schedule);
    document.fonts?.ready.then(() => { if (active) schedule(); });
    return () => {
      active = false;
      observer?.disconnect();
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [lang]);

  useEffect(() => {
    if (desktop) setOpen(false);
  }, [desktop]);

  useEffect(() => {
    setOpen(false);
    setLanguageOpen(false);
  }, [route.pathname]);

  useEffect(() => {
    if (!languageOpen) return;
    const outside = (event) => {
      if (!languageRef.current?.contains(event.target)) setLanguageOpen(false);
    };
    const escape = (event) => {
      if (event.key === "Escape") {
        setLanguageOpen(false);
        languageButtonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [languageOpen]);

  const closeMenus = () => { setOpen(false); setLanguageOpen(false); };
  const handleLanguageChange = (code) => {
    changeLanguage(code);
    setLanguageOpen(false);
    languageButtonRef.current?.focus();
  };
  const navClass = ({ isActive }) => `relative inline-block whitespace-nowrap px-1.5 py-1 transition-all duration-300
    ${isActive ? "text-green-600" : "text-gray-700 hover:text-green-600"}
    after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px]
    after:bg-gradient-to-r after:from-green-500 after:to-yellow-400 after:transition-all after:duration-300
    ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"}`;

  return (
    <nav aria-label="Main navigation" className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-xl shadow-lg py-2" : "bg-white py-3 shadow-sm"}`}>
      <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8">
        <div ref={rowRef} className="relative flex items-center gap-2 sm:gap-3 min-w-0">
          <Link ref={brandRef} to="/" onClick={closeMenus} className="flex items-center gap-2 sm:gap-3 min-w-0 shrink lg:shrink-0 group">
            <img src="/logo.png" alt="Vijay Agro Agency Logo" className="h-9 sm:h-10 lg:h-11 xl:h-12 w-auto object-contain shrink-0" />
            <div className="min-w-0 leading-tight">
              <h1 className="text-[12px] sm:text-sm lg:text-base 2xl:text-lg font-bold text-gray-800 group-hover:text-green-600 transition truncate lg:overflow-visible">
                {lang === "mr" ? "विजय अ‍ॅग्रो एजन्सी" : lang === "hi" ? "विजय एग्रो एजेंसी" : "Vijay Agro Agency"}
              </h1>
              <p className="text-[8px] sm:text-[10px] lg:text-[11px] 2xl:text-xs text-green-600 font-medium truncate lg:overflow-visible">
                {lang === "mr" ? "शेती सुधारा, जीवन सुधारेल" : lang === "hi" ? "समृद्ध खेती, बेहतर जीवन।" : "Improving Farming, Improving Life"}
              </p>
            </div>
          </Link>

          {/* The invisible zero-size wrapper keeps the menu measurable without causing page overflow. */}
          <div aria-hidden={!desktop} className={desktop ? "flex flex-1 min-w-0 justify-center" : "absolute left-0 top-0 w-0 h-0 overflow-hidden invisible pointer-events-none"}>
            <ul ref={linksRef} className="flex w-max shrink-0 items-center gap-1 xl:gap-2 2xl:gap-3 text-[11px] xl:text-xs 2xl:text-sm font-semibold uppercase">
              {links.map((link) => (
                <li key={link.path} className="shrink-0">
                  <NavLink to={link.path} end={link.path === "/"} className={navClass} tabIndex={desktop ? undefined : -1} onClick={closeMenus}>
                    {link.name[lang]}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Language control stays in the main navbar at every screen width. */}
          <div ref={actionsRef} className="ml-auto flex shrink-0 items-center gap-2 lg:gap-3">
            <a href="tel:+918432409900" className="hidden lg:inline-flex items-center shrink-0 whitespace-nowrap px-3 xl:px-4 py-2 rounded-full text-[11px] xl:text-xs font-semibold bg-gradient-to-r from-green-600 to-yellow-500 text-white hover:shadow-lg transition">
              {callText[lang]} · 8432409900
            </a>
            <div ref={languageRef} className="relative shrink-0">
              <button ref={languageButtonRef} type="button" aria-label={`Select language: ${currentLanguage.name}`} aria-expanded={languageOpen} aria-controls="navbar-language-options" onClick={() => setLanguageOpen((prev) => !prev)} className={`h-10 sm:h-[42px] flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-3 rounded-full border bg-white shadow-sm hover:shadow-md transition-all ${languageOpen ? "ring-2 ring-green-400/30 border-green-400" : "border-gray-200"}`}>
                <span className="text-sm sm:text-base shrink-0" aria-hidden="true">{currentLanguage.icon}</span>
                <span className="sm:hidden text-xs font-semibold text-gray-700 whitespace-nowrap">{currentLanguage.short}</span>
                <span className="hidden sm:inline text-xs xl:text-sm font-semibold text-gray-700 whitespace-nowrap">{currentLanguage.name}</span>
                <ChevronDown size={14} className={`text-gray-500 shrink-0 transition-transform duration-300 ${languageOpen ? "rotate-180" : ""}`} />
              </button>
              {languageOpen && (
                <div id="navbar-language-options" className="absolute right-0 top-full mt-2 z-[70] w-44 p-2 rounded-2xl bg-white border border-gray-100 shadow-2xl">
                  <div className="px-3 py-2 text-[10px] uppercase tracking-[2px] text-gray-400 font-semibold">Select Language</div>
                  {languages.map((item) => (
                    <button key={item.code} type="button" aria-pressed={lang === item.code} onClick={() => handleLanguageChange(item.code)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${lang === item.code ? "bg-gradient-to-r from-green-50 to-yellow-50 text-green-700" : "hover:bg-gray-50 text-gray-700"}`}>
                      <span className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-base shrink-0">{item.icon}</span>
                      <span className="flex-1 text-sm font-semibold">{item.name}</span>
                      {lang === item.code && <Check size={17} className="text-green-600 shrink-0" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {!desktop && (
            <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="navbar-mobile-menu" onClick={() => { setOpen((prev) => !prev); setLanguageOpen(false); }} className="shrink-0 w-9 h-10 sm:w-10 flex items-center justify-center rounded-lg text-green-700 hover:bg-green-50 transition">
              {open ? <X size={25} /> : <Menu size={25} />}
            </button>
          )}
        </div>
      </div>

      {!desktop && open && (
        <div id="navbar-mobile-menu" className="mt-2 max-h-[calc(100vh-88px)] overflow-y-auto overscroll-contain bg-white border-t border-gray-100 shadow-lg" style={{ maxHeight: "calc(100dvh - 88px)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1">
              {links.map((link) => (
                <li key={link.path}>
                  <NavLink to={link.path} end={link.path === "/"} onClick={closeMenus} className={({ isActive }) => `block w-full px-4 py-3 rounded-xl text-sm font-semibold uppercase transition-all ${isActive ? "bg-green-50 text-green-600" : "text-gray-700 hover:bg-gray-50 hover:text-green-600"}`}>
                    {link.name[lang]}
                  </NavLink>
                </li>
              ))}
            </ul>
            <a href="tel:+918432409900" className="lg:hidden block w-full mt-4 text-center py-3 rounded-full bg-gradient-to-r from-green-600 to-yellow-500 text-white font-semibold text-sm shadow-md hover:shadow-lg transition">
              {callText[lang]} · 8432409900
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
