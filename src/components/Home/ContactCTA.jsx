import React, { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import { Phone, MessageCircle } from "lucide-react";

const ContactCTA = () => {
  const { language } = useContext(LanguageContext);

  const content = {
    mr: {
      title: "तुमच्या शेतीसाठी योग्य मार्गदर्शन आजच मिळवा",
      desc: "दर्जेदार उत्पादने, तज्ञ सल्ला आणि आधुनिक शेती उपायांसाठी आमच्याशी संपर्क साधा.",
      call: "कॉल करा",
      whatsapp: "व्हॉट्सअॅप करा",
    },

    en: {
      title: "Get the Right Farming Guidance Today",
      desc: "Connect with us for quality inputs, expert advice, and modern agricultural solutions.",
      call: "Call Now",
      whatsapp: "WhatsApp",
    },

    hi: {
      title: "अपने खेत के लिए सही मार्गदर्शन आज ही प्राप्त करें",
      desc: "गुणवत्तापूर्ण कृषि उत्पादों, विशेषज्ञ सलाह और आधुनिक कृषि समाधानों के लिए हमसे संपर्क करें।",
      call: "कॉल करें",
      whatsapp: "व्हाट्सऐप करें",
    },
  };

  // Safe language fallback
  const activeContent = content[language] || content.en;

  return (
    <section className="relative w-full overflow-hidden">
      {/* ================= BACKGROUND IMAGE ================= */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef')",
        }}
      />

      {/* ================= DARK OVERLAY ================= */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/45" />

      {/* ================= CONTENT ================= */}
      <div
        className="
          relative z-10
          w-full
          min-h-[340px]
          xs:min-h-[360px]
          sm:min-h-[380px]
          md:min-h-[400px]
          lg:min-h-[430px]
          xl:min-h-[460px]
          flex
          items-center
          justify-center
          px-4
          sm:px-6
          md:px-8
          lg:px-10
          xl:px-12
          py-12
          sm:py-14
          md:py-16
          lg:py-20
        "
      >
        <div
          className="
            w-full
            max-w-4xl
            mx-auto
            flex
            flex-col
            items-center
            justify-center
            text-center
          "
        >
          {/* ================= SMALL TAG ================= */}
          <span
            className="
              inline-block
              text-green-400
              text-[10px]
              sm:text-xs
              md:text-sm
              font-semibold
              uppercase
              tracking-[0.15em]
              mb-2
              sm:mb-3
            "
          >
            Vijay Agro
          </span>

          {/* ================= TITLE ================= */}
          <h2
            className="
              w-full
              max-w-4xl
              text-xl
              xs:text-2xl
              sm:text-3xl
              md:text-4xl
              lg:text-5xl
              xl:text-5xl
              font-bold
              text-white
              leading-[1.25]
              sm:leading-tight
              md:leading-tight
            "
          >
            {activeContent.title}
          </h2>

          {/* ================= DESCRIPTION ================= */}
          <p
            className="
              w-full
              max-w-2xl
              mt-3
              sm:mt-4
              md:mt-5
              text-xs
              sm:text-sm
              md:text-base
              lg:text-lg
              text-gray-200
              leading-6
              sm:leading-7
              md:leading-8
            "
          >
            {activeContent.desc}
          </p>

          {/* ================= BUTTONS ================= */}
          <div
            className="
              w-full
              sm:w-auto
              mt-6
              sm:mt-7
              md:mt-8
              flex
              flex-col
              xs:flex-row
              sm:flex-row
              items-center
              justify-center
              gap-3
              sm:gap-4
            "
          >
            {/* ================= CALL BUTTON ================= */}
            <a
              href="tel:+919503921596"
              className="
                w-full
                xs:w-auto
                sm:w-auto
                min-w-[150px]
                sm:min-w-[160px]
                flex
                items-center
                justify-center
                gap-2
                bg-green-600
                hover:bg-green-700
                active:scale-95
                text-white
                px-5
                sm:px-6
                md:px-7
                py-2.5
                sm:py-3
                md:py-3.5
                rounded-full
                text-xs
                sm:text-sm
                md:text-base
                font-semibold
                shadow-lg
                hover:shadow-xl
                transition-all
                duration-300
                hover:-translate-y-1
                whitespace-nowrap
              "
            >
              <Phone
                size={16}
                className="sm:w-[18px] sm:h-[18px]"
              />

              <span>{activeContent.call}</span>
            </a>

            {/* ================= WHATSAPP BUTTON ================= */}
            <a
              href="https://wa.me/919503921596"
              target="_blank"
              rel="noopener noreferrer"
              className="
                w-full
                xs:w-auto
                sm:w-auto
                min-w-[150px]
                sm:min-w-[160px]
                flex
                items-center
                justify-center
                gap-2
                border-2
                border-white
                text-white
                hover:bg-white
                hover:text-gray-900
                active:scale-95
                px-5
                sm:px-6
                md:px-7
                py-2.5
                sm:py-3
                md:py-3.5
                rounded-full
                text-xs
                sm:text-sm
                md:text-base
                font-semibold
                transition-all
                duration-300
                hover:-translate-y-1
                whitespace-nowrap
              "
            >
              <MessageCircle
                size={16}
                className="sm:w-[18px] sm:h-[18px]"
              />

              <span>{activeContent.whatsapp}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;