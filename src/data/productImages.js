export const productImages = {
  appliances: {
    fans: [
      {
        id: 1,
        src: "/assets/fans/1.png",
        alt: "Modern Ceiling Fan - Design 1",
        title: "Premium Ceiling Fan",
        category: "fans",
      },
      {
        id: 2,
        src: "/assets/fans/2.png",
        alt: "Modern Ceiling Fan - Design 2",
        title: "Designer Ceiling Fan",
        category: "fans",
      },
      {
        id: 3,
        src: "/assets/fans/3.png",
        alt: "Modern Ceiling Fan - Design 3",
        title: "Elegant Ceiling Fan",
        category: "fans",
      },
    ],
  },
  lighting: [
    {
      id: 1,
      src: "/assets/lights/1.png",
      alt: "Premium LED Light - Design 1",
      title: "Modern LED Panel",
      category: "lighting",
    },
    {
      id: 2,
      src: "/assets/lights/2.png",
      alt: "Premium LED Light - Design 2",
      title: "Recessed LED Light",
      category: "lighting",
    },
    {
      id: 3,
      src: "/assets/lights/3.png",
      alt: "Premium LED Light - Design 3",
      title: "Surface Mount LED",
      category: "lighting",
    },
    {
      id: 4,
      src: "/assets/lights/4.png",
      alt: "Premium LED Light - Design 4",
      title: "Track LED Light",
      category: "lighting",
    },
  ],
  switches: {
    standard: [
      {
        id: 1,
        src: "/assets/switches/1.png",
        alt: "Premium Switch - Standard Design 1",
        title: "Classic Toggle Switch",
        category: "switches",
      },
      {
        id: 2,
        src: "/assets/switches/2.png",
        alt: "Premium Switch - Standard Design 2",
        title: "Modern Rocker Switch",
        category: "switches",
      },
      {
        id: 3,
        src: "/assets/switches/3.png",
        alt: "Premium Switch - Standard Design 3",
        title: "Designer Switch Panel",
        category: "switches",
      },
      {
        id: 4,
        src: "/assets/switches/4.png",
        alt: "Premium Switch - Standard Design 4",
        title: "Touch Switch",
        category: "switches",
      },
      {
        id: 5,
        src: "/assets/switches/5.png",
        alt: "Premium Switch - Standard Design 5",
        title: "Smart Switch",
        category: "switches",
      },
      {
        id: 6,
        src: "/assets/switches/6.png",
        alt: "Premium Switch - Standard Design 6",
        title: "Dimmer Switch",
        category: "switches",
      },
    ],
    type1: [
      {
        id: 7,
        src: "/assets/switches/type1/1.png",
        alt: "Premium Switch - Type 1 Design 1",
        title: "Type 1 Switch - Model A",
        category: "switches",
      },
      {
        id: 8,
        src: "/assets/switches/type1/2.png",
        alt: "Premium Switch - Type 1 Design 2",
        title: "Type 1 Switch - Model B",
        category: "switches",
      },
      {
        id: 9,
        src: "/assets/switches/type1/3.png",
        alt: "Premium Switch - Type 1 Design 3",
        title: "Type 1 Switch - Model C",
        category: "switches",
      },
      {
        id: 10,
        src: "/assets/switches/type1/4.png",
        alt: "Premium Switch - Type 1 Design 4",
        title: "Type 1 Switch - Model D",
        category: "switches",
      },
      {
        id: 11,
        src: "/assets/switches/type1/5.png",
        alt: "Premium Switch - Type 1 Design 5",
        title: "Type 1 Switch - Model E",
        category: "switches",
      },
      {
        id: 12,
        src: "/assets/switches/type1/6.png",
        alt: "Premium Switch - Type 1 Design 6",
        title: "Type 1 Switch - Model F",
        category: "switches",
      },
    ],
    type2: [
      {
        id: 13,
        src: "/assets/switches/type2/1.png",
        alt: "Premium Switch - Type 2 Design 1",
        title: "Type 2 Switch - Model A",
        category: "switches",
      },
      {
        id: 14,
        src: "/assets/switches/type2/2.png",
        alt: "Premium Switch - Type 2 Design 2",
        title: "Type 2 Switch - Model B",
        category: "switches",
      },
      {
        id: 15,
        src: "/assets/switches/type2/3.png",
        alt: "Premium Switch - Type 2 Design 3",
        title: "Type 2 Switch - Model C",
        category: "switches",
      },
      {
        id: 16,
        src: "/assets/switches/type2/4.png",
        alt: "Premium Switch - Type 2 Design 4",
        title: "Type 2 Switch - Model D",
        category: "switches",
      },
      {
        id: 17,
        src: "/assets/switches/type2/5.png",
        alt: "Premium Switch - Type 2 Design 5",
        title: "Type 2 Switch - Model E",
        category: "switches",
      },
      {
        id: 18,
        src: "/assets/switches/type2/6.png",
        alt: "Premium Switch - Type 2 Design 6",
        title: "Type 2 Switch - Model F",
        category: "switches",
      },
    ],
  },
};

// Helper function to get all images for a specific product category
export const getProductImages = (category) => {
  switch (category) {
    case "appliances":
      return productImages.appliances.fans;
    case "lighting":
    case "decorative-lighting":
      return productImages.lighting;
    case "switches":
      return [
        ...productImages.switches.standard,
        ...productImages.switches.type1,
        ...productImages.switches.type2,
      ];
    case "wires":
      return []; // No images provided for wires yet
    default:
      return [];
  }
};

// Helper function to get images by subcategory
export const getProductImagesByType = (category, type) => {
  if (category === "switches") {
    return productImages.switches[type] || [];
  }
  if (category === "appliances") {
    return productImages.appliances[type] || [];
  }
  return getProductImages(category);
};
