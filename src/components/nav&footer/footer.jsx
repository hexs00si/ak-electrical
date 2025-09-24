"use client";
import { footerData } from "@/data/footer";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

const Footer = () => {
  const {
    company,
    quickLinks,
    products,
    contact,
    socialMedia,
    newsletter,
    bottom,
    headers,
  } = footerData;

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
                {company.name}
              </h3>
              <div className="w-16 h-0.5 bg-gradient-to-r from-blue-500 to-transparent mb-6" />
              <p className="text-gray-400 font-light leading-relaxed">
                {company.description}
              </p>
            </div>

            {/* Social Media */}
            <div className="space-y-4">
              <h4 className="text-white font-medium">{headers.socialMedia}</h4>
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
              <h4 className="text-white font-medium mb-4">
                {headers.quickLinks}
              </h4>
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

          {/* Products */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <h4 className="text-white font-medium mb-4">
                {headers.products}
              </h4>
              <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500/50 to-transparent mb-6" />
            </div>
            <ul className="space-y-3">
              {products.map((product, index) => (
                <li key={index}>
                  <a
                    href={product.href}
                    className="text-gray-400 hover:text-white font-light transition-colors duration-300 flex items-center gap-2 group"
                  >
                    {product.name}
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
              <h4 className="text-white font-medium mb-4">{headers.contact}</h4>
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
          </motion.div>
        </div>

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="border-t border-gray-800/50 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 font-light text-sm">
              {bottom.copyright}
            </div>

            <div className="flex gap-6 text-sm">
              {bottom.legalLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-gray-400 hover:text-white font-light transition-colors duration-300"
                >
                  {link.title}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
