"use client";
import { motion } from "motion/react";

const HomeAboutUs = () => {
  return (
    <section className="py-32 bg-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-light text-white mb-6 leading-tight">
            Excellence in Every Connection
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mb-8" />
          <p className="text-xl md:text-2xl text-blue-400 font-light">
            Powering homes and businesses with precision and care
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop"
                alt="Amit Goyal, Founder"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl md:text-4xl font-light text-white mb-6 leading-tight">
                Our Story
              </h3>
              <p className="text-xl text-gray-300 leading-relaxed font-light mb-6">
                For over two decades, AK Electricals has been at the forefront
                of electrical innovation. What started as a vision to bring
                premium electrical solutions to every space has grown into a
                trusted name synonymous with quality and reliability.
              </p>
              <p className="text-xl text-gray-300 leading-relaxed font-light">
                Today, we continue to push boundaries, embracing smart
                technologies and sustainable solutions while maintaining the
                personal touch that sets us apart.
              </p>
            </div>

            <div className="pt-4">
              <p className="text-blue-400 font-medium text-lg">
                — Amit Goyal, Founder & CEO
              </p>
            </div>
          </motion.div>
        </div>

        {/* Values Section */}
        <div className="mt-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h3 className="text-3xl md:text-4xl font-light text-white mb-8">
              Our Core Values
            </h3>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Excellence",
                description:
                  "Uncompromising commitment to quality in every project we undertake.",
                icon: "⚡",
              },
              {
                title: "Innovation",
                description:
                  "Embracing cutting-edge technology to deliver future-ready solutions.",
                icon: "💡",
              },
              {
                title: "Trust",
                description:
                  "Building lasting relationships through transparency and reliability.",
                icon: "🤝",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="bg-gradient-to-b from-gray-800/30 to-gray-900/50 backdrop-blur-xl border border-gray-700/20 rounded-3xl p-8 hover:border-gray-600/40 transition-all duration-500">
                  <div className="text-4xl mb-6">{value.icon}</div>
                  <h4 className="text-xl font-light text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">
                    {value.title}
                  </h4>
                  <p className="text-gray-400 leading-relaxed font-light">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeAboutUs;
