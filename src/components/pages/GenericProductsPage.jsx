"use client";
import ProductGallery from "@/components/common/ProductGallery";
import { productCategories } from "@/data/productCategories";
import { getProductImages } from "@/data/productImages";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";

const HeroCarousel = ({ images }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isHovered) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % images.length);
      }, 4000);
      return () => clearInterval(timer);
    }
  }, [images.length, isHovered]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Slides */}
      <div className="relative w-full h-full">
        {images.map((image, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{
              opacity: currentSlide === index ? 1 : 0,
            }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 cursor-pointer"
            onClick={nextSlide}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <img
              src={image.url}
              alt={image.alt}
              className="w-full h-full object-cover"
            />

            {/* Sophisticated Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/60" />

            {/* Click Indicator */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-500">
              <div className="bg-black/50 backdrop-blur-md text-white px-6 py-3 rounded-full border border-white/20">
                <span className="text-sm font-medium">Click to next image</span>
              </div>
            </div>

            {/* Content Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-12 md:p-20">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{
                  opacity: currentSlide === index ? 1 : 0,
                  y: currentSlide === index ? 0 : 30,
                }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="max-w-2xl"
              >
                <h1 className="text-4xl md:text-7xl font-light mb-6 text-white leading-tight">
                  {image.title}
                </h1>
                <div className="w-24 h-0.5 bg-white/60 mb-6" />
                <p className="text-lg md:text-xl text-white/90 font-light leading-relaxed">
                  {image.description ||
                    "Premium electrical solutions for modern spaces"}
                </p>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Minimal Progress Indicators */}
      <div className="absolute bottom-8 right-8 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-8 rounded-full transition-all duration-500 ${
              currentSlide === index
                ? "bg-white"
                : "bg-white/30 hover:bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

const CategoryCard = ({ category, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative overflow-hidden"
    >
      {/* Card Container */}
      <div className="relative bg-gradient-to-b from-gray-800/40 to-gray-900/60 backdrop-blur-sm border border-gray-700/30 rounded-3xl overflow-hidden hover:border-gray-600/50 transition-all duration-700 hover:shadow-2xl hover:shadow-black/20">
        {/* Image Section */}
        <div className="relative h-80 overflow-hidden">
          <img
            src={category.image}
            alt={category.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
          />

          {/* Subtle Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent" />

          {/* Brand Badge */}
          {category.brand && (
            <div className="absolute top-6 left-6">
              <div className="bg-white/10 backdrop-blur-md text-white px-4 py-2 rounded-full border border-white/20 text-sm font-medium">
                {category.brand}
              </div>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="p-8 space-y-4">
          <div>
            <h3 className="text-2xl font-light text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
              {category.title}
            </h3>
            <p className="text-gray-400 leading-relaxed font-light">
              {category.description}
            </p>
          </div>

          {category.link && (
            <Link
              href={category.link}
              className="inline-flex items-center gap-3 text-blue-400 hover:text-white font-light transition-all duration-300 group-hover:gap-4 mt-6"
            >
              Explore Collection
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const EducationalSection = ({ section }) => {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-12"
        >
          {/* Title */}
          <div>
            <h2 className="text-4xl md:text-5xl font-light text-white mb-6 leading-tight">
              {section.title}
            </h2>
            <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto" />
          </div>

          {/* Content Card */}
          <div className="relative">
            <div className="bg-gradient-to-b from-gray-800/30 to-gray-900/50 backdrop-blur-xl border border-gray-700/20 rounded-3xl p-12 md:p-16">
              <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-light max-w-4xl mx-auto">
                {section.content}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const CTASection = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-black to-gray-900" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          {/* Title */}
          <div>
            <h2 className="text-4xl md:text-6xl font-light text-white mb-8 leading-tight">
              Transform Your Space
            </h2>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
              Get expert consultation and professional installation for all your
              electrical needs. Our team delivers excellence in every project.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
            <Link
              href="/contact"
              className="group relative bg-white text-black font-medium py-6 px-12 rounded-full transition-all duration-500 hover:bg-gray-100 hover:shadow-2xl hover:shadow-white/10 hover:scale-105 flex items-center gap-4"
            >
              <span>Get Free Consultation</span>
              <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>

            <Link
              href="tel:+15551234567"
              className="border border-gray-600 hover:border-white text-gray-300 hover:text-white font-medium py-6 px-12 rounded-full transition-all duration-500 hover:bg-white/5 hover:shadow-lg"
            >
              Call Us: +91 98729 93398
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const GenericProductsPage = ({ categoryKey }) => {
  const category = productCategories[categoryKey];

  if (!category) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Category not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Full Screen Hero Carousel */}
      <HeroCarousel images={category.heroImages} />

      {/* Categories Section */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-light text-white mb-6 leading-tight">
                Our Collections
              </h2>
              <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mb-8" />
              <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
                Discover our carefully curated selection of premium electrical
                solutions
              </p>
            </motion.div>
          </div>

          {/* Category Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {category.categories.map((cat, index) => (
              <CategoryCard key={cat.id} category={cat} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Product Gallery Section */}
      <ProductGallery
        images={getProductImages(categoryKey)}
        title={`${category.title} Gallery`}
      />

      {/* Educational Section */}
      <EducationalSection section={category.educationalSection} />

      {/* CTA Section */}
      <CTASection />
    </div>
  );
};

export default GenericProductsPage;
