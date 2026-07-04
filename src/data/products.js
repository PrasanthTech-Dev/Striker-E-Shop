// Import boAt assets
import boat0 from '../assets/boat card.jpg';
import boat1 from '../assets/boat card 1.jpg';
import boat2 from '../assets/boat card2.jpg';
import boat3 from '../assets/boat card3.jpg';
import boat4 from '../assets/boat card4.jpg';

// Import Boult assets
import boult0 from '../assets/Boult card.jpg';
import boult1 from '../assets/Boult card1.jpg';
import boult2 from '../assets/Boult card2.jpg';
import boult3 from '../assets/Boult card3.jpg';
import boult4 from '../assets/Boult card4.jpg';

// Import Mivi assets
import mivi0 from '../assets/Mivi card.jpg';
import mivi1 from '../assets/Mivi card1.jpg';
import mivi2 from '../assets/Mivi card2.jpg';
import mivi3 from '../assets/Mivi card3.jpg';
import mivi4 from '../assets/Mivi card4.jpg';

// Import Noise assets
import noise0 from '../assets/Noise card.jpg';
import noise1 from '../assets/Noise card1.jpg';
import noise2 from '../assets/Noise card2.jpg';
import noise3 from '../assets/Noise card3.jpg';
import noise4 from '../assets/Noise card4.jpg';

// Import Fire-Boltt assets
import fire0 from '../assets/Fire-Boltt card.jpg';
import fire1 from '../assets/Fire-Boltt card1.jpg';
import fire2 from '../assets/Fire-Boltt card2.jpg';
import fire3 from '../assets/Fire-Boltt card3.jpg';
import fire4 from '../assets/Fire-Boltt card4.jpg';

// Import Apple assets
import apple0 from '../assets/Apple 2026 MacBook Pro card.jpg';
import apple1 from '../assets/Apple 2026 MacBook Pro card1.jpg';
import apple2 from '../assets/Apple 2026 MacBook Pro card2.jpg';
import apple3 from '../assets/Apple 2026 MacBook Pro card3.jpg';
import apple4 from '../assets/Apple 2026 MacBook Pro card4.jpg';

export const products = [
  {
    id: 1,
    name: "boAt Rockerz Premium Headphones",
    price: 2500.99,
    category: "Audio",
    rating: 4.8,
    reviews: 184,
    images: [boat0, boat1, boat2, boat3, boat4],
    image: boat0,
    description: "Experience premium sound with boAt over-ear headphones. Features active noise cancellation, 40-hour battery life, and plush memory foam earcups for all-day comfort.",
    featured: true,
    specs: {
      "Driver Size": "40 mm Dynamic",
      "Battery Life": "Up to 40 Hours",
      "Connectivity": "Bluetooth 5.2 / Aux",
      "Noise Cancelling": "Hybrid ANC (up to 35dB)",
      "Weight": "260g"
    }
  },
  {
    id: 2,
    name: "Boult Audio Pro Wireless Earbuds",
    price: 3000.99,
    category: "Audio",
    rating: 4.6,
    reviews: 95,
    images: [boult0, boult1, boult2, boult3, boult4],
    image: boult0,
    description: "High fidelity wireless earbuds with custom dynamic driver, IPX7 water resistance, low-latency gaming mode, and convenient touch controls.",
    featured: true,
    specs: {
      "Driver Size": "10 mm Dynamic",
      "Battery Life": "Up to 30 Hours with Case",
      "Connectivity": "Bluetooth 5.3",
      "Waterproofing": "IPX7 Rated Waterproof",
      "Interface": "USB Type-C Fast Charging"
    }
  },
  {
    id: 3,
    name: "Mivi Nex 100 Sound Bar for Smart TV | 90W 2.1 Channel Home Theatre Speaker with Subwoofer | Bluetooth v5.3 | Deep Bass | Music System for Wireless | Speaker Home Theatre | Made in India",
    price: 21000.99,
    category: "Audio",
    rating: 4.5,
    reviews: 112,
    images: [mivi0, mivi1, mivi2, mivi3, mivi4],
    image: mivi0,
    description: "Mivi Nex 100 Sound Bar for Smart TV | 90W 2.1 Channel Home Theatre Speaker with Subwoofer | Bluetooth v5.3 | Deep Bass | Music System for Wireless | Speaker Home Theatre | Made in India",
    featured: true,
    specs: {
      "Driver Size": "13 mm Bass Drivers",
      "Battery Life": "Up to 35 Hours",
      "ENC Support": "Dual Mic ENC",
      "Bluetooth": "Bluetooth 5.1",
      "Charging": "Type-C Quick Charge"
    }
  },
  {
    id: 4,
    name: "Noise ColorFit Smartwatch",
    price: 2100.99,
    category: "Wearables",
    rating: 4.7,
    reviews: 215,
    images: [noise0, noise1, noise2, noise3, noise4],
    image: noise0,
    description: "Track your fitness and stay connected with the Noise ColorFit. Equipped with a custom display, heart rate monitor, blood oxygen tracker, and multiple sports modes.",
    featured: true,
    specs: {
      "Display": "1.8\" Curved TFT LCD",
      "Battery Life": "Up to 7 Days",
      "Water Resistance": "IP68 Rated dust/waterproof",
      "Sensors": "Heart Rate, SpO2, Accelerometer",
      "Sports Modes": "100+ Exercise Modes"
    }
  },
  {
    id: 5,
    name: "Fire-Boltt Aero TWS Earbuds Custom EQ, Wireless Bluetooth 5.4, Music & App Support, 50H Playtime, Fast Charging Case, 50ms Low Latency for Gaming, Touch Controls, IPX4 Waterproof, Clear Calls - Black",
    price: 3500.99,
    category: "Audio",
    rating: 4.6,
    reviews: 130,
    images: [fire0, fire1, fire2, fire3, fire4],
    image: fire0,
    description: "Fire-Boltt Aero TWS Earbuds Custom EQ, Wireless Bluetooth 5.4, Music & App Support, 50H Playtime, Fast Charging Case, 50ms Low Latency for Gaming, Touch Controls, IPX4 Waterproof, Clear Calls - Black",
    featured: true,
    specs: {
      "Calling": "Bluetooth Calling via Speaker & Mic",
      "Battery Life": "Up to 8 Days",
      "Screen": "1.3\" HD Round Display",
      "Features": "SpO2 Tracker, Heart Rate, Voice Assistant",
      "Build": "Metal Case with Silicone Strap"
    }
  },
  {
    id: 6,
    name: "Apple 2026 MacBook Pro Pro-M4",
    price: 299999.99,
    category: "Laptops",
    rating: 4.9,
    reviews: 312,
    images: [apple0, apple1, apple2, apple3, apple4],
    image: apple0,
    description: "The ultimate laptop for developers and creators. Equipped with the new Apple M4 chip, a Liquid Retina XDR display, and comprehensive connectivity ports.",
    featured: true,
    specs: {
      "Processor": "Apple M4 Chip (12-core CPU / 16-core GPU)",
      "Display": "14.2\" Liquid Retina XDR",
      "Memory": "18GB Unified RAM",
      "Storage": "512GB Premium SSD",
      "Battery Life": "Up to 22 Hours Web Browsing"
    }
  }
];
