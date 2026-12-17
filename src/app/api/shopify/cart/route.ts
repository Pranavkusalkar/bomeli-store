import { NextResponse } from "next/server";
import { shopifyStorefrontRequest } from "@/lib/shopify";

type CartLineInput = {
  merchandiseId: string;
  quantity: number;
};

const CREATE_CART_MUTATION = `
  mutation BomeliCreateCart($lines: [CartLineInput!], $discountCodes: [String!]) {
    cartCreate(input: { lines: $lines, discountCodes: $discountCodes }) {
      cart {
        id
        checkoutUrl
        totalQuantity
        cost {
          subtotalAmount {
            amount
            currencyCode
          }
          totalAmount {
            amount
            currencyCode
          }
        }
        lines(first: 50) {
          nodes {
            id
            quantity
            merchandise {
              ... on ProductVariant {
                id
                title
                product {
                  title
                  handle
                }
              }
            }
          }
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { lines?: CartLineInput[]; discountCodes?: string[] };
    const lines = body.lines;
    const discountCodes = Array.isArray(body.discountCodes) ? body.discountCodes.filter((code) => code === "BOMELI2FOR699") : [];

    if (!Array.isArray(lines) || lines.length === 0 || lines.length > 50) {
      return NextResponse.json(
        { error: "Provide between 1 and 50 cart lines." },
        { status: 400 }
      );
    }

    const validLines = lines.map((line) => ({
      merchandiseId: String(line?.merchandiseId || ""),
      quantity: Math.floor(Number(line?.quantity)),
    }));

    if (
      validLines.some(
        (line) =>
          !line.merchandiseId.startsWith("gid://shopify/ProductVariant/") ||
          !Number.isInteger(line.quantity) ||
          line.quantity < 1 ||
          line.quantity > 50
      )
    ) {
      return NextResponse.json(
        { error: "Each cart line needs a valid Shopify variant ID and quantity from 1 to 50." },
        { status: 400 }
      );
    }

    const data = await shopifyStorefrontRequest<{
      cartCreate: {
        cart: {
          id: string;
          checkoutUrl: string;
          totalQuantity: number;
          cost: {
            subtotalAmount: { amount: string; currencyCode: string };
            totalAmount: { amount: string; currencyCode: string };
          };
        } | null;
        userErrors: { field: string[] | null; message: string }[];
      };
    }>(CREATE_CART_MUTATION, { lines: validLines, discountCodes });

    if (data.cartCreate.userErrors.length || !data.cartCreate.cart) {
      return NextResponse.json(
        {
          error:
            data.cartCreate.userErrors.map((item) => item.message).join("; ") ||
            "Shopify could not create the cart.",
        },
        { status: 422 }
      );
    }

    return NextResponse.json({ cart: data.cartCreate.cart });
  } catch (error) {
    console.error("Shopify cart creation failed:", error);
    return NextResponse.json(
      {
        error: "Unable to create a Shopify cart.",
        details: error instanceof Error ? error.message : "Unknown Shopify error.",
      },
      { status: 502 }
    );
  }
}
