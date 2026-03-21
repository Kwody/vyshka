export interface Product {
  id: string;
  slug: string;
  name: string;
  name_uk: string;
  description: string;
  description_uk: string;
  price: number;
  currency: "UAH";
  image: string;
  images: string[];
  sizes: string[];
  category: "woman" | "man" | "child" | "unisex";
  type: string;
  region?: string | null;
  material?: string | null;
  in_stock: boolean;
  created_at?: string;
}

export type ProductCategory = Product["category"];
