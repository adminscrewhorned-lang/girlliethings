import categoryLaceImg from "./assets/images/category_lace_1783533892512.jpg";
import categorySilkImg from "./assets/images/category_silk_1783533911589.jpg";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  category: "Bras" | "Panties" | "Sleepwear" | "Bodysuits";
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  features: string[];
  sizes: string[];
  colors: ProductColor[];
}

export interface Category {
  id: string;
  name: string;
  tagline: string;
  image: string;
  count: number;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  comment: string;
  product: string;
}

export const CATEGORIES: Category[] = [
  {
    id: "lace",
    name: "Bespoke Lace",
    tagline: "Floral French lace hand-crafted with architectural precision.",
    image: categoryLaceImg,
    count: 14,
  },
  {
    id: "silk",
    name: "Liquid Silk",
    tagline: "Pure 22-Momme Mulberry silk that drapes like fluid gold.",
    image: categorySilkImg,
    count: 8,
  },
  {
    id: "mesh",
    name: "Sheer Mesh",
    tagline: "Hyper-breathable Italian power mesh for a second-skin feel.",
    image: "https://images.unsplash.com/photo-1594950195709-a14f66c2ade2?auto=format&fit=crop&w=600&q=80",
    count: 12,
  },
  {
    id: "satin",
    name: "Sculpted Satin",
    tagline: "Luminous, high-density weave constructed to curve and support.",
    image: "https://images.unsplash.com/photo-1582533561751-ef6f6ab93a2e?auto=format&fit=crop&w=600&q=80",
    count: 10,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "product-1",
    name: "L'Amour Lace Bralette",
    category: "Bras",
    price: 78,
    rating: 4.9,
    reviewsCount: 124,
    image: categoryLaceImg,
    description: "Designed with meticulously hand-cut floral French lace, adjustable satin shoulder straps, and a soft elastic support band. Sheer unlined cups provide a beautiful natural lift and an effortless aesthetic.",
    features: [
      "Unlined, ultra-sheer lace cups",
      "Genuine floral French lace panels",
      "24k gold-plated custom hardware",
      "Adjustable double satin straps"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Blush Pink", hex: "#FF3D81" },
      { name: "Midnight Black", hex: "#0A0A0A" }
    ]
  },
  {
    id: "product-2",
    name: "Chiffon Silk Sleepwear Set",
    category: "Sleepwear",
    price: 145,
    rating: 4.8,
    reviewsCount: 86,
    image: categorySilkImg,
    description: "Indulge in 100% heavyweight Mulberry silk. This exquisite camisole and fluid high-waisted shorts set features adjustable criss-cross straps, raw scallops, and a relaxed luxury fit.",
    features: [
      "100% Premium 22-Momme Mulberry Silk",
      "Thermal-regulating, hypoallergenic weave",
      "Scalloped silk hemline detail",
      "Soft elastic waist with satin drawstring"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Midnight Black", hex: "#0A0A0A" },
      { name: "Champagne Ivory", hex: "#FDF5E6" }
    ]
  },
  {
    id: "product-3",
    name: "Nocturne Lace Bodysuit",
    category: "Bodysuits",
    price: 120,
    rating: 5.0,
    reviewsCount: 42,
    image: "https://images.unsplash.com/photo-1594950195709-a14f66c2ade2?auto=format&fit=crop&w=600&q=80",
    description: "A striking, structural silhouette where delicate textures meet supportive lines. Sheer Italian mesh panels are intersected by premium lace embroidery, featuring an open keyhole back and Parisian high-leg cut.",
    features: [
      "Underwired supportive cups",
      "Sheer Italian four-way power mesh",
      " Parisian high-leg cut with raw trim",
      "Open back design with gold closure"
    ],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Midnight Black", hex: "#0A0A0A" },
      { name: "Rosewood Red", hex: "#8B0000" }
    ]
  },
  {
    id: "product-4",
    name: "Satin Muse High-Waist Panty",
    category: "Panties",
    price: 42,
    rating: 4.7,
    reviewsCount: 198,
    image: "https://images.unsplash.com/photo-1590502593747-42a996133562?auto=format&fit=crop&w=600&q=80",
    description: "Luminous satin meets supportive architectural paneling. Offering comfortable high-rise smoothing support with ultra-soft sheer cheeky lace detailing at the reverse and seamless invisible transitions.",
    features: [
      "Double-lined premium satin front panel",
      "Comfortable high-rise smoothing waist",
      "Sheer floral lace reverse detailing",
      "100% Organic cotton inner lining"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Blush Pink", hex: "#FF3D81" },
      { name: "Nude Blush", hex: "#E8C3C9" }
    ]
  },
  {
    id: "product-5",
    name: "Luminescence Satin Corset",
    category: "Bodysuits",
    price: 160,
    rating: 4.9,
    reviewsCount: 63,
    image: "https://images.unsplash.com/photo-1582533561751-ef6f6ab93a2e?auto=format&fit=crop&w=600&q=80",
    description: "Structured elegance made modern. This heavy-satin corset features flexible internal spring-steel boning that comfortably molds to your waistline, underwired padded cups, and ribbon lace-up closure.",
    features: [
      "Flexible comfort-flex structural boning",
      "Fully-lined high-density satin paneling",
      "Adjustable ribbon lace-up back",
      "Removable elastic garter straps"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Blush Pink", hex: "#FF3D81" },
      { name: "Midnight Black", hex: "#0A0A0A" }
    ]
  },
  {
    id: "product-6",
    name: "Provocateur Sheer Bra",
    category: "Bras",
    price: 85,
    rating: 4.6,
    reviewsCount: 75,
    image: "https://images.unsplash.com/photo-1616150638538-ffb0679a3fc4?auto=format&fit=crop&w=600&q=80",
    description: "Barely-there luxury that feels like weightless air. Crafted in ultra-elastic sheer French tulle that curves precisely to your body, featuring signature raw-cut edges and ultra-thin adjustable bands.",
    features: [
      "Ultralightweight sheer elastic tulle cups",
      "Laser-cut seamless flat edges",
      "Minimalist single-hook back band",
      "24k gold-plated slide hardware"
    ],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Blush Pink", hex: "#FF3D81" },
      { name: "Midnight Black", hex: "#0A0A0A" }
    ]
  },
  {
    id: "product-7",
    name: "Satin Slip Robe",
    category: "Sleepwear",
    price: 110,
    rating: 4.9,
    reviewsCount: 95,
    image: "https://images.unsplash.com/photo-1541108564883-cac59f5b12d9?auto=format&fit=crop&w=600&q=80",
    description: "The ultimate lounger designed for slow, indulgent mornings. Features a fluid liquid-satin drape, wide elegant kimono sleeves, an internal waist tie, and an oversized double-faced satin waist belt.",
    features: [
      "Liquid-silk fluid satin weave",
      "Elegant oversized kimono style sleeves",
      "Secure internal loop and satin sash belt",
      "Seamless flat internal stitching"
    ],
    sizes: ["S/M", "L/XL"],
    colors: [
      { name: "Ivory Pearl", hex: "#FFFFF0" },
      { name: "Midnight Black", hex: "#0A0A0A" }
    ]
  },
  {
    id: "product-8",
    name: "Aura Sheer Mesh Thong",
    category: "Panties",
    price: 35,
    rating: 4.8,
    reviewsCount: 154,
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80",
    description: "Engineered to vanish completely under clothing. Crafted from lightweight, highly-elastic Italian mesh with a clean seamless raw finish, high leg elongation, and a skin-tight fit.",
    features: [
      "Ultrathin laser-cut raw edge lines",
      "Double-layered Italian power mesh",
      "High-rise cheeky thong cut",
      "100% Breathable cotton inner gusset"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Nude Blush", hex: "#E8C3C9" },
      { name: "Midnight Black", hex: "#0A0A0A" }
    ]
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Evelyn K.",
    rating: 5,
    date: "July 2, 2026",
    comment: "The French lace on the L'Amour bralette is incredibly soft and doesn't scratch at all! The hard-cut brutalist design of the brand is so cool and different, but the products themselves are total delicate luxury.",
    product: "L'Amour Lace Bralette"
  },
  {
    id: "rev-2",
    name: "Selena M.",
    rating: 5,
    date: "June 28, 2026",
    comment: "The 22-Momme silk on this pajamas set is substantial. It is thermal-regulating and keeps me cool during warm summer nights. Highly recommend!",
    product: "Chiffon Silk Sleepwear Set"
  },
  {
    id: "rev-3",
    name: "Clara R.",
    rating: 4,
    date: "June 15, 2026",
    comment: "Stunning aesthetic! This bodysuit curves in all the right places. The back hook is gorgeous, and the French lace panels look incredible.",
    product: "Nocturne Lace Bodysuit"
  }
];
