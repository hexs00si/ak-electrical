import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";

export const contactData = {
  // Hero Section
  hero: {
    title: "Contact Us",
    subtitle:
      "From a simple question to a detailed project plan, we're here to lend our expertise",
  },

  // Contact Information Cards
  contactInfo: [
    {
      icon: MapPin,
      title: "Visit Our Showroom",
      details: ["SCO - 5, Sector 82 JLPL", "Punjab 160062"],
    },
    {
      icon: Phone,
      title: "Call Us",
      details: ["9872993398", "8307308139"],
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["info@ak-electricals.com"],
    },
    {
      icon: Clock,
      title: "Opening Hours",
      details: ["Mon - Sat: 9:00 AM - 8:00 PM", "Sun: 9:00 AM - 1:30 PM"],
    },
  ],

  // Map Section
  map: {
    title: "Find Us Here",
    description: "Located in the heart of Sector 82",
    placeholderText: {
      main: "Interactive Map",
      sub: "Google Maps Integration",
    },
  },

  // Bridge Section
  bridge: {
    title: "Expert Advice, Unbeatable Value",
    description:
      "Step into our showroom to truly appreciate the quality of our products. Our on-site experts are ready to answer all your questions, from technical specifications to design advice. They are dedicated to helping you select the ideal solutions that not only meet your needs perfectly but also provide the best possible value for your budget.",
  },

  // Contact Form Section
  contactForm: {
    title: "Send Us a Message",
    subtitle: "We'll get back to you within 24 hours",
    fields: {
      name: {
        label: "Full Name",
        placeholder: "Your full name",
      },
      email: {
        label: "Email Address",
        placeholder: "your.email@example.com",
      },
      phone: {
        label: "Phone Number",
        placeholder: "+91 98xxx xxxxx",
      },
      message: {
        label: "Message",
        placeholder: "Tell us about your project or ask us a question...",
      },
    },
    submitButton: {
      text: "Send Message",
      icon: ArrowUpRight,
    },
  },

  // FAQ Section
  faq: {
    header: {
      title: "Frequently Asked Questions",
      subtitle:
        "Find answers to common questions about our products and services",
    },
    items: [
      {
        title: "What brands do you carry?",
        description:
          "We carry a wide range of premium brands, including Goldmedal, Schneider Electric, and more. Visit our showroom for the full display or contact us for specific inquiries.",
      },
      {
        title: "Can I see the products before buying?",
        description:
          "Absolutely. We highly encourage you to visit our showroom at SCO - 5, Sector 82 JLPL, Punjab to experience our products firsthand before making a decision.",
      },
      {
        title:
          "What if I need a product that isn't on display in the showroom?",
        description:
          "We have access to the full catalogues of our partner brands. If you're looking for a specific item, please speak with one of our specialists. We are happy to place a special order to meet your needs.",
      },
      {
        title: "What is the warranty policy on your products?",
        description:
          "All our products come with the standard manufacturer's warranty. As an authorized dealer for every brand we carry, we ensure your purchase is fully protected. Please contact us with your purchase details for any warranty claims.",
      },
      {
        title:
          "Do you provide installation services for the products you sell?",
        description:
          "While we specialize in supplying high-quality electrical products, we do not offer in-house installation. However, we work with a network of trusted local electricians and would be happy to provide recommendations for your project.",
      },
    ],
  },
};
