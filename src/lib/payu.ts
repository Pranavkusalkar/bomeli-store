import crypto from "crypto";

export interface PayUHashParams {
  key: string;
  txnid: string;
  amount: string;
  productinfo: string;
  firstname: string;
  email: string;
  udf1?: string;
  udf2?: string;
  udf3?: string;
  udf4?: string;
  udf5?: string;
}

export function sanitizePayUField(value: string, maxLength = 100): string {
  return value.replace(/[|\r\n]+/g, " ").trim().slice(0, maxLength);
}

export function getRequestBaseUrl(request: Request): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/+$/, "");

  const proto =
    request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || "https";
  const host =
    request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ||
    request.headers.get("host")?.trim();

  if (host) {
    const scheme =
      host.startsWith("localhost") || host.startsWith("127.") ? "http" : proto;
    return `${scheme}://${host}`;
  }

  return new URL(request.url).origin;
}

export function getPayUConfig() {
  const key = (process.env.PAYU_MERCHANT_KEY || "").trim();
  const salt = (process.env.PAYU_MERCHANT_SALT || "").trim();
  const env = (process.env.PAYU_ENV || "test").trim().toLowerCase();

  const isConfigured = Boolean(
    key && salt && !key.includes("placeholder") && !salt.includes("placeholder")
  );

  const actionUrl =
    env === "production" || env === "live"
      ? "https://secure.payu.in/_payment"
      : "https://test.payu.in/_payment";

  return { key, salt, env, isConfigured, actionUrl };
}

/**
 * Generates PayU request SHA-512 hash:
 * sha512(key|txnid|amount|productinfo|firstname|email|udf1|udf2|udf3|udf4|udf5||||||SALT)
 */
export function generatePayURequestHash(params: PayUHashParams, salt: string): string {
  const sequence = [
    params.key,
    params.txnid,
    params.amount,
    params.productinfo,
    params.firstname,
    params.email,
    params.udf1 || "",
    params.udf2 || "",
    params.udf3 || "",
    params.udf4 || "",
    params.udf5 || "",
    "",
    "",
    "",
    "",
    "",
    salt,
  ].join("|");

  return crypto.createHash("sha512").update(sequence).digest("hex").toLowerCase();
}

/**
 * Verifies PayU callback reverse SHA-512 hash:
 * sha512([additionalCharges|]SALT|status||||||udf5|udf4|udf3|udf2|udf1|email|firstname|productinfo|amount|txnid|key)
 */
export function verifyPayUResponseHash(
  fields: Record<string, string>,
  salt: string
): boolean {
  const receivedHash = (fields.hash || "").toLowerCase();
  if (!receivedHash) return false;

  const baseParts = [
    salt,
    fields.status || "",
    "",
    "",
    "",
    "",
    "",
    fields.udf5 || "",
    fields.udf4 || "",
    fields.udf3 || "",
    fields.udf2 || "",
    fields.udf1 || "",
    fields.email || "",
    fields.firstname || "",
    fields.productinfo || "",
    fields.amount || "",
    fields.txnid || "",
    fields.key || "",
  ];

  const sequence = fields.additionalCharges
    ? [fields.additionalCharges, ...baseParts].join("|")
    : baseParts.join("|");

  const expectedHash = crypto
    .createHash("sha512")
    .update(sequence)
    .digest("hex")
    .toLowerCase();

  if (receivedHash.length !== expectedHash.length) return false;
  return crypto.timingSafeEqual(
    Buffer.from(receivedHash, "utf8"),
    Buffer.from(expectedHash, "utf8")
  );
}
