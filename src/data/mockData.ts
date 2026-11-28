import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Oversized Silk Blend Blazer',
    brand: 'ATELIER LAB',
    price: 285,
    originalPrice: 340,
    category: 'Outerwear',
    rating: 4.9,
    reviewsCount: 128,
    isNew: true,
    isBestSeller: true,
    stock: 14,
    colors: [
      { name: 'Obsidian Black', hex: '#121212' },
      { name: 'Sand Beige', hex: '#d4c5b9' },
      { name: 'Sage Velvet', hex: '#6b7a6e' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1550614000-4895a10e1bfd?q=80&w=900&auto=format&fit=crop'
    ],
    description: 'Masterfully tailored double-breasted blazer featuring relaxed shoulders, Italian silk-wool blend structure, and hand-finished horn buttons.',
    details: ['Double-breasted closure', 'Padded structure shoulders', 'Interior slip pockets', 'Dry clean only'],
    material: '70% Fine Wool, 30% Mulberry Silk',
    fit: 'Relaxed Tailored Fit'
  },
  {
    id: 'prod-2',
    name: 'Pleated Minimalist Trousers',
    brand: 'ATELIER LAB',
    price: 165,
    category: 'Women',
    rating: 4.8,
    reviewsCount: 94,
    isBestSeller: true,
    stock: 22,
    colors: [
      { name: 'Charcoal', hex: '#2c2e33' },
      { name: 'Off White', hex: '#ededed' },
      { name: 'Warm Mocha', hex: '#5c4538' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=900&auto=format&fit=crop'
    ],
    description: 'High-waisted trousers with precise front pleats, fluid drape, and concealed tab closure for an effortless silhouette.',
    details: ['Front pleats', 'Concealed zip & tab', 'Wide leg fluid silhouette', 'Wrinkle resistant'],
    material: '65% Rayon, 35% Eco-Tencel',
    fit: 'High-Waist Wide Leg'
  },
  {
    id: 'prod-3',
    name: 'Structured Trench Overcoat',
    brand: 'NORDIC EDITION',
    price: 420,
    originalPrice: 480,
    category: 'Outerwear',
    rating: 5.0,
    reviewsCount: 64,
    isNew: true,
    stock: 8,
    colors: [
      { name: 'Camel Gold', hex: '#c19a6b' },
      { name: 'Midnight Navy', hex: '#17202a' }
    ],
    sizes: ['S', 'M', 'L'],
    images: [
      'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=900&auto=format&fit=crop'
    ],
    description: 'Iconic double-breasted trench constructed from storm-repellent gabardine cotton with a detachable belt and custom matte hardware.',
    details: ['Water-resistant weave', 'Storm flap panel', 'Detachable waist belt', 'Deep welt pockets'],
    material: '100% Organic Gabardine Cotton',
    fit: 'Classic Trench Fit'
  },
  {
    id: 'prod-4',
    name: 'Heavyweight Cashmere Knit Sweater',
    brand: 'ATELIER ESSENTIALS',
    price: 240,
    category: 'Men',
    rating: 4.7,
    reviewsCount: 112,
    stock: 19,
    colors: [
      { name: 'Cream Oat', hex: '#e8e2d5' },
      { name: 'Slate Grey', hex: '#4a5568' },
      { name: 'Forest Moss', hex: '#2f4f4f' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1610652492500-ded49ceeb378?q=80&w=900&auto=format&fit=crop'
    ],
    description: 'Plush 7-gauge Mongolian cashmere crewneck knit designed for timeless warmth, ribbed cuffs, and superior cloud-soft tactile comfort.',
    details: ['7-gauge Grade-A Cashmere', 'Ribbed collar and cuffs', 'Pill-resistant finish'],
    material: '100% Mongolian Cashmere',
    fit: 'Regular Fit'
  },
  {
    id: 'prod-5',
    name: 'Sculptural Leather Tote Bag',
    brand: 'STUDIO FORM',
    price: 310,
    category: 'Accessories',
    rating: 4.9,
    reviewsCount: 88,
    isBestSeller: true,
    stock: 5,
    colors: [
      { name: 'Espresso Leather', hex: '#3b2f2f' },
      { name: 'Cognac Brown', hex: '#8b4513' },
      { name: 'Matte Jet', hex: '#1c1c1c' }
    ],
    sizes: ['One Size'],
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=900&auto=format&fit=crop'
    ],
    description: 'Architectural leather shopper with magnetic top clasp, suede lining, and detachable zipped internal pouch.',
    details: ['Full-grain calfskin leather', 'Suede interior finish', 'Includes removable zip pouch', 'Fits 15-inch laptop'],
    material: '100% Italian Full-Grain Leather',
    fit: 'Dimensions: 38cm x 30cm x 14cm'
  },
  {
    id: 'prod-6',
    name: 'Minimalist Chunky Leather Boots',
    brand: 'SOLE CRAFT',
    price: 290,
    originalPrice: 325,
    category: 'Accessories',
    rating: 4.8,
    reviewsCount: 73,
    isNew: true,
    stock: 11,
    colors: [
      { name: 'Nero Black', hex: '#0f0f0f' },
      { name: 'Deep Olive', hex: '#3d4035' }
    ],
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=900&auto=format&fit=crop'
    ],
    description: 'Handcrafted lug-sole boots engineered with supple waterproof calf leather, elastic side goring, and ultra-light rubber soles.',
    details: ['Vibram lug rubber sole', 'Elastic side gussets', 'Hand-stitched welt construction', 'Cushioned footbed'],
    material: 'Smooth Italian Calf Leather',
    fit: 'True to Size'
  },
  {
    id: 'prod-7',
    name: 'Relaxed Silk Linen Shirt',
    brand: 'ATELIER LAB',
    price: 145,
    category: 'Men',
    rating: 4.6,
    reviewsCount: 52,
    stock: 16,
    colors: [
      { name: 'Pure White', hex: '#ffffff' },
      { name: 'Sand Shell', hex: '#f4ede2' },
      { name: 'Sky Blue', hex: '#b0c4de' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=900&auto=format&fit=crop'
    ],
    description: 'Breezy spread-collar shirt woven from airy European flax linen blended with silk for subtle luster.',
    details: ['Camp collar design', 'Mother of pearl buttons', 'Breathable open weave'],
    material: '75% Flax Linen, 25% Silk',
    fit: 'Relaxed Cut'
  },
  {
    id: 'prod-8',
    name: 'Asymmetric Satin Slip Dress',
    brand: 'NORDIC EDITION',
    price: 210,
    category: 'Women',
    rating: 4.9,
    reviewsCount: 145,
    isBestSeller: true,
    stock: 9,
    colors: [
      { name: 'Emerald', hex: '#0f5257' },
      { name: 'Champagne', hex: '#e6c687' },
      { name: 'Midnight Black', hex: '#111111' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=900&auto=format&fit=crop'
    ],
    description: 'Fluid bias-cut gown crafted in heavyweight Japanese satin with delicate adjustable straps and a side split hem.',
    details: ['Bias cut drape', 'Adjustable spaghetti straps', 'Side slit seam', 'Concealed zip back'],
    material: '100% Heavyweight Japanese Satin Poly',
    fit: 'Slim Fitted Silhouette'
  }
];

export const MOCK_ORDERS = [
  {
    id: 'ORD-98241',
    date: '2026-03-28',
    items: [
      {
        product: INITIAL_PRODUCTS[0],
        selectedSize: 'M',
        selectedColor: 'Obsidian Black',
        quantity: 1
      },
      {
        product: INITIAL_PRODUCTS[1],
        selectedSize: 'M',
        selectedColor: 'Charcoal',
        quantity: 1
      }
    ],
    totalAmount: 450.00,
    discount: 0,
    shipping: 0,
    status: 'Quality Check' as const,
    estimatedDelivery: 'April 2, 2026',
    trackingCode: 'AT-88492041-US',
    shippingAddress: {
      fullName: 'Sophia Sterling',
      street: '742 Fifth Avenue, Suite 12',
      city: 'New York',
      zipCode: '10019',
      country: 'United States'
    }
  }
];