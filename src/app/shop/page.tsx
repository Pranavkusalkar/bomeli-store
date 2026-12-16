import type { Metadata } from "next";
import { ShopCatalogue } from "@/components/sections/ShopCatalogue";
export const metadata: Metadata = { title: "Shop Skincare | BOMELI", description: "Explore the BOMELI skincare collection and discover thoughtful daily skincare essentials." };
export default function ShopPage() { return <ShopCatalogue />; }
