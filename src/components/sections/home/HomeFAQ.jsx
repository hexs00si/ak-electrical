"use client";
import { homeSectionsData } from "@/data/homeSections";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const HomeFAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { header, items: faqData } = homeSectionsData.faq;

  const handleClick = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-32 bg-gray-900 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-light text-white mb-6 leading-tight">
            {header.title}
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mb-8" />
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light">
            {header.subtitle}
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gradient-to-b from-gray-800/40 to-gray-900/60 backdrop-blur-xl border border-gray-700/20 rounded-2xl overflow-hidden hover:border-gray-600/40 transition-all duration-500"
            >
              <button
                className="w-full p-8 text-left flex items-center justify-between gap-4 group"
                onClick={() => handleClick(index)}
              >
                <h3 className="text-lg md:text-xl font-light text-white group-hover:text-blue-400 transition-colors duration-300">
                  {faq.title}
                </h3>

                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center transition-all duration-300 ${
                    activeIndex === index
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
                {activeIndex === index && (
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
                        {faq.description}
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
  );
};

export default HomeFAQ;
