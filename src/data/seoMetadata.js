// SEO Metadata Configuration for AK Electricals
export const seoMetadata = {
  // Global site configuration
  site: {
    name: "AK Electricals",
    description: "Premium electrical solutions in Mohali, Punjab. Trusted supplier of switches, lighting, appliances, wires & cables for homes and businesses in Tricity region.",
    url: "https://ak-electricals.com",
    logo: "/assets/logo.png",
    founder: "Amit Goyal",
    phone: "+91-98729-93398",
    email: "info@ak-electricals.com",
    address: {
      street: "SCO-5, Sector 82, JLPL Industrial Area",
      city: "Mohali",
      state: "Punjab",
      postalCode: "160062",
      country: "India"
    },
    socialMedia: {
      facebook: "https://facebook.com/akelectricals",
      instagram: "https://instagram.com/akelectricals",
      linkedin: "https://linkedin.com/company/akelectricals"
    },
    businessHours: [
      { days: "Monday-Saturday", hours: "9:00 AM - 8:00 PM" },
      { days: "Sunday", hours: "9:00 AM - 1:30 PM" }
    ]
  },

  // Homepage metadata
  homepage: {
    title: "AK Electricals Mohali - Premium Electrical Solutions | Switches, Lights, Appliances Tricity",
    description: "Leading electrical dealer in Mohali, Punjab. Premium switches, LED lighting, ceiling fans, wires & cables for homes & businesses. Serving Chandigarh, Mohali, Panchkula. Visit our Sector 82 showroom.",
    keywords: [
      "electrical shop mohali",
      "electrical store mohali",
      "electrical supplies tricity",
      "ak electricals mohali",
      "electrical dealer punjab",
      "switches sockets mohali",
      "LED lights mohali",
      "ceiling fans chandigarh",
      "electrical accessories tricity",
      "premium electrical fittings mohali"
    ],
    openGraph: {
      title: "AK Electricals - Premium Electrical Solutions in Mohali",
      description: "Trusted electrical supplier in Tricity region. Quality switches, lighting, appliances & expert guidance for 20+ years.",
      images: ["/assets/hero/1.png"]
    }
  },

  // Product category pages metadata
  products: {
    appliances: {
      title: "Ceiling Fans & Water Heaters Mohali | AK Electricals - Premium Home Appliances Tricity",
      description: "Buy premium ceiling fans, exhaust fans & water heaters in Mohali. Energy-efficient appliances with BEE ratings. Expert installation in Chandigarh, Mohali, Panchkula.",
      keywords: [
        "ceiling fans mohali",
        "water heater mohali",
        "exhaust fans chandigarh",
        "home appliances tricity",
        "energy efficient fans punjab",
        "instant water heaters mohali",
        "atomberg fans dealer",
        "BEE star rated appliances"
      ]
    },
    lighting: {
      title: "LED Lights & Lighting Fixtures Mohali | AK Electricals - Modern Lighting Solutions Tricity",
      description: "Premium LED lights, chandeliers, pendant lights & ceiling fixtures in Mohali. Modern lighting solutions for homes & offices. Designer lighting dealer in Tricity region.",
      keywords: [
        "LED lights mohali",
        "lighting fixtures tricity",
        "chandeliers mohali",
        "pendant lights chandigarh",
        "ceiling lights punjab",
        "track lighting mohali",
        "decorative lighting tricity",
        "energy efficient lighting"
      ]
    },
    "decorative-lighting": {
      title: "Designer Decorative Lighting Mohali | AK Electricals - Artistic Lighting Fixtures Tricity",
      description: "Explore premium decorative lighting in Mohali. Designer chandeliers, artistic pendants & accent lighting. Transform spaces with luxury lighting fixtures in Tricity.",
      keywords: [
        "decorative lighting mohali",
        "designer lighting tricity",
        "luxury chandeliers punjab",
        "artistic lighting fixtures",
        "accent lighting mohali",
        "decorative wall sconces",
        "premium lighting dealer"
      ]
    },
    switches: {
      title: "Modular Switches & Smart Controls Mohali | AK Electricals - Premium Switch Solutions Tricity",
      description: "Premium modular switches, smart WiFi controls & power sockets in Mohali. Goldmedal switches dealer. Modern electrical accessories for Tricity homes & offices.",
      keywords: [
        "modular switches mohali",
        "smart switches punjab",
        "goldmedal switches dealer",
        "power sockets mohali",
        "USB charging sockets",
        "dimmer controls chandigarh",
        "electrical accessories tricity",
        "premium switches mohali"
      ]
    },
    wires: {
      title: "Electrical Wires & Cables Mohali | AK Electricals - Certified Wiring Solutions Tricity",
      description: "ISI certified electrical wires, house wiring cables & industrial cables in Mohali. Safe, reliable wiring solutions for homes & businesses in Tricity region.",
      keywords: [
        "electrical wires mohali",
        "house wiring cables punjab",
        "ISI certified cables",
        "armoured cables tricity",
        "solar cables mohali",
        "flexible cables chandigarh",
        "electrical wiring supplies",
        "certified cable dealer"
      ]
    }
  },

  // About page metadata
  about: {
    title: "About AK Electricals Mohali | 20+ Years Electrical Excellence | Founder Amit Goyal",
    description: "Founded by Amit Goyal, AK Electricals has been serving Tricity for 20+ years. Premium electrical solutions with uncompromising quality & customer service in Mohali, Punjab.",
    keywords: [
      "ak electricals history",
      "amit goyal ak electricals",
      "electrical business mohali",
      "trusted electrical dealer",
      "electrical expertise tricity",
      "mohali electrical company",
      "electrical solutions punjab"
    ]
  },

  // Contact page metadata
  contact: {
    title: "Contact AK Electricals Mohali | Visit Our Sector 82 Showroom | Call +91-98729-93398",
    description: "Visit AK Electricals showroom in Sector 82, Mohali. Expert electrical consultation & premium products. Call +91-98729-93398. Serving Chandigarh, Mohali, Panchkula.",
    keywords: [
      "ak electricals contact",
      "electrical shop sector 82 mohali",
      "electrical dealer near me",
      "electrical showroom mohali",
      "electrical consultation tricity",
      "electrical expert mohali",
      "electrical supplier contact"
    ]
  }
};

// Structured Data (JSON-LD) configurations
export const structuredData = {
  // Local Business Schema
  localBusiness: {
    "@context": "https://schema.org",
    "@type": "ElectronicsStore",
    "name": "AK Electricals",
    "alternateName": "A.K Electricals",
    "description": "Premium electrical solutions provider in Mohali, Punjab, serving the Tricity region with quality switches, lighting, appliances, and electrical accessories.",
    "url": "https://ak-electricals.com",
    "telephone": "+91-98729-93398",
    "email": "info@ak-electricals.com",
    "founder": {
      "@type": "Person",
      "name": "Amit Goyal"
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "SCO-5, Sector 82, JLPL Industrial Area",
      "addressLocality": "Mohali",
      "addressRegion": "Punjab",
      "postalCode": "160062",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "30.661303500000002",
      "longitude": "76.7347425"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:00",
        "closes": "20:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Sunday",
        "opens": "09:00",
        "closes": "13:30"
      }
    ],
    "priceRange": "₹₹",
    "paymentAccepted": ["Cash", "Credit Card", "Debit Card", "UPI"],
    "currenciesAccepted": "INR",
    "areaServed": [
      {
        "@type": "City",
        "name": "Mohali",
        "containedInPlace": "Punjab, India"
      },
      {
        "@type": "City",
        "name": "Chandigarh",
        "containedInPlace": "India"
      },
      {
        "@type": "City",
        "name": "Panchkula",
        "containedInPlace": "Haryana, India"
      }
    ],
    "serviceType": [
      "Electrical Supplies",
      "Electrical Consultation",
      "Product Installation",
      "Electrical Accessories"
    ]
  },

  // Organization Schema
  organization: {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "AK Electricals",
    "url": "https://ak-electricals.com",
    "logo": "https://ak-electricals.com/assets/logo.png",
    "founder": {
      "@type": "Person",
      "name": "Amit Goyal"
    },
    "foundingDate": "2000",
    "description": "Leading electrical solutions provider in Tricity region",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-98729-93398",
      "contactType": "customer service",
      "availableLanguage": ["Hindi", "English", "Punjabi"]
    }
  },

  // Product categories schema
  productCategories: {
    appliances: {
      "@context": "https://schema.org",
      "@type": "ProductGroup",
      "name": "Home Appliances",
      "description": "Ceiling fans, water heaters, and energy-efficient home appliances",
      "category": "Home Appliances",
      "brand": {
        "@type": "Organization",
        "name": "AK Electricals"
      }
    },
    lighting: {
      "@context": "https://schema.org",
      "@type": "ProductGroup",
      "name": "Lighting Solutions",
      "description": "LED lights, chandeliers, pendant lights and modern lighting fixtures",
      "category": "Lighting",
      "brand": {
        "@type": "Organization",
        "name": "AK Electricals"
      }
    },
    switches: {
      "@context": "https://schema.org",
      "@type": "ProductGroup",
      "name": "Switches & Controls",
      "description": "Modular switches, smart controls, and electrical accessories",
      "category": "Electrical Components",
      "brand": {
        "@type": "Organization",
        "name": "AK Electricals"
      }
    },
    wires: {
      "@context": "https://schema.org",
      "@type": "ProductGroup",
      "name": "Wires & Cables",
      "description": "Electrical wires, house wiring cables, and certified electrical cables",
      "category": "Electrical Components",
      "brand": {
        "@type": "Organization",
        "name": "AK Electricals"
      }
    }
  }
};