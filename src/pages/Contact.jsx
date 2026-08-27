import React, { useContext, useState } from "react";
import { LanguageContext } from "../context/LanguageContext";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Contact = () => {
  const { language } = useContext(LanguageContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ================= WHATSAPP SUBMIT =================
  const handleSubmit = (e) => {
    e.preventDefault();

    const msg =
      `Name: ${formData.name}%0A` +
      `Email: ${formData.email}%0A` +
      `Subject: ${formData.subject}%0A` +
      `Message: ${formData.message}`;

    const whatsappURL = `https://wa.me/919503921596?text=${msg}`;

    window.open(whatsappURL, "_blank");
  };

  // ================= LANGUAGE CONTENT =================
  const content = {
    en: {
      agency: "Vijay Agro Agency",

      hero: "Contact Us",
      breadcrumb: "Home / Contact Us",

      form: {
        tag: "Get In Touch",
        title: "Send Us a Message",
        name: "Your Name",
        email: "Your Email",
        subject: "Subject",
        message: "Message",
      },

      btn: "Send Message",

      info: {
        tag: "Vijay Agro Agency",
        title: "Get In Touch",
        desc: "Contact us for farming guidance, quality agricultural products, and reliable services. We are always ready to help farmers.",

        phone: "Phone",
        email: "Email",
        address: "Address",
        follow: "Follow Us",
      },

      location:
        "Pune-Pandharpur Road, Natepute, Tal. Malshiras, Dist. Solapur, Maharashtra - 413109",
    },

    mr: {
      agency: "विजय ॲग्रो एजन्सी",

      hero: "संपर्क करा",
      breadcrumb: "मुख्यपृष्ठ / संपर्क करा",

      form: {
        tag: "आमच्याशी संपर्क साधा",
        title: "आम्हाला संदेश पाठवा",
        name: "तुमचे नाव",
        email: "तुमचा ईमेल",
        subject: "विषय",
        message: "संदेश",
      },

      btn: "संदेश पाठवा",

      info: {
        tag: "विजय ॲग्रो एजन्सी",
        title: "संपर्क साधा",
        desc: "शेती मार्गदर्शन, दर्जेदार कृषी उत्पादने आणि विश्वासार्ह सेवांसाठी आमच्याशी संपर्क साधा. आम्ही शेतकऱ्यांना मदत करण्यासाठी नेहमी तयार आहोत.",

        phone: "फोन",
        email: "ईमेल",
        address: "पत्ता",
        follow: "आम्हाला फॉलो करा",
      },

      location:
        "पुणे-पंढरपूर रोड, नातेपुते, ता. माळशिरस, जि. सोलापूर, महाराष्ट्र - ४१३१०९",
    },

    hi: {
      agency: "विजय एग्रो एजेंसी",

      hero: "संपर्क करें",
      breadcrumb: "मुख्य पृष्ठ / संपर्क करें",

      form: {
        tag: "हमसे संपर्क करें",
        title: "हमें संदेश भेजें",
        name: "आपका नाम",
        email: "आपका ईमेल",
        subject: "विषय",
        message: "संदेश",
      },

      btn: "संदेश भेजें",

      info: {
        tag: "विजय एग्रो एजेंसी",
        title: "हमसे संपर्क करें",
        desc: "कृषि मार्गदर्शन, गुणवत्तापूर्ण कृषि उत्पादों और विश्वसनीय सेवाओं के लिए हमसे संपर्क करें। हम किसानों की सहायता के लिए हमेशा तैयार हैं।",

        phone: "फोन",
        email: "ईमेल",
        address: "पता",
        follow: "हमें फॉलो करें",
      },

      location:
        "पुणे-पंढरपुर रोड, नातेपुते, तालुका माळशिरस, जिला सोलापुर, महाराष्ट्र - ४१३१०९",
    },
  };

  // ================= SAFE LANGUAGE =================
  const t = content[language] || content.en;

  return (
    <div className="w-full overflow-hidden">
      {/* ================= HERO ================= */}
      <section
        className="
          relative
          w-full
          min-h-[300px]
          sm:min-h-[340px]
          md:min-h-[390px]
          lg:min-h-[430px]
          bg-cover
          bg-center
          flex
          items-center
          justify-center
          text-white
          overflow-hidden
        "
        style={{
          backgroundImage:
            "url('https://img.magnific.com/free-photo/fresh-pomegranate-tree_140725-2386.jpg?semt=ais_hybrid&w=740&q=80')",
        }}
      >
        {/* HERO OVERLAY */}
        <div className="absolute inset-0 bg-black/65"></div>

        {/* HERO CONTENT */}
        <div
          className="
            relative
            z-10
            w-full
            max-w-4xl
            mx-auto
            text-center
            px-4
            sm:px-6
            pt-12
            sm:pt-16
          "
        >
          {/* AGENCY NAME */}
          <p
            className="
              text-green-300
              text-[10px]
              sm:text-xs
              md:text-sm
              font-semibold
              uppercase
              tracking-[2px]
              sm:tracking-[4px]
              mb-3
            "
          >
            {t.agency}
          </p>

          {/* HERO TITLE */}
          <h1
            className="
              text-3xl md:text-5xl font-extrabold
              text-white
              leading-tight
            "
          >
            {t.hero}
          </h1>

          {/* DECORATIVE LINE */}
          <div
            className="
              w-16
              sm:w-20
              h-1
              bg-gradient-to-r
              from-green-400
              to-yellow-400
              mx-auto
              my-4
              sm:my-5
              rounded-full
            "
          ></div>

          {/* BREADCRUMB */}
          <p
            className="
              text-xs
              sm:text-sm
              md:text-base
              text-gray-200
              leading-relaxed
            "
          >
            {t.breadcrumb}
          </p>
        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}
      <section
        className="
          py-12
          sm:py-14
          md:py-16
          lg:py-20
          bg-gradient-to-b
          from-green-50
          to-yellow-50
        "
      >
        <div
          className="
            max-w-7xl
            mx-auto
            px-4
            sm:px-6
            lg:px-8
          "
        >
          <div
            className="
              grid
              grid-cols-1
              lg:grid-cols-2
              gap-8
              sm:gap-10
              lg:gap-16
              items-center
            "
          >
            {/* ================= FORM ================= */}
            <div
              className="
                bg-white/90
                backdrop-blur-lg
                p-5
                sm:p-7
                md:p-8
                lg:p-10
                rounded-2xl
                sm:rounded-3xl
                shadow-xl
                border
                border-white
              "
            >
              <div className="mb-6 sm:mb-7">
                <p
                  className="
                    text-green-600
                    uppercase
                    tracking-[2px]
                    sm:tracking-[3px]
                    text-[10px]
                    sm:text-xs
                    font-semibold
                    mb-2
                  "
                >
                  {t.form.tag}
                </p>

                <h2
                  className="
                    text-xl
                    sm:text-2xl
                    md:text-3xl
                    font-bold
                    text-gray-800
                  "
                >
                  {t.form.title}
                </h2>

                <div
                  className="
                    w-14
                    sm:w-16
                    h-1
                    bg-gradient-to-r
                    from-green-500
                    to-yellow-400
                    mt-3
                    rounded-full
                  "
                ></div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="space-y-3 sm:space-y-4">
                  {/* NAME */}
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.form.name}
                    className="
                      w-full
                      p-3
                      sm:p-4
                      bg-gray-50
                      border
                      border-gray-200
                      rounded-xl
                      text-sm
                      sm:text-base
                      focus:ring-2
                      focus:ring-green-400
                      focus:border-green-400
                      outline-none
                      transition
                    "
                    required
                  />

                  {/* EMAIL */}
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t.form.email}
                    className="
                      w-full
                      p-3
                      sm:p-4
                      bg-gray-50
                      border
                      border-gray-200
                      rounded-xl
                      text-sm
                      sm:text-base
                      focus:ring-2
                      focus:ring-green-400
                      focus:border-green-400
                      outline-none
                      transition
                    "
                    required
                  />

                  {/* SUBJECT */}
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder={t.form.subject}
                    className="
                      w-full
                      p-3
                      sm:p-4
                      bg-gray-50
                      border
                      border-gray-200
                      rounded-xl
                      text-sm
                      sm:text-base
                      focus:ring-2
                      focus:ring-green-400
                      focus:border-green-400
                      outline-none
                      transition
                    "
                  />

                  {/* MESSAGE */}
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={t.form.message}
                    rows="5"
                    className="
                      w-full
                      p-3
                      sm:p-4
                      bg-gray-50
                      border
                      border-gray-200
                      rounded-xl
                      text-sm
                      sm:text-base
                      focus:ring-2
                      focus:ring-green-400
                      focus:border-green-400
                      outline-none
                      transition
                      resize-none
                    "
                    required
                  ></textarea>

                  {/* BUTTON */}
                  <button
                    type="submit"
                    className="
                      w-full
                      bg-gradient-to-r
                      from-green-600
                      to-green-700
                      hover:from-green-700
                      hover:to-green-800
                      text-white
                      py-3
                      sm:py-4
                      rounded-xl
                      font-semibold
                      text-sm
                      sm:text-base
                      shadow-lg
                      hover:shadow-xl
                      hover:-translate-y-0.5
                      transition-all
                      duration-300
                    "
                  >
                    {t.btn}
                  </button>
                </div>
              </form>
            </div>

            {/* ================= CONTACT INFO ================= */}
            <div className="flex flex-col justify-center">
              {/* AGENCY */}
              <p
                className="
                  text-green-600
                  uppercase
                  tracking-[2px]
                  sm:tracking-[3px]
                  text-xs
                  sm:text-sm
                  font-semibold
                  mb-3
                "
              >
                🌿 {t.info.tag}
              </p>

              {/* TITLE */}
              <h2
                className="
                  text-3xl md:text-5xl font-extrabold
                  text-gray-800
                  leading-tight
                "
              >
                {t.info.title}
              </h2>

              <div
                className="
                  w-16
                  sm:w-20
                  h-1
                  bg-gradient-to-r
                  from-green-500
                  to-yellow-400
                  mt-4
                  mb-5
                  rounded-full
                "
              ></div>

              {/* DESCRIPTION */}
              <p
                className="
                  text-gray-600
                  text-sm
                  sm:text-base
                  leading-6
                  sm:leading-7
                  max-w-xl
                "
              >
                {t.info.desc}
              </p>

              {/* ================= INFO ITEMS ================= */}
              <div className="mt-7 sm:mt-8 space-y-5 sm:space-y-6">
                {/* PHONE */}
                <div className="flex items-start gap-3 sm:gap-4">
                  <div
                    className="
                      flex-shrink-0
                      w-10
                      h-10
                      sm:w-12
                      sm:h-12
                      bg-green-100
                      text-green-700
                      rounded-full
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <FiPhone size={19} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm text-gray-500 mb-1">
                      {t.info.phone}
                    </p>

                    <div className="space-y-1">
                      <a
                        href="tel:9503921596"
                        className="
                          block
                          text-sm
                          sm:text-base
                          text-gray-800
                          font-semibold
                          hover:text-green-600
                          transition
                        "
                      >
                        9503921596
                      </a>

                      <a
                        href="tel:8432409900"
                        className="
                          block
                          text-sm
                          sm:text-base
                          text-gray-800
                          font-semibold
                          hover:text-green-600
                          transition
                        "
                      >
                        8432409900
                      </a>
                    </div>
                  </div>
                </div>

                {/* EMAIL */}
                <div className="flex items-start gap-3 sm:gap-4">
                  <div
                    className="
                      flex-shrink-0
                      w-10
                      h-10
                      sm:w-12
                      sm:h-12
                      bg-yellow-100
                      text-yellow-700
                      rounded-full
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <FiMail size={19} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm text-gray-500 mb-1">
                      {t.info.email}
                    </p>

                    <a
                      href="mailto:info@vijayagro.com"
                      className="
                        text-sm
                        sm:text-base
                        text-gray-800
                        font-semibold
                        hover:text-green-600
                        transition
                        break-all
                      "
                    >
                      info@vijayagro.com
                    </a>
                  </div>
                </div>

                {/* ADDRESS */}
                <div className="flex items-start gap-3 sm:gap-4">
                  <div
                    className="
                      flex-shrink-0
                      w-10
                      h-10
                      sm:w-12
                      sm:h-12
                      bg-green-100
                      text-green-700
                      rounded-full
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <FiMapPin size={19} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm text-gray-500 mb-1">
                      {t.info.address}
                    </p>

                    <p
                      className="
                        text-sm
                        sm:text-base
                        text-gray-800
                        leading-6
                      "
                    >
                      {t.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* ================= SOCIAL ================= */}
              <div className="mt-8 sm:mt-10">
                <p className="font-semibold text-gray-800 mb-4">
                  {t.info.follow}
                </p>

                <div className="flex gap-2 sm:gap-3">
                  <a
                    href="https://www.facebook.com/share/18qcH8Akcx/"
                    aria-label="Facebook"
                    className="
                      w-9
                      h-9
                      sm:w-11
                      sm:h-11
                      bg-blue-600
                      text-white
                      rounded-full
                      flex
                      items-center
                      justify-center
                      hover:scale-110
                      hover:shadow-lg
                      transition
                    "
                  >
                    <FaFacebookF />
                  </a>

                  <a
                    href="https://www.instagram.com/vijay_agro_agency?igsh=MTRzeTUwMXk0bXB6bw=="
                    aria-label="Instagram"
                    className="
                      w-9
                      h-9
                      sm:w-11
                      sm:h-11
                      bg-pink-500
                      text-white
                      rounded-full
                      flex
                      items-center
                      justify-center
                      hover:scale-110
                      hover:shadow-lg
                      transition
                    "
                  >
                    <FaInstagram />
                  </a>

                  

                  <a
                    href="https://youtube.com/@vijayagroagencyconsultancy5522?si=WMNNhBpyWP6YMAM3"
                    aria-label="YouTube"
                    className="
                      w-9
                      h-9
                      sm:w-11
                      sm:h-11
                      bg-red-600
                      text-white
                      rounded-full
                      flex
                      items-center
                      justify-center
                      hover:scale-110
                      hover:shadow-lg
                      transition
                    "
                  >
                    <FaYoutube />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MAP ================= */}
      <section className="w-full h-[300px] sm:h-[350px] md:h-[450px]">
        <iframe
          title="Vijay Agro Agency Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3836.1455041979148!2d74.74256797522222!3d17.904259383073832!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc3939a725e6ca1%3A0x53314c0e2c78be4d!2sVijay%20Agro%20Agency!5e1!3m2!1sen!2sin!4v1786354536856!5m2!1sen!2sin"
          className="w-full h-full border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
