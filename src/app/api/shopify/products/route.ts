import { NextResponse } from "next/server";
import { shopifyStorefrontRequest } from "@/lib/shopify";

export const dynamic = "force-dynamic";

const PRODUCTS_QUERY = `
  query BomeliProducts {
    products(first: 20, sortKey: TITLE) {
      nodes {
        id
        handle
        title
        description
        availableForSale
        featuredImage {
          url
          altText
        }
        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }
        compareAtPriceRange {
          maxVariantPrice {
            amount
            currencyCode
          }
        }
        variants(first: 20) {
          nodes {
            id
            title
            availableForSale
            quantityAvailable
            price {
              amount
              currencyCode
            }
            compareAtPrice {
              amount
              currencyCode
            }
          }
        }
      }
    }
  }
`;

export async function GET() {
  try {
    const data = await shopifyStorefrontRequest<{
      products: { nodes: unknown[] };
    }>(PRODUCTS_QUERY);

    return NextResponse.json(
      { products: data.products.nodes },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("Shopify products request failed:", error);
    return NextResponse.json(
      {
        error: "Unable to load products from Shopify.",
        details: error instanceof Error ? error.message : "Unknown Shopify error.",
      },
      { status: 502 }
    );
  }
}
