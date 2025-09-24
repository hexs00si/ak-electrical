"use client";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showProductsMenu, setShowProductsMenu] = useState(false);

  const [showServicesMenu, setShowServicesMenu] = useState(false);

  const navItems = [
    { name: "Home", href: "/" },
    {
      name: "Products",
      href: "/products",
      hasDropdown: true,
      type: "products",
    },
    {
      name: "Services",
      href: "/services",
      hasDropdown: true,
      type: "services",
    },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const productCategories = [
    {
      name: "Smart Switches",
      href: "/products/switches",
      description: "App control & voice integration",
    },
    {
      name: "LED Lighting",
      href: "/products/lighting",
      description: "Energy-efficient solutions",
    },
    {
      name: "Home Automation",
      href: "/products/automation",
      description: "Complete smart systems",
    },
    {
      name: "Security Systems",
      href: "/products/security",
      description: "Smart monitoring solutions",
    },
    {
      name: "Solar Solutions",
      href: "/products/solar",
      description: "Sustainable power systems",
    },
    {
      name: "Wires & Cables",
      href: "/products/wires",
      description: "Professional grade wiring",
    },
  ];

  const servicesData = [
    {
      name: "Residential Wiring",
      href: "/services/residential",
      description: "Complete home electrical solutions",
    },
    {
      name: "Commercial Solutions",
      href: "/services/commercial",
      description: "Business electrical systems",
    },
    {
      name: "Smart Automation",
      href: "/services/automation",
      description: "Intelligent home systems",
    },
    {
      name: "Emergency Services",
      href: "/services/emergency",
      description: "24/7 electrical support",
    },
    {
      name: "Lighting Design",
      href: "/services/lighting",
      description: "Custom lighting solutions",
    },
    {
      name: "Maintenance Plans",
      href: "/services/maintenance",
      description: "Preventive electrical care",
    },
  ];

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setIsScrolled(currentScrollY > 50);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY]);

  const ProductCard = ({ product, index }) => (
    <motion.div
      href={product.href}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={`group relative overflow-hidden rounded-2xl transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20 hover:-translate-y-1 ${
        product.featured ? "col-span-2 row-span-2" : "col-span-1 row-span-1"
      }`}
    >
      <div className="relative h-full">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-gray-900/20 group-hover:from-gray-900/80 transition-all duration-500" />
      </div>

      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <div className="absolute top-6 right-6">
          <ArrowUpRight className="w-5 h-5 text-white/70 group-hover:text-blue-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
        </div>

        <div className="space-y-2 transform group-hover:translate-y-[-8px] transition-transform duration-500">
          <h3
            className={`font-light text-white group-hover:text-blue-300 transition-colors duration-300 ${
              product.featured ? "text-2xl" : "text-lg"
            }`}
          >
            {product.name}
          </h3>
          <p
            className={`text-gray-300 leading-relaxed font-light group-hover:text-white transition-colors duration-300 ${
              product.featured ? "text-base" : "text-sm"
            }`}
          >
            {product.description}
          </p>
          <div className="flex items-center gap-3 pt-2">
            <div className="w-full h-px bg-gradient-to-r from-blue-500/50 to-transparent" />
            <span className="text-blue-400 text-xs font-medium whitespace-nowrap">
              Explore
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out transform ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="mx-4 mt-4 sm:mx-6 lg:mx-8 lg:mt-6 xl:mx-12">
        <div
          className={`rounded-2xl backdrop-blur-2xl border transition-all duration-500 ${
            isScrolled
              ? "bg-white/5 border-white/10 shadow-2xl shadow-black/30"
              : "bg-white/3 border-white/8 shadow-xl shadow-black/20"
          }`}
          style={{
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16 lg:h-18">
              {/* Logo */}
              <div className="flex items-center min-w-0 flex-shrink-0">
                <a href="/" className="flex items-center group">
                  <div className="text-2xl font-light text-white group-hover:text-blue-400 transition-colors duration-300">
                    AK Electrical
                  </div>
                </a>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:block">
                <div className="flex items-center space-x-1 lg:space-x-2">
                  {navItems.map((item, index) => (
                    <div key={item.name} className="relative group">
                      {item.hasDropdown ? (
                        <div
                          className="relative"
                          onMouseEnter={() =>
                            item.type === "products"
                              ? setShowProductsMenu(true)
                              : setShowServicesMenu(true)
                          }
                          onMouseLeave={() =>
                            item.type === "products"
                              ? setShowProductsMenu(false)
                              : setShowServicesMenu(false)
                          }
                        >
                          <button className="flex items-center gap-2 px-4 lg:px-6 py-3 text-white hover:text-blue-400 font-light text-sm transition-all duration-300 rounded-full hover:bg-white/10 group">
                            {item.name}
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-300 ${
                                (item.type === "products" &&
                                  showProductsMenu) ||
                                (item.type === "services" && showServicesMenu)
                                  ? "rotate-180"
                                  : ""
                              }`}
                            />
                          </button>

                          {/* Minimal Dropdown Menu */}
                          <div
                            className={`absolute top-full left-1/2 -translate-x-1/2 mt-3 w-80 transition-all duration-300 ${
                              (item.type === "products" && showProductsMenu) ||
                              (item.type === "services" && showServicesMenu)
                                ? "opacity-100 visible translate-y-0"
                                : "opacity-0 invisible -translate-y-2"
                            }`}
                          >
                            <div
                              className="bg-white/8 backdrop-blur-2xl border border-white/12 rounded-2xl shadow-2xl shadow-black/40 p-6"
                              style={{
                                backdropFilter: "blur(24px) saturate(200%)",
                                WebkitBackdropFilter:
                                  "blur(24px) saturate(200%)",
                              }}
                            >
                              {/* Header */}
                              <div className="mb-4">
                                <h3 className="text-lg font-light text-white mb-1">
                                  {item.type === "products"
                                    ? "Our Products"
                                    : "Our Services"}
                                </h3>
                                <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500/70 to-transparent" />
                              </div>

                              {/* Items Grid */}
                              <div className="space-y-2 mb-4">
                                {(item.type === "products"
                                  ? productCategories
                                  : servicesData
                                ).map((menuItem, idx) => (
                                  <motion.a
                                    key={menuItem.name}
                                    href={menuItem.href}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{
                                      duration: 0.2,
                                      delay: idx * 0.03,
                                    }}
                                    className="group/item flex items-center justify-between p-3 rounded-xl hover:bg-white/10 transition-all duration-200 border border-transparent hover:border-white/20"
                                  >
                                    <div>
                                      <h4 className="text-white font-light text-sm mb-1 group-hover/item:text-blue-400 transition-colors">
                                        {menuItem.name}
                                      </h4>
                                      <p className="text-gray-400 text-xs group-hover/item:text-gray-300 transition-colors">
                                        {menuItem.description}
                                      </p>
                                    </div>
                                    <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover/item:text-blue-400 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-all duration-200" />
                                  </motion.a>
                                ))}
                              </div>

                              {/* Footer */}
                              <div className="pt-3 border-t border-white/10">
                                <a
                                  href={item.href}
                                  className="flex items-center justify-center gap-2 text-blue-400 hover:text-blue-300 text-sm font-light transition-all duration-200 group"
                                >
                                  View All {item.name}
                                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <a
                          href={item.href}
                          className="relative px-4 lg:px-6 py-3 text-white hover:text-blue-400 font-light text-sm transition-all duration-300 rounded-full hover:bg-white/10 group"
                        >
                          {item.name}
                          <span className="absolute bottom-1 left-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-blue-500 transition-all duration-300 transform -translate-x-1/2 group-hover:w-3/4 rounded-full"></span>
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <div className="hidden lg:flex items-center">
                <a
                  href="/contact"
                  className="bg-white text-black font-medium px-6 py-3 rounded-full transition-all duration-500 hover:bg-gray-100 hover:shadow-lg hover:shadow-white/10 hover:scale-105 text-sm"
                >
                  Get Quote
                </a>
              </div>

              {/* Mobile menu button */}
              <div className="md:hidden flex-shrink-0">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="relative p-2 text-white hover:text-blue-400 focus:outline-none transition-all duration-300 rounded-lg hover:bg-white/10"
                >
                  {isMenuOpen ? (
                    <X className="w-6 h-6" />
                  ) : (
                    <Menu className="w-6 h-6" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
              isMenuOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="px-4 sm:px-6 lg:px-8 pb-6 space-y-2 border-t border-white/10 mt-2">
              {navItems.map((item, index) => (
                <div key={item.name}>
                  {item.hasDropdown ? (
                    <div className="space-y-2">
                      <a
                        href={item.href}
                        className="flex items-center justify-between px-4 py-4 text-white hover:text-blue-400 hover:bg-white/10 font-light transition-all duration-300 rounded-xl"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.name}
                      </a>
                      <div className="ml-2 space-y-1">
                        {(item.type === "products"
                          ? productCategories
                          : servicesData
                        )
                          .slice(0, 4)
                          .map((menuItem) => (
                            <a
                              key={menuItem.name}
                              href={menuItem.href}
                              className="flex items-center justify-between px-4 py-2 text-gray-300 hover:text-blue-400 hover:bg-white/5 text-sm transition-all duration-300 rounded-lg"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              <div>
                                <div className="font-light">
                                  {menuItem.name}
                                </div>
                                <div className="text-xs text-gray-500 font-light">
                                  {menuItem.description}
                                </div>
                              </div>
                              <ArrowUpRight className="w-3 h-3 text-gray-500" />
                            </a>
                          ))}
                        <a
                          href={item.href}
                          className="block px-4 py-2 text-blue-400 hover:text-blue-300 text-sm font-light transition-colors duration-300"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          View All {item.name} →
                        </a>
                      </div>
                    </div>
                  ) : (
                    <a
                      href={item.href}
                      className="block px-4 py-4 text-white hover:text-blue-400 hover:bg-white/10 font-light transition-all duration-300 rounded-xl"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                  )}
                </div>
              ))}

              {/* Mobile CTA */}
              <div className="pt-4 px-4">
                <a
                  href="/contact"
                  className="w-full bg-white text-black font-medium py-4 px-6 rounded-full transition-all duration-300 hover:bg-gray-100 text-center block"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Get Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
