// Mock catalog. Prices in INR. `mrp` is the struck-through original price.
// `unit` is what one quantity buys. `img` is an emoji used as the product image.
export const CATEGORIES = [
  { id: 'all', label: 'All', icon: '🛒' },
  { id: 'pots', label: 'Pots & Planters', icon: '🪴' },
  { id: 'plants', label: 'Plants', icon: '🌱' },
  { id: 'seeds', label: 'Seeds & Bulbs', icon: '🌻' },
  { id: 'tools', label: 'Tools', icon: '🧤' },
  { id: 'care', label: 'Soil & Care', icon: '🌿' },
]

export const PRODUCTS = [
  // Pots & Planters
  { id: 'p1', name: 'Terracotta Clay Pot', category: 'pots', img: '🪴', price: 149, mrp: 220, unit: '8 inch · 1 pc', rating: 4.4, reviews: 2310 },
  { id: 'p2', name: 'Ceramic Glazed Planter', category: 'pots', img: '🏺', price: 399, mrp: 599, unit: '6 inch · 1 pc', rating: 4.6, reviews: 1290 },
  { id: 'p3', name: 'Hanging Planter Basket', category: 'pots', img: '🧺', price: 299, mrp: 450, unit: '1 pc + chain', rating: 4.3, reviews: 870 },
  { id: 'p4', name: 'Plastic Nursery Pots', category: 'pots', img: '🟫', price: 199, mrp: 320, unit: 'Set of 10', rating: 4.2, reviews: 4100 },
  { id: 'p5', name: 'Metal Bucket Planter', category: 'pots', img: '🪣', price: 349, mrp: 500, unit: '7 inch · 1 pc', rating: 4.1, reviews: 540 },
  { id: 'p6', name: 'Window Railing Planter', category: 'pots', img: '🪟', price: 499, mrp: 750, unit: '24 inch · 1 pc', rating: 4.5, reviews: 760 },

  // Plants
  { id: 'g1', name: 'Money Plant (Pothos)', category: 'plants', img: '🌿', price: 199, mrp: 299, unit: 'Live plant + pot', rating: 4.5, reviews: 5120 },
  { id: 'g2', name: 'Snake Plant', category: 'plants', img: '🪴', price: 349, mrp: 499, unit: 'Live plant + pot', rating: 4.6, reviews: 3890 },
  { id: 'g3', name: 'Red Rose Plant', category: 'plants', img: '🌹', price: 249, mrp: 350, unit: 'Live plant + pot', rating: 4.3, reviews: 2210 },
  { id: 'g4', name: 'Tulsi (Holy Basil)', category: 'plants', img: '🌱', price: 129, mrp: 199, unit: 'Live plant + pot', rating: 4.4, reviews: 1670 },
  { id: 'g5', name: 'Aloe Vera', category: 'plants', img: '🌵', price: 179, mrp: 260, unit: 'Live plant + pot', rating: 4.5, reviews: 2980 },
  { id: 'g6', name: 'Marigold (Genda)', category: 'plants', img: '🌼', price: 99, mrp: 150, unit: 'Live plant + pot', rating: 4.2, reviews: 1340 },
  { id: 'g7', name: 'Peace Lily', category: 'plants', img: '🌸', price: 299, mrp: 420, unit: 'Live plant + pot', rating: 4.4, reviews: 980 },
  { id: 'g8', name: 'Lucky Bamboo (2 layer)', category: 'plants', img: '🎋', price: 259, mrp: 380, unit: 'Live plant + vase', rating: 4.3, reviews: 1120 },

  // Seeds & Bulbs
  { id: 's1', name: 'Sunflower Seeds', category: 'seeds', img: '🌻', price: 49, mrp: 90, unit: '50 seeds', rating: 4.2, reviews: 3200 },
  { id: 's2', name: 'Tomato Seeds (Hybrid)', category: 'seeds', img: '🍅', price: 59, mrp: 99, unit: '100 seeds', rating: 4.1, reviews: 2850 },
  { id: 's3', name: 'Tulip Bulbs', category: 'seeds', img: '🌷', price: 199, mrp: 320, unit: 'Pack of 5', rating: 4.4, reviews: 760 },
  { id: 's4', name: 'Coriander Seeds', category: 'seeds', img: '🌿', price: 39, mrp: 70, unit: '100 g', rating: 4.0, reviews: 1560 },
  { id: 's5', name: 'Hibiscus Seeds', category: 'seeds', img: '🌺', price: 69, mrp: 120, unit: '30 seeds', rating: 4.2, reviews: 690 },

  // Tools
  { id: 't1', name: 'Garden Hand Trowel', category: 'tools', img: '🛠️', price: 149, mrp: 250, unit: 'Stainless steel', rating: 4.3, reviews: 1890 },
  { id: 't2', name: 'Pruning Shears', category: 'tools', img: '✂️', price: 249, mrp: 400, unit: '8 inch bypass', rating: 4.5, reviews: 2310 },
  { id: 't3', name: 'Gardening Gloves', category: 'tools', img: '🧤', price: 99, mrp: 180, unit: '1 pair', rating: 4.2, reviews: 3450 },
  { id: 't4', name: 'Watering Can', category: 'tools', img: '🚿', price: 299, mrp: 450, unit: '5 litre', rating: 4.4, reviews: 980 },
  { id: 't5', name: 'Spray Bottle (Mister)', category: 'tools', img: '💦', price: 129, mrp: 220, unit: '500 ml', rating: 4.1, reviews: 1230 },
  { id: 't6', name: '3-Piece Tool Set', category: 'tools', img: '🧰', price: 449, mrp: 700, unit: 'Trowel · fork · weeder', rating: 4.6, reviews: 640 },

  // Soil & Care
  { id: 'c1', name: 'Potting Soil Mix', category: 'care', img: '🟤', price: 199, mrp: 300, unit: '5 kg bag', rating: 4.3, reviews: 4200 },
  { id: 'c2', name: 'Organic Vermicompost', category: 'care', img: '🌱', price: 149, mrp: 250, unit: '5 kg bag', rating: 4.5, reviews: 3100 },
  { id: 'c3', name: 'Cocopeat Block', category: 'care', img: '🟫', price: 99, mrp: 170, unit: '5 kg expands to 75 L', rating: 4.4, reviews: 1870 },
  { id: 'c4', name: 'Neem Oil Pest Spray', category: 'care', img: '🧴', price: 179, mrp: 280, unit: '250 ml', rating: 4.2, reviews: 1450 },
  { id: 'c5', name: 'NPK Fertilizer', category: 'care', img: '🧪', price: 129, mrp: 220, unit: '900 g', rating: 4.3, reviews: 2210 },
]

export function discountPct(p) {
  if (!p.mrp || p.mrp <= p.price) return 0
  return Math.round(((p.mrp - p.price) / p.mrp) * 100)
}
