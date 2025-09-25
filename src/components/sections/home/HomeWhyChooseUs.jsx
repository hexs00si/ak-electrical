"use client";
import { Award, CheckCircle, Heart, Shield, Users } from "lucide-react";
import { motion } from "motion/react";

const HomeWhyChooseUs = () => {
  const advantages = [
    {
      icon: Award,
      title: "Premium Brand Selection",
      description:
        "Access an extensive, handpicked collection of products from leading national and international brands.",
    },
    {
      icon: Shield,
      title: "Guaranteed Authenticity",
      description:
        "Shop with confidence knowing every product we sell is 100% genuine and sourced directly from manufacturers.",
    },
    {
      icon: Users,
      title: "Personalized Consultation",
      description:
        "Our experienced specialists are here to provide tailored recommendations to match your project's needs and budget.",
    },
    {
      icon: Heart,
      title: "Dedicated After-Sales Support",
      description:
        "Our commitment continues after your purchase with reliable support and hassle-free warranty assistance.",
    },
    {
      icon: CheckCircle,
      title: "Quality You Can Trust",
      description:
        "Every item in our inventory is vetted for durability, safety, and performance to ensure lasting value.",
    },
  ];

  return (
    <section className="py-32 bg-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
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
              Why Choose Us?
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-white mb-6 leading-tight">
            The AK Electricals Advantage
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mb-8" />
          <p className="text-xl text-gray-400 font-light max-w-4xl mx-auto leading-relaxed">
            Discover the difference that comes with exceptional service, premium
            products, and a commitment to your complete satisfaction
          </p>
        </motion.div>

        {/* Advantages Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* First card spans 2 columns on lg screens for featured placement */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-2 group relative overflow-hidden rounded-3xl bg-gradient-to-b from-gray-800/40 to-gray-900/60 backdrop-blur-xl border border-gray-700/20 hover:border-gray-600/40 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2"
          >
            <div className="p-8 space-y-6">
              <div className="flex items-start gap-6">
                <div className="relative flex-shrink-0">
                  <div className="absolute inset-0 bg-blue-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500" />
                  <div className="relative w-16 h-16 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-2xl flex items-center justify-center border border-blue-500/30 group-hover:border-blue-400/50 transition-all duration-500">
                    <Award className="w-8 h-8 text-blue-400 group-hover:text-blue-300 transition-colors duration-300" />
                  </div>
                </div>

                <div className="flex-1 space-y-4">
                  <h3 className="text-2xl font-light text-white group-hover:text-blue-300 transition-colors duration-300">
                    {advantages[0].title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed font-light group-hover:text-white transition-colors duration-300 text-lg">
                    {advantages[0].description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4">
                <div className="w-full h-px bg-gradient-to-r from-blue-500/50 to-transparent" />
                <div className="w-2 h-2 bg-blue-400 rounded-full opacity-60" />
              </div>
            </div>
          </motion.div>

          {/* Regular cards */}
          {advantages.slice(1).map((advantage, index) => {
            const IconComponent = advantage.icon;
            return (
              <motion.div
                key={advantage.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: (index + 2) * 0.1 }}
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
                      {advantage.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed font-light group-hover:text-white transition-colors duration-300">
                      {advantage.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 pt-4">
                    <div className="w-full h-px bg-gradient-to-r from-blue-500/50 to-transparent" />
                    <div className="w-2 h-2 bg-blue-400 rounded-full opacity-60" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HomeWhyChooseUs;
