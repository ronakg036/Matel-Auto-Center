export const shopData = {
  shop: {
    name: 'MATEL AUTO CENTER - 2-Wheeler Auto Parts',
    tagline: 'Trusted 2-Wheeler Parts Shop',
    description:
      'With over 20 years of experience in the automotive industry, MATEL has been serving customers with quality parts and practical advice.',
    logo: '⚙️',
    phone: '+91 99787 35287',
    email: 'gondaliyaronak78@gmail.com',
    address:
      'Opposite Gondal District Bank, Darshnpark Society, Shapar, Gujarat 360024',
    hours:
      'Mon - Sat: 9:00 AM - 9:00 PM\nSunday: 9:00 AM - 2:00 PM',
    
  },

  shopImgs: [
    {
      id: 1,
      url:"/public/img1.webp",
      title: "Shop Front View"
    },
    {
      id: 2,
      url: "/public/img2.webp",
      title: "Inside Store"
    },

 {
      id: 3,
      url: "/public/img3.webp",
      title: "Customer Area"
    },
    {
      id: 5,
      url: "/public/img5.webp",
      title: "other view"
    },
    {
      id: 6,
      url: "/public/img6.webp",
      title: "other view"
    }
    
  ],


// 🔥 Bike Companies + Models
bikeData : {
  Honda: ['Activa 6G', 'Shine', 'SP 125', 'Unicorn', 'Hornet 2.0'],
  Hero: ['Splendor Plus', 'HF Deluxe', 'Passion Pro', 'Glamour','Super Splendor','Splendor iSmart', 'Splendor Y2K', 'Splendor+ XTEC'],
  Bajaj: ['Pulsar 150', 'Pulsar 220F', 'Platina 110', 'CT 100'],
  TVS: ['Apache RTR 160', 'Jupiter', 'Ntorq 125', 'Radeon'],
  Yamaha: ['FZ-S V3', 'R15 V4', 'Ray ZR', 'Fascino 125'],
  Suzuki: ['Access 125', 'Burgman Street', 'Gixxer', 'Avenis'],
},

// 🔥 Manufacturers (real brands)
 companies : [
  'Bosch',
  'NGK',
  'Uno Minda',
  'Lumax',
  'TVS Genuine Parts',
  'Hero Genuine Parts',
  'Honda Genuine Parts',
],

// 🔥 Products (REALISTIC DATA)
 products : [
  {
    id: 1,
    name: 'Brake Shooes',
    company: 'ASK',
    category: 'Brake Parts',
    price: 100,
    images: [
      'https://5.imimg.com/data5/ANDROID/Default/2024/9/453108713/OF/LJ/KF/220623957/product-jpeg-500x500.jpeg',
      'https://shop.heromotocorp.com/s/62ea2c599d1398fa16dbae0a/67976d6f5864c70de1cd2820/43120365h70s_a-1200x1200.jpg',
    ],
    fitFor: ['Splendor Plus', 'HF Deluxe', 'Splendor Plus'],
    description:
      'The ASK rear brake shoe is a premium replacement component engineered specifically for the Hero Splendor series, including the Splendor Plus, Pro, and Super Splendor models. As India’s largest manufacturer of brake shoes, ASK Automotive holds a dominant market share and utilizes a technical collaboration with ASK Technica Corporation, Japan, to ensure every unit meets rigorous global standards.Constructed from high-grade, wear-resistant aluminium alloy, these shoes are designed for exceptional heat dissipation and corrosion resistance. The precision-ground radius ensures a perfect fit within the 110mm or 130mm brake drums, facilitating immediate and stable contact for maximum stopping power. The non-asbestos friction material is specifically formulated to eliminate noise, vibration, and harshness (NVH), providing a smooth and controlled braking experience even in extreme riding conditions.Whether you are a daily commuter navigating city traffic or an avid rider on longer journeys, these brake shoes offer consistent performance and extended service life. They are built to meet or exceed OEM specifications, making them a reliable and cost-effective choice for maintaining your motorcycle\'s safety and original braking efficiency.'
    },

  {id: 2,
    name: 'Standard Spark Plug (C7HSA)',
    company: 'NGK',
    category: 'Ignition System',
    price: 105,
    images: [
      'https://m.media-amazon.com/images/I/71rQKxMg88L.jpg',
      'https://m.media-amazon.com/images/I/41V7LC0uH+L._AC_UF1000,1000_QL80_.jpg',
    ],
    fitFor: ['Splendor Plus', 'Passion Pro', 'HF Deluxe'],
    description:
      'The NGK Standard Spark Plug is globally recognized for its reliability and precision engineering. Designed specifically for the Hero Splendor, it features a 98% pure copper core for superior heat dissipation and more reliable starts. The trivalent metal plating provides anti-corrosion and anti-seizing properties, while the corrugated ribs on the insulator prevent flashover. It is the benchmark for maintaining factory-level engine performance and fuel efficiency.'
  },
  {
    id: 3,
    name: 'Power1 4T 10W-30 Engine Oil',
    company: 'Castrol',
    category: 'Lubricants',
    price: 410,
    images: [
      'https://m.media-amazon.com/images/I/41lzwTgqRYL._SY300_SX300_QL70_FMwebp_.jpg',
      'https://m.media-amazon.com/images/I/51RzVOlFSpL._SL1000_.jpg',
    ],
    fitFor: ['Splendor Plus', 'Super Splendor', 'Splendor iSmart'],
    description:
      'Castrol POWER1 4T is an advanced, premium-quality synthetic technology engine oil designed for the latest generation 4-stroke engines. Its "Power Release Formula" optimizes friction, allowing for faster acceleration and smoother gear shifts. Tested to provide superior protection against engine deposits and thermal breakdown, it ensures consistent power delivery and engine longevity, making it the ideal choice for high-mileage daily commuting.'
  },
  {
    id: 4,
    name: 'Chain & Sprocket Kit (F41)',
    company: 'Rolon',
    category: 'Drivetrain',
    price: 630,
    images: [
      'https://parthauto.com/wp-content/uploads/2024/10/F41.webp',
      'https://m.media-amazon.com/images/I/61G2gsuuMOL._AC_UF1000,1000_QL80_.jpg',
    ],
    fitFor: ['Splendor Plus', 'Splendor Y2K', 'HF Deluxe'],
    description:
      'The Rolon Chain Sprocket Kit is a heavy-duty drivetrain replacement engineered for durability and smooth power transmission. As a leading OEM supplier, Rolon uses heat-treated steel for its sprockets and advanced "CSB" chain technology to reduce friction and wear. This kit includes the front sprocket (14T), rear sprocket (43T), and the drive chain (106L), ensuring a factory-perfect fit that restores your motorcycle’s acceleration and top-end efficiency.'
  },
  {
    id: 5,
    name: 'Headlight Assembly (Clear Lens)',
    company: 'Lumax',
    category: 'Electricals',
    price: 510,
    images: [
      'https://indianbikesspares.com/wp-content/uploads/2024/06/lumax-head-light-assembly-for-splendor-bs6-1-fotor-20241009103349-600x600.jpg',
      'https://m.media-amazon.com/images/I/515FsNpzp5L._AC_UF1000,1000_QL80_.jpg',
    ],
    fitFor: ['Splendor Plus', 'Splendor+ XTEC'],
    description:
      'The Lumax Headlight Assembly is a high-quality OEM replacement designed for maximum road visibility. Featuring a high-precision reflector with plasma coating, it enhances the focus and reach of the beam for safer night riding. The housing is made from impact-resistant polymers with a hard-coated lens to prevent yellowing and scratches over time. It comes as a complete unit, ensuring a seamless "plug-and-play" installation without modifications.'
  }
],



  // ✅ SERVICES (RESTORED — USED IN HOME)
  services: [
    {
      id: 1,
      name: 'Product Information',
      description: 'Browse parts and check pricing in-store',
      icon: '📋',
    },
    {
      id: 2,
      name: 'Price Comparison',
      description: 'Compare brands for the same product',
      icon: '💰',
    },
    {
      id: 3,
      name: 'Expert Guidance',
      description: 'Advice from 20+ years experience',
      icon: '👨‍🔧',
    },
    {
      id: 4,
      name: 'Availability Check',
      description: 'Call before visiting to confirm stock',
      icon: '📞',
    },
  ],

  // ✅ TESTIMONIALS (RESTORED)
  testimonials: [
    {
      id: 1,
      name: 'Vikram Singh',
      role: 'Bike Owner',
      text: 'Very helpful shop owner. Always suggests the right part.',
      rating: 5,
      image: '👨',
    },
    {
      id: 2,
      name: 'Rajesh Sharma',
      role: 'Customer',
      text: 'Good pricing and genuine products.',
      rating: 5,
      image: '👨',
    },
    {
      id: 3,
      name: 'Suresh Patel',
      role: 'Micanic',
      text: 'genuine products.',
      rating: 5,
      image: '👨',
    },
  ],

  // ✅ FAQ (OPTIONAL — KEEP FOR SAFETY)
  faqData: [
    {
      id: 1,
      question: 'Do you help choose parts?',
      answer: 'Yes, based on bike model and usage.',
    },
    {
      id: 2,
      question: 'Can I call before visiting?',
      answer: 'Yes, to confirm availability.',
    },
  ],
};