export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compare_at_price: number | null;
  brand_id: string | null;
  category_id: string | null;
  images: string[];
  sizes: number[];
  colors: string[];
  stock: number;
  rating: number;
  review_count: number;
  is_featured: boolean;
  is_new: boolean;
  is_bestseller: boolean;
  brands?: { name: string; slug: string } | null;
  categories?: { name: string; slug: string } | null;
};

export type Brand = { id: string; name: string; slug: string; logo_url: string | null; description: string | null };
export type Category = { id: string; name: string; slug: string; description: string | null; image_url: string | null };

export type CartItem = {
  productId: string;
  name: string;
  image: string;
  price: number;
  size: number;
  color: string;
  quantity: number;
  slug: string;
};
