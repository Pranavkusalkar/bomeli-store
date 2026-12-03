import { NextResponse } from "next/server";
import { getPayUConfig, getRequestBaseUrl, verifyPayUResponseHash } from "@/lib/payu";

export async function POST(request: Request) {
  const baseUrl = getRequestBaseUrl(request);

  try {
    const formData = await request.formData();
    const fields: Record<string, string> = {};
    formData.forEach((value, key) => {
      fields[key] = typeof value === "string" ? value : "";
    });

    const payu = getPayUConfig();
    if (!payu.isConfigured) {
      return NextResponse.redirect(
        `${baseUrl}/?payment=failure&reason=${encodeURIComponent("Gateway not configured")}`,
        303
      );
    }

    const isValidSignature = verifyPayUResponseHash(fields, payu.salt);
    const status = (fields.status || "").toLowerCase();
    const txnid = fields.txnid || "";
    const mihpayid = fields.mihpayid || "";
    const amount = fields.amount || "";
    const firstname = fields.firstname || "";
    const shipping = fields.udf1 || "";
    const awb = fields.udf3 || "";

    if (isValidSignature && status === "success") {
      const qs = new URLSearchParams({
        payment: "success",
        txnid,
        mihpayid,
        amount,
        name: firstname,
        shipping,
        awb,
      });
      return NextResponse.redirect(`${baseUrl}/?${qs.toString()}`, 303);
    }

    const reason = !isValidSignature
      ? "Signature verification failed"
      : fields.error_Message || fields.field9 || "Payment was not completed";

    const qs = new URLSearchParams({
      payment: "failure",
      txnid,
      reason,
    });
    return NextResponse.redirect(`${baseUrl}/?${qs.toString()}`, 303);
  } catch {
    return NextResponse.redirect(
      `${baseUrl}/?payment=failure&reason=${encodeURIComponent("Callback processing error")}`,
      303
    );
  }
}

export async function GET(request: Request) {
  const baseUrl = getRequestBaseUrl(request);
  return NextResponse.redirect(`${baseUrl}/`, 303);
}
