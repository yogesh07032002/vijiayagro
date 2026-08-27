import React, { useContext, useEffect, useState } from "react";
import { LanguageContext } from "../../context/LanguageContext";

const AbouttwoHero = () => {
  const { language } = useContext(LanguageContext);

  const [count, setCount] = useState({
    farmers: 0,
    experience: 0,
    products: 0,
    success: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => ({
        farmers: prev.farmers < 500 ? prev.farmers + 10 : 500,
        experience: prev.experience < 10 ? prev.experience + 1 : 10,
        products: prev.products < 120 ? prev.products + 5 : 120,
        success: prev.success < 100 ? prev.success + 2 : 100,
      }));
    }, 35);

    return () => clearInterval(timer);
  }, []);

  const stats = {
    en: [
      { value: count.farmers + "+", label: "Farmers" },
      { value: count.experience + "+", label: "Experience" },
      { value: count.products + "+", label: "Products" },
      { value: count.success + "%", label: "Success" },
    ],
    mr: [
      { value: count.farmers + "+", label: "शेतकरी" },
      { value: count.experience + "+", label: "अनुभव" },
      { value: count.products + "+", label: "उत्पादने" },
      { value: count.success + "%", label: "यश" },
    ],
  };

  return (
    <section className="relative w-full h-[280px] sm:h-[320px] overflow-hidden">

      {/* 🌾 BG */}
      <img
        src="https://static.vecteezy.com/system/resources/thumbnails/023/060/788/small/farming-tractor-spraying-plants-in-a-field-photo.jpg"
        className="absolute w-full h-full object-cover"
        alt=""
      />

      {/* 🌑 OVERLAY */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* ✨ CENTER LINE DESIGN */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">

        {/* TITLE */}
        <h2 className="text-white text-lg sm:text-2xl font-semibold tracking-wide">
          {language === "mr"
            ? "विश्वास, गुणवत्ता आणि प्रगती"
            : "Trust, Quality & Growth"}
        </h2>

        {/* SUB LINE */}
        <div className="w-20 h-[2px] bg-green-400 mt-3 mb-5"></div>

        {/* STATS INLINE */}
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10">

          {stats[language].map((item, i) => (
            <div key={i} className="text-center">

              <h3 className="text-green-400 text-lg sm:text-xl font-bold">
                {item.value}
              </h3>

              <p className="text-white/70 text-[10px] sm:text-xs mt-1 tracking-wide">
                {item.label}
              </p>

            </div>
          ))}

        </div>
      </div>

      {/* 🌿 BOTTOM CURVE */}
      <div className="absolute bottom-0 w-full h-16 bg-gradient-to-t from-[#f7f5f1] to-transparent"></div>

    </section>
  );
};

export default AbouttwoHero;