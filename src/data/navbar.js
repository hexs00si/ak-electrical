export const navbarData = {
  // Brand/Logo
  brand: {
    name: "AK Electrical",
    href: "/",
  },

  // Main Navigation Items
  navItems: [
    {
      name: "Home",
      href: "/",
    },
    {
      name: "Products",
      href: "/products",
      hasDropdown: true,
      type: "products",
    },
    {
      name: "About",
      href: "/about",
    },
    {
      name: "Contact",
      href: "/contact",
    },
  ],

  // Product Categories for Dropdown
  productCategories: [
    {
      name: "Appliances",
      href: "/products/appliances",
      description: "Premium electrical appliances",
    },
    {
      name: "Decorative Lighting",
      href: "/products/decorative-lighting",
      description: "Designer lighting solutions",
    },
    {
      name: "Lighting",
      href: "/products/lighting",
      description: "Complete lighting systems",
    },
    {
      name: "Switches",
      href: "/products/switches",
      description: "Premium switch solutions",
    },
    {
      name: "Wires And Cables",
      href: "/products/wires",
      description: "Professional grade wiring",
    },
  ],

  // Products Dropdown Content
  productsDropdown: {
    header: {
      title: "Our Products",
      dividerClass:
        "w-12 h-0.5 bg-gradient-to-r from-blue-500/70 to-transparent",
    },
  },

  // CTA Button
  cta: {
    text: "Get Quote",
    href: "/contact",
  },

  // Mobile Menu
  mobile: {
    // Removed viewAllText and arrow since we removed the "View All Products" button
  },
};
