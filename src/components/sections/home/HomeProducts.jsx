"use client";
import { ArrowUpRight, Clock } from "lucide-react";
import { motion } from "motion/react";

const HomeProducts = () => {
  const products = [
    {
      id: 1,
      title: "Smart Switches",
      description:
        "Premium smart switches with app control and voice integration for modern homes.",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
      comingSoon: false,
    },
    {
      id: 2,
      title: "LED Lighting",
      description:
        "Energy-efficient LED solutions with customizable brightness and color temperature.",
      image:
        "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=600&h=400&fit=crop",
      comingSoon: false,
    },
    {
      id: 3,
      title: "Home Automation",
      description:
        "Complete home automation systems for ultimate convenience and control.",
      image:
        "https://images.unsplash.com/photo-1558002403-489f4c97b50b?w=600&h=400&fit=crop",
      comingSoon: true,
    },
    {
      id: 4,
      title: "Security Systems",
      description:
        "Advanced electrical security solutions with smart monitoring capabilities.",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop",
      comingSoon: false,
    },
    {
      id: 5,
      title: "Solar Solutions",
      description:
        "Sustainable solar power systems for residential and commercial applications.",
      image:
        "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&h=400&fit=crop",
      comingSoon: true,
    },
  ];

  const ProductCard = ({ product, index, isLarge = false }) => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: index * 0.1 }}
        className={`
          group relative overflow-hidden rounded-3xl cursor-pointer
          ${isLarge ? "h-[600px]" : "h-[400px]"}
          hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-700 hover:-translate-y-2
        `}
      >
        <div className="absolute inset-0">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-gray-900/20 group-hover:from-gray-900/90 transition-all duration-500" />
        </div>

        {product.comingSoon && (
          <div className="absolute top-6 right-6 bg-orange-500/90 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2 backdrop-blur-sm">
            <Clock className="w-4 h-4" />
            Coming Soon
          </div>
        )}

        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <div className="absolute top-6 left-6">
            <ArrowUpRight className="w-6 h-6 text-white/70 group-hover:text-blue-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
          </div>

          <div className="space-y-3 transform group-hover:translate-y-[-10px] transition-transform duration-500">
            <h3
              className={`font-light text-white mb-2 group-hover:text-blue-300 transition-colors duration-300 ${
                isLarge ? "text-3xl" : "text-2xl"
              }`}
            >
              {product.title}
            </h3>
            <p
              className={`text-gray-300 leading-relaxed group-hover:text-white transition-colors duration-300 font-light ${
                isLarge ? "text-lg" : "text-base"
              }`}
            >
              {product.description}
            </p>
            <div className="flex items-center gap-4 pt-2">
              <div className="w-full h-px bg-gradient-to-r from-blue-500/50 to-transparent" />
              <span className="text-blue-400 text-sm font-medium whitespace-nowrap">
                Premium Quality
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <section className="py-32 bg-gray-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-light text-white mb-6 leading-tight">
            Premium Products
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mb-8" />
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light">
            Discover our curated collection of premium electrical products from
            trusted brands
          </p>
        </motion.div>

        {/* Products Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
          {/* Large Featured Card */}
          <div className="lg:col-span-1 lg:row-span-2">
            <ProductCard product={products[0]} index={0} isLarge={true} />
          </div>

          {/* Regular Cards */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8 content-start">
            {products.slice(1).map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index + 1}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-6">
            <button className="bg-white text-black font-medium py-4 px-12 rounded-full transition-all duration-500 hover:bg-gray-100 hover:shadow-2xl hover:shadow-white/10 hover:scale-105">
              Browse All Products
            </button>
            <button className="border border-gray-600 hover:border-white text-gray-300 hover:text-white font-medium py-4 px-12 rounded-full transition-all duration-500 hover:bg-white/5">
              Download Catalog
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HomeProducts;
