import type { Product } from "@/types/product";
import productsJson from "@/data/products.json";

const products = productsJson as Product[];

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: Product["category"]): Product[] {
  return products.filter((p) => p.category === category);
}

const demoImages: Record<string, string[]> = {
  "vysh-001": [
    "https://images.unsplash.com/photo-1609709295948-17d77cb2a69b?w=800&h=1000&fit=crop&crop=top",
    "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&h=1000&fit=crop&crop=top",
    "https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?w=800&h=1000&fit=crop&crop=top",
  ],
  "vysh-002": [
    "https://images.unsplash.com/photo-1603251578711-3290ca1a0187?w=800&h=1000&fit=crop&crop=top",
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=1000&fit=crop&crop=top",
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&h=1000&fit=crop&crop=top",
  ],
  "vysh-003": [
    "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&h=1000&fit=crop&crop=top",
    "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&h=1000&fit=crop&crop=top",
    "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&h=1000&fit=crop&crop=top",
  ],
  "vysh-004": [
    "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&h=1000&fit=crop&crop=top",
    "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&h=1000&fit=crop&crop=top",
    "https://images.unsplash.com/photo-1434389677669-e08b4cda3a35?w=800&h=1000&fit=crop&crop=top",
  ],
  "vysh-005": [
    "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&h=1000&fit=crop&crop=top",
    "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=800&h=1000&fit=crop&crop=top",
    "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&h=1000&fit=crop&crop=top",
  ],
  "vysh-006": [
    "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&h=1000&fit=crop&crop=top",
    "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&h=1000&fit=crop&crop=top",
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=1000&fit=crop&crop=top",
  ],
};

const fallbackImage = "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&h=1000&fit=crop&crop=top";

export function getProductImageUrl(product: Product): string {
  return demoImages[product.id]?.[0] ?? fallbackImage;
}

export function getProductImages(product: Product): string[] {
  return demoImages[product.id] ?? [fallbackImage];
}
