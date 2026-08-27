import React, { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import { Leaf, Droplets, Recycle } from "lucide-react";

const AgroFeatures = () => {
  const { language } = useContext(LanguageContext);

  const data = {
    mr: [
      {
        icon: <Leaf size={32} />,
        title: "दर्जेदार बियाणे",
        desc: "सुधारित व संकरित बियाण्यांचा दर्जेदार पुरवठा करून शेतकऱ्यांना अधिक उत्पादन, उत्तम गुणवत्ता आणि पिकांमध्ये स्थिरता मिळवून देण्यास आम्ही कटिबद्ध आहोत. प्रत्येक हंगामानुसार योग्य बियाण्यांची निवड करण्यात आम्ही मार्गदर्शन करतो.",
      },
      {
        icon: <Droplets size={32} />,
        title: "पाणी व्यवस्थापन",
        desc: "ठिबक व तुषार सिंचनासारख्या आधुनिक पद्धतींचा वापर करून पाण्याचा योग्य आणि कार्यक्षम वापर करण्यात मदत करतो. यामुळे पिकांची वाढ सुधारते, खर्च कमी होतो आणि शेती अधिक फायदेशीर बनते.",
      },
      {
        icon: <Recycle size={32} />,
        title: "शाश्वत शेती",
        desc: "सेंद्रिय व पर्यावरणपूरक शेती पद्धतींचा अवलंब करून जमिनीची सुपीकता टिकवून ठेवणे आणि भविष्यातील शेती अधिक सक्षम बनवणे हा आमचा उद्देश आहे.",
      },
    ],
    en: [
      {
        icon: <Leaf size={32} />,
        title: "Quality Seeds",
        desc: "We provide high-quality improved and hybrid seeds to help farmers achieve better yield and consistent crop performance.",
      },
      {
        icon: <Droplets size={32} />,
        title: "Water Management",
        desc: "Modern irrigation techniques like drip and sprinkler systems help optimize water usage and improve crop growth.",
      },
      {
        icon: <Recycle size={32} />,
        title: "Sustainable Farming",
        desc: "We promote eco-friendly farming practices that enhance soil fertility and ensure long-term sustainability.",
      },
    ],
  };

  return (
    <section className="w-full bg-[#1c140f]/95 backdrop-blur-xl text-white py-12">

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-4 px-4">

        {data[language].map((item, index) => (
          <div
            key={index}
            className="text-center px-5 py-8 rounded-xl
            bg-[#2a1f18]/70 backdrop-blur-2xl
            border border-[#3a2a22]
            shadow-lg shadow-black/40
            hover:bg-[#3a2a22]/80 transition duration-300"
          >
            {/* ICON */}
            <div className="flex justify-center mb-3 text-yellow-500">
              {item.icon}
            </div>

            {/* TITLE */}
            <h3 className="text-base font-semibold mb-2 text-white">
              {item.title}
            </h3>

            {/* DESCRIPTION */}
            <p className="text-gray-300 text-xs leading-relaxed">
              {item.desc}
            </p>

            {/* BUTTON */}
            <button className="mt-4 text-[10px] tracking-widest uppercase text-gray-400 hover:text-yellow-400 border-b border-yellow-600 pb-1 transition">
              {language === "mr" ? "अधिक जाणून घ्या" : "Learn More"}
            </button>
          </div>
        ))}

      </div>
    </section>
  );
};

export default AgroFeatures;