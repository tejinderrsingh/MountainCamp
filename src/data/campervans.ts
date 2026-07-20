import { Campervan, Destination, BlogPost, AddOnService, FAQ } from "../types";

export const ADDONS: AddOnService[] = [
  {
    id: "addon-bbq",
    name: "Wilderness BBQ Grill Kit",
    description: "Premium charcoal grill, organic wood chips, grilling tools, and reusable campfire cutlery.",
    price: 15,
    unit: "flat",
    icon: "Flame"
  },
  {
    id: "addon-guide",
    name: "Expert Mountain Trek Guide",
    description: "Daily personal tracking guide for tailored local alpine routes and hidden panoramic peaks.",
    price: 95,
    unit: "per_day",
    icon: "Compass"
  },
  {
    id: "addon-driver",
    name: "Professional All-Terrain Driver",
    description: "Certified mountain navigator to pilot your rig while you enjoy the incredible scenery.",
    price: 120,
    unit: "per_day",
    icon: "UserCheck"
  },
  {
    id: "addon-bike",
    name: "Dual Off-road Mountain Bikes",
    description: "Two professional full-suspension mountain bikes with high-grade safety helmets and secure rack.",
    price: 35,
    unit: "per_day",
    icon: "Bike"
  },
  {
    id: "addon-wifi",
    name: "High-Speed Satellite Starlink WiFi",
    description: "Off-grid satellite modem providing constant 150 Mbps connection, perfect for remote working.",
    price: 20,
    unit: "per_day",
    icon: "Wifi"
  },
  {
    id: "addon-campfire",
    name: "Rustic Campfire & S'mores Pack",
    description: "Seasoned pinewood bundles, natural fire starters, premium Belgian chocolate, and marshmallow kits.",
    price: 25,
    unit: "flat",
    icon: "Sparkles"
  }
];

export const CAMPERVANS: Campervan[] = [
  {
    id: "van-alpine-rover",
    name: "Alpine Summit Rover",
    category: "Premium",
    tagline: "The Ultimate Four-Wheel Drive Mountain Cruiser",
    pricePerDay: 185,
    rating: 4.9,
    reviewCount: 48,
    images: [
      "https://images.unsplash.com/photo-1522441815192-d9f04eb0615c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513313778780-9ae4807465f0?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1496302662116-35cc4f36df92?q=80&w=800&auto=format&fit=crop"
    ],
    specs: {
      engine: "2.8L Turbo Diesel AWD",
      transmission: "Automatic",
      fuelType: "Diesel",
      seats: 4,
      sleeps: 3,
      dimensions: "6.0m L x 2.1m W x 2.7m H"
    },
    amenities: {
      kitchen: true,
      bathroom: true,
      wifi: true,
      solar: true,
      ac: true,
      heater: true,
      fridge: true,
      shower: true,
      bikeRack: true
    },
    insuranceOptions: [
      { name: "Standard Adventure", price: 15, coverage: "Third party liability + theft protection", deductible: 1500 },
      { name: "Mountain Absolute Care", price: 35, coverage: "Full comprehensive zero-liability with off-grid towing", deductible: 0 }
    ],
    cancellationPolicy: "Super Flexible: Free cancellation up to 48 hours before departure. 50% refund thereafter.",
    description: "Designed for serious high-altitude explorers, the Alpine Summit Rover merges rugged multi-terrain capabilities with a beautifully handcrafted, cedar-lined warm cabin. Outfitted with high-efficiency roof solar panel arrays, standard hot shower water lines, and dual-zone climate systems, this campervan allows you to park anywhere and wake up to pristine views.",
    features: [
      "Heavy duty 4WD chassis with off-road suspension upgrades",
      "Expansive 300W rooftop solar charging network with lithium reserve",
      "Cozy premium memory foam mattress with ambient dimmable star lighting",
      "Built-in induction cooktop, large deep basin sink, and smart freezer"
    ]
  },
  {
    id: "van-glacier-loft",
    name: "Glacier Vista Loft",
    category: "Luxury",
    tagline: "Double-Decker Alpine Retreat with Panoramic Sunroof",
    pricePerDay: 260,
    rating: 5.0,
    reviewCount: 32,
    images: [
      "https://images.unsplash.com/photo-1533873984035-25970ab07461?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?q=80&w=800&auto=format&fit=crop"
    ],
    specs: {
      engine: "3.0L V6 EcoDiesel",
      transmission: "Automatic",
      fuelType: "Diesel",
      seats: 5,
      sleeps: 4,
      dimensions: "6.8m L x 2.3m W x 3.1m H"
    },
    amenities: {
      kitchen: true,
      bathroom: true,
      wifi: true,
      solar: true,
      ac: true,
      heater: true,
      fridge: true,
      shower: true,
      bikeRack: true
    },
    insuranceOptions: [
      { name: "Standard Adventure", price: 20, coverage: "Collision and theft liability", deductible: 2000 },
      { name: "Mountain Absolute Care", price: 45, coverage: "Zero excess, absolute bumper-to-bumper tire and glass protection", deductible: 0 }
    ],
    cancellationPolicy: "Flexible: Free cancellation up to 7 days before departure. 75% refund thereafter.",
    description: "The peak of luxury camper design. Featuring a patent-pending pop-up hardtop 'Vista Loft' deck, this beautiful van allows you to rest on a king-sized mattress under 360-degree high-impact polycarbonate sky roofs. Complete with an integrated dry-bathroom separated shower room, luxury quartz kitchen surfaces, and full automated awning decks.",
    features: [
      "Automated hydraulic pop-up penthouse double bed suite",
      "High-end induction kitchenette, integrated espresso bar, and premium vintage bar",
      "Enclosed central heated shower with dry-flush eco toilet system",
      "Starlink terminal built-in with direct HDMI smart projection screening"
    ]
  },
  {
    id: "van-horizon-cruiser",
    name: "Horizon Eco-Explorer",
    category: "Standard",
    tagline: "Eco-Friendly Hybrid Custom Craft",
    pricePerDay: 145,
    rating: 4.8,
    reviewCount: 61,
    images: [
      "https://images.unsplash.com/photo-1515876305430-f06edab82e2a?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?q=80&w=800&auto=format&fit=crop"
    ],
    specs: {
      engine: "Plug-in Hybrid AWD Electric",
      transmission: "Automatic",
      fuelType: "Electric",
      seats: 4,
      sleeps: 2,
      dimensions: "5.5m L x 2.0m W x 2.4m H"
    },
    amenities: {
      kitchen: true,
      bathroom: false,
      wifi: true,
      solar: true,
      ac: true,
      heater: true,
      fridge: true,
      shower: false,
      bikeRack: true
    },
    insuranceOptions: [
      { name: "Standard Adventure", price: 12, coverage: "Standard collision coverage", deductible: 1000 },
      { name: "Mountain Absolute Care", price: 28, coverage: "Full peace of mind including battery-pack specialty care", deductible: 0 }
    ],
    cancellationPolicy: "Super Flexible: Free cancellation up to 48 hours before departure. 50% refund thereafter.",
    description: "Sustainable meets versatile. Powered by a premium Plug-in Hybrid drivetrain with dedicated fast charging, the Eco-Explorer runs silently down gorgeous forest paths. Complete with modular custom-built bamboo dining boards that convert instantly into an orthopedic double-sleeper, a slide-out outdoor high-pressure water system, and a smart awning.",
    features: [
      "Bamboo wood trim crafted using renewable non-toxic sustainable sourcing",
      "Heavy regenerator hybrid motor that charges house batteries on-the-go",
      "Rear pull-out culinary center with dual burners and magnetic spice trays",
      "Sleek low-profile solar racks designed to reduce wind resistance"
    ]
  },
  {
    id: "van-valley-scout",
    name: "Valley Scout Lite",
    category: "Economy",
    tagline: "Sleek and Nimble Alpine Escape Van",
    pricePerDay: 95,
    rating: 4.7,
    reviewCount: 74,
    images: [
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=800&auto=format&fit=crop"
    ],
    specs: {
      engine: "2.0L MultiJet Eco",
      transmission: "Manual",
      fuelType: "Gasoline",
      seats: 2,
      sleeps: 2,
      dimensions: "4.9m L x 1.9m W x 2.1m H"
    },
    amenities: {
      kitchen: true,
      bathroom: false,
      wifi: false,
      solar: false,
      ac: true,
      heater: true,
      fridge: true,
      shower: false,
      bikeRack: false
    },
    insuranceOptions: [
      { name: "Standard Adventure", price: 10, coverage: "Basic road damage insurance", deductible: 1200 },
      { name: "Mountain Absolute Care", price: 22, coverage: "Comprehensive mechanical, tire, glass, and minor scratch waiver", deductible: 0 }
    ],
    cancellationPolicy: "Strict: Free cancellation up to 14 days before departure. No refunds within 7 days.",
    description: "Compact, efficient, and incredibly fun to drive, the Valley Scout is ideal for couples looking to sneak into narrow mountain towns and park in standard city parking spots. Outfitted with high-utility cabinets, folding tables, and a reliable gas cooler, it keeps adventure easy and light on the wallet.",
    features: [
      "Fits standard residential parking bays without height or width restrictions",
      "Incredibly fuel-efficient engine getting over 38 MPG highway",
      "Clever storage dividers under the modular sliding pull-out sofa bed",
      "Dual USB-C fast charging stations linked directly to a separate helper cell"
    ]
  }
];

export const DESTINATIONS: Destination[] = [
  {
    id: "dest-banff",
    title: "Banff & Jasper National Parks",
    region: "Canadian Rockies",
    description: "Drive through the Icefields Parkway, witnessing incredible deep turquoise glacial waters, soaring mountain walls, and vibrant green valleys.",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
    coordinates: { lat: 51.1784, lng: -115.5708 },
    difficulty: "Moderate",
    bestSeason: "June - September",
    highlights: ["Icefields Parkway Route", "Moraine Lake sunrise access", "Wild grizzly bear tracking zones", "Glacier Skywalk platform"]
  },
  {
    id: "dest-yosemite",
    title: "Yosemite National Park",
    region: "Sierra Nevada, California",
    description: "Behold the sheer granite monoliths of El Capitan and Half Dome, framed by roaring high-drop waterfalls and majestic ancient sequoia groves.",
    image: "https://images.unsplash.com/photo-1426604966848-d7adac402bff?q=80&w=800&auto=format&fit=crop",
    coordinates: { lat: 37.8651, lng: -119.5383 },
    difficulty: "Easy",
    bestSeason: "May - October",
    highlights: ["Tuolumne Meadows off-road loop", "Sentinel Dome trail access", "El Capitan climbing meadows", "Glacier Point sunset view"]
  },
  {
    id: "dest-sky-ridge",
    title: "Scottish Isle of Skye Loop",
    region: "Highlands, Scotland",
    description: "Immerse yourself in mythical mist-shrouded green peaks, medieval seaside castles, and sheer volcanic sea cliffs ideal for wild parking setups.",
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=800&auto=format&fit=crop",
    coordinates: { lat: 57.4124, lng: -6.1963 },
    difficulty: "Challenging",
    bestSeason: "May - September",
    highlights: ["Old Man of Storr trailhead", "Fairy Pools wilderness park", "Quiraing mountain-pass driver route", "Neist Point sunset wild camp"]
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: "blog-1",
    title: "The Ultimate Guide to Stealth Wild Camping in a Campervan",
    excerpt: "Learn how to find legal, safe, and breathtaking off-grid camping spots without leaving a trace or breaking local laws.",
    content: "Stealth camping and wild camping are the absolute crowns of the vanlife journey. In this detailed guide, we explain the core philosophies of modern van adventures. First, prioritize safety and legal rights by tracking Bureau of Land Management (BLM) lands or national forestry roads. Second, ensure zero impact: pack out all waste, minimize ambient exterior lighting, and use silent solar batteries instead of loud noisy fuel generators. We also outline how to handle fresh and grey water responsibly.",
    image: "https://images.unsplash.com/photo-1522441815192-d9f04eb0615c?q=80&w=600&auto=format&fit=crop",
    author: {
      name: "Arthur Mountain",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop",
      role: "Lead Fleet Scout & Explorer"
    },
    date: "2026-06-12",
    readTime: "6 min read",
    tags: ["Vanlife", "Wild Camping", "Eco Travel"]
  },
  {
    id: "blog-2",
    title: "Off-Grid Culinary: 5 Gourmet One-Pot Campfire Recipes",
    excerpt: "Ditch the boring instant noodles. These rustic one-pot masterpieces will turn your campervan kitchenette into a Michelin alpine star spot.",
    content: "Just because you are nested under snow-capped wilderness peaks doesn't mean you can't dine like royalty. Modern campervans come equipped with clean induction burners and refrigerators, unlocking endless culinary potential. From camp-skillet garlic rosemary steaks with roasted forest chanterelles, to rustic wild berry cobblers steamed inside a cast-iron dutch oven—we detail exactly how to maximize minimal space while preserving ingredients.",
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=600&auto=format&fit=crop",
    author: {
      name: "Chef Clara Forest",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop",
      role: "Wilderness Culinary Lead"
    },
    date: "2026-07-04",
    readTime: "8 min read",
    tags: ["Camping Recipes", "Cooking", "Gourmet"]
  }
];

export const FAQS: FAQ[] = [
  {
    category: "Booking",
    question: "What driver's license specifications are required to rent your campervans?",
    answer: "A standard Class B driver's license (or standard automobile passenger vehicle license in your country of residence) is fully sufficient to pilot any model in our premium campervan fleet. No commercial or heavy-vehicle permits are needed."
  },
  {
    category: "Vehicles",
    question: "How do off-grid power features like solar panels and lithium cells work?",
    answer: "Our campervans are fully self-sufficient. The rooftop solar panels automatically feed high-capacity lithium backup battery storage cells. This continuously drives the compressor refrigerator, lights, heaters, and power outlets without needing engine start-ups or external power hookups."
  },
  {
    category: "Insurance",
    question: "What coverages are included with Mountain Absolute Care insurance?",
    answer: "Mountain Absolute Care provides a true 0-deductible waiver covering all collision damages, mechanical events, accidental scratches, standard tire replacements, windshield glass cracks, and complimentary 24/7 mountain-road towing services."
  },
  {
    category: "Support",
    question: "What should I do if I get stuck in a remote off-grid area?",
    answer: "Our campervans feature an integrated Emergency SOS button which triggers a satellite location relay, alerting our dedicated search-and-rescue assistance coordinators and providing local instructions instantly."
  }
];
