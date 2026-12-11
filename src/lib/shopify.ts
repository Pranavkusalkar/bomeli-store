const SHOPIFY_API_VERSION = "2026-10";

type ShopifyGraphQLError = { message: string };

type ShopifyResponse<T> = {
  data?: T;
  errors?: ShopifyGraphQLError[];
};

function getShopifyConfig() {
  const domain = process.env.SHOPIFY_STORE_DOMAIN?.trim();
  const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN?.trim();

  if (!domain || !token) {
    throw new Error("Shopify is not configured. Check the Shopify environment variables in Vercel.");
  }

  const normalizedDomain = domain.replace(/^https?:\\/\\//, "").replace(/\\/$/, "");
  if (!/^[a-zA-Z0-9-]+\\.myshopify\\.com$/.test(normalizedDomain)) {
    throw new Error("SHOPIFY_STORE_DOMAIN must be your permanent .myshopify.com domain.");
  }

  return { domain: normalizedDomain, token };
}

export async function shopifyStorefrontRequest<T>(
  query: string,
  variables: Record<string, unknown> = {}
): Promise<T> {
  const { domain, token } = getShopifyConfig();
  const response = await fetch(
    `https://${domain}/api/${SHOPIFY_API_VERSION}/graphql.json`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": token,
      },
      body: JSON.stringify({ query, variables }),
      cache: "no-store",
    }
  );

  const payload = (await response.json()) as ShopifyResponse<T>;
  if (!response.ok || payload.errors?.length || !payload.data) {
    const message = payload.errors?.map((error) => error.message).join("; ");
    throw new Error(message || `Shopify request failed with status ${response.status}.`);
  }

  return payload.data;
}
