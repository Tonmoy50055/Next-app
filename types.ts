export interface TProductSize {
  size: string;
  isAvailable: boolean;
}

export interface TProduct {
  id: string;

  name: string;
  code: string;

  price: number;
  discountedPrice?: number;
  saveUpTo?: number;

  sizes: TProductSize[];

  details: string;
  images: string[];

  category: string;
  specialCategory?: string | null;

  inStock: boolean;
  isNew: boolean;
}
