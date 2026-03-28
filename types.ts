export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  commission: number;
  url: string;
  img?: string;
  review?: string;
  emoji?: string;
  desc?: string;
  tags?: string[];
  clicks?: number;
  convs?: number;
  earnings?: number;
  _ts?: number;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt?: string;
  author?: string;
  image?: string;
  category?: string;
  createdAt: string;
  published: boolean;
}

export interface Settings {
  affId: string;
  name: string;
  email: string;
}

export interface Category {
  name: string;
  icon: string;
  color: string;
  bg: string;
  builtin?: boolean;
}
