"use client";
import { motion } from "motion/react";

const BrandMarqueeStripe = () => {
  const trustedBrands = [
    "AK Electrical",
    "Premium Quality",
    "Certified Professional",
    "24/7 Service",
    "Smart Solutions",
    "Energy Efficient",
    "Licensed & Insured",
    "Customer First",
  ];

  const LightningIcon = () => (
    <div className="w-6 h-6 mx-8 flex items-center justify-center">
      <div className="w-1 h-6 bg-gradient-to-b from-transparent via-blue-400 to-transparent rounded-full" />
    </div>
  );

  return (
    <section className="relative w-full bg-black border-y border-gray-800/30 py-6 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 w-96 h-full bg-blue-500/3 blur-3xl" />
        <div className="absolute right-0 top-0 w-96 h-full bg-purple-500/3 blur-3xl" />
      </div>

      {/* Subtle Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: "24px 24px",
        }}
      />

      {/* Marquee Container */}
      <div className="relative z-10">
        <div className="flex animate-marquee hover:pause-animation">
          {/* First set of items */}
          {trustedBrands.map((item, index) => (
            <div key={`first-${index}`} className="flex items-center">
              <motion.div
                initial={{ opacity: 0.7 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
                className="text-white font-light text-lg whitespace-nowrap px-2"
              >
                {item}
              </motion.div>
              <LightningIcon />
            </div>
          ))}

          {/* Duplicate set for seamless loop */}
          {trustedBrands.map((item, index) => (
            <div key={`second-${index}`} className="flex items-center">
              <motion.div
                initial={{ opacity: 0.7 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: 0.5,
                }}
                className="text-white font-light text-lg whitespace-nowrap px-2"
              >
                {item}
              </motion.div>
              <LightningIcon />
            </div>
          ))}

          {/* Third set for extra seamless loop */}
          {trustedBrands.map((item, index) => (
            <div key={`third-${index}`} className="flex items-center">
              <motion.div
                initial={{ opacity: 0.7 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: 1,
                }}
                className="text-white font-light text-lg whitespace-nowrap px-2"
              >
                {item}
              </motion.div>
              <LightningIcon />
            </div>
          ))}
        </div>
      </div>

      {/* Gradient Fade Edges */}
      <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-black to-transparent z-20" />
      <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-black to-transparent z-20" />

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }

        .animate-marquee {
          animation: marquee 30s linear infinite;
        }

        .pause-animation:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default BrandMarqueeStripe;
