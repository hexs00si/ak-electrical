"use client";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const heroData = [
    {
      id: "power",
      title: "Power Solutions",
      desc: "Premium electrical installations for modern spaces",
      img: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=1900&h=1080&fit=crop",
    },
    {
      id: "lighting",
      title: "Smart Lighting",
      desc: "Intelligent lighting systems that adapt to your lifestyle",
      img: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=1900&h=1080&fit=crop",
    },
    {
      id: "automation",
      title: "Home Automation",
      desc: "Complete smart home solutions for ultimate convenience",
      img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1900&h=1080&fit=crop",
    },
    {
      id: "commercial",
      title: "Commercial Systems",
      desc: "Professional electrical solutions for businesses",
      img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1900&h=1080&fit=crop",
    },
  ];

  useEffect(() => {
    if (isAutoPlaying) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroData.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [isAutoPlaying, heroData.length]);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Slides */}
      <div className="absolute inset-0">
        {heroData.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0 }}
            animate={{
              opacity: currentSlide === index ? 1 : 0,
              scale: currentSlide === index ? 1 : 1.05,
            }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <img
              src={item.img}
              alt={item.desc}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/70" />
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col justify-end h-full">
        {/* Hero Content */}
        <div className="px-8 md:px-16 lg:px-20 pb-32">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-4xl"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-white mb-6 leading-tight">
              {heroData[currentSlide].title}
            </h1>
            <div className="w-32 h-0.5 bg-white/60 mb-8" />
            <p className="text-xl md:text-2xl text-white/90 font-light leading-relaxed max-w-2xl">
              {heroData[currentSlide].desc}
            </p>
          </motion.div>
        </div>

        {/* Navigation Bar */}
        <div className="bg-black/40 backdrop-blur-xl border-t border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {heroData.map((item, index) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentSlide(index);
                  setIsAutoPlaying(false);
                }}
                onMouseEnter={() => setIsAutoPlaying(false)}
                onMouseLeave={() => setIsAutoPlaying(true)}
                className={`relative p-6 text-left border-r border-white/10 last:border-r-0 transition-all duration-500 ${
                  currentSlide === index
                    ? "bg-white/10 text-white"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}
              >
                {/* Progress Bar */}
                {currentSlide === index && (
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 5, ease: "linear" }}
                    className="absolute top-0 left-0 h-1 bg-gradient-to-r from-blue-500 to-blue-400"
                  />
                )}

                <div className="space-y-2">
                  <h3 className="font-medium text-sm">{item.title}</h3>
                  <p className="text-xs opacity-75 line-clamp-2">{item.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
