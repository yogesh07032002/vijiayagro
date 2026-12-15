import React, { useState, useRef } from "react";
import {
  User, Phone, MapPin, Sprout, Ruler, Calendar, Clock, Map,
  ArrowRight, CheckCircle2, Tractor, Leaf, LocateFixed, Loader2, ExternalLink,
} from "lucide-react";

const VISIT_OPTIONS = [
  { value: "Nearby", label: "Nearby Visit", price: "₹300" },
  { value: "5-10 km", label: "5–10 km", price: "₹500" },
  { value: "10-20 km", label: "10–20 km", price: "₹700" },
  { value: "Above 20 km", label: "Above 20 km", price: "Distance Based" },
];

const WHATSAPP = "919503921596";
const initialForm = {
  name: "", mobile: "", village: "", crop: "", area: "",
  location: "", date: "", time: "", distance: "Nearby",
};

const fields = [
  { name: "name", label: "Farmer Name", placeholder: "Enter your full name", icon: User, type: "text", autoComplete: "name" },
  { name: "mobile", label: "Mobile Number", placeholder: "10-digit mobile number", icon: Phone, type: "tel", autoComplete: "tel-national", inputMode: "numeric", maxLength: 10 },
  { name: "village", label: "Village / Taluka", placeholder: "Enter village and taluka", icon: MapPin, type: "text" },
  { name: "crop", label: "Crop Name", placeholder: "e.g. Sugarcane, Grapes, Onion", icon: Sprout, type: "text" },
  { name: "area", label: "Farm Area (Acres)", placeholder: "Enter farm area", icon: Ruler, type: "number", min: "0.1", step: "0.1" },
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
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [locating, setLocating] = useState(false);
  const [locationStatus, setLocationStatus] = useState("");
  const [locationError, setLocationError] = useState("");
  const locationRequest = useRef(0);

  const getCurrentLocation = () => {
    setLocationError("");
    setLocationStatus("");
    if (!window.isSecureContext || !navigator.geolocation) {
      setLocationError("Current location requires HTTPS and a supported browser. Please paste your farm's Google Maps link instead.");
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
        setLocationStatus(`Current location added (estimated accuracy: ${Math.round(coords.accuracy)} m). Please verify the pin before booking.`);
      },
      (err) => {
        if (request !== locationRequest.current) return;
        setLocating(false);
        setLocationError(err.code === 1
          ? "Location permission denied. Allow location access in your browser or paste a Google Maps link."
          : "Unable to find your current location. Try again outdoors or paste a Google Maps link.");
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }
    );
  };
  const selectedVisit = VISIT_OPTIONS.find((option) => option.value === form.distance) || VISIT_OPTIONS[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "location") {
      locationRequest.current += 1;
      setLocating(false);
      setLocationStatus("");
      setLocationError("");
    }
    setForm((prev) => ({ ...prev, [name]: name === "mobile" ? value.replace(/\D/g, "").slice(0, 10) : value }));
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(form.mobile)) {
      setError("Please enter a valid 10-digit mobile number.");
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
      setLocationError("Please add a valid Google Maps location link.");
      document.getElementById("farm-location")?.focus();
      return;
    }

    const message = `🌱 *VIJAY AGRO AGENCY*
*FARM VISIT BOOKING REQUEST*

👤 Farmer Name: ${form.name}
📞 Mobile Number: ${form.mobile}
📍 Village / Taluka: ${form.village}
🌾 Crop Name: ${form.crop}
📏 Farm Area: ${form.area} Acres
🗺️ Farm Location: ${form.location}
📅 Preferred Date: ${form.date}
⏰ Preferred Time: ${form.time}

📍 Distance Category: ${form.distance}
💰 Visit Charges: ${selectedVisit.price}

Please contact me regarding my farm visit booking.

Thank you!`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="min-h-screen bg-[#f3f6ef] pb-12 pt-24 sm:pb-16 sm:pt-28" style={{ fontFamily: "Poppins, sans-serif" }}>
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">

        {/* HERO */}
        <header className="relative isolate overflow-hidden rounded-[24px] bg-[#103b27] text-white sm:rounded-[32px]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ background: "radial-gradient(ellipse at 95% 10%, rgba(126,175,68,.25), transparent 50%), linear-gradient(115deg,#103b27 15%,#174c30 100%)" }} />
          <div className="relative grid items-center gap-7 p-6 sm:p-10 lg:grid-cols-[1fr_300px] lg:p-12">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#ddf4cc] sm:text-xs">
                <Leaf size={15} aria-hidden="true" /> Vijay Agro Agency
              </div>
              <h1 className="max-w-2xl text-[34px] font-bold leading-[1.13] tracking-tight sm:text-5xl lg:text-[56px]">
                Book Your<br /><span className="text-[#c9e78c]">Farm Visit.</span>
              </h1>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#d6e7d8] sm:text-base">
                Get expert agricultural guidance directly at your farm. Share your farm details and choose a preferred visit schedule.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-medium text-[#e1efdb] sm:text-sm">
                <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-[#c9e78c]" /> On-farm guidance</span>
                <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-[#c9e78c]" /> WhatsApp booking</span>
              </div>
            </div>
            <div className="relative flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 sm:max-w-[320px] sm:p-5 lg:ml-auto lg:w-full lg:flex-col lg:items-start lg:gap-5 lg:p-6">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#c9e78c] text-[#173c26] lg:h-16 lg:w-16"><Tractor size={30} strokeWidth={1.7} aria-hidden="true" /></div>
              <div>
                <p className="text-xs font-medium text-[#d6e7d8]">Farm visit charges from</p>
                <p className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">₹300</p>
                <p className="mt-1 text-xs leading-relaxed text-[#d6e7d8]">Depending on farm distance</p>
              </div>
            </div>
          </div>
        </header>

        {/* BOOKING CONTENT */}
        <div className="mt-6 grid min-w-0 items-start gap-5 sm:mt-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-7 xl:grid-cols-[minmax(0,1fr)_370px]">
          <main className="min-w-0 overflow-hidden rounded-[24px] border border-[#e0e7dc] bg-white shadow-[0_8px_36px_rgba(24,54,36,0.04)] sm:rounded-[28px]">
            <div className="border-b border-[#e9eee6] px-5 py-6 sm:px-8 sm:py-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#39814a]">Farm Visit Registration</p>
              <h2 className="mt-2 text-[26px] font-bold leading-tight tracking-tight text-[#193827] sm:text-[32px]">Booking Form</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#68776a]">Fill in the required details to request your farm visit.</p>
            </div>
            <form onSubmit={handleSubmit} className="px-5 sm:px-8">
              <div className="py-6 sm:py-8">
                <SectionHeading number="01" title="Farmer & Farm Details" description="Tell us about yourself and your farm." />
                <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
                  {fields.map((field) => <Field key={field.name} field={field} value={form[field.name]} onChange={handleChange} invalid={field.name === "mobile" && Boolean(error)} />)}
                  <div className="min-w-0 sm:col-span-2 rounded-2xl border border-[#dce5d9] bg-[#f7faf4] p-4 sm:p-5">
                    <div className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e4efdf] text-[#267443]"><MapPin size={21} /></span>
                      <div>
                        <h4 className="font-bold text-[#183624]">Farm Location <span className="text-[#b54e40]">*</span></h4>
                        <p className="mt-1 text-xs leading-relaxed text-[#637468]">At your farm now? Add your current location in one tap.</p>
                      </div>
                    </div>
                    <button type="button" disabled={locating} onClick={getCurrentLocation} className="mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#237544] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#195d34] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-600/25 disabled:cursor-wait disabled:opacity-70">
                      {locating ? <Loader2 size={19} className="animate-spin" /> : <LocateFixed size={19} />}
                      {locating ? "Finding Your Location..." : "Use My Current Location"}
                    </button>
                    {locationStatus && <p role="status" className="mt-3 flex items-start gap-2 rounded-xl bg-green-100 p-3 text-xs leading-relaxed text-green-800"><CheckCircle2 size={17} className="shrink-0" />{locationStatus}</p>}
                    {locationError && <p role="alert" className="mt-3 rounded-xl bg-red-50 p-3 text-xs leading-relaxed text-red-700">{locationError}</p>}
                    <div className="my-4 flex items-center gap-3"><span className="h-px flex-1 bg-[#dce5d9]" /><span className="text-xs text-[#637468]">OR</span><span className="h-px flex-1 bg-[#dce5d9]" /></div>
                    <Field field={{ name: "location", label: "Google Maps Link", placeholder: "Paste your farm's Google Maps link", icon: Map, type: "url" }} value={form.location} onChange={handleChange} />
                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
                      <a href="https://www.google.com/maps" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold text-[#267443] hover:underline"><Map size={15} /> Open Google Maps <ExternalLink size={13} /></a>
                      {/^https:\/\//i.test(form.location) && <a href={form.location} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold text-[#267443] hover:underline"><MapPin size={15} /> Verify Location <ExternalLink size={13} /></a>}
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#647568]">If you are away from your farm, open Google Maps, select your farm pin, and paste its share link here.</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#e9eee6] py-6 sm:py-8">
                <SectionHeading number="02" title="Preferred Visit Schedule" description="Choose a date and time that works for you." />
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field field={{ name: "date", label: "Preferred Visit Date", type: "date", icon: Calendar, min: localDate() }} value={form.date} onChange={handleChange} />
                  <Field field={{ name: "time", label: "Preferred Time", type: "time", icon: Clock }} value={form.time} onChange={handleChange} />
                </div>
              </div>

              <fieldset className="min-w-0 border-t border-[#e9eee6] py-6 sm:py-8" aria-label="Farm Distance Category">
                <SectionHeading number="03" title="Farm Distance & Charges" description="Select your farm distance category." />
                <div className="grid grid-cols-2 gap-3">
                  {VISIT_OPTIONS.map((option) => {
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
                <div><p className="text-xs text-[#607363]">Estimated Visit Charges</p><p className="mt-1 text-sm font-semibold text-[#244631]">{selectedVisit.label}</p></div>
                <p className="text-right text-xl font-bold text-[#1f6638]">{selectedVisit.price}</p>
              </div>

              {error && <p id="farm-error" role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">{error}</p>}

              <div className="border-t border-[#e9eee6] pb-6 pt-5 sm:pb-8 sm:pt-6">
                <button type="submit" className="group flex min-h-[58px] w-full items-center justify-center gap-3 rounded-xl bg-[#237544] px-4 py-4 text-center text-sm font-bold text-white shadow-[0_8px_18px_rgba(35,117,68,0.18)] transition-all hover:bg-[#195d34] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-600/25 active:scale-[0.99] sm:text-base">
                  <Phone size={19} className="shrink-0" aria-hidden="true" /> Book Farm Visit on WhatsApp <ArrowRight size={19} className="shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </button>
                <p className="mx-auto mt-3 max-w-md text-center text-xs leading-relaxed text-[#68776a]">WhatsApp will open with your booking details. Send the message to request your visit; our team will confirm the schedule.</p>
              </div>
            </form>
          </main>

          {/* DESKTOP STICKY SUMMARY & SUPPORT */}
          <aside className="min-w-0 space-y-5 lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-[24px] border border-[#e0e7dc] bg-white shadow-[0_8px_36px_rgba(24,54,36,0.04)]">
              <div className="bg-[#183f29] p-5 text-white sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#c9e78c]"><Tractor size={23} aria-hidden="true" /></div>
                  <div><h2 className="text-lg font-bold">Farm Visit Charges</h2><p className="mt-1 text-xs text-[#d0e2d2]">Distance-based pricing</p></div>
                </div>
              </div>
              <div className="p-5 sm:p-6">
                <div className="space-y-1">
                  {VISIT_OPTIONS.map((option) => (
                    <div key={option.value} className={`flex items-center justify-between gap-2 rounded-xl px-3 py-3 text-sm ${form.distance === option.value ? "bg-[#edf5e9] text-[#225f38]" : "text-[#566b5a]"}`}>
                      <span className="flex min-w-0 items-center gap-2 font-medium">{form.distance === option.value && <CheckCircle2 size={15} className="shrink-0" aria-hidden="true" />}{option.label}</span>
                      <span className="shrink-0 text-right font-bold text-[#244631]">{option.price}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 border-t border-dashed border-[#dce5d9] pt-5" aria-live="polite">
                  <p className="text-xs font-medium text-[#607363]">Estimated Visit Charges</p>
                  <p className="mt-1 text-3xl font-bold tracking-tight text-[#1e6438]">{selectedVisit.price}</p>
                  <p className="mt-3 text-xs leading-relaxed text-[#657568]">For distances above 20 km, our team will confirm the final charges before the visit.</p>
                </div>
              </div>
            </div>

            <div className="rounded-[24px] border border-[#e0e7dc] bg-white p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf5e9] text-[#267443]"><Sprout size={22} aria-hidden="true" /></div>
                <div><h3 className="font-bold text-[#203c29]">Need Assistance?</h3><p className="mt-1 text-sm leading-relaxed text-[#657568]">Have questions about your farm visit? We're here to help.</p></div>
              </div>
              <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="mt-5 flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#c8ddc5] bg-[#f4f8f1] px-4 py-3 text-sm font-semibold text-[#226b3b] transition-colors hover:bg-[#e6f1e3] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-600/20">
                <Phone size={17} aria-hidden="true" /> Contact Us <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
            <p className="flex items-center justify-center gap-2 px-2 text-center text-xs font-medium text-[#657568]"><MapPin size={15} aria-hidden="true" /> Vijay Agro Agency · Natepute</p>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default BookFarmVisit;
