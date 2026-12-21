
import React, { useState, useEffect, useContext, useRef } from "react";
import {
  X, User, Phone, MapPin, Sprout, Ruler,
  Calendar, Clock, Map, LocateFixed, Loader2,
  CheckCircle2, ExternalLink, Tractor, ArrowRight
} from "lucide-react";
import { LanguageContext } from "../context/LanguageContext";

const WHATSAPP = "919503921596";

const CONTENT = {
  en: {
    title: "Book Your Farm Visit",
    subtitle: "Fill in your farm details and request a visit.",
    name: "Farmer Name",
    nameHint: "Enter your full name",
    mobile: "Mobile Number",
    mobileHint: "10-digit mobile number",
    village: "Village / Taluka",
    villageHint: "Enter village and taluka",
    crop: "Crop Name",
    cropHint: "e.g. Sugarcane, Grapes, Onion",
    area: "Farm Area (Acres)",
    areaHint: "Enter farm area",
    location: "Farm Location",
    locationDesc: "Add your current farm location or paste a Google Maps link.",
    useLocation: "Use My Current Location",
    finding: "Finding Your Location...",
    or: "OR",
    mapsLink: "Google Maps Link",
    mapsHint: "Paste your farm's Google Maps link",
    openMaps: "Open Google Maps",
    verify: "Verify Location",
    away: "Select your farm on Google Maps and paste its share link here.",
    schedule: "Preferred Visit Schedule",
    date: "Preferred Visit Date",
    time: "Preferred Time",
    distanceTitle: "Farm Distance & Charges",
    distanceDesc: "Select your farm distance category.",
    nearby: "Nearby Visit",
    fiveTen: "5–10 km",
    tenTwenty: "10–20 km",
    aboveTwenty: "Above 20 km",
    distanceBased: "Distance Based",
    estimate: "Estimated Visit Charges",
    submit: "Book Farm Visit on WhatsApp",
    close: "Close",
    required: "Please fill all the required fields.",
    mobileError: "Please enter a valid 10-digit mobile number.",
    mapsError: "Please add a valid Google Maps location link.",
    secureError: "Location requires HTTPS and browser permission. Please paste your Google Maps link.",
    denied: "Location permission denied. Allow location access or paste a Google Maps link.",
    unavailable: "Unable to find your location. Please try again or paste a Google Maps link.",
    accuracy: "Location added. Estimated accuracy: {accuracy} metres.",
    brand: "Vijay Agro Agency",
    request: "FARM VISIT BOOKING REQUEST",
    charges: "Visit Charges",
    thanks: "Thank you!"
  },

  mr: {
    title: "तुमची शेतभेट बुक करा",
    subtitle: "शेताची माहिती भरा आणि शेतभेटीसाठी विनंती करा.",
    name: "शेतकऱ्याचे नाव",
    nameHint: "तुमचे पूर्ण नाव लिहा",
    mobile: "मोबाईल क्रमांक",
    mobileHint: "10 अंकी मोबाईल क्रमांक",
    village: "गाव / तालुका",
    villageHint: "गाव व तालुका लिहा",
    crop: "पिकाचे नाव",
    cropHint: "उदा. ऊस, द्राक्षे, कांदा",
    area: "शेताचे क्षेत्रफळ (एकर)",
    areaHint: "शेताचे क्षेत्रफळ लिहा",
    location: "शेताचे लोकेशन",
    locationDesc: "सध्याचे लोकेशन वापरा किंवा Google Maps लिंक पेस्ट करा.",
    useLocation: "माझे सध्याचे लोकेशन वापरा",
    finding: "लोकेशन शोधत आहोत...",
    or: "किंवा",
    mapsLink: "Google Maps लिंक",
    mapsHint: "शेताची Google Maps लिंक पेस्ट करा",
    openMaps: "Google Maps उघडा",
    verify: "लोकेशन तपासा",
    away: "Google Maps वर तुमचे शेत निवडा आणि त्याची शेअर लिंक येथे पेस्ट करा.",
    schedule: "भेटीची सोयीची तारीख व वेळ",
    date: "भेटीची तारीख",
    time: "भेटीची वेळ",
    distanceTitle: "शेताचे अंतर व शुल्क",
    distanceDesc: "तुमच्या शेताच्या अंतरानुसार पर्याय निवडा.",
    nearby: "जवळील शेतभेट",
    fiveTen: "5–10 किमी",
    tenTwenty: "10–20 किमी",
    aboveTwenty: "20 किमीपेक्षा जास्त",
    distanceBased: "अंतरानुसार",
    estimate: "अंदाजित शेतभेट शुल्क",
    submit: "WhatsApp वर शेतभेट बुक करा",
    close: "बंद करा",
    required: "कृपया सर्व आवश्यक माहिती भरा.",
    mobileError: "कृपया वैध 10 अंकी मोबाईल क्रमांक लिहा.",
    mapsError: "कृपया वैध Google Maps लिंक जोडा.",
    secureError: "लोकेशनसाठी HTTPS आणि ब्राउझर परवानगी आवश्यक आहे. Google Maps लिंक पेस्ट करा.",
    denied: "लोकेशनची परवानगी मिळाली नाही. परवानगी द्या किंवा Google Maps लिंक पेस्ट करा.",
    unavailable: "लोकेशन मिळाले नाही. पुन्हा प्रयत्न करा किंवा Google Maps लिंक पेस्ट करा.",
    accuracy: "लोकेशन जोडले आहे. अंदाजे अचूकता: {accuracy} मीटर.",
    brand: "विजय अ‍ॅग्रो एजन्सी",
    request: "शेतभेट बुकिंग विनंती",
    charges: "शेतभेट शुल्क",
    thanks: "धन्यवाद!"
  },

  hi: {
    title: "अपनी फार्म विजिट बुक करें",
    subtitle: "अपने खेत की जानकारी भरें और विजिट का अनुरोध करें।",
    name: "किसान का नाम",
    nameHint: "अपना पूरा नाम लिखें",
    mobile: "मोबाइल नंबर",
    mobileHint: "10 अंकों का मोबाइल नंबर",
    village: "गांव / तहसील",
    villageHint: "गांव और तहसील लिखें",
    crop: "फसल का नाम",
    cropHint: "जैसे गन्ना, अंगूर, प्याज",
    area: "खेत का क्षेत्रफल (एकड़)",
    areaHint: "खेत का क्षेत्रफल लिखें",
    location: "खेत का लोकेशन",
    locationDesc: "अपना वर्तमान लोकेशन उपयोग करें या Google Maps लिंक पेस्ट करें।",
    useLocation: "मेरा वर्तमान लोकेशन उपयोग करें",
    finding: "लोकेशन खोज रहे हैं...",
    or: "या",
    mapsLink: "Google Maps लिंक",
    mapsHint: "अपने खेत की Google Maps लिंक पेस्ट करें",
    openMaps: "Google Maps खोलें",
    verify: "लोकेशन जाँचें",
    away: "Google Maps पर अपना खेत चुनें और उसकी शेयर लिंक यहाँ पेस्ट करें।",
    schedule: "विजिट की तारीख और समय",
    date: "विजिट की तारीख",
    time: "विजिट का समय",
    distanceTitle: "खेत की दूरी और शुल्क",
    distanceDesc: "अपने खेत की दूरी के अनुसार विकल्प चुनें।",
    nearby: "नज़दीकी खेत भ्रमण",
    fiveTen: "5–10 किमी",
    tenTwenty: "10–20 किमी",
    aboveTwenty: "20 किमी से अधिक",
    distanceBased: "दूरी के अनुसार",
    estimate: "अनुमानित विजिट शुल्क",
    submit: "WhatsApp पर फार्म विजिट बुक करें",
    close: "बंद करें",
    required: "कृपया सभी जरूरी जानकारी भरें।",
    mobileError: "कृपया सही 10 अंकों का मोबाइल नंबर लिखें।",
    mapsError: "कृपया वैध Google Maps लिंक जोड़ें।",
    secureError: "लोकेशन के लिए HTTPS और ब्राउज़र अनुमति आवश्यक है। Google Maps लिंक पेस्ट करें।",
    denied: "लोकेशन की अनुमति नहीं मिली। अनुमति दें या Google Maps लिंक पेस्ट करें।",
    unavailable: "लोकेशन नहीं मिल पाया। फिर से प्रयास करें या Google Maps लिंक पेस्ट करें।",
    accuracy: "लोकेशन जोड़ दिया गया है। अनुमानित सटीकता: {accuracy} मीटर।",
    brand: "विजय एग्रो एजेंसी",
    request: "फार्म विजिट बुकिंग अनुरोध",
    charges: "विजिट शुल्क",
    thanks: "धन्यवाद!"
  }
};

const VISIT_OPTIONS = [
  { value: "Nearby", labelKey: "nearby", price: "₹300" },
  { value: "5-10 km", labelKey: "fiveTen", price: "₹500" },
  { value: "10-20 km", labelKey: "tenTwenty", price: "₹700" },
  { value: "Above 20 km", labelKey: "aboveTwenty", priceKey: "distanceBased" }
];

const INITIAL_FORM = {
  name: "",
  mobile: "",
  village: "",
  crop: "",
  area: "",
  location: "",
  date: "",
  time: "",
  distance: "Nearby"
};

function getLocalDate() {
  const date = new Date();
  const pad = (n) => String(n).padStart(2, "0");

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function isValidMapsUrl(value) {
  try {
    const url = new URL(value.trim());

    return url.protocol === "https:" && (
      url.hostname === "maps.app.goo.gl" ||
      (url.hostname === "goo.gl" && url.pathname.startsWith("/maps/")) ||
      ["maps.google.com", "maps.google.co.in"].includes(url.hostname) ||
      (
        ["google.com", "www.google.com", "google.co.in", "www.google.co.in"].includes(url.hostname) &&
        url.pathname.startsWith("/maps")
      )
    );
  } catch {
    return false;
  }
}

const inputClass =
  "w-full min-h-[48px] rounded-xl border border-[#dce5d9] bg-[#f8faf7] pl-10 pr-3 py-3 text-sm text-[#203527] outline-none transition focus:border-[#278249] focus:bg-white focus:ring-2 focus:ring-green-600/10 placeholder:text-[#889487]";

function FormField({ label, icon: Icon, ...props }) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={`popup-${props.name}`}
        className="mb-1.5 block text-sm font-semibold text-[#294132]"
      >
        {label} <span className="text-red-500">*</span>
      </label>

      <div className="relative">
        <Icon
          size={17}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#50835a]"
        />

        <input
          id={`popup-${props.name}`}
          {...props}
          className={inputClass}
          required
        />
      </div>
    </div>
  );
}

export default function FarmVisitPopup() {
  const languageContext = useContext(LanguageContext) || {};
  const contextLanguage = languageContext.language || "en";
  const setContextLanguage = languageContext.setLanguage;

  // Popup madhun language change karta yavi mhanun local state
  const [selectedLanguage, setSelectedLanguage] = useState(
    CONTENT[contextLanguage] ? contextLanguage : "en"
  );

  const lang = CONTENT[selectedLanguage] ? selectedLanguage : "en";
  const t = CONTENT[lang];

  const handleLanguageChange = (e) => {
    const nextLanguage = e.target.value;
    setSelectedLanguage(nextLanguage);
    setContextLanguage?.(nextLanguage);
  };

  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState("");
  const [locationError, setLocationError] = useState("");
  const [locationStatus, setLocationStatus] = useState(null);
  const [locating, setLocating] = useState(false);

  const locationRequest = useRef(0);

  // Website open / refresh झाल्यावर 5 seconds ने popup
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Popup open असताना background scroll बंद
  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    const handleEscape = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const visitOptions = VISIT_OPTIONS.map((option) => ({
    ...option,
    label: t[option.labelKey],
    price: option.priceKey ? t[option.priceKey] : option.price
  }));

  const selectedVisit =
    visitOptions.find((option) => option.value === form.distance) ||
    visitOptions[0];

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "location") {
      locationRequest.current += 1;
      setLocationStatus(null);
      setLocationError("");
      setLocating(false);
    }

    setForm((prev) => ({
      ...prev,
      [name]:
        name === "mobile"
          ? value.replace(/\D/g, "").slice(0, 10)
          : value
    }));

    setError("");
  };

  const getCurrentLocation = () => {
    setLocationError("");
    setLocationStatus(null);

    if (!window.isSecureContext || !navigator.geolocation) {
      setLocationError("secureError");
      return;
    }

    const request = ++locationRequest.current;
    setLocating(true);

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (request !== locationRequest.current) return;

        const link = `https://www.google.com/maps/search/?api=1&query=${coords.latitude},${coords.longitude}`;

        setForm((prev) => ({
          ...prev,
          location: link
        }));

        setLocationStatus(Math.round(coords.accuracy));
        setLocating(false);
      },
      (err) => {
        if (request !== locationRequest.current) return;

        setLocating(false);

        setLocationError(
          err.code === 1 ? "denied" : "unavailable"
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0
      }
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.mobile.trim() ||
      !form.village.trim() ||
      !form.crop.trim() ||
      !form.area ||
      !form.location.trim() ||
      !form.date ||
      !form.time
    ) {
      setError("required");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.mobile)) {
      setError("mobileError");
      document.getElementById("popup-mobile")?.focus();
      return;
    }

    if (!isValidMapsUrl(form.location)) {
      setLocationError("mapsError");
      document.getElementById("popup-location")?.focus();
      return;
    }

    const message = `🌱 *${t.brand}*
*${t.request}*

👤 Farmer Name: ${form.name}
📞 Mobile: ${form.mobile}
📍 Village / Taluka: ${form.village}
🌾 Crop: ${form.crop}
📏 Farm Area: ${form.area} Acres
🗺️ Farm Location: ${form.location}
📅 Visit Date: ${form.date}
⏰ Visit Time: ${form.time}

📍 Distance Category: ${selectedVisit.label}
💰 ${t.charges}: ${selectedVisit.price}

${t.thanks}`;

    const url =
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (!isOpen) return null;

  return (
    <div
      lang={lang}
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 px-3 py-4 sm:px-5"
      onClick={() => setIsOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="farm-popup-title"
        className="relative w-full max-w-[560px] max-h-[92vh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        style={{ fontFamily: "Poppins, sans-serif" }}
      >
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-start justify-between gap-3 border-b border-green-100 bg-white px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-700">
              <Tractor size={23} />
            </div>

            <div>
              <h2
                id="farm-popup-title"
                className="text-lg sm:text-xl font-bold text-[#183624]"
              >
                {t.title}
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                {t.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label={t.close}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-red-50 hover:text-red-600"
          >
            <X size={20} />
          </button>
        </div>

        {/* Language Selector */}
        <div className="flex items-center justify-between gap-3 border-b border-green-100 bg-[#f5f8f3] px-5 py-3 sm:px-7">
          <label htmlFor="farm-popup-language" className="text-sm font-semibold text-[#294132]">
            {lang === "mr" ? "भाषा निवडा" : lang === "hi" ? "भाषा चुनें" : "Choose Language"}
          </label>

          <select
            id="farm-popup-language"
            value={lang}
            onChange={handleLanguageChange}
            className="rounded-lg border border-green-200 bg-white px-3 py-2 text-sm font-semibold text-[#244631] outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-600/10"
          >
            <option value="en">English</option>
            <option value="mr">मराठी</option>
            <option value="hi">हिंदी</option>
          </select>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-7">

          {/* Farmer Details */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <User size={18} className="text-green-700" />
              <h3 className="font-bold text-[#183624]">
                {lang === "mr" ? "शेतकरी व शेताची माहिती" : lang === "hi" ? "किसान और खेत की जानकारी" : "Farmer & Farm Details"}
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                name="name"
                label={t.name}
                placeholder={t.nameHint}
                icon={User}
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
              />

              <FormField
                name="mobile"
                label={t.mobile}
                placeholder={t.mobileHint}
                icon={Phone}
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={form.mobile}
                onChange={handleChange}
              />

              <FormField
                name="village"
                label={t.village}
                placeholder={t.villageHint}
                icon={MapPin}
                type="text"
                value={form.village}
                onChange={handleChange}
              />

              <FormField
                name="crop"
                label={t.crop}
                placeholder={t.cropHint}
                icon={Sprout}
                type="text"
                value={form.crop}
                onChange={handleChange}
              />

              <FormField
                name="area"
                label={t.area}
                placeholder={t.areaHint}
                icon={Ruler}
                type="number"
                min="0.1"
                step="0.1"
                value={form.area}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Farm Location */}
          <div className="border-t border-gray-100 pt-5">
            <div className="mb-3 flex items-center gap-2">
              <MapPin size={19} className="text-green-700" />
              <h3 className="font-bold text-[#183624]">
                {t.location}
              </h3>
            </div>

            <p className="mb-3 text-xs leading-relaxed text-gray-500">
              {t.locationDesc}
            </p>

            <button
              type="button"
              onClick={getCurrentLocation}
              disabled={locating}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-800 disabled:opacity-60"
            >
              {locating ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <LocateFixed size={18} />
              )}

              {locating ? t.finding : t.useLocation}
            </button>

            {locationStatus !== null && (
              <p className="mt-3 rounded-lg bg-green-50 p-3 text-xs text-green-800">
                <CheckCircle2 size={15} className="mr-1 inline" />
                {t.accuracy.replace("{accuracy}", String(locationStatus))}
              </p>
            )}

            {locationError && (
              <p role="alert" className="mt-3 rounded-lg bg-red-50 p-3 text-xs text-red-700">
                {t[locationError]}
              </p>
            )}

            <div className="my-4 flex items-center gap-3">
              <span className="h-px flex-1 bg-gray-200" />
              <span className="text-xs text-gray-400">{t.or}</span>
              <span className="h-px flex-1 bg-gray-200" />
            </div>

            <FormField
              name="location"
              label={t.mapsLink}
              placeholder={t.mapsHint}
              icon={Map}
              type="url"
              value={form.location}
              onChange={handleChange}
            />

            <div className="mt-3 flex flex-wrap gap-4">
              <a
                href="https://www.google.com/maps"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700 hover:underline"
              >
                <Map size={14} />
                {t.openMaps}
                <ExternalLink size={12} />
              </a>

              {/^https:\/\//i.test(form.location) && (
                <a
                  href={form.location}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700 hover:underline"
                >
                  <MapPin size={14} />
                  {t.verify}
                  <ExternalLink size={12} />
                </a>
              )}
            </div>

            <p className="mt-2 text-xs leading-relaxed text-gray-500">
              {t.away}
            </p>
          </div>

          {/* Schedule */}
          <div className="border-t border-gray-100 pt-5">
            <div className="mb-4 flex items-center gap-2">
              <Calendar size={18} className="text-green-700" />
              <h3 className="font-bold text-[#183624]">
                {t.schedule}
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                name="date"
                label={t.date}
                icon={Calendar}
                type="date"
                min={getLocalDate()}
                value={form.date}
                onChange={handleChange}
              />

              <FormField
                name="time"
                label={t.time}
                icon={Clock}
                type="time"
                value={form.time}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Distance & Charges */}
          <div className="border-t border-gray-100 pt-5">
            <div className="mb-4 flex items-center gap-2">
              <MapPin size={18} className="text-green-700" />
              <div>
                <h3 className="font-bold text-[#183624]">
                  {t.distanceTitle}
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  {t.distanceDesc}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {visitOptions.map((option) => {
                const active = form.distance === option.value;

                return (
                  <label
                    key={option.value}
                    className={`cursor-pointer rounded-xl border p-3 transition ${
                      active
                        ? "border-green-600 bg-green-50 ring-1 ring-green-600"
                        : "border-gray-200 bg-white hover:border-green-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="distance"
                      value={option.value}
                      checked={active}
                      onChange={handleChange}
                      className="sr-only"
                    />

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-gray-700">
                        {option.label}
                      </span>

                      {active && (
                        <CheckCircle2 size={16} className="shrink-0 text-green-700" />
                      )}
                    </div>

                    <p className="mt-2 text-lg font-bold text-green-800">
                      {option.price}
                    </p>
                  </label>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-[#f0f5eb] p-4">
              <div>
                <p className="text-xs text-gray-600">{t.estimate}</p>
                <p className="mt-1 text-sm font-semibold text-[#244631]">
                  {selectedVisit.label}
                </p>
              </div>

              <p className="text-xl font-bold text-green-800">
                {selectedVisit.price}
              </p>
            </div>
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {t[error]}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-4 text-center text-sm font-bold text-white shadow-lg shadow-green-700/20 transition hover:bg-green-800 active:scale-[0.99]"
          >
            <Phone size={18} />
            {t.submit}
            <ArrowRight size={18} />
          </button>

          <p className="text-center text-xs text-gray-500">
            WhatsApp will open with your booking details.
          </p>
        </form>
      </div>
    </div>
  );
}
