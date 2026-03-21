import { supabase } from "@/lib/supabase";
import type { Product } from "@/types/product";

export async function getAllProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Failed to fetch products:", error.message);
    return [];
  }

  return data as Product[];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) {
    return null;
  }

  return data as Product;
}

export async function getProductById(id: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    return null;
  }

  return data as Product;
}

export async function getProductsByCategory(
  category: Product["category"]
): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("category", category)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Failed to fetch products by category:", error.message);
    return [];
  }

  return data as Product[];
}

export function getProductImageUrl(product: Product): string {
  if (product.image && product.image.startsWith("http")) {
    return product.image;
  }
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (supabaseUrl && product.image) {
    return `${supabaseUrl}/storage/v1/object/public/products/${product.image}`;
  }
  return product.image || "/placeholder.jpg";
}

export function getProductImages(product: Product): string[] {
  const images = product.images?.length ? product.images : [product.image];

  return images.map((img) => {
    if (img.startsWith("http")) return img;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (supabaseUrl) {
      return `${supabaseUrl}/storage/v1/object/public/products/${img}`;
    }
    return img;
  });
}
