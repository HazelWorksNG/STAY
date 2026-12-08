const STORE_CONFIG = {
  brandName: "STAY",
  currencySymbol: "₦", // Switch to "$" or "£" anytime
  serviceFeeRate: 0.08
};

const LISTINGS = [
  {
    id: "independence-layout-loft",
    title: "Sunlit Minimalist Duplex Loft",
    location: "Independence Layout, Enugu",
    category: "apartments",
    pricePerNight: 65000,
    cleaningFee: 10000,
    rating: 4.94,
    reviewsCount: 38,
    guests: 4,
    bedrooms: 2,
    beds: 2,
    baths: 2.5,
    superhost: true,
    hostName: "Amaka O.",
    hostJoined: "2022",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80"
    ],
    description:
      "Floor-to-ceiling windows, 24/7 solar inverter backup, high-speed fiber Wi-Fi, and a quiet balcony overlooking green treetops. Ideal for remote work or weekend city stays.",
    amenities: [
      "24/7 Solar & Inverter Power",
      "Fast Fiber Wi-Fi (100 Mbps)",
      "Dedicated Workspace",
      "Smart Lock Self Check-in",
      "Fully Equipped Kitchen",
      "Free Gated Parking",
      "Air Conditioning",
      "Smart TV with Netflix"
    ]
  },
  {
    id: "lekki-coastal-villa",
    title: "Glasshouse Pool Villa & Courtyard",
    location: "Lekki Phase 1, Lagos",
    category: "villas",
    pricePerNight: 185000,
    cleaningFee: 25000,
    rating: 4.98,
    reviewsCount: 64,
    guests: 8,
    bedrooms: 4,
    beds: 4,
    baths: 4.5,
    superhost: true,
    hostName: "Tunde K.",
    hostJoined: "2021",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    description:
      "Architectural 4-bedroom private villa featuring a sunken lounge, private plunge pool, outdoor grill terrace, and dedicated housekeeping on request.",
    amenities: [
      "Private Swimming Pool",
      "24/7 Power & Security",
      "Chef's Kitchen",
      "Outdoor Lounge & Grill",
      "High-Speed Wi-Fi",
      "En-suite Bedrooms",
      "Washer & Dryer",
      "Gated Estate Access"
    ]
  },
  {
    id: "maitama-executive-studio",
    title: "Quiet Designer Studio Retreat",
    location: "Maitama, Abuja",
    category: "work-friendly",
    pricePerNight: 75000,
    cleaningFee: 8000,
    rating: 4.89,
    reviewsCount: 29,
    guests: 2,
    bedrooms: 1,
    beds: 1,
    baths: 1,
    superhost: false,
    hostName: "Zainab M.",
    hostJoined: "2023",
    images: [
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80"
    ],
    description:
      "Tailored for solo founders, consultants, and couples visiting Abuja. Features an ergonomic Herman-style desk setup, espresso bar, and serene garden views.",
    amenities: [
      "Ergonomic Desk & Monitor",
      "Starlink High-Speed Internet",
      "24/7 Uninterrupted Power",
      "Espresso Coffee Bar",
      "Smart Lock Entry",
      "Air Conditioning",
      "Private Patio"
    ]
  },
  {
    id: "tarkwa-bay-beach-cabin",
    title: "Oceanfront Timber & Stone Cabana",
    location: "Tarkwa Bay, Lagos",
    category: "beachfront",
    pricePerNight: 120000,
    cleaningFee: 15000,
    rating: 4.96,
    reviewsCount: 51,
    guests: 6,
    bedrooms: 3,
    beds: 3,
    baths: 2,
    superhost: true,
    hostName: "Kemi A.",
    hostJoined: "2020",
    images: [
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=80"
    ],
    description:
      "Steps from the shoreline with panoramic Atlantic views, hammock deck, outdoor rain shower, and private boat jetty pickup arranged upon booking.",
    amenities: [
      "Direct Beach Access",
      "Ocean View Deck",
      "Solar Power System",
      "Outdoor Rain Shower",
      "BBQ & Firepit",
      "Board Games & Books",
      "Boat Transfer Assistance"
    ]
  },
  {
    id: "gra-boutique-penthouse",
    title: "Skyline Terrace Penthouse Suite",
    location: "New GRA, Port Harcourt",
    category: "luxe",
    pricePerNight: 140000,
    cleaningFee: 18000,
    rating: 4.95,
    reviewsCount: 42,
    guests: 4,
    bedrooms: 2,
    beds: 2,
    baths: 2.5,
    superhost: true,
    hostName: "Chidi E.",
    hostJoined: "2021",
    images: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    description:
      "Top-floor luxury apartment with wrap-around city terrace, cinema projector lounge, chef-ready island kitchen, and 24-hour concierge security.",
    amenities: [
      "Wrap-around City Terrace",
      "4K Cinema Projector",
      "24/7 Concierge & Power",
      "High-Speed Wi-Fi",
      "Walk-in Rain Showers",
      "Dedicated Workspace",
      "Secured Parking"
    ]
  },
  {
    id: "trans-ekulu-garden-flat",
    title: "Courtyard Palm 2-Bedroom Flat",
    location: "Trans-Ekulu, Enugu",
    category: "apartments",
    pricePerNight: 48000,
    cleaningFee: 7000,
    rating: 4.87,
    reviewsCount: 19,
    guests: 4,
    bedrooms: 2,
    beds: 2,
    baths: 2,
    superhost: false,
    hostName: "Ngozi N.",
    hostJoined: "2024",
    images: [
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80"
    ],
    description:
      "Warm, modern family-friendly flat in a quiet gated compound. Close to local dining, supermarkets, and main city routes with reliable inverter power.",
    amenities: [
      "Inverter & Generator Backup",
      "Wi-Fi Included",
      "Full Kitchen & Microwave",
      "Gated Compound Parking",
      "Air Conditioning",
      "Smart TV"
    ]
  },
  {
    id: "victoria-island-atelier-suite",
    title: "Gallery Loft & Rooftop Lounge",
    location: "Victoria Island, Lagos",
    category: "luxe",
    pricePerNight: 165000,
    cleaningFee: 20000,
    rating: 4.93,
    reviewsCount: 47,
    guests: 4,
    bedrooms: 2,
    beds: 2,
    baths: 2,
    superhost: true,
    hostName: "Femi A.",
    hostJoined: "2021",
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=900&q=80"
    ],
    description:
      "Curated art-filled loft minutes from Victoria Island dining and business hubs, complete with quiet acoustic glazing, fiber internet, and 24/7 power.",
    amenities: [
      "24/7 Power & Inverter",
      "High-Speed Fiber Wi-Fi",
      "Rooftop Lounge Access",
      "Dedicated Work Desk",
      "Smart Lock Check-in",
      "Air Conditioning",
      "Equipped Kitchen"
    ]
  },
  {
    id: "wuse-ii-garden-residence",
    title: "Calm Cedar 3-Bedroom Residence",
    location: "Wuse II, Abuja",
    category: "villas",
    pricePerNight: 135000,
    cleaningFee: 15000,
    rating: 4.91,
    reviewsCount: 33,
    guests: 6,
    bedrooms: 3,
    beds: 3,
    baths: 3,
    superhost: true,
    hostName: "Amina S.",
    hostJoined: "2022",
    images: [
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=80"
    ],
    description:
      "Spacious family and executive home with a private patio, dining room, and fast backup power in a central Abuja neighborhood.",
    amenities: [
      "Private Patio & Garden",
      "24/7 Power Backup",
      "Fast Wi-Fi",
      "3 En-suite Bedrooms",
      "Gated Parking",
      "Washing Machine",
      "Air Conditioning"
    ]
  },
  {
    id: "asaba-riverview-apartment",
    title: "Breezy Riverview 2-Bedroom Flat",
    location: "GRA, Asaba",
    category: "apartments",
    pricePerNight: 52000,
    cleaningFee: 7500,
    rating: 4.86,
    reviewsCount: 21,
    guests: 4,
    bedrooms: 2,
    beds: 2,
    baths: 2,
    superhost: false,
    hostName: "Onyeka D.",
    hostJoined: "2024",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80"
    ],
    description:
      "Clean, airy apartment with cross-ventilation, comfortable living space, reliable power, and easy access to central roads.",
    amenities: [
      "Inverter & Generator",
      "Wi-Fi Included",
      "Full Kitchen",
      "Secure Parking",
      "Air Conditioning",
      "Smart TV"
    ]
  },
  {
    id: "ikoyi-work-sanctuary",
    title: "Founder's Quiet Study Suite",
    location: "Ikoyi, Lagos",
    category: "work-friendly",
    pricePerNight: 95000,
    cleaningFee: 10000,
    rating: 4.95,
    reviewsCount: 29,
    guests: 2,
    bedrooms: 1,
    beds: 1,
    baths: 1.5,
    superhost: true,
    hostName: "Dayo B.",
    hostJoined: "2022",
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80"
    ],
    description:
      "Designed for deep work and restful nights with dual-monitor desk space, fast internet, blackout curtains, and seamless check-in.",
    amenities: [
      "Dedicated Work Desk",
      "High-Speed Wi-Fi",
      "24/7 Power",
      "Smart Lock Check-in",
      "Coffee Setup",
      "Air Conditioning"
    ]
  },
  {
    id: "ajah-beach-courtyard-villa",
    title: "Sun-Drenched Coastal Courtyard Home",
    location: "Okun Ajah, Lagos",
    category: "beachfront",
    pricePerNight: 110000,
    cleaningFee: 14000,
    rating: 4.88,
    reviewsCount: 24,
    guests: 6,
    bedrooms: 3,
    beds: 3,
    baths: 3,
    superhost: false,
    hostName: "Sola M.",
    hostJoined: "2023",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=900&q=80"
    ],
    description:
      "Relaxed coastal getaway with open living areas, outdoor seating, and easy weekend access to nearby beaches.",
    amenities: [
      "Coastal Breeze & Patio",
      "Power Backup",
      "Wi-Fi",
      "Outdoor Seating",
      "Equipped Kitchen",
      "Parking"
    ]
  }
];