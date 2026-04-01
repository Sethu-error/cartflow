export interface Product {
  id: string;
  name: string;
  brand?: string;
  price: number;
  originalPrice?: number;
  discountLabel?: string;
  image: string;
  category: string;
  description: string;
  unit: string;
  weight?: string;
  options?: number;
}

export interface CartItem extends Product {
  quantity: number;
}
