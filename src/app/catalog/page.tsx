import { getAllProducts } from "@/lib/products";
import CatalogClient from "./CatalogClient";

export default async function CatalogPage() {
  const products = await getAllProducts();

  return <CatalogClient products={products} />;
}
