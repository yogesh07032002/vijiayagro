import React, { useState, useRef, useContext } from "react";
import {
  User, Phone, MapPin, Sprout, Ruler, Calendar, Clock, Map,
  ArrowRight, CheckCircle2, Tractor, Leaf, LocateFixed, Loader2, ExternalLink,
} from "lucide-react";
import { LanguageContext } from "../context/LanguageContext";

const CONTENT = {
  "en": {
    "nearby": "Nearby Plot Visit",
    "fiveTen": "5–10 km",
    "tenTwenty": "10–20 km",
    "aboveTwenty": "Above 20 km",
    "distanceBased": "Distance Based",
    "name": "Farmer Name",
    "nameHint": "Enter your full name",
    "mobile": "Mobile Number",
    "mobileHint": "10-digit mobile number",
    "village": "Village / Taluka",
    "villageHint": "Enter village and taluka",
    "crop": "Crop Name",
    "cropHint": "e.g. Sugarcane, Grapes, Onion",
    "area": "Farm Area (Acres)",
    "areaHint": "Enter farm area",
    "secureError": "Current location requires HTTPS and a supported browser. Please paste your farm's Google Maps link instead.",
    "accuracy": "Current location added (estimated accuracy: {accuracy} m). Please verify the pin before booking.",
    "denied": "Location permission denied. Allow location access in your browser or paste a Google Maps link.",
    "unavailable": "Unable to find your current location. Try again outdoors or paste a Google Maps link.",
    "mobileError": "Please enter a valid 10-digit mobile number.",
    "mapsError": "Please add a valid Google Maps location link.",
    "brand": "Vijay Agro Agency",
    "heroFirst": "Book Your",
    "heroSecond": "Plot Visit.",
    "heroDesc": "Get expert agricultural guidance directly at your farm. Share your farm details and choose a preferred plot visit schedule.",
    "guidance": "On-plot guidance",
    "whatsappBooking": "WhatsApp booking",
    "from": "Plot visit charges from",
    "depending": "Depending on farm distance",
    "registration": "Plot Visit Registration",
    "bookingForm": "Booking Form",
    "formDesc": "Fill in the required details to request your plot visit.",
    "farmerDetails": "Farmer & Farm Details",
    "farmerDesc": "Tell us about yourself and your farm.",
    "location": "Farm Location",
    "locationDesc": "At your farm now? Add your current location in one tap.",
    "finding": "Finding Your Location...",
    "useLocation": "Use My Current Location",
    "or": "OR",
    "mapsLink": "Google Maps Link",
    "mapsHint": "Paste your farm's Google Maps link",
    "openMaps": "Open Google Maps",
    "verify": "Verify Location",
    "away": "If you are away from your farm, open Google Maps, select your farm pin, and paste its share link here.",
    "schedule": "Preferred Visit Schedule",
    "scheduleDesc": "Choose a date and time that works for you.",
    "date": "Preferred Visit Date",
    "time": "Preferred Time",
    "distance": "Farm Distance Category",
    "distanceTitle": "Farm Distance & Charges",
    "distanceDesc": "Select your farm distance category.",
    "estimate": "Estimated Visit Charges",
    "submit": "Book Plot Visit on WhatsApp",
    "submitDesc": "WhatsApp will open with your booking details. Send the message to request your visit; our team will confirm the schedule.",
    "charges": "Plot Visit Charges",
    "pricing": "Distance-based pricing",
    "finalCharges": "For distances above 20 km, our team will confirm the final charges before the visit.",
    "help": "Need Assistance?",
    "helpDesc": "Have questions about your plot visit? We're here to help.",
    "contact": "Contact Us",
    "brandPlace": "Vijay Agro Agency · Natepute",
    "request": "PLOT VISIT BOOKING REQUEST",
    "requestContact": "Please contact me regarding my plot visit booking.",
    "thanks": "Thank you!"
  },
  "mr": {
    "nearby": "जवळील प्लॉट व्हिजिट",
    "fiveTen": "5–10 किमी",
    "tenTwenty": "10–20 किमी",
    "aboveTwenty": "20 किमीपेक्षा जास्त",
    "distanceBased": "अंतरानुसार",
    "name": "शेतकऱ्याचे नाव",
    "nameHint": "तुमचे पूर्ण नाव लिहा",
    "mobile": "मोबाईल क्रमांक",
    "mobileHint": "10 अंकी मोबाईल क्रमांक",
    "village": "गाव / तालुका",
    "villageHint": "गाव व तालुका लिहा",
    "crop": "पिकाचे नाव",
    "cropHint": "उदा. ऊस, द्राक्षे, कांदा",
    "area": "शेताचे क्षेत्रफळ (एकर)",
    "areaHint": "शेताचे क्षेत्रफळ लिहा",
    "secureError": "सध्याचे लोकेशन मिळवण्यासाठी HTTPS आणि समर्थित ब्राउझर आवश्यक आहे. त्याऐवजी शेताची Google Maps लिंक पेस्ट करा.",
    "accuracy": "सध्याचे लोकेशन जोडले आहे (अंदाजे अचूकता: {accuracy} मीटर). बुकिंगपूर्वी नकाशावरील ठिकाण तपासा.",
    "denied": "लोकेशनची परवानगी मिळाली नाही. ब्राउझरमध्ये परवानगी द्या किंवा Google Maps लिंक पेस्ट करा.",
    "unavailable": "सध्याचे लोकेशन मिळाले नाही. मोकळ्या जागेत पुन्हा प्रयत्न करा किंवा Google Maps लिंक पेस्ट करा.",
    "mobileError": "कृपया वैध 10 अंकी मोबाईल क्रमांक लिहा.",
    "mapsError": "कृपया वैध Google Maps लोकेशन लिंक जोडा.",
    "brand": "विजय अ‍ॅग्रो एजन्सी",
    "heroFirst": "तुमची प्लॉट व्हिजिट",
    "heroSecond": "आजच बुक करा.",
    "heroDesc": "तुमच्या शेतावरच तज्ज्ञांचे कृषी मार्गदर्शन मिळवा. शेताची माहिती भरा आणि भेटीसाठी सोयीची तारीख व वेळ निवडा.",
    "guidance": "प्लॉटवर प्रत्यक्ष मार्गदर्शन",
    "whatsappBooking": "WhatsApp द्वारे बुकिंग",
    "from": "प्लॉट व्हिजिट शुल्क सुरू",
    "depending": "शेताच्या अंतरानुसार",
    "registration": "प्लॉट व्हिजिट नोंदणी",
    "bookingForm": "बुकिंग फॉर्म",
    "formDesc": "प्लॉट व्हिजिटसाठी आवश्यक माहिती खाली भरा.",
    "farmerDetails": "शेतकरी व शेताची माहिती",
    "farmerDesc": "तुमची आणि तुमच्या शेताची माहिती द्या.",
    "location": "शेताचे लोकेशन",
    "locationDesc": "आत्ता शेतावर आहात? एका क्लिकमध्ये सध्याचे लोकेशन जोडा.",
    "finding": "तुमचे लोकेशन शोधत आहोत...",
    "useLocation": "माझे सध्याचे लोकेशन वापरा",
    "or": "किंवा",
    "mapsLink": "Google Maps लिंक",
    "mapsHint": "तुमच्या शेताची Google Maps लिंक पेस्ट करा",
    "openMaps": "Google Maps उघडा",
    "verify": "लोकेशन तपासा",
    "away": "तुम्ही शेतावर नसाल तर Google Maps उघडा, शेताचे ठिकाण निवडा आणि त्याची शेअर लिंक येथे पेस्ट करा.",
    "schedule": "भेटीची सोयीची तारीख व वेळ",
    "scheduleDesc": "तुमच्या सोयीनुसार तारीख आणि वेळ निवडा.",
    "date": "भेटीची तारीख",
    "time": "भेटीची वेळ",
    "distance": "शेताच्या अंतराचा पर्याय",
    "distanceTitle": "शेताचे अंतर व शुल्क",
    "distanceDesc": "तुमच्या शेताच्या अंतरानुसार पर्याय निवडा.",
    "estimate": "अंदाजित प्लॉट व्हिजिट शुल्क",
    "submit": "WhatsApp वर प्लॉट व्हिजिट बुक करा",
    "submitDesc": "तुमच्या बुकिंगच्या माहितीसह WhatsApp उघडेल. प्लॉट व्हिजिटची विनंती पाठवण्यासाठी मेसेज पाठवा. आमची टीम भेटीची तारीख व वेळ निश्चित करेल.",
    "charges": "प्लॉट व्हिजिट शुल्क",
    "pricing": "अंतरानुसार शुल्क",
    "finalCharges": "20 किमीपेक्षा जास्त अंतरासाठी आमची टीम प्लॉट व्हिजिटपूर्वी अंतिम शुल्क निश्चित करेल.",
    "help": "मदत हवी आहे?",
    "helpDesc": "प्लॉट व्हिजिटबाबत काही प्रश्न आहेत? आम्ही मदतीसाठी तयार आहोत.",
    "contact": "आमच्याशी संपर्क साधा",
    "brandPlace": "विजय अ‍ॅग्रो एजन्सी · नातेपुते",
    "request": "प्लॉट व्हिजिट बुकिंग विनंती",
    "requestContact": "कृपया माझ्या प्लॉट व्हिजिट बुकिंगसाठी माझ्याशी संपर्क साधा.",
    "thanks": "धन्यवाद!"
  },
  "hi": {
    "nearby": "नज़दीकी प्लॉट विजिट",
    "fiveTen": "5–10 किमी",
    "tenTwenty": "10–20 किमी",
    "aboveTwenty": "20 किमी से अधिक",
    "distanceBased": "दूरी के अनुसार",
    "name": "किसान का नाम",
    "nameHint": "अपना पूरा नाम लिखें",
    "mobile": "मोबाइल नंबर",
    "mobileHint": "10 अंकों का मोबाइल नंबर",
    "village": "गाँव / तहसील",
    "villageHint": "गाँव और तहसील लिखें",
    "crop": "फसल का नाम",
    "cropHint": "जैसे गन्ना, अंगूर, प्याज",
    "area": "खेत का क्षेत्रफल (एकड़)",
    "areaHint": "खेत का क्षेत्रफल लिखें",
    "secureError": "वर्तमान लोकेशन के लिए HTTPS और समर्थित ब्राउज़र आवश्यक है। इसके बजाय अपने खेत की Google Maps लिंक पेस्ट करें।",
    "accuracy": "वर्तमान लोकेशन जोड़ दिया गया है (अनुमानित सटीकता: {accuracy} मीटर)। बुकिंग से पहले मैप पर स्थान जाँचें।",
    "denied": "लोकेशन की अनुमति नहीं मिली। ब्राउज़र में अनुमति दें या Google Maps लिंक पेस्ट करें।",
    "unavailable": "वर्तमान लोकेशन नहीं मिल पाया। खुले स्थान पर फिर से प्रयास करें या Google Maps लिंक पेस्ट करें।",
    "mobileError": "कृपया वैध 10 अंकों का मोबाइल नंबर लिखें।",
    "mapsError": "कृपया वैध Google Maps लोकेशन लिंक जोड़ें।",
    "brand": "विजय एग्रो एजेंसी",
    "heroFirst": "अपनी प्लॉट विजिट",
    "heroSecond": "आज ही बुक करें।",
    "heroDesc": "अपने खेत पर ही विशेषज्ञ कृषि मार्गदर्शन प्राप्त करें। खेत की जानकारी भरें और प्लॉट विजिट के लिए सुविधाजनक तारीख व समय चुनें।",
    "guidance": "प्लॉट पर प्रत्यक्ष मार्गदर्शन",
    "whatsappBooking": "WhatsApp से बुकिंग",
    "from": "प्लॉट विजिट शुल्क शुरू",
    "depending": "खेत की दूरी के अनुसार",
    "registration": "प्लॉट विजिट पंजीकरण",
    "bookingForm": "बुकिंग फॉर्म",
    "formDesc": "प्लॉट विजिट के अनुरोध के लिए आवश्यक जानकारी भरें।",
    "farmerDetails": "किसान और खेत की जानकारी",
    "farmerDesc": "अपनी और अपने खेत की जानकारी दें।",
    "location": "खेत का लोकेशन",
    "locationDesc": "अभी खेत पर हैं? एक क्लिक में अपना वर्तमान लोकेशन जोड़ें।",
    "finding": "आपका लोकेशन खोज रहे हैं...",
    "useLocation": "मेरा वर्तमान लोकेशन उपयोग करें",
    "or": "या",
    "mapsLink": "Google Maps लिंक",
    "mapsHint": "अपने खेत की Google Maps लिंक पेस्ट करें",
    "openMaps": "Google Maps खोलें",
    "verify": "लोकेशन जाँचें",
    "away": "यदि आप खेत पर नहीं हैं, तो Google Maps खोलें, खेत का स्थान चुनें और उसकी शेयर लिंक यहाँ पेस्ट करें।",
    "schedule": "प्लॉट विजिट की सुविधाजनक तारीख और समय",
    "scheduleDesc": "अपनी सुविधा के अनुसार तारीख और समय चुनें।",
    "date": "प्लॉट विजिट की तारीख",
    "time": "प्लॉट विजिट का समय",
    "distance": "खेत की दूरी की श्रेणी",
    "distanceTitle": "खेत की दूरी और शुल्क",
    "distanceDesc": "अपने खेत की दूरी के अनुसार विकल्प चुनें।",
    "estimate": "अनुमानित प्लॉट विजिट शुल्क",
    "submit": "WhatsApp पर प्लॉट विजिट बुक करें",
    "submitDesc": "आपकी बुकिंग जानकारी के साथ WhatsApp खुलेगा। प्लॉट विजिट का अनुरोध भेजने के लिए संदेश भेजें। हमारी टीम तारीख और समय की पुष्टि करेगी।",
    "charges": "प्लॉट विजिट शुल्क",
    "pricing": "दूरी के अनुसार शुल्क",
    "finalCharges": "20 किमी से अधिक दूरी के लिए हमारी टीम प्लॉट विजिट से पहले अंतिम शुल्क की पुष्टि करेगी।",
    "help": "सहायता चाहिए?",
    "helpDesc": "प्लॉट विजिट से जुड़े कोई प्रश्न हैं? हम आपकी मदद के लिए तैयार हैं।",
    "contact": "हमसे संपर्क करें",
    "brandPlace": "विजय एग्रो एजेंसी · नातेपुते",
    "request": "प्लॉट विजिट बुकिंग अनुरोध",
    "requestContact": "कृपया मेरी प्लॉट विजिट बुकिंग के संबंध में मुझसे संपर्क करें।",
    "thanks": "धन्यवाद!"
  }
};

const VISIT_OPTIONS = [
  { value: "Nearby", labelKey: "nearby", price: "₹300" },
  { value: "5-10 km", labelKey: "fiveTen", price: "₹500" },
  { value: "10-20 km", labelKey: "tenTwenty", price: "₹700" },
  { value: "Above 20 km", labelKey: "aboveTwenty", priceKey: "distanceBased" },
];

const WHATSAPP = "919503921596";
const initialForm = {
  name: "", mobile: "", village: "", crop: "", area: "",
  location: "", date: "", time: "", distance: "Nearby",
};

const fields = [
  { name: "name", labelKey: "name", placeholderKey: "nameHint", icon: User, type: "text", autoComplete: "name" },
  { name: "mobile", labelKey: "mobile", placeholderKey: "mobileHint", icon: Phone, type: "tel", autoComplete: "tel-national", inputMode: "numeric", maxLength: 10 },
  { name: "village", labelKey: "village", placeholderKey: "villageHint", icon: MapPin, type: "text" },
  { name: "crop", labelKey: "crop", placeholderKey: "cropHint", icon: Sprout, type: "text" },
  { name: "area", labelKey: "area", placeholderKey: "areaHint", icon: Ruler, type: "number", min: "0.1", step: "0.1" },
];

const inputClass = "block w-full min-w-0 min-h-[52px] rounded-xl border border-[#dce5d9] bg-[#f8faf7] pl-11 pr-3 py-3 text-[16px] sm:text-sm text-[#203527] outline-none transition-colors placeholder:text-[#889487] hover:border-[#a5b9a3] focus:bg-white focus:border-[#278249] focus:ring-4 focus:ring-green-600/10";

function localDate(date = new Date()) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function Field({ field, value, onChange, invalid = false }) {
  const { icon: Icon, label, wide, hint, name, ...props } = field;
  return (
    <div className={`min-w-0 ${wide ? "sm:col-span-2" : ""}`}>
      <label htmlFor={`farm-${name}`} className="mb-2 block text-sm font-semibold text-[#294132]">
        {label} <span className="text-[#b54e40]">*</span>
      </label>
      <div className="relative">
        <Icon size={18} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#50835a]" />
        <input {...props} id={`farm-${name}`} name={name} value={value} onChange={onChange} required
          aria-invalid={invalid || undefined} aria-describedby={hint ? `farm-${name}-hint` : invalid ? "farm-error" : undefined}
          className={`${inputClass} ${invalid ? "!border-red-500" : ""}`} />
      </div>
      {hint && <p id={`farm-${name}-hint`} className="mt-2 text-xs leading-relaxed text-[#647568]">{hint}</p>}
    </div>
  );
}

function SectionHeading({ number, title, description }) {
  return (
    <div className="mb-5 flex items-start gap-3 sm:mb-6 sm:gap-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf4e8] text-sm font-bold text-[#267443]">{number}</span>
      <div>
        <h3 className="text-lg font-bold leading-snug text-[#183624]">{title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-[#637468] sm:text-sm">{description}</p>
      </div>
    </div>
  );
}

const BookFarmVisit = () => {
  const { language } = useContext(LanguageContext);
  const activeLanguage = CONTENT[language] ? language : "en";
  const t = CONTENT[activeLanguage];
  const visitOptions = VISIT_OPTIONS.map((option) => ({
    ...option,
    label: t[option.labelKey],
    price: option.priceKey ? t[option.priceKey] : option.price,
  }));
  const localizedFields = fields.map(({ labelKey, placeholderKey, ...field }) => ({
    ...field,
    label: t[labelKey],
    placeholder: t[placeholderKey],
  }));
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [locating, setLocating] = useState(false);
  const [locationStatus, setLocationStatus] = useState(null);
  const [locationError, setLocationError] = useState("");
  const locationRequest = useRef(0);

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
        setForm((prev) => ({ ...prev, location: link }));
        setLocating(false);
        setLocationStatus(Math.round(coords.accuracy));
      },
      (err) => {
        if (request !== locationRequest.current) return;
        setLocating(false);
        setLocationError(err.code === 1
          ? "denied"
          : "unavailable");
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }
    );
  };
  const selectedVisit = visitOptions.find((option) => option.value === form.distance) || visitOptions[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "location") {
      locationRequest.current += 1;
      setLocating(false);
      setLocationStatus(null);
      setLocationError("");
    }
    setForm((prev) => ({ ...prev, [name]: name === "mobile" ? value.replace(/\D/g, "").slice(0, 10) : value }));
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(form.mobile)) {
      setError("mobileError");
      document.getElementById("farm-mobile")?.focus();
      return;
    }

    let mapsUrl;
    try { mapsUrl = new URL(form.location.trim()); } catch { mapsUrl = null; }
    if (!mapsUrl || mapsUrl.protocol !== "https:" || !(
      mapsUrl.hostname === "maps.app.goo.gl" ||
      (mapsUrl.hostname === "goo.gl" && mapsUrl.pathname.startsWith("/maps/")) ||
      ["maps.google.com", "maps.google.co.in"].includes(mapsUrl.hostname) ||
      (["google.com", "www.google.com", "google.co.in", "www.google.co.in"].includes(mapsUrl.hostname) && mapsUrl.pathname.startsWith("/maps"))
    )) {
      setLocationError("mapsError");
      document.getElementById("farm-location")?.focus();
      return;
    }

    const message = `🌱 *${t.brand}*
*${t.request}*

👤 ${t.name}: ${form.name}
📞 ${t.mobile}: ${form.mobile}
📍 ${t.village}: ${form.village}
🌾 ${t.crop}: ${form.crop}
📏 ${t.area}: ${form.area}
🗺️ ${t.location}: ${form.location}
📅 ${t.date}: ${form.date}
⏰ ${t.time}: ${form.time}

📍 ${t.distance}: ${selectedVisit.label}
💰 ${t.charges}: ${selectedVisit.price}

${t.requestContact}

${t.thanks}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section lang={activeLanguage} className="min-h-screen bg-[#f3f6ef] pb-12 pt-24 sm:pb-16 sm:pt-28" style={{ fontFamily: "Poppins, sans-serif" }}>
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">

        {/* HERO */}
        <header className="relative isolate overflow-hidden rounded-[24px] bg-[#103b27] text-white sm:rounded-[32px]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ background: "radial-gradient(ellipse at 95% 10%, rgba(126,175,68,.25), transparent 50%), linear-gradient(115deg,#103b27 15%,#174c30 100%)" }} />
          <div className="relative grid items-center gap-7 p-6 sm:p-10 lg:grid-cols-[1fr_300px] lg:p-12">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#ddf4cc] sm:text-xs">
                <Leaf size={15} aria-hidden="true" /> {t.brand}
              </div>
              <h1 className="max-w-2xl text-[34px] font-bold leading-[1.13] tracking-tight sm:text-5xl lg:text-[56px]">
                {t.heroFirst}<br /><span className="text-[#c9e78c]">{t.heroSecond}</span>
              </h1>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#d6e7d8] sm:text-base">
                {t.heroDesc}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-medium text-[#e1efdb] sm:text-sm">
                <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-[#c9e78c]" /> {t.guidance}</span>
                <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-[#c9e78c]" /> {t.whatsappBooking}</span>
              </div>
            </div>
            <div className="relative flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 sm:max-w-[320px] sm:p-5 lg:ml-auto lg:w-full lg:flex-col lg:items-start lg:gap-5 lg:p-6">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#c9e78c] text-[#173c26] lg:h-16 lg:w-16"><Tractor size={30} strokeWidth={1.7} aria-hidden="true" /></div>
              <div>
                <p className="text-xs font-medium text-[#d6e7d8]">{t.from}</p>
                <p className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">₹300</p>
                <p className="mt-1 text-xs leading-relaxed text-[#d6e7d8]">{t.depending}</p>
              </div>
            </div>
          </div>
        </header>

        {/* BOOKING CONTENT */}
        <div className="mt-6 grid min-w-0 items-start gap-5 sm:mt-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-7 xl:grid-cols-[minmax(0,1fr)_370px]">
          <main className="min-w-0 overflow-hidden rounded-[24px] border border-[#e0e7dc] bg-white shadow-[0_8px_36px_rgba(24,54,36,0.04)] sm:rounded-[28px]">
            <div className="border-b border-[#e9eee6] px-5 py-6 sm:px-8 sm:py-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#39814a]">{t.registration}</p>
              <h2 className="mt-2 text-[26px] font-bold leading-tight tracking-tight text-[#193827] sm:text-[32px]">{t.bookingForm}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#68776a]">{t.formDesc}</p>
            </div>
            <form onSubmit={handleSubmit} className="px-5 sm:px-8">
              <div className="py-6 sm:py-8">
                <SectionHeading number="01" title={t.farmerDetails} description={t.farmerDesc} />
                <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
                  {localizedFields.map((field) => <Field key={field.name} field={field} value={form[field.name]} onChange={handleChange} invalid={field.name === "mobile" && Boolean(error)} />)}
                  <div className="min-w-0 sm:col-span-2 rounded-2xl border border-[#dce5d9] bg-[#f7faf4] p-4 sm:p-5">
                    <div className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e4efdf] text-[#267443]"><MapPin size={21} /></span>
                      <div>
                        <h4 className="font-bold text-[#183624]">{t.location} <span className="text-[#b54e40]">*</span></h4>
                        <p className="mt-1 text-xs leading-relaxed text-[#637468]">{t.locationDesc}</p>
                      </div>
                    </div>
                    <button type="button" disabled={locating} onClick={getCurrentLocation} className="mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#237544] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#195d34] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-600/25 disabled:cursor-wait disabled:opacity-70">
                      {locating ? <Loader2 size={19} className="animate-spin" /> : <LocateFixed size={19} />}
                      {locating ? t.finding : t.useLocation}
                    </button>
                    {locationStatus !== null && <p role="status" className="mt-3 flex items-start gap-2 rounded-xl bg-green-100 p-3 text-xs leading-relaxed text-green-800"><CheckCircle2 size={17} className="shrink-0" />{t.accuracy.replace("{accuracy}", String(locationStatus))}</p>}
                    {locationError && <p role="alert" className="mt-3 rounded-xl bg-red-50 p-3 text-xs leading-relaxed text-red-700">{t[locationError]}</p>}
                    <div className="my-4 flex items-center gap-3"><span className="h-px flex-1 bg-[#dce5d9]" /><span className="text-xs text-[#637468]">{t.or}</span><span className="h-px flex-1 bg-[#dce5d9]" /></div>
                    <Field field={{ name: "location", label: t.mapsLink, placeholder: t.mapsHint, icon: Map, type: "url" }} value={form.location} onChange={handleChange} />
                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
                      <a href="https://www.google.com/maps" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold text-[#267443] hover:underline"><Map size={15} /> {t.openMaps} <ExternalLink size={13} /></a>
                      {/^https:\/\//i.test(form.location) && <a href={form.location} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold text-[#267443] hover:underline"><MapPin size={15} /> {t.verify} <ExternalLink size={13} /></a>}
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#647568]">{t.away}</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#e9eee6] py-6 sm:py-8">
                <SectionHeading number="02" title={t.schedule} description={t.scheduleDesc} />
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field field={{ name: "date", label: t.date, type: "date", icon: Calendar, min: localDate() }} value={form.date} onChange={handleChange} />
                  <Field field={{ name: "time", label: t.time, type: "time", icon: Clock }} value={form.time} onChange={handleChange} />
                </div>
              </div>

              <fieldset className="min-w-0 border-t border-[#e9eee6] py-6 sm:py-8" aria-label={t.distance}>
                <SectionHeading number="03" title={t.distanceTitle} description={t.distanceDesc} />
                <div className="grid grid-cols-2 gap-3">
                  {visitOptions.map((option) => {
                    const active = form.distance === option.value;
                    return (
                      <label key={option.value} className="relative block min-w-0 cursor-pointer">
                        <input type="radio" name="distance" value={option.value} checked={active} onChange={handleChange} className="peer sr-only" />
                        <div className={`relative h-full min-h-[108px] rounded-2xl border p-3 transition-all peer-focus-visible:ring-4 peer-focus-visible:ring-green-600/20 sm:p-4 ${active ? "border-[#39834a] bg-[#edf6e9] ring-1 ring-[#39834a]" : "border-[#dfe7dc] bg-white hover:border-[#90ad8d] hover:bg-[#f8faf7]"}`}>
                          <div className="flex items-center justify-between gap-2">
                            <MapPin size={18} className={active ? "text-[#267443]" : "text-[#748c75]"} aria-hidden="true" />
                            <span aria-hidden="true" className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${active ? "border-[#267443] bg-[#267443] text-white" : "border-[#c9d5c6] bg-white"}`}>{active && <CheckCircle2 size={14} />}</span>
                          </div>
                          <p className="mt-3 text-xs font-medium text-[#526657] sm:text-sm">{option.label}</p>
                          <p className={`mt-1 font-bold leading-snug text-[#193d28] ${option.value === "Above 20 km" ? "text-sm sm:text-base" : "text-xl"}`}>{option.price}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* MOBILE PRICE SUMMARY */}
              <div className="mb-5 flex items-center justify-between gap-4 rounded-xl bg-[#f0f5eb] px-4 py-4 lg:hidden" aria-live="polite">
                <div><p className="text-xs text-[#607363]">{t.estimate}</p><p className="mt-1 text-sm font-semibold text-[#244631]">{selectedVisit.label}</p></div>
                <p className="text-right text-xl font-bold text-[#1f6638]">{selectedVisit.price}</p>
              </div>

              {error && <p id="farm-error" role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">{t[error]}</p>}

              <div className="border-t border-[#e9eee6] pb-6 pt-5 sm:pb-8 sm:pt-6">
                <button type="submit" className="group flex min-h-[58px] w-full items-center justify-center gap-3 rounded-xl bg-[#237544] px-4 py-4 text-center text-sm font-bold text-white shadow-[0_8px_18px_rgba(35,117,68,0.18)] transition-all hover:bg-[#195d34] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-600/25 active:scale-[0.99] sm:text-base">
                  <Phone size={19} className="shrink-0" aria-hidden="true" /> {t.submit} <ArrowRight size={19} className="shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </button>
                <p className="mx-auto mt-3 max-w-md text-center text-xs leading-relaxed text-[#68776a]">{t.submitDesc}</p>
              </div>
            </form>
          </main>

          {/* DESKTOP STICKY SUMMARY & SUPPORT */}
          <aside className="min-w-0 space-y-5 lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-[24px] border border-[#e0e7dc] bg-white shadow-[0_8px_36px_rgba(24,54,36,0.04)]">
              <div className="bg-[#183f29] p-5 text-white sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#c9e78c]"><Tractor size={23} aria-hidden="true" /></div>
                  <div><h2 className="text-lg font-bold">{t.charges}</h2><p className="mt-1 text-xs text-[#d0e2d2]">{t.pricing}</p></div>
                </div>
              </div>
              <div className="p-5 sm:p-6">
                <div className="space-y-1">
                  {visitOptions.map((option) => (
                    <div key={option.value} className={`flex items-center justify-between gap-2 rounded-xl px-3 py-3 text-sm ${form.distance === option.value ? "bg-[#edf5e9] text-[#225f38]" : "text-[#566b5a]"}`}>
                      <span className="flex min-w-0 items-center gap-2 font-medium">{form.distance === option.value && <CheckCircle2 size={15} className="shrink-0" aria-hidden="true" />}{option.label}</span>
                      <span className="max-w-[48%] shrink-0 break-words text-right font-bold text-[#244631]">{option.price}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 border-t border-dashed border-[#dce5d9] pt-5" aria-live="polite">
                  <p className="text-xs font-medium text-[#607363]">{t.estimate}</p>
                  <p className="mt-1 text-3xl font-bold tracking-tight text-[#1e6438]">{selectedVisit.price}</p>
                  <p className="mt-3 text-xs leading-relaxed text-[#657568]">{t.finalCharges}</p>
                </div>
              </div>
            </div>

            <div className="rounded-[24px] border border-[#e0e7dc] bg-white p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf5e9] text-[#267443]"><Sprout size={22} aria-hidden="true" /></div>
                <div><h3 className="font-bold text-[#203c29]">{t.help}</h3><p className="mt-1 text-sm leading-relaxed text-[#657568]">{t.helpDesc}</p></div>
              </div>
              <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="mt-5 flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#c8ddc5] bg-[#f4f8f1] px-4 py-3 text-sm font-semibold text-[#226b3b] transition-colors hover:bg-[#e6f1e3] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-600/20">
                <Phone size={17} aria-hidden="true" /> {t.contact} <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
            <p className="flex items-center justify-center gap-2 px-2 text-center text-xs font-medium text-[#657568]"><MapPin size={15} aria-hidden="true" /> {t.brandPlace}</p>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default BookFarmVisit;
