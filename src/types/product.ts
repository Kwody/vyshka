export interface Product {
  id: string;
  slug: string;
  name: string;
  nameUk: string;
  description: string;
  descriptionUk: string;
  price: number;
  currency: "UAH";
  image: string;
  images?: string[];
  sizes: string[];
  category: "woman" | "man" | "child" | "unisex";
  region?: string;
  material?: string;
  inStock: boolean;
  createdAt?: string;
}

export type ProductCategory = Product["category"];
