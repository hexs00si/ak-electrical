"use client";
import { Building2, Home, Palette, Users } from "lucide-react";
import { motion } from "motion/react";

const HomeWhoWeServe = () => {
  const clientTypes = [
    {
      icon: Home,
      title: "Homeowners",
      description:
        "Premium electrical solutions for residential spaces, from smart home automation to energy-efficient lighting systems.",
    },
    {
      icon: Palette,
      title: "Interior Designers",
      description:
        "Curated electrical products that complement your design vision, with expert consultation on aesthetics and functionality.",
    },
    {
      icon: Building2,
      title: "Contractors",
      description:
        "Reliable supply partnerships with competitive pricing, bulk ordering, and technical support for your projects.",
    },
    {
      icon: Users,
      title: "Property Developers",
      description:
        "End-to-end electrical solutions for large-scale developments, with project management and timely delivery.",
    },
  ];

  return (
    <section className="py-3 relative overflow-hidden">
      {/* Grid Background */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-blue-500/3 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-purple-500/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="mb-4">
            <span className="text-blue-400 font-light text-lg tracking-wider uppercase">
              Who We Serve
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-white mb-6 leading-tight">
            Tailored Solutions for Every Need
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mb-8" />
          <p className="text-xl text-gray-400 font-light max-w-3xl mx-auto leading-relaxed">
            From individual homeowners to large-scale developers, we provide
            specialized electrical solutions that meet the unique requirements
            of each client
          </p>
        </motion.div>

        {/* Client Types Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {clientTypes.map((client, index) => {
            const IconComponent = client.icon;
            return (
              <motion.div
                key={client.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-3xl bg-gradient-to-b from-gray-800/40 to-gray-900/60 backdrop-blur-xl border border-gray-700/20 hover:border-gray-600/40 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2"
              >
                <div className="p-8 text-center space-y-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-blue-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500" />
                    <div className="relative w-16 h-16 mx-auto bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-2xl flex items-center justify-center border border-blue-500/30 group-hover:border-blue-400/50 transition-all duration-500">
                      <IconComponent className="w-8 h-8 text-blue-400 group-hover:text-blue-300 transition-colors duration-300" />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xl font-light text-white group-hover:text-blue-300 transition-colors duration-300">
                      {client.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed font-light group-hover:text-white transition-colors duration-300 text-sm">
                      {client.description}
                    </p>
                  </div>

                  {/* Bottom accent */}
                  <div className="flex items-center gap-4 pt-4">
                    <div className="w-full h-px bg-gradient-to-r from-blue-500/50 to-transparent" />
                    <div className="w-2 h-2 bg-blue-400 rounded-full opacity-60" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-20"
        >
          <p className="text-gray-400 font-light mb-8 max-w-2xl mx-auto">
            Ready to discuss your specific requirements? Our team is here to
            provide personalized solutions that exceed your expectations.
          </p>
          <div className="inline-flex items-center gap-6">
            <button className="bg-white text-black font-medium py-4 px-12 rounded-full transition-all duration-500 hover:bg-gray-100 hover:shadow-2xl hover:shadow-white/10 hover:scale-105">
              Get Started
            </button>
            <button className="border border-gray-600 hover:border-white text-gray-300 hover:text-white font-medium py-4 px-12 rounded-full transition-all duration-500 hover:bg-white/5">
              Learn More
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HomeWhoWeServe;
