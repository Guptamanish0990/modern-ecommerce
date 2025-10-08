export type Product = {
  id: number;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  category: 'electronics' | 'fashion' | 'home';
  image: string;     // thumbnail
  gallery?: string[]; // big images
  badge?: string;
};

export type ProductsResponse = { items: Product[] };
