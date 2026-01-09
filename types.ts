
export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  productId: string;
  productName: string;
  totalPrice: number;
  date: string;
  status: 'pending' | 'completed' | 'cancelled';
}

export interface SiteSettings {
  siteName: string;
  contactPhone: string;
  contactEmail: string;
  address: string;
}

export type View = 'home' | 'shop' | 'admin' | 'contact';
