"use client";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

const HomeServices = () => {
  const services = [
    {
      id: 1,
      title: "Residential Wiring",
      description:
        "Complete electrical installations and upgrades for modern homes with smart integration capabilities.",
      image:
        "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800&h=600&fit=crop",
      features: ["Smart Home Ready", "Code Compliant", "Energy Efficient"],
      gridClass: "col-span-2 row-span-1",
    },
    {
      id: 2,
      title: "Commercial Solutions",
      description:
        "Professional electrical systems designed for business efficiency and reliability.",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
      features: ["Industrial Grade", "24/7 Support", "Scalable"],
      gridClass: "col-span-1 row-span-1",
    },
    {
      id: 3,
      title: "Smart Automation",
      description:
        "Intelligent home systems that learn and adapt to your lifestyle for ultimate convenience.",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
      features: ["Voice Control", "App Integration", "Energy Savings"],
      gridClass: "col-span-1 row-span-2",
    },
    {
      id: 4,
      title: "Emergency Services",
      description:
        "Round-the-clock electrical emergency response for critical situations and urgent repairs.",
      image:
        "https://images.unsplash.com/photo-1621905252472-91b1a8c11bfc?w=800&h=600&fit=crop",
      features: ["24/7 Available", "Rapid Response", "Safety First"],
      gridClass: "col-span-2 row-span-1",
    },
    {
      id: 5,
      title: "Lighting Design",
      description:
        "Premium lighting solutions that enhance ambiance while maximizing energy efficiency.",
      image:
        "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=800&h=600&fit=crop",
      features: ["Custom Design", "LED Technology", "Smart Controls"],
      gridClass: "col-span-1 row-span-1",
    },
    {
      id: 6,
      title: "Maintenance Plans",
      description:
        "Proactive electrical maintenance to prevent issues and extend system lifespan.",
      image:
        "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&h=600&fit=crop",
      features: ["Preventive Care", "Priority Service", "Cost Savings"],
      gridClass: "col-span-1 row-span-1",
    },
  ];

  const ServiceCard = ({ service, index }) => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: index * 0.1 }}
        className={`${service.gridClass} group relative overflow-hidden rounded-3xl cursor-pointer hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-700 hover:-translate-y-2`}
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-gray-900/20 group-hover:from-gray-900/90 transition-all duration-500" />
        </div>

        {/* Content */}
        <div className="relative z-10 p-8 h-full flex flex-col justify-between">
          {/* Top Section */}
          <div className="flex justify-between items-start">
            <div className="space-y-3">
              <h3 className="text-2xl md:text-3xl font-light text-white group-hover:text-blue-300 transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-gray-300 leading-relaxed font-light group-hover:text-white transition-colors duration-300 max-w-md">
                {service.description}
              </p>
            </div>

            <ArrowUpRight className="w-6 h-6 text-white/70 group-hover:text-blue-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 flex-shrink-0" />
          </div>

          {/* Bottom Section */}
          <div className="space-y-4 transform group-hover:translate-y-[-10px] transition-transform duration-500">
            <div className="flex flex-wrap gap-2">
              {service.features.map((feature, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 text-sm bg-white/10 text-white/80 rounded-full border border-white/20 backdrop-blur-sm group-hover:bg-blue-500/20 group-hover:border-blue-400/40 group-hover:text-blue-200 transition-all duration-300"
                >
                  {feature}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4 pt-2">
              <div className="w-full h-px bg-gradient-to-r from-blue-500/50 to-transparent" />
              <span className="text-blue-400 text-sm font-medium whitespace-nowrap">
                Professional Service
              </span>
            </div>
          </div>
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-600/0 via-blue-500/0 to-blue-400/0 group-hover:from-blue-600/10 group-hover:via-blue-500/5 group-hover:to-blue-400/5 transition-all duration-500 pointer-events-none" />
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
            Professional Services
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mb-8" />
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light">
            Comprehensive electrical solutions delivered by certified
            professionals with uncompromising quality standards
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16 min-h-[800px]">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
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
              Schedule Consultation
            </button>
            <button className="border border-gray-600 hover:border-white text-gray-300 hover:text-white font-medium py-4 px-12 rounded-full transition-all duration-500 hover:bg-white/5">
              Emergency Service
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HomeServices;
