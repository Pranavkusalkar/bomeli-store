import type { Metadata } from "next";
import { ShopifyProductDetail } from "@/components/sections/ShopifyProductDetail";
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const { handle } = await params;
  return { title: `${handle.replace(/-/g, " ")} | BOMELI`, description: "Discover product details and shop the BOMELI skincare collection." };
}
export default async function ProductPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  return <ShopifyProductDetail handle={handle} />;
}
