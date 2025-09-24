export const homeSectionsData = {
  // Hero Carousel Data
  heroCarousel: {
    slides: [
      {
        id: "power",
        title: "Power Solutions",
        desc: "Premium electrical installations for modern spaces",
        img: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=1900&h=1080&fit=crop",
      },
      {
        id: "lighting",
        title: "Smart Lighting",
        desc: "Intelligent lighting systems that adapt to your lifestyle",
        img: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=1900&h=1080&fit=crop",
      },
      {
        id: "automation",
        title: "Home Automation",
        desc: "Complete smart home solutions for ultimate convenience",
        img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1900&h=1080&fit=crop",
      },
      {
        id: "commercial",
        title: "Commercial Systems",
        desc: "Professional electrical solutions for businesses",
        img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1900&h=1080&fit=crop",
      },
    ],
  },

  // About Us Section Data
  aboutUs: {
    header: {
      title: "Excellence in Every Connection",
      subtitle: "Powering homes and businesses with precision and care",
    },
    story: {
      title: "Our Story",
      paragraphs: [
        "For over two decades, AK Electricals has been at the forefront of electrical innovation. What started as a vision to bring premium electrical solutions to every space has grown into a trusted name synonymous with quality and reliability.",
        "Today, we continue to push boundaries, embracing smart technologies and sustainable solutions while maintaining the personal touch that sets us apart.",
      ],
    },
    founderInfo: {
      name: "Amit Goyal",
      title: "Founder & CEO",
    },
    coreValues: [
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
    ],
  },

  // Products Section Data
  products: {
    header: {
      title: "Premium Products",
      subtitle:
        "Discover our curated collection of premium electrical products from trusted brands",
    },
    products: [
      {
        id: 1,
        title: "Appliances",
        description: "Premium electrical appliances",
        image:
          "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600&h=400&fit=crop",
        comingSoon: false,
        href: "/products/appliances",
      },
      {
        id: 2,
        title: "Decorative Lighting",
        description: "Designer lighting solutions",
        image:
          "https://images.unsplash.com/photo-1558002038-1055c1eb5cd1?w=600&h=400&fit=crop",
        comingSoon: false,
        href: "/products/decorative-lighting",
      },
      {
        id: 3,
        title: "Lighting",
        description: "Complete lighting systems",
        image:
          "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=600&h=400&fit=crop",
        comingSoon: false,
        href: "/products/lighting",
      },
      {
        id: 4,
        title: "Switches",
        description: "Premium switch solutions",
        image:
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
        comingSoon: false,
        href: "/products/switches",
      },
      {
        id: 5,
        title: "Wires And Cables",
        description: "Professional grade wiring",
        image:
          "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&h=400&fit=crop",
        comingSoon: false,
        href: "/products/wires",
      },
    ],
    cta: {
      primary: {
        text: "Browse All Products",
        action: "browse",
      },
      secondary: {
        text: "Download Catalog",
        action: "download",
      },
    },
  },

  // Contact Section Data
  contact: {
    header: {
      title: "Get In Touch",
      subtitle:
        "Ready to transform your electrical experience? Let's discuss your project and create something extraordinary together",
    },
    contactInfo: [
      {
        icon: "Phone",
        title: "Call Us",
        subtitle: "7AM to 8PM Available",
        value: "+91 9872993398",
        href: "tel:+15551234567",
      },
      {
        icon: "Mail",
        title: "Email Us",
        subtitle: "Quick Response Guaranteed",
        value: "info@akelectrical.com",
        href: "mailto:info@akelectrical.com",
      },
      {
        icon: "MapPin",
        title: "Visit Us",
        subtitle: "Service Coverage Area",
        value: "Greater Metro Area",
      },
      {
        icon: "Clock",
        title: "Work Hours",
        subtitle: "Monday - Saturday",
        value: "7:00 AM - 8:00 PM",
      },
    ],
  },

  // Testimonials Section Data
  testimonials: {
    header: {
      title: "What Our Customers Say",
      subtitle:
        "Trusted by homeowners and businesses for quality electrical solutions",
    },
    items: [
      {
        name: "Sarah Johnson",
        position: "Homeowner",
        image:
          "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face",
        content:
          "AK Electricals transformed our home with their smart lighting solutions. The team was professional, efficient, and the results exceeded our expectations.",
        rating: 5,
      },
      {
        name: "Michael Chen",
        position: "Business Owner",
        image:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
        content:
          "Outstanding commercial electrical work. They completed our office renovation on time and within budget. Highly recommend their services.",
        rating: 5,
      },
      {
        name: "Emma Davis",
        position: "Interior Designer",
        image:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
        content:
          "Working with AK Electricals on multiple projects has been a pleasure. Their attention to detail and quality craftsmanship is unmatched.",
        rating: 5,
      },
      {
        name: "David Wilson",
        position: "Property Manager",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
        content:
          "Reliable, professional, and always available for emergencies. AK Electricals is our go-to electrical contractor for all properties.",
        rating: 5,
      },
      {
        name: "Lisa Thompson",
        position: "Homeowner",
        image:
          "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=80&h=80&fit=crop&crop=face",
        content:
          "The smart home automation they installed has completely changed how we live. Excellent service from start to finish.",
        rating: 5,
      },
    ],
  },

  // FAQ Section Data
  faq: {
    header: {
      title: "Frequently Asked Questions",
      subtitle: "Get answers to common questions about our electrical services",
    },
    items: [
      {
        title: "What electrical services do you offer?",
        description:
          "We provide comprehensive electrical services including residential wiring, commercial installations, smart home automation, lighting design, electrical repairs, and emergency services. Our certified electricians handle everything from simple outlet installations to complex industrial electrical systems.",
      },
      {
        title: "Are your electricians licensed and insured?",
        description:
          "Yes, all our electricians are fully licensed, bonded, and insured. We maintain current certifications and stay updated with the latest electrical codes and safety standards. Our work comes with comprehensive warranty coverage for your peace of mind.",
      },
      {
        title: "Do you provide emergency electrical services?",
        description:
          "Absolutely. We offer 24/7 emergency electrical services for urgent situations like power outages, electrical fires, or dangerous electrical issues. Our emergency response team is available around the clock to ensure your safety and restore your electrical systems quickly.",
      },
      {
        title: "How do you determine pricing for electrical work?",
        description:
          "Our pricing is transparent and competitive. We provide detailed estimates based on the scope of work, materials needed, labor requirements, and project complexity. We offer free consultations and written quotes with no hidden fees, so you know exactly what to expect.",
      },
      {
        title: "What smart home solutions do you install?",
        description:
          "We specialize in smart home automation including smart switches, dimmers, thermostats, security systems, lighting control, and whole-home automation systems. We work with leading brands to create integrated solutions that enhance your comfort and energy efficiency.",
      },
      {
        title: "How long does typical electrical work take?",
        description:
          "Project timelines vary depending on complexity. Simple repairs or installations may take a few hours, while complete rewiring or smart home installations can take several days. We provide realistic timelines during consultation and keep you informed throughout the project.",
      },
    ],
  },
};

// Legacy support - keeping existing heroCarousel export
export const heroCarouselData = homeSectionsData.heroCarousel.slides;
