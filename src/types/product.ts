export interface Product {
  id: string;
  category: string;
  brand: string;
  title: string;
  description: string;
  features: string[];
  cementType?: string | null;
  grade?: string | null;
  bagWeightKg?: number;
  price: {
    amount: number;
    currency: string;
    unit: string;
  };
  recommended: boolean;
  recommendedFor: string[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  minOrderQty: number;
  imageUrl: string;
  tags: string[];
}

export interface Category {
  id: string;
  title: string;
  description: string;
  icon: string;
  imageUrl: string;
  featured: boolean;
}