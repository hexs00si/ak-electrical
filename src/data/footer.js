import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";

export const footerData = {
  // Company Information
  company: {
    name: "AK Electrical",
    description:
      "Professional electrical services with uncompromising quality standards. Transforming spaces through innovative electrical solutions.",
  },

  // Quick Links Navigation
  quickLinks: [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Contact", href: "/contact" },
  ],

  // Products Links
  products: [
    { name: "Appliances", href: "/products/appliances" },
    { name: "Decorative Lighting", href: "/products/decorative-lighting" },
    { name: "Lighting", href: "/products/lighting" },
    { name: "Switches", href: "/products/switches" },
    { name: "Wires And Cables", href: "/products/wires" },
  ],

  // Contact Information
  contact: [
    { icon: Phone, text: "+91 9872993398", href: "tel:+919872993398" },
    {
      icon: Mail,
      text: "info@akelectrical.com",
      href: "mailto:info@akelectrical.com",
    },
    { icon: MapPin, text: "Greater Metro Area", href: "#" },
  ],

  // Social Media Links
  socialMedia: [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ],

  // Newsletter Section
  newsletter: {
    title: "Stay Updated",
    description:
      "Subscribe to our newsletter for the latest electrical tips, industry insights, and exclusive offers",
    placeholder: "Enter your email address",
    buttonText: "Subscribe",
  },

  // CTA Button
  cta: {
    text: "24/7 Emergency Service",
  },

  // Footer Bottom
  bottom: {
    copyright: "© 2025 AK Electrical. All rights reserved.",
    legalLinks: [
      { title: "Privacy Policy", href: "#" },
      { title: "Terms of Service", href: "#" },
      { title: "Cookie Policy", href: "#" },
    ],
  },

  // Section Headers
  headers: {
    socialMedia: "Follow Us",
    quickLinks: "Quick Links",
    products: "Our Products",
    contact: "Get In Touch",
  },
};
