/* FlipMart Product Catalog, Categories, Offers & Coupons */

window.FLIPMART_CATEGORIES = [
  { id: 'all', name: 'Top Offers', icon: '🔥', color: 'linear-gradient(135deg, #FF512F, #F09819)', bg: '#FFF3E8' },
  { id: 'mobiles', name: 'Mobiles', icon: '📱', color: 'linear-gradient(135deg, #2874F0, #6366F1)', bg: '#EEF4FF' },
  { id: 'electronics', name: 'Electronics', icon: '🎧', color: 'linear-gradient(135deg, #7C3AED, #EC4899)', bg: '#F5EEFF' },
  { id: 'fashion', name: 'Fashion', icon: '👟', color: 'linear-gradient(135deg, #FF416C, #FF4B2B)', bg: '#FFEDF2' },
  { id: 'home', name: 'Home & Kitchen', icon: '☕', color: 'linear-gradient(135deg, #0D9488, #22C55E)', bg: '#E6FBF6' },
  { id: 'beauty', name: 'Beauty', icon: '✨', color: 'linear-gradient(135deg, #F59E0B, #EF4444)', bg: '#FFF5E6' },
  { id: 'gaming', name: 'Gaming', icon: '🎮', color: 'linear-gradient(135deg, #6366F1, #06B6D4)', bg: '#ECF5FF' }
];

window.FLIPMART_COUPONS = {
  FESTIVE10: {
    code: 'FESTIVE10',
    type: 'percent',
    value: 10,
    maxDiscount: 3000,
    minOrder: 999,
    label: '10% off (up to ₹3,000) on orders ₹999+'
  },
  WELCOME15: {
    code: 'WELCOME15',
    type: 'percent',
    value: 15,
    maxDiscount: 1500,
    minOrder: 499,
    label: '15% off (up to ₹1,500) for new shoppers'
  },
  SUPER200: {
    code: 'SUPER200',
    type: 'flat',
    value: 200,
    maxDiscount: 200,
    minOrder: 1999,
    label: 'Flat ₹200 off on orders ₹1,999+'
  },
  FREESHIP: {
    code: 'FREESHIP',
    type: 'shipping',
    value: 49,
    maxDiscount: 49,
    minOrder: 0,
    label: 'Free Express Delivery on any order'
  }
};

window.FLIPMART_PRODUCTS = [
  {
    id: 'fm-101',
    title: 'AstraPhone X15 Pro 5G (Titanium Blue, 256 GB)',
    shortTitle: 'AstraPhone X15 Pro 5G',
    brand: 'Astra',
    category: 'mobiles',
    price: 64999,
    mrp: 84999,
    rating: 4.8,
    reviewsCount: 14820,
    assured: true,
    flash: true,
    flashClaimed: 82,
    tag: 'Bestseller',
    tagColor: 'blue',
    image: 'assets/prod-smartphone.jpg',
    delivery: 'Free delivery by Tomorrow',
    stock: 11,
    variants: {
      Color: [
        { name: 'Titanium Blue', swatch: '#4B6B94' },
        { name: 'Obsidian Black', swatch: '#1E293B' },
        { name: 'Sunset Rose', swatch: '#E18876' }
      ],
      Storage: ['128 GB', '256 GB', '512 GB']
    },
    highlights: [
      '6.7" 120Hz LTPO AMOLED ProMotion Display',
      '50 MP Triple Pro Camera with 5× Optical Zoom',
      '5,200 mAh Battery with 80W HyperCharge',
      'Aerospace Titanium Frame & IP68 Water Resistance'
    ],
    specs: {
      Processor: 'SnapCore 9 Gen 4 Octa-Core',
      RAM: '12 GB LPDDR5X',
      Display: '6.7-inch Super HDR AMOLED',
      Battery: '5200 mAh + 30W Wireless',
      Warranty: '1 Year Comprehensive Brand Warranty'
    },
    reviews: [
      { user: 'Rohan S.', rating: 5, date: '2 days ago', comment: 'Camera quality is phenomenal even in low light. Battery easily lasts a full day and a half!' },
      { user: 'Priya M.', rating: 5, date: '1 week ago', comment: 'Delivered next morning in perfect sealed packaging. The Titanium Blue finish looks stunning.' }
    ]
  },
  {
    id: 'fm-102',
    title: 'SonicWave ANC Pro Wireless Over-Ear Headphones (Violet Edition)',
    shortTitle: 'SonicWave ANC Pro',
    brand: 'SonicWave',
    category: 'electronics',
    price: 8999,
    mrp: 17999,
    rating: 4.7,
    reviewsCount: 9340,
    assured: true,
    flash: true,
    flashClaimed: 91,
    tag: '50% Off',
    tagColor: 'pink',
    image: 'assets/prod-headphones.svg',
    delivery: 'Free delivery by Tomorrow',
    stock: 7,
    variants: {
      Color: [
        { name: 'Midnight Violet', swatch: '#5B21B6' },
        { name: 'Matte Graphite', swatch: '#1F2937' },
        { name: 'Cloud Pearl', swatch: '#E2E8F0' }
      ]
    },
    highlights: [
      '48 dB Hybrid Active Noise Cancellation',
      '60-Hour Playtime + 10 min Fast Charge = 5 hrs',
      'Hi-Res Spatial Audio with 40mm Custom Drivers',
      'Plush Memory Foam Earcups & Multipoint Bluetooth 5.4'
    ],
    specs: {
      'Driver Size': '40 mm Titanium-Coated',
      Connectivity: 'Bluetooth 5.4 + 3.5mm Aux',
      'Battery Life': 'Up to 60 Hours (ANC off)',
      Weight: '248 g',
      Warranty: '1 Year Replacement Warranty'
    },
    reviews: [
      { user: 'Ananya K.', rating: 5, date: '4 days ago', comment: 'Noise cancellation blocks out metro noise completely. Comfort is unreal for long work calls.' },
      { user: 'Devansh R.', rating: 4, date: '2 weeks ago', comment: 'Punchy bass and gorgeous electric-violet accent ring. Easily worth double the price.' }
    ]
  },
  {
    id: 'fm-103',
    title: 'NovaBook Air 14 Ultra-Slim Laptop (Core i7, 16GB RAM, 512GB SSD)',
    shortTitle: 'NovaBook Air 14',
    brand: 'NovaTech',
    category: 'electronics',
    price: 58990,
    mrp: 82990,
    rating: 4.6,
    reviewsCount: 5110,
    assured: true,
    flash: true,
    flashClaimed: 68,
    tag: 'Top Pick',
    tagColor: 'purple',
    image: 'assets/prod-laptop.svg',
    delivery: 'Free delivery in 2 days',
    stock: 9,
    variants: {
      Color: [
        { name: 'Frost Silver', swatch: '#CBD5E1' },
        { name: 'Space Slate', swatch: '#475569' }
      ],
      Storage: ['512 GB SSD', '1 TB SSD']
    },
    highlights: [
      '14" 2.8K Liquid IPS Display (100% sRGB)',
      'Featherlight 1.24 kg All-Aluminum Unibody',
      '16 GB Dual-Channel RAM + Gen 4 NVMe SSD',
      'Up to 15 Hours Battery & Backlit Keyboard'
    ],
    specs: {
      Processor: 'Intel Core Ultra 7 (16-Core)',
      Memory: '16 GB LPDDR5',
      Graphics: 'Integrated Arc Graphics',
      Ports: '2× Thunderbolt 4, HDMI 2.1, USB-A',
      Warranty: '2 Years Onsite Warranty'
    },
    reviews: [
      { user: 'Siddharth P.', rating: 5, date: '5 days ago', comment: 'Boots in 4 seconds and handles coding + Figma without even getting warm.' }
    ]
  },
  {
    id: 'fm-104',
    title: 'PulseFit Max AMOLED Smartwatch with Bluetooth Calling (Coral Band)',
    shortTitle: 'PulseFit Max Watch',
    brand: 'PulseFit',
    category: 'electronics',
    price: 2999,
    mrp: 7999,
    rating: 4.4,
    reviewsCount: 22190,
    assured: true,
    flash: true,
    flashClaimed: 88,
    tag: '63% Off',
    tagColor: 'orange',
    image: 'assets/prod-smartwatch.svg',
    delivery: 'Free delivery by Tomorrow',
    stock: 25,
    variants: {
      Color: [
        { name: 'Coral Flare', swatch: '#F97316' },
        { name: 'Electric Blue', swatch: '#2563EB' },
        { name: 'Jet Black', swatch: '#111827' }
      ]
    },
    highlights: [
      '1.96" Always-On HD AMOLED Display (1000 Nits)',
      '120+ Sports Modes, SpO2, Sleep & Heart Tracking',
      'Crystal-Clear Single-Chip Bluetooth Calling',
      '10-Day Battery Life & IP68 Swimproof Rating'
    ],
    specs: {
      Display: '1.96-inch Curved AMOLED',
      Battery: 'Up to 10 Days Typical Use',
      'Water Rating': 'IP68 / 3 ATM',
      Compatibility: 'Android & iOS',
      Warranty: '1 Year Brand Warranty'
    },
    reviews: [
      { user: 'Meera V.', rating: 4, date: '3 days ago', comment: 'Super vibrant display even in harsh sunlight. Coral strap gets compliments everywhere!' }
    ]
  },
  {
    id: 'fm-105',
    title: 'StrideX Volt Chunky Running Sneakers (White / Royal Blue / Neon Lime)',
    shortTitle: 'StrideX Volt Sneakers',
    brand: 'StrideX',
    category: 'fashion',
    price: 2499,
    mrp: 5499,
    rating: 4.6,
    reviewsCount: 11200,
    assured: true,
    flash: true,
    flashClaimed: 79,
    tag: 'Trending',
    tagColor: 'emerald',
    image: 'assets/prod-sneakers.svg',
    delivery: 'Free delivery by Tomorrow',
    stock: 18,
    variants: {
      Size: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
      Color: [
        { name: 'Volt Blue', swatch: '#2563EB' },
        { name: 'Neon Mint', swatch: '#10B981' }
      ]
    },
    highlights: [
      'CloudFoam Dual-Density Cushioning Midsole',
      'Breathable 3D Engineered Knit Upper',
      'High-Grip Anti-Slip Carbon Rubber Outsole',
      'Featherlight Comfort for Daily Runs & Streetwear'
    ],
    specs: {
      'Upper Material': 'Breathable Knit & Suede Overlays',
      Sole: 'EVA CloudFoam + Rubber Grip',
      Closure: 'Lace-Up',
      Occasion: 'Running / Casual Streetwear',
      Warranty: '3 Months Manufacturing Guarantee'
    },
    reviews: [
      { user: 'Kabir A.', rating: 5, date: '6 days ago', comment: 'True to size and ridiculously bouncy! Colors look even cooler in real life.' }
    ]
  },
  {
    id: 'fm-106',
    title: 'UrbanVibe Colorblock Bomber Jacket (Royal Blue / Cream / Mustard)',
    shortTitle: 'Colorblock Bomber Jacket',
    brand: 'UrbanVibe',
    category: 'fashion',
    price: 2199,
    mrp: 4999,
    rating: 4.5,
    reviewsCount: 4380,
    assured: true,
    flash: false,
    tag: 'New Drop',
    tagColor: 'blue',
    image: 'assets/prod-jacket.svg',
    delivery: 'Free delivery in 2 days',
    stock: 14,
    variants: {
      Size: ['S', 'M', 'L', 'XL', 'XXL']
    },
    highlights: [
      'Soft Brushed Cotton-Poly Twill Shell',
      'Contrast Ribbed Collar, Cuffs & Waistband',
      'Smooth Metal Zipper with Two Utility Pockets',
      'Relaxed Modern Fit — Ideal for Layering'
    ],
    specs: {
      Fabric: '65% Cotton, 35% Recycled Polyester',
      Fit: 'Relaxed Regular Fit',
      Care: 'Gentle Machine Wash Cold',
      Season: 'All-Season Light Layering'
    },
    reviews: [
      { user: 'Aarav T.', rating: 5, date: '1 week ago', comment: 'Awesome retro streetwear vibe! Stitching and zipper feel super premium.' }
    ]
  },
  {
    id: 'fm-107',
    title: 'AirPods-Style AeroBuds Q3 True Wireless Earbuds (Pearl Teal)',
    shortTitle: 'AeroBuds Q3 TWS',
    brand: 'SonicWave',
    category: 'electronics',
    price: 1799,
    mrp: 4499,
    rating: 4.5,
    reviewsCount: 31450,
    assured: true,
    flash: true,
    flashClaimed: 94,
    tag: '60% Off',
    tagColor: 'pink',
    image: 'assets/prod-earbuds.svg',
    delivery: 'Free delivery by Tomorrow',
    stock: 6,
    variants: {
      Color: [
        { name: 'Pearl Teal', swatch: '#14B8A6' },
        { name: 'Snow White', swatch: '#F8FAFC' },
        { name: 'Coral Blush', swatch: '#FB7185' }
      ]
    },
    highlights: [
      '42-Hour Total Playback with Fast USB-C Case',
      'Quad-Mic AI Environmental Noise Cancellation',
      '45 ms Ultra-Low Latency Gaming Mode',
      'IPX5 Sweat & Splash Resistant Design'
    ],
    specs: {
      Drivers: '13 mm Dynamic Bass Drivers',
      Latency: '45 ms Game Mode',
      Connectivity: 'Bluetooth 5.3 Instant Pair',
      Warranty: '1 Year Warranty'
    },
    reviews: [
      { user: 'Neha G.', rating: 5, date: 'Yesterday', comment: 'Fits snugly, amazing call clarity, and the teal hinge looks so chic!' }
    ]
  },
  {
    id: 'fm-108',
    title: 'BrewMaster Barista 15-Bar Espresso Coffee Maker (Stainless Steel)',
    shortTitle: 'Barista Espresso Maker',
    brand: 'BrewMaster',
    category: 'home',
    price: 11499,
    mrp: 18999,
    rating: 4.7,
    reviewsCount: 3820,
    assured: true,
    flash: false,
    tag: '40% Off',
    tagColor: 'orange',
    image: 'assets/prod-coffee.jpg',
    delivery: 'Free delivery in 2 days',
    stock: 10,
    variants: {
      Color: [
        { name: 'Brushed Steel', swatch: '#94A3B8' },
        { name: 'Matte Espresso', swatch: '#292524' }
      ]
    },
    highlights: [
      '15-Bar Italian Pressure Pump for Rich Crema',
      'Built-In Steam Wand for Silky Latte Microfoam',
      '1.5L Detachable Transparent Water Tank',
      'Rapid 25-Second ThermoBlock Heating'
    ],
    specs: {
      Pressure: '15 Bar Pump',
      Power: '1350 W ThermoBlock',
      Capacity: '1.5 Litres',
      Material: 'Stainless Steel Body',
      Warranty: '2 Years Brand Warranty'
    },
    reviews: [
      { user: 'Vikram D.', rating: 5, date: '5 days ago', comment: 'Makes café-style cappuccinos right at home in 2 minutes. My mornings are transformed!' }
    ]
  },
  {
    id: 'fm-109',
    title: 'LumixRetro M5 Mirrorless Camera with 24mm f/1.8 Prime Lens',
    shortTitle: 'Retro M5 Camera',
    brand: 'OptiCore',
    category: 'electronics',
    price: 49990,
    mrp: 67990,
    rating: 4.8,
    reviewsCount: 1940,
    assured: true,
    flash: false,
    tag: 'Creator Choice',
    tagColor: 'purple',
    image: 'assets/prod-camera.svg',
    delivery: 'Free delivery in 3 days',
    stock: 5,
    variants: {
      Color: [
        { name: 'Silver Charcoal', swatch: '#64748B' },
        { name: 'Classic Black', swatch: '#18181B' }
      ]
    },
    highlights: [
      '26 MP APS-C CMOS Sensor with Dual-Pixel AF',
      '4K 60fps 10-Bit Video & Built-In Stabilization',
      'Flip-Out Vari-Angle Touch LCD for Vlogging',
      'Wi-Fi + Bluetooth Instant Mobile Transfer'
    ],
    specs: {
      Sensor: '26.1 MP APS-C CMOS',
      Video: '4K @ 60fps, FHD @ 120fps',
      Lens: '24mm f/1.8 Included Kit Lens',
      Weight: '385 g (Body Only)',
      Warranty: '2 Years Brand Warranty'
    },
    reviews: [
      { user: 'Ishita B.', rating: 5, date: '2 weeks ago', comment: 'Vintage looks with blazing-fast autofocus. Best travel camera I have ever owned.' }
    ]
  },
  {
    id: 'fm-110',
    title: 'NomadPro 32L Waterproof Urban Travel Laptop Backpack (Teal & Orange)',
    shortTitle: 'NomadPro 32L Backpack',
    brand: 'UrbanVibe',
    category: 'fashion',
    price: 1699,
    mrp: 3599,
    rating: 4.6,
    reviewsCount: 8760,
    assured: true,
    flash: false,
    tag: '53% Off',
    tagColor: 'emerald',
    image: 'assets/prod-backpack.svg',
    delivery: 'Free delivery by Tomorrow',
    stock: 30,
    variants: {
      Color: [
        { name: 'Deep Teal', swatch: '#0F766E' },
        { name: 'Midnight Navy', swatch: '#1E3A8A' }
      ]
    },
    highlights: [
      'Padded Anti-Shock Compartment for 16" Laptops',
      'Water-Repellent Ballistic Nylon with Sealed Zips',
      'Hidden Anti-Theft Passport Pocket & Trolley Strap',
      'Ergonomic Airflow Mesh Back Support'
    ],
    specs: {
      Capacity: '32 Litres',
      Dimensions: '48 × 32 × 18 cm',
      'Laptop Fit': 'Up to 16 inches',
      Warranty: '3 Years Stitch Warranty'
    },
    reviews: [
      { user: 'Arjun N.', rating: 5, date: '4 days ago', comment: 'Took this on a 5-day trip — held my laptop, clothes, and survived light rain easily.' }
    ]
  },
  {
    id: 'fm-111',
    title: 'SolGlow Polarized Aviator Sunglasses (Rose Gold Sunset Mirror)',
    shortTitle: 'SolGlow Aviator Shades',
    brand: 'SolGlow',
    category: 'fashion',
    price: 1299,
    mrp: 3299,
    rating: 4.5,
    reviewsCount: 6420,
    assured: true,
    flash: false,
    tag: '61% Off',
    tagColor: 'pink',
    image: 'assets/prod-sunglasses.svg',
    delivery: 'Free delivery by Tomorrow',
    stock: 22,
    variants: {
      Color: [
        { name: 'Sunset Rose', swatch: '#F472B6' },
        { name: 'Ocean Gold', swatch: '#F59E0B' }
      ]
    },
    highlights: [
      'UV400 Polarized Scratch-Resistant Mirror Lenses',
      'Ultra-Light Titanium Rose-Gold Metal Frame',
      'Adjustable Soft Silicone Nose Pads for Zero Slip',
      'Includes Hard Travel Case & Microfiber Cloth'
    ],
    specs: {
      'Lens Protection': '100% UV400 Polarized',
      Frame: 'Lightweight Stainless Alloy',
      Width: '142 mm (Universal Fit)',
      Warranty: '6 Months Frame Warranty'
    },
    reviews: [
      { user: 'Tanvi S.', rating: 5, date: '3 days ago', comment: 'The gradient lens looks gorgeous in beach photos and cuts driving glare really well.' }
    ]
  },
  {
    id: 'fm-112',
    title: 'BoomPulse 360 Waterproof RGB Bluetooth Party Speaker (Cobalt Blue)',
    shortTitle: 'BoomPulse 360 Speaker',
    brand: 'SonicWave',
    category: 'electronics',
    price: 4299,
    mrp: 8999,
    rating: 4.6,
    reviewsCount: 7210,
    assured: true,
    flash: true,
    flashClaimed: 76,
    tag: '52% Off',
    tagColor: 'blue',
    image: 'assets/prod-speaker.svg',
    delivery: 'Free delivery by Tomorrow',
    stock: 16,
    variants: {
      Color: [
        { name: 'Cobalt Blue', swatch: '#2563EB' },
        { name: 'Coral Pulse', swatch: '#F97316' }
      ]
    },
    highlights: [
      '40W RMS 360° Surround Sound with Dual Bass Radiators',
      'Beat-Synced 360° RGB Ambient Glow Rings',
      'IPX7 Waterproof — Pool & Rain Ready',
      '20-Hour Battery + TWS Stereo Pairing'
    ],
    specs: {
      Output: '40 W RMS',
      'Water Rating': 'IPX7 Waterproof',
      'Battery Life': '20 Hours',
      Charging: 'USB-C Fast Charge',
      Warranty: '1 Year Warranty'
    },
    reviews: [
      { user: 'Karan J.', rating: 5, date: 'Yesterday', comment: 'Insane loudness for house parties and the LED rings look super classy!' }
    ]
  },
  {
    id: 'fm-113',
    title: 'CitrusGlow 20% Vitamin C Brightening Serum & Hydra Cream Combo',
    shortTitle: 'Vitamin C Glow Combo',
    brand: 'LumaPure',
    category: 'beauty',
    price: 1149,
    mrp: 1999,
    rating: 4.7,
    reviewsCount: 18540,
    assured: true,
    flash: false,
    tag: '43% Off',
    tagColor: 'orange',
    image: 'assets/prod-skincare.jpg',
    delivery: 'Free delivery by Tomorrow',
    stock: 40,
    variants: {
      Pack: ['Combo Set (30ml + 50g)', 'Serum Only (30ml)']
    },
    highlights: [
      '20% Stabilized Vitamin C + Hyaluronic Acid + E',
      'Visibly Brightens Dull Skin & Fades Dark Spots',
      'Dermatologist Tested • Fragrance & Paraben Free',
      'Non-Sticky Featherlight Absorption for All Skin Types'
    ],
    specs: {
      'Key Actives': 'Vitamin C, Niacinamide, Ceramides',
      'Skin Type': 'Normal, Dry, Oily & Sensitive',
      Quantity: '30 ml Serum + 50 g Cream',
      'Shelf Life': '24 Months'
    },
    reviews: [
      { user: 'Sneha R.', rating: 5, date: '4 days ago', comment: 'Visible glow within 2 weeks! Love the dewy glass-skin finish without feeling greasy.' }
    ]
  },
  {
    id: 'fm-114',
    title: 'CrispChef 6.5L Digital Touchscreen Smart Air Fryer (Emerald Matte)',
    shortTitle: 'Smart 6.5L Air Fryer',
    brand: 'BrewMaster',
    category: 'home',
    price: 5499,
    mrp: 10999,
    rating: 4.6,
    reviewsCount: 10290,
    assured: true,
    flash: true,
    flashClaimed: 85,
    tag: '50% Off',
    tagColor: 'emerald',
    image: 'assets/prod-airfryer.svg',
    delivery: 'Free delivery by Tomorrow',
    stock: 12,
    variants: {
      Capacity: ['4.5 Litre', '6.5 Litre (Family)']
    },
    highlights: [
      'Cook Crispy Favorites with up to 90% Less Oil',
      '12 One-Touch Smart Presets + Custom Temp (80–200°C)',
      'Dishwasher-Safe Non-Stick Ceramic Basket',
      '1700W Rapid 360° Hot Air Cyclone Technology'
    ],
    specs: {
      Capacity: '6.5 Litres (Serves 4–6)',
      Power: '1700 W',
      Presets: '12 Digital Touch Programs',
      Warranty: '2 Years Home Service Warranty'
    },
    reviews: [
      { user: 'Pooja L.', rating: 5, date: '1 week ago', comment: 'Fries, paneer tikka, and samosas come out golden and crunchy in minutes!' }
    ]
  },
  {
    id: 'fm-115',
    title: 'NebulaPad Pro Wireless Ergonomic Gaming Controller (RGB White / Violet)',
    shortTitle: 'NebulaPad Pro Controller',
    brand: 'NebulaPlay',
    category: 'gaming',
    price: 3499,
    mrp: 6499,
    rating: 4.8,
    reviewsCount: 5480,
    assured: true,
    flash: false,
    tag: 'Pro Gear',
    tagColor: 'purple',
    image: 'assets/prod-gaming.svg',
    delivery: 'Free delivery by Tomorrow',
    stock: 15,
    variants: {
      Color: [
        { name: 'Cosmic White', swatch: '#A855F7' },
        { name: 'Neon Cyan', swatch: '#06B6D4' }
      ]
    },
    highlights: [
      'Zero-Drift Hall-Effect Joysticks & Linear Triggers',
      'Dual HD Haptic Rumble & 6-Axis Motion Gyro',
      'Works with PC, Switch, Android, iOS & Cloud Gaming',
      'Programmable Back Paddles & 28-Hr Battery'
    ],
    specs: {
      Connectivity: '2.4GHz Dongle, BT 5.3, Wired USB-C',
      Polling: '1000 Hz Ultra-Fast',
      Battery: 'Up to 28 Hours',
      Warranty: '1 Year Replacement Warranty'
    },
    reviews: [
      { user: 'Aditya M.', rating: 5, date: '3 days ago', comment: 'Hall-effect sticks feel silky smooth and zero drift! RGB strip looks amazing at night.' }
    ]
  },
  {
    id: 'fm-116',
    title: 'AstraTab Air 11" 2.5K Display Tablet + Magnetic Stylus (Wi-Fi + 5G)',
    shortTitle: 'AstraTab Air 11" + Pen',
    brand: 'Astra',
    category: 'mobiles',
    price: 29999,
    mrp: 42999,
    rating: 4.7,
    reviewsCount: 4120,
    assured: true,
    flash: false,
    tag: 'Stylus Free',
    tagColor: 'blue',
    image: 'assets/prod-tablet.jpg',
    delivery: 'Free delivery in 2 days',
    stock: 13,
    variants: {
      Storage: ['128 GB Wi-Fi', '256 GB Wi-Fi + 5G']
    },
    highlights: [
      '11" 120Hz 2.5K Eye-Comfort Display with Quad Speakers',
      'Includes Low-Latency Magnetic Stylus in Box',
      'Desktop Multitasking Mode for Notes & Creativity',
      '8,800 mAh All-Day Battery + 45W Fast Charge'
    ],
    specs: {
      Display: '11-inch 2.5K IPS 120Hz',
      Memory: '8 GB RAM',
      Audio: 'Quad Dolby Atmos Speakers',
      Weight: '465 g Ultra-Thin 6.2mm',
      Warranty: '1 Year Brand Warranty'
    },
    reviews: [
      { user: 'Riya K.', rating: 5, date: '1 week ago', comment: 'Best tablet for college notes and Netflix. Free stylus writes effortlessly!' }
    ]
  },
  {
    id: 'fm-117',
    title: 'Marigold Luxe Textured Crossbody Handbag (Mustard Gold)',
    shortTitle: 'Marigold Crossbody Bag',
    brand: 'SolGlow',
    category: 'fashion',
    price: 1899,
    mrp: 4299,
    rating: 4.6,
    reviewsCount: 3890,
    assured: true,
    flash: false,
    tag: '56% Off',
    tagColor: 'orange',
    image: 'assets/prod-handbag.svg',
    delivery: 'Free delivery by Tomorrow',
    stock: 19,
    variants: {
      Color: [
        { name: 'Marigold Gold', swatch: '#EAB308' },
        { name: 'Blush Rose', swatch: '#FB7185' }
      ]
    },
    highlights: [
      'Cruelty-Free Vegan Pebbled Leather Exterior',
      'Polished 18K Gold-Tone Turn-Lock & Chain Strap',
      '3 Spacious Compartments with Zip Organizer',
      'Effortless Day-to-Dinner Statement Silhouette'
    ],
    specs: {
      Material: 'Premium Vegan Textured Leather',
      Strap: 'Detachable Chain + Leather Crossbody',
      Dimensions: '23 × 15 × 8 cm',
      Warranty: '6 Months Hardware Guarantee'
    },
    reviews: [
      { user: 'Divya S.', rating: 5, date: '5 days ago', comment: 'The mustard yellow pops so well with ethnic and western outfits alike. Super sturdy clasp!' }
    ]
  },
  {
    id: 'fm-118',
    title: 'AstraPhone Neo 5G (Electric Sky, 128 GB) — Value Flagship',
    shortTitle: 'AstraPhone Neo 5G',
    brand: 'Astra',
    category: 'mobiles',
    price: 19999,
    mrp: 29999,
    rating: 4.5,
    reviewsCount: 27430,
    assured: true,
    flash: false,
    tag: 'Value King',
    tagColor: 'emerald',
    image: 'assets/prod-smartphone.jpg',
    delivery: 'Free delivery by Tomorrow',
    stock: 28,
    variants: {
      Color: [
        { name: 'Electric Sky', swatch: '#38BDF8' },
        { name: 'Mint Frost', swatch: '#34D399' }
      ],
      Storage: ['128 GB', '256 GB']
    },
    highlights: [
      '6.67" 120Hz sAMOLED Display with In-Display Fingerprint',
      '50 MP OIS Sony Night Sensor Camera',
      '5,500 mAh Battery with 67W SuperVOOC Charger in Box',
      'Clean UI with 3 Years of OS Upgrades'
    ],
    specs: {
      Processor: 'Dimensity 7300 5G (4nm)',
      RAM: '8 GB + 8 GB Virtual',
      Battery: '5500 mAh',
      Warranty: '1 Year Brand Warranty'
    },
    reviews: [
      { user: 'Nikhil V.', rating: 5, date: '2 days ago', comment: 'Best phone under ₹20K hands down. Screen is super smooth and battery refuses to die.' }
    ]
  },
  {
    id: 'fm-119',
    title: 'NebulaPlay Pro RGB Gaming Bundle (Controller + Wireless Earbuds)',
    shortTitle: 'Gaming Audio Bundle',
    brand: 'NebulaPlay',
    category: 'gaming',
    price: 4699,
    mrp: 9999,
    rating: 4.7,
    reviewsCount: 2180,
    assured: true,
    flash: false,
    tag: 'Combo Deal',
    tagColor: 'pink',
    image: 'assets/prod-gaming.svg',
    delivery: 'Free delivery in 2 days',
    stock: 11,
    variants: {
      Edition: ['Violet RGB', 'Cyber Teal']
    },
    highlights: [
      'Includes Hall-Effect NebulaPad Controller',
      'Paired Low-Latency 45ms Gaming Earbuds Included',
      'Instant Switch Between PC, Console & Mobile',
      'Save ₹1,300 Over Individual Purchase'
    ],
    specs: {
      'In the Box': 'Controller, Gaming TWS, Braided Cable, Dongle',
      Latency: 'Ultra-Low 45 ms',
      Warranty: '1 Year Comprehensive Warranty'
    },
    reviews: [
      { user: 'Harsh G.', rating: 5, date: '1 week ago', comment: 'Unbelievable value combo for mobile & PC gaming nights.' }
    ]
  },
  {
    id: 'fm-120',
    title: 'LumaPure Radiant Glass-Skin Daily Essentials Kit (Set of 3)',
    shortTitle: 'Glass-Skin Trio Kit',
    brand: 'LumaPure',
    category: 'beauty',
    price: 1599,
    mrp: 2999,
    rating: 4.6,
    reviewsCount: 7490,
    assured: true,
    flash: false,
    tag: '47% Off',
    tagColor: 'pink',
    image: 'assets/prod-skincare.jpg',
    delivery: 'Free delivery by Tomorrow',
    stock: 21,
    variants: {
      Routine: ['Brightening Glow', 'Oil Control']
    },
    highlights: [
      'Vitamin C Serum + Hydra Barrier Cream + SPF 50 Mist',
      'Formulated for Indian Humid Climate — Zero White Cast',
      '100% Vegan, Cruelty-Free & Dermat-Approved',
      'Gift-Ready Pastel Festive Collector Box'
    ],
    specs: {
      'Skin Type': 'All Skin Types',
      Volume: '3 Full-Size Products',
      'Shelf Life': '24 Months'
    },
    reviews: [
      { user: 'Aisha M.', rating: 5, date: '4 days ago', comment: 'Gifted this to my sister and ordered one for myself the very next day!' }
    ]
  }
];
