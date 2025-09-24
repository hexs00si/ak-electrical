"use client";
import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";
import { motion } from "motion/react";

const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "#" },
    { name: "About Us", href: "#" },
    { name: "Services", href: "#" },
    { name: "Products", href: "#" },
    { name: "Contact", href: "#" },
  ];

  const services = [
    { name: "Residential Wiring", href: "#" },
    { name: "Commercial Solutions", href: "#" },
    { name: "Smart Automation", href: "#" },
    { name: "Emergency Services", href: "#" },
    { name: "Lighting Design", href: "#" },
  ];

  const contact = [
    { icon: Phone, text: "+1 (555) 123-4567", href: "tel:+15551234567" },
    {
      icon: Mail,
      text: "info@akelectrical.com",
      href: "mailto:info@akelectrical.com",
    },
    { icon: MapPin, text: "Greater Metro Area", href: "#" },
  ];

  const socialMedia = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="relative bg-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/3 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/3 rounded-full blur-3xl" />
      </div>

      {/* Main Footer Content */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-1 space-y-6"
          >
            <div>
              <h3 className="text-2xl font-light text-white mb-4">
                AK Electrical
              </h3>
              <div className="w-16 h-0.5 bg-gradient-to-r from-blue-500 to-transparent mb-6" />
              <p className="text-gray-400 font-light leading-relaxed">
                Professional electrical services with uncompromising quality
                standards. Transforming spaces through innovative electrical
                solutions.
              </p>
            </div>

            {/* Social Media */}
            <div className="space-y-4">
              <h4 className="text-white font-medium">Follow Us</h4>
              <div className="flex gap-3">
                {socialMedia.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="w-10 h-10 bg-gray-800/50 border border-gray-700/50 rounded-full flex items-center justify-center hover:bg-blue-500/20 hover:border-blue-500/50 transition-all duration-300 group"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4 text-gray-400 group-hover:text-blue-400 transition-colors duration-300" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-6"
          >
            <div>
              <h4 className="text-white font-medium mb-4">Quick Links</h4>
              <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500/50 to-transparent mb-6" />
            </div>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white font-light transition-colors duration-300 flex items-center gap-2 group"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <h4 className="text-white font-medium mb-4">Our Services</h4>
              <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500/50 to-transparent mb-6" />
            </div>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href={service.href}
                    className="text-gray-400 hover:text-white font-light transition-colors duration-300 flex items-center gap-2 group"
                  >
                    {service.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-6"
          >
            <div>
              <h4 className="text-white font-medium mb-4">Get In Touch</h4>
              <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500/50 to-transparent mb-6" />
            </div>
            <div className="space-y-4">
              {contact.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="flex items-center gap-3 text-gray-400 hover:text-white font-light transition-colors duration-300 group"
                >
                  <div className="w-8 h-8 bg-gray-800/50 border border-gray-700/50 rounded-lg flex items-center justify-center group-hover:bg-blue-500/20 group-hover:border-blue-500/50 transition-all duration-300">
                    <item.icon className="w-4 h-4 group-hover:text-blue-400 transition-colors duration-300" />
                  </div>
                  {item.text}
                </a>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-4">
              <button className="bg-gradient-to-r from-blue-600/20 to-blue-700/20 border border-blue-500/30 text-blue-400 hover:text-white font-medium py-3 px-6 rounded-full transition-all duration-500 hover:bg-gradient-to-r hover:from-blue-600/40 hover:to-blue-700/40 hover:border-blue-400/50 text-sm">
                24/7 Emergency Service
              </button>
            </div>
          </motion.div>
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="border-t border-gray-800/50 pt-12 mb-12"
        >
          <div className="text-center space-y-6">
            <div>
              <h3 className="text-2xl font-light text-white mb-3">
                Stay Updated
              </h3>
              <p className="text-gray-400 font-light max-w-2xl mx-auto">
                Subscribe to our newsletter for the latest electrical tips,
                industry insights, and exclusive offers
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <div className="flex-1 bg-gray-800/30 border border-gray-700/50 rounded-full px-4 py-3 text-gray-400 font-light hover:border-gray-600/50 transition-all duration-300 cursor-text">
                Enter your email address
              </div>
              <button className="bg-white text-black font-medium px-8 py-3 rounded-full hover:bg-gray-100 transition-all duration-300 hover:shadow-lg hover:shadow-white/10 whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="border-t border-gray-800/50 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 font-light text-sm">
              © 2025 AK Electrical. All rights reserved.
            </div>

            <div className="flex gap-6 text-sm">
              <a
                href="#"
                className="text-gray-400 hover:text-white font-light transition-colors duration-300"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white font-light transition-colors duration-300"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white font-light transition-colors duration-300"
              >
                Cookie Policy
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
