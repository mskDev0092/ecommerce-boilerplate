export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  stock?: number;
  rating?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  username: string;
  role?: 'user' | 'seller' | 'admin';
}

export interface Category {
  name: string;
  count: number;
}