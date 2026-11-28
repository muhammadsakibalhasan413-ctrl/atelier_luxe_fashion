export type Category = 'All' | 'Women' | 'Men' | 'Outerwear' | 'Accessories';

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  category: Category;
  rating: number;
  reviewsCount: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  stock: number;
  colors: { name: string; hex: string }[];
  sizes: string[];
  images: string[];
  description: string;
  details: string[];
  material: string;
  fit: string;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  totalAmount: number;
  discount: number;
  shipping: number;
  status: 'Order Placed' | 'Tailoring & Prep' | 'Quality Check' | 'Dispatched' | 'Delivered';
  estimatedDelivery: string;
  trackingCode: string;
  shippingAddress: {
    fullName: string;
    street: string;
    city: string;
    zipCode: string;
    country: string;
  };
}

export interface OutfitSelection {
  top?: Product;
  bottom?: Product;
  outerwear?: Product;
  footwear?: Product;
}