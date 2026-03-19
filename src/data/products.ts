export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  ingredients: string[];
  benefits: string[];
  image: string;
  category: string;
  rating: number;
  reviews: number;
}

export const categories = [
  "Skincare",
  "Haircare",
  "Wellness",
  "Supplements"
];

export const products: Product[] = [
  {
    id: "p1",
    name: "Kumkumadi Radiance Face Oil",
    price: 650,
    description: "An authentic Ayurvedic formulation containing pure saffron, lotus extracts, and 26 precious herbs. This miraculous oil illuminates the complexion, smooths fine lines, and reduces blemishes for a natural, youthful glow.",
    ingredients: ["Saffron (Crocus sativus)", "Sandalwood (Santalum album)", "Lotus (Nelumbo nucifera)", "Manjistha (Rubia cordifolia)", "Sesame Oil"],
    benefits: ["Brightens dull skin", "Reduces pigmentation", "Anti-aging properties", "Deeply moisturizes"],
    image: "https://picsum.photos/seed/kumkumadi/600/600",
    category: "Skincare",
    rating: 4.8,
    reviews: 124
  },
  {
    id: "p2",
    name: "Bhringraj Hair Growth Therapy",
    price: 450,
    description: "A potent hair oil infused with Bhringraj, known as the 'King of Hair' in Ayurveda. It deeply nourishes the scalp, strengthens hair follicles, and promotes thick, lustrous hair growth while preventing premature graying.",
    ingredients: ["Bhringraj (Eclipta prostrata)", "Amla (Phyllanthus emblica)", "Brahmi (Bacopa monnieri)", "Coconut Oil", "Castor Oil"],
    benefits: ["Promotes hair growth", "Reduces hair fall", "Prevents premature graying", "Nourishes scalp"],
    image: "https://picsum.photos/seed/bhringraj/600/600",
    category: "Haircare",
    rating: 4.9,
    reviews: 89
  },
  {
    id: "p3",
    name: "Ashwagandha Stress Relief",
    price: 380,
    description: "Premium Ashwagandha root extract capsules to help your body manage stress, boost energy levels, and improve overall vitality. A powerful adaptogen used for centuries in Ayurvedic medicine.",
    ingredients: ["Organic Ashwagandha Root Extract (Withania somnifera)", "Black Pepper Extract (for absorption)"],
    benefits: ["Reduces stress and anxiety", "Improves sleep quality", "Boosts energy and stamina", "Supports immune system"],
    image: "https://picsum.photos/seed/ashwagandha/600/600",
    category: "Supplements",
    rating: 4.7,
    reviews: 215
  },
  {
    id: "p4",
    name: "Turmeric & Neem Purifying Cleanser",
    price: 320,
    description: "A gentle, soap-free face wash that combines the antibacterial properties of Neem with the brightening power of Turmeric. Effectively removes impurities while maintaining the skin's natural moisture balance.",
    ingredients: ["Neem Extract (Azadirachta indica)", "Turmeric Extract (Curcuma longa)", "Aloe Vera", "Honey"],
    benefits: ["Clears acne and blemishes", "Purifies skin", "Evens skin tone", "Gentle on sensitive skin"],
    image: "https://picsum.photos/seed/neemcleanser/600/600",
    category: "Skincare",
    rating: 4.6,
    reviews: 156
  },
  {
    id: "p5",
    name: "Triphala Digestive Support",
    price: 350,
    description: "A traditional Ayurvedic blend of three fruits (Amalaki, Bibhitaki, and Haritaki) that gently cleanses and detoxifies the digestive system while supporting regular bowel movements and nutrient absorption.",
    ingredients: ["Amalaki (Phyllanthus emblica)", "Bibhitaki (Terminalia bellirica)", "Haritaki (Terminalia chebula)"],
    benefits: ["Promotes healthy digestion", "Gentle detoxification", "Supports regular bowel movements", "Rich in antioxidants"],
    image: "https://picsum.photos/seed/triphala/600/600",
    category: "Wellness",
    rating: 4.8,
    reviews: 342
  },
  {
    id: "p6",
    name: "Rose & Sandalwood Hydrating Mist",
    price: 300,
    description: "A refreshing facial mist made from pure Kannauj roses and soothing sandalwood. Instantly hydrates, tones, and revitalizes tired skin while uplifting the senses with its natural floral aroma.",
    ingredients: ["Pure Rose Water (Rosa damascena)", "Sandalwood Extract (Santalum album)", "Glycerin"],
    benefits: ["Instantly hydrates skin", "Balances skin pH", "Tightens pores", "Soothes irritation"],
    image: "https://picsum.photos/seed/rosemist/600/600",
    category: "Skincare",
    rating: 4.9,
    reviews: 412
  }
];
