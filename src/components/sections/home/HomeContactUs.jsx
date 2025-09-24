"use client";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const HomeContactUs = () => {
  const [activeInput, setActiveInput] = useState(null);

  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      subtitle: "24/7 Emergency Available",
      value: "+1 (555) 123-4567",
      href: "tel:+15551234567",
    },
    {
      icon: Mail,
      title: "Email Us",
      subtitle: "Quick Response Guaranteed",
      value: "info@akelectrical.com",
      href: "mailto:info@akelectrical.com",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      subtitle: "Service Coverage Area",
      value: "Greater Metro Area",
    },
    {
      icon: Clock,
      title: "Work Hours",
      subtitle: "Monday - Saturday",
      value: "7:00 AM - 8:00 PM",
    },
  ];

  const ContactCard = ({ info, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-2xl bg-gradient-to-b from-gray-800/40 to-gray-900/60 backdrop-blur-xl border border-gray-700/20 hover:border-gray-600/40 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2"
    >
      <div className="p-8 text-center space-y-4">
        <div className="relative">
          <div className="absolute inset-0 bg-blue-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500" />
          <div className="relative w-16 h-16 mx-auto bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-2xl flex items-center justify-center border border-blue-500/30 group-hover:border-blue-400/50 transition-all duration-500">
            <info.icon className="w-8 h-8 text-blue-400 group-hover:text-blue-300 transition-colors duration-300" />
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-light text-white group-hover:text-blue-300 transition-colors duration-300">
            {info.title}
          </h3>
          <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
            {info.subtitle}
          </p>
        </div>

        {info.href ? (
          <a
            href={info.href}
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-all duration-300 group-hover:translate-x-1"
          >
            {info.value}
            <ArrowUpRight className="w-4 h-4" />
          </a>
        ) : (
          <p className="text-blue-400 font-medium">{info.value}</p>
        )}
      </div>
    </motion.div>
  );

  return (
    <section className="py-32 bg-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-light text-white mb-6 leading-tight">
            Get In Touch
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mb-8" />
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light">
            Ready to transform your electrical experience? Let's discuss your
            project and create something extraordinary together
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {contactInfo.map((info, index) => (
            <ContactCard key={index} info={info} index={index} />
          ))}
        </div>

        {/* Contact Form Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl md:text-4xl font-light text-white mb-6 leading-tight">
                Start Your Project Today
              </h3>
              <p className="text-lg text-gray-300 leading-relaxed font-light mb-8">
                From concept to completion, we're here to bring your electrical
                vision to life. Share your project details and let's create
                something amazing together.
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  title: "Free Consultation",
                  desc: "Get expert advice tailored to your specific needs and requirements",
                },
                {
                  title: "Transparent Pricing",
                  desc: "No hidden costs or surprises - clear, detailed project estimates",
                },
                {
                  title: "Quality Guarantee",
                  desc: "Certified professionals with comprehensive warranty coverage",
                },
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-medium mb-2">
                      {item.title}
                    </h4>
                    <p className="text-gray-400 font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-gradient-to-b from-gray-800/40 to-gray-900/60 backdrop-blur-xl border border-gray-700/20 rounded-3xl p-8 hover:border-gray-600/40 transition-all duration-500">
              <div className="mb-8">
                <h3 className="text-2xl font-light text-white mb-2">
                  Send us a message
                </h3>
                <p className="text-gray-400 font-light">
                  We'll get back to you within 24 hours
                </p>
              </div>

              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-gray-300">
                      Full Name
                    </div>
                    <div
                      className={`w-full bg-gray-700/30 border rounded-xl px-4 py-4 text-white font-light transition-all duration-300 cursor-text ${
                        activeInput === "name"
                          ? "border-blue-500/50 ring-2 ring-blue-500/20"
                          : "border-gray-600/50 hover:border-gray-500/50"
                      }`}
                      onClick={() => setActiveInput("name")}
                    >
                      <span className="text-gray-400">John Doe</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-gray-300">
                      Email Address
                    </div>
                    <div
                      className={`w-full bg-gray-700/30 border rounded-xl px-4 py-4 text-white font-light transition-all duration-300 cursor-text ${
                        activeInput === "email"
                          ? "border-blue-500/50 ring-2 ring-blue-500/20"
                          : "border-gray-600/50 hover:border-gray-500/50"
                      }`}
                      onClick={() => setActiveInput("email")}
                    >
                      <span className="text-gray-400">john@example.com</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-medium text-gray-300">
                    Phone Number
                  </div>
                  <div
                    className={`w-full bg-gray-700/30 border rounded-xl px-4 py-4 text-white font-light transition-all duration-300 cursor-text ${
                      activeInput === "phone"
                        ? "border-blue-500/50 ring-2 ring-blue-500/20"
                        : "border-gray-600/50 hover:border-gray-500/50"
                    }`}
                    onClick={() => setActiveInput("phone")}
                  >
                    <span className="text-gray-400">+1 (555) 123-4567</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-medium text-gray-300">
                    Service Type
                  </div>
                  <div
                    className={`w-full bg-gray-700/30 border rounded-xl px-4 py-4 text-white font-light transition-all duration-300 cursor-pointer ${
                      activeInput === "service"
                        ? "border-blue-500/50 ring-2 ring-blue-500/20"
                        : "border-gray-600/50 hover:border-gray-500/50"
                    }`}
                    onClick={() => setActiveInput("service")}
                  >
                    <span className="text-gray-400">Select a service</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-medium text-gray-300">
                    Project Details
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
                      Tell us about your electrical project, requirements, and
                      any specific details...
                    </span>
                  </div>
                </div>

                <button className="w-full bg-white text-black font-medium py-4 px-8 rounded-full transition-all duration-500 hover:bg-gray-100 hover:shadow-2xl hover:shadow-white/10 hover:scale-105 flex items-center justify-center gap-3 group">
                  Send Message
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HomeContactUs;
