export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  image?: string;
  lastUpdated: string;
}

export type ProductStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';
