import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/products";
import ProductClient from "./ProductClient";

export const revalidate = 0;

export default async function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = await getProductBySlug(params.slug);

  if (!product) notFound();

  return <ProductClient product={product} />;
}
