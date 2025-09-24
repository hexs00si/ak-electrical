"use client";

import { motion } from "framer-motion";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { contactDetailsData } from "../../data/contactDetails";

const ContactDetailsSection = ({ className = "", animationDelay = 0.2 }) => {
  const {
    sectionTitle,
    mapTitle,
    address,
    phones,
    email,
    hours,
    mapEmbedUrl,
    mapDescription,
  } = contactDetailsData;

  // Handle email click
  const handleEmailClick = () => {
    window.location.href = `mailto:${email.address}`;
  };

  // Handle phone click
  const handlePhoneClick = (phone) => {
    window.location.href = `tel:+91${phone}`;
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: animationDelay,
        staggerChildren: 0.15,
        duration: 0.8,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const leftColumnVariants = {
    hidden: { opacity: 0, x: -60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 1.0,
        delay: animationDelay + 0.3,
        ease: "easeOut",
      },
    },
  };

  const rightColumnVariants = {
    hidden: { opacity: 0, x: 60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 1.0,
        delay: animationDelay + 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <>
      <style jsx>{`
        @keyframes mapGlow {
          0% {
            background-position: 0% 0%;
            box-shadow: 0 0 20px rgba(249, 168, 37, 0.3);
          }
          25% {
            background-position: 50% 25%;
            box-shadow: 0 0 30px rgba(249, 168, 37, 0.5);
          }
          50% {
            background-position: 100% 50%;
            box-shadow: 0 0 40px rgba(249, 168, 37, 0.7);
          }
          75% {
            background-position: 50% 75%;
            box-shadow: 0 0 30px rgba(249, 168, 37, 0.5);
          }
          100% {
            background-position: 0% 0%;
            box-shadow: 0 0 20px rgba(249, 168, 37, 0.3);
          }
        }

        .map-glow-border {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
        }

        .map-glow-border::before {
          content: "";
          position: absolute;
          inset: -3px;
          padding: 3px;
          background: linear-gradient(
            45deg,
            transparent 20%,
            #f9a825,
            transparent 80%
          );
          background-size: 300% 300%;
          animation: mapGlow 4s linear infinite;
          border-radius: inherit;
          -webkit-mask: linear-gradient(#fff 0 0) content-box,
            linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask-composite: exclude;
        }
      `}</style>

      <motion.section
        className={`py-16 lg:py-24 ${className}`}
        style={{ backgroundColor: "#0D2C54" }}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left Column - Contact Details */}
            <motion.div
              className="space-y-8 lg:pr-8"
              variants={leftColumnVariants}
            >
              <motion.div variants={itemVariants}>
                <h2
                  className="font-semibold text-3xl lg:text-4xl mb-8"
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    color: "#FFFFFF",
                  }}
                >
                  {sectionTitle}
                </h2>
              </motion.div>

              {/* Address */}
              <motion.div
                className="flex items-start space-x-4 group cursor-pointer"
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div
                  className="flex-shrink-0 p-3 rounded-lg transition-all duration-300"
                  style={{
                    backgroundColor: "rgba(249, 168, 37, 0.1)",
                    border: "1px solid rgba(249, 168, 37, 0.3)",
                  }}
                >
                  <MapPin className="w-6 h-6" style={{ color: "#F9A825" }} />
                </div>
                <div>
                  <h3
                    className="font-semibold text-lg mb-2"
                    style={{
                      fontFamily: "Lato, sans-serif",
                      color: "#FFFFFF",
                    }}
                  >
                    {address.title}
                  </h3>
                  <p
                    className="leading-relaxed"
                    style={{
                      fontFamily: "Lato, sans-serif",
                      color: "rgba(255, 255, 255, 0.9)",
                    }}
                  >
                    {address.line1}
                    <br />
                    {address.line2}
                  </p>
                </div>
              </motion.div>

              {/* Phone Numbers */}
              <motion.div
                className="flex items-start space-x-4 group"
                variants={itemVariants}
              >
                <div
                  className="flex-shrink-0 p-3 rounded-lg transition-all duration-300"
                  style={{
                    backgroundColor: "rgba(249, 168, 37, 0.1)",
                    border: "1px solid rgba(249, 168, 37, 0.3)",
                  }}
                >
                  <Phone className="w-6 h-6" style={{ color: "#F9A825" }} />
                </div>
                <div>
                  <h3
                    className="font-semibold text-lg mb-2"
                    style={{
                      fontFamily: "Lato, sans-serif",
                      color: "#FFFFFF",
                    }}
                  >
                    {phones.title}
                  </h3>
                  <div className="space-y-1">
                    {phones.numbers.map((phone, index) => (
                      <motion.button
                        key={index}
                        onClick={() => handlePhoneClick(phone)}
                        className="block transition-all duration-300 cursor-pointer hover:scale-105"
                        style={{
                          fontFamily: "Lato, sans-serif",
                          color: "rgba(255, 255, 255, 0.9)",
                        }}
                        whileHover={{ color: "#F9A825" }}
                        aria-label={`Call +91-${phone}`}
                      >
                        +91-{phone}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Email */}
              <motion.div
                className="flex items-start space-x-4 group"
                variants={itemVariants}
              >
                <div
                  className="flex-shrink-0 p-3 rounded-lg transition-all duration-300"
                  style={{
                    backgroundColor: "rgba(249, 168, 37, 0.1)",
                    border: "1px solid rgba(249, 168, 37, 0.3)",
                  }}
                >
                  <Mail className="w-6 h-6" style={{ color: "#F9A825" }} />
                </div>
                <div>
                  <h3
                    className="font-semibold text-lg mb-2"
                    style={{
                      fontFamily: "Lato, sans-serif",
                      color: "#FFFFFF",
                    }}
                  >
                    {email.title}
                  </h3>
                  <motion.button
                    onClick={handleEmailClick}
                    className="transition-all duration-300 cursor-pointer hover:scale-105"
                    style={{
                      fontFamily: "Lato, sans-serif",
                      color: "rgba(255, 255, 255, 0.9)",
                    }}
                    whileHover={{ color: "#F9A825" }}
                    aria-label={`Send email to ${email.address}`}
                  >
                    {email.address}
                  </motion.button>
                </div>
              </motion.div>

              {/* Business Hours */}
              <motion.div
                className="flex items-start space-x-4 group"
                variants={itemVariants}
              >
                <div
                  className="flex-shrink-0 p-3 rounded-lg transition-all duration-300"
                  style={{
                    backgroundColor: "rgba(249, 168, 37, 0.1)",
                    border: "1px solid rgba(249, 168, 37, 0.3)",
                  }}
                >
                  <Clock className="w-6 h-6" style={{ color: "#F9A825" }} />
                </div>
                <div>
                  <h3
                    className="font-semibold text-lg mb-2"
                    style={{
                      fontFamily: "Lato, sans-serif",
                      color: "#FFFFFF",
                    }}
                  >
                    {hours.title}
                  </h3>
                  <div className="space-y-1">
                    <p
                      style={{
                        fontFamily: "Lato, sans-serif",
                        color: "rgba(255, 255, 255, 0.9)",
                      }}
                    >
                      {hours.weekdays}
                    </p>
                    <p
                      style={{
                        fontFamily: "Lato, sans-serif",
                        color: "rgba(255, 255, 255, 0.9)",
                      }}
                    >
                      {hours.sunday}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column - Interactive Map */}
            <motion.div className="lg:pl-8" variants={rightColumnVariants}>
              <motion.div variants={itemVariants}>
                <h2
                  className="font-semibold text-3xl lg:text-4xl mb-8"
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    color: "#FFFFFF",
                  }}
                >
                  {mapTitle}
                </h2>
              </motion.div>

              <motion.div
                className="map-glow-border"
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div
                  className="relative w-full h-0 pb-[75%] sm:pb-[60%] lg:pb-[75%] overflow-hidden"
                  style={{
                    backgroundColor: "#F8F9FA",
                    borderRadius: "12px",
                  }}
                >
                  <iframe
                    src={mapEmbedUrl}
                    className="absolute top-0 left-0 w-full h-full border-0"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="AK Electricals Location Map"
                    aria-label="Google Maps showing AK Electricals location in Sector 82 JLPL, Mohali"
                    style={{ borderRadius: "12px" }}
                  />
                </div>
              </motion.div>

              {/* Map description */}
              <motion.p
                className="mt-6 text-sm leading-relaxed"
                variants={itemVariants}
                style={{
                  fontFamily: "Lato, sans-serif",
                  color: "rgba(255, 255, 255, 0.7)",
                }}
              >
                {mapDescription}
              </motion.p>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </>
  );
};

export default ContactDetailsSection;
