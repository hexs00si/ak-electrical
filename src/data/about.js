import { Award, Shield, Star } from "lucide-react";

export const aboutData = {
  // Hero Section
  hero: {
    title: "About AK Electricals",
    tagline: "The Trusted Name for Premium Electricals in the Tricity Region.",
  },

  // Our Story Section
  story: {
    heading: "My Commitment to You",
    paragraphs: [
      "When I first opened the doors to AK Electricals, I made a promise to our community: to provide uncompromising quality and honest service. I saw the need for a supplier that wasn't just a retailer, but a true partner to both homeowners and professionals.",
      "Our growth has been guided by this principle. We've become a trusted name because we put our customers first, offering expert advice and standing behind every single product we sell. My commitment, and that of my entire team, is to continue earning your trust with every interaction.",
    ],
    founder: {
      name: "Amit Goyal",
      title: "Founder, AK Electricals",
    },
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=700&fit=crop",
    profileImage:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face",
    badge: {
      label: "Trusted Since",
      year: "1995",
    },
  },

  // Core Values Section
  coreValues: {
    sectionTitle: "Our Guiding Principles",
    subtitle:
      "The values that drive everything we do and define who we are as a company",
    values: [
      {
        title: "Curated Excellence",
        description:
          "We go beyond merely selling electrical products. Our selection process is meticulous, prioritizing superior quality, performance, and design to guarantee you receive only the finest.",
        icon: Star,
      },
      {
        title: "Guidance You Can Trust",
        description:
          "Our team serves as your dedicated consultant, attentively listening to your needs and offering candid, expert advice. This empowers you to make informed decisions for your home or project with complete confidence.",
        icon: Shield,
      },
      {
        title: "Transparent & Fair Pricing",
        description:
          "We offer premium quality at a transparent and honest price, ensuring lasting value for your investment.",
        icon: Award,
      },
    ],
  },

  // CTA Section
  cta: {
    heading: "Ready to Start Your Project?",
    subtitle:
      "Let's discuss your electrical needs and create something extraordinary together",
    buttonText: "Contact Us",
    buttonHref: "/contact",
  },
};
