"use client";
import { contactData } from "@/data/contact";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const ContactPage = () => {
  const [activeInput, setActiveInput] = useState(null);
  const [activeFAQ, setActiveFAQ] = useState(0);

  const { hero, contactInfo, map, bridge, contactForm, faq } = contactData;

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <section className="relative py-32 bg-black overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-light text-white mb-8 leading-tight">
              {hero.title}
            </h1>
            <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mb-8" />
            <p className="text-xl md:text-2xl text-gray-400 font-light max-w-4xl mx-auto leading-relaxed">
              {hero.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Map Section */}
      <section className="py-32 bg-gray-900 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-1 gap-16">
            {/* Left Column - Contact Details */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="mb-12">
                <h2 className="text-3xl md:text-4xl font-light text-white mb-6 leading-tight">
                  Get In Touch
                </h2>
                <div className="w-16 h-0.5 bg-gradient-to-r from-blue-500 to-transparent mb-6" />
                <p className="text-lg text-gray-300 font-light">
                  Visit our showroom or reach out through any of the channels
                  below
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="group relative overflow-hidden rounded-2xl bg-gradient-to-b from-gray-800/40 to-gray-900/60 backdrop-blur-xl border border-gray-700/20 hover:border-gray-600/40 transition-all duration-500 hover:shadow-lg hover:shadow-blue-500/10"
                  >
                    <div className="p-6 flex items-start gap-4">
                      <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center border border-blue-500/30 group-hover:border-blue-400/50 transition-all duration-300">
                        <info.icon className="w-6 h-6 text-blue-400 group-hover:text-blue-300 transition-colors duration-300" />
                      </div>

                      <div className="flex-1">
                        <h3 className="text-white font-light text-lg mb-2 group-hover:text-blue-300 transition-colors duration-300">
                          {info.title}
                        </h3>
                        <div className="space-y-1">
                          {info.details.map((detail, idx) => (
                            <p
                              key={idx}
                              className="text-gray-300 font-light group-hover:text-white transition-colors duration-300"
                            >
                              {detail}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Bottom Row - Map */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-gradient-to-b from-gray-800/40 to-gray-900/60 backdrop-blur-xl border border-gray-700/20 rounded-3xl p-8 hover:border-gray-600/40 transition-all duration-500">
                <div className="mb-6">
                  <h3 className="text-2xl font-light text-white mb-2">
                    {map.title}
                  </h3>
                  <p className="text-gray-400 font-light">{map.description}</p>
                </div>

                {/* Interactive Map */}
                <div className="relative w-full h-80 md:h-96 lg:h-[28rem] rounded-2xl border border-gray-700/30 overflow-hidden group cursor-pointer">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3432.029297343183!2d76.7347425!3d30.661303500000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390febfd767d2ba5%3A0x96f6077e2c6e3329!2sA.K%20Electricals!5e0!3m2!1sen!2sin!4v1758788504981!5m2!1sen!2sin"
                    className="w-full h-full"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>

                  {/* Click overlay for directions */}
                  <div
                    className="absolute inset-0 bg-transparent hover:bg-black/10 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100"
                    onClick={() => {
                      try {
                        if (typeof window !== "undefined") {
                          const mapsUrl =
                            "https://www.google.com/maps/dir/?api=1&destination=A.K+Electricals,+SCO+-+5,+Sector+82+JLPL,+Punjab+160062";
                          window.open(mapsUrl, "_blank");
                        }
                      } catch (error) {
                        console.error("Error opening maps:", error);
                      }
                    }}
                  >
                    <div className="bg-white/90 backdrop-blur-sm text-gray-900 px-6 py-3 rounded-full shadow-lg border border-white/20 flex items-center gap-3 transform scale-95 group-hover:scale-100 transition-transform duration-300">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      <span className="text-sm font-medium">
                        Get Directions
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bridge Section */}
      <section className="py-32 bg-black relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/3 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-light text-white mb-6 leading-tight">
              {bridge.title}
            </h2>
            <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mb-8" />

            <p className="text-lg text-gray-300 font-light leading-relaxed">
              {bridge.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-32 bg-gray-900 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-light text-white mb-6 leading-tight">
              {contactForm.title}
            </h2>
            <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mb-8" />
            <p className="text-xl text-gray-400 font-light">
              {contactForm.subtitle}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-b from-gray-800/40 to-gray-900/60 backdrop-blur-xl border border-gray-700/20 rounded-3xl p-8 hover:border-gray-600/40 transition-all duration-500"
          >
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="text-sm font-medium text-gray-300">
                    {contactForm.fields.name.label}
                  </div>
                  <div
                    className={`w-full bg-gray-700/30 border rounded-xl px-4 py-4 text-white font-light transition-all duration-300 cursor-text ${
                      activeInput === "name"
                        ? "border-blue-500/50 ring-2 ring-blue-500/20"
                        : "border-gray-600/50 hover:border-gray-500/50"
                    }`}
                    onClick={() => setActiveInput("name")}
                  >
                    <span className="text-gray-400">
                      {contactForm.fields.name.placeholder}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-medium text-gray-300">
                    {contactForm.fields.email.label}
                  </div>
                  <div
                    className={`w-full bg-gray-700/30 border rounded-xl px-4 py-4 text-white font-light transition-all duration-300 cursor-text ${
                      activeInput === "email"
                        ? "border-blue-500/50 ring-2 ring-blue-500/20"
                        : "border-gray-600/50 hover:border-gray-500/50"
                    }`}
                    onClick={() => setActiveInput("email")}
                  >
                    <span className="text-gray-400">
                      {contactForm.fields.email.placeholder}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-sm font-medium text-gray-300">
                  {contactForm.fields.phone.label}
                </div>
                <div
                  className={`w-full bg-gray-700/30 border rounded-xl px-4 py-4 text-white font-light transition-all duration-300 cursor-text ${
                    activeInput === "phone"
                      ? "border-blue-500/50 ring-2 ring-blue-500/20"
                      : "border-gray-600/50 hover:border-gray-500/50"
                  }`}
                  onClick={() => setActiveInput("phone")}
                >
                  <span className="text-gray-400">
                    {contactForm.fields.phone.placeholder}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-sm font-medium text-gray-300">
                  {contactForm.fields.message.label}
                </div>
                <div
                  className={`w-full bg-gray-700/30 border rounded-xl px-4 py-4 text-white font-light transition-all duration-300 cursor-text min-h-[120px] ${
                    activeInput === "message"
                      ? "border-blue-500/50 ring-2 ring-blue-500/20"
                      : "border-gray-600/50 hover:border-gray-500/50"
                  }`}
                  onClick={() => setActiveInput("message")}
                >
                  <span className="text-gray-400">
                    {contactForm.fields.message.placeholder}
                  </span>
                </div>
              </div>

              <button className="w-full bg-white text-black font-medium py-4 px-8 rounded-full transition-all duration-500 hover:bg-gray-100 hover:shadow-2xl hover:shadow-white/10 hover:scale-105 flex items-center justify-center gap-3 group">
                {contactForm.submitButton.text}
                <contactForm.submitButton.icon className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 bg-black relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/3 rounded-full blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto px-6 lg:px-8 relative">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-light text-white mb-6 leading-tight">
              {faq.header.title}
            </h2>
            <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mb-8" />
            <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light">
              {faq.header.subtitle}
            </p>
          </motion.div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {faq.items.map((faqItem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-b from-gray-800/40 to-gray-900/60 backdrop-blur-xl border border-gray-700/20 rounded-2xl overflow-hidden hover:border-gray-600/40 transition-all duration-500"
              >
                <button
                  className="w-full p-8 text-left flex items-center justify-between gap-4 group"
                  onClick={() =>
                    setActiveFAQ(activeFAQ === index ? null : index)
                  }
                >
                  <h3 className="text-lg md:text-xl font-light text-white group-hover:text-blue-400 transition-colors duration-300">
                    {faqItem.title}
                  </h3>

                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center transition-all duration-300 ${
                      activeFAQ === index
                        ? "bg-blue-500 border-blue-500 rotate-45"
                        : "group-hover:border-blue-500"
                    }`}
                  >
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                  </div>
                </button>

                <AnimatePresence>
                  {activeFAQ === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-8 pb-8">
                        <div className="w-full h-px bg-gradient-to-r from-gray-600/50 to-transparent mb-6" />
                        <p className="text-gray-300 leading-relaxed font-light">
                          {faqItem.description}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
