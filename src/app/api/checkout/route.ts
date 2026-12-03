import { NextResponse } from "next/server";
import { BOMELI_PRODUCT } from "@/data/products";
import { SHIPPING_RATES } from "@/config/shippingAndPayment";
import {
  generatePayURequestHash,
  getPayUConfig,
  getRequestBaseUrl,
  sanitizePayUField,
} from "@/lib/payu";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { items, customer, shippingRate, paymentMethod } = body;

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "Cart is empty. Please add at least one item." },
        { status: 400 }
      );
    }

    // Recompute authoritative order totals server-side
    const totalQuantity = items.reduce((sum: number, item: any) => {
      const qty = Math.max(1, Math.min(50, Math.floor(Number(item?.quantity) || 1)));
      return sum + qty;
    }, 0);

    const serverSubtotal = BOMELI_PRODUCT.price * totalQuantity;
    const matchedShipping =
      SHIPPING_RATES.find((rate) => rate.id === shippingRate?.id) || SHIPPING_RATES[0];
    const serverTotal = serverSubtotal + matchedShipping.price;

    const timestamp = Date.now();
    const randomSuffix = Math.floor(Math.random() * 9000 + 1000);
    const orderId = `BOMELI-${timestamp}-${randomSuffix}`;
    const trackingAwb = `BL-${Math.floor(Math.random() * 90000000 + 10000000)}IN`;

    // Cash on Delivery does not redirect to an online gateway
    if (paymentMethod === "cod") {
      return NextResponse.json({
        success: true,
        gateway: "cod",
        orderId,
        bomeliOrderRef: orderId,
        trackingAwb,
        amount: serverTotal,
        subtotal: serverSubtotal,
        shippingFee: matchedShipping.price,
        currency: "INR",
        paymentMethod: "cod",
        status: "cod_confirmed",
        message: "Cash on Delivery order confirmed. Courier dispatch scheduled.",
      });
    }

    // PayU India Hosted Checkout
    const payu = getPayUConfig();
    if (payu.isConfigured) {
      const firstname = sanitizePayUField(customer?.name || "", 60);
      const email = sanitizePayUField(customer?.email || "", 80);
      const phone = sanitizePayUField(
        String(customer?.phone || "").replace(/[^\d+]/g, ""),
        20
      );

      if (!firstname || !email || !phone) {
        return NextResponse.json(
          { error: "Name, email, and mobile number are required for PayU checkout." },
          { status: 400 }
        );
      }

      const amount = serverTotal.toFixed(2);
      const productinfo = sanitizePayUField(
        `${totalQuantity}x ${BOMELI_PRODUCT.name}`,
        100
      );
      const txnid = orderId.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 30);
      const udf1 = sanitizePayUField(matchedShipping.name, 80);
      const udf2 = sanitizePayUField(
        `${customer?.city || ""}, ${customer?.pincode || ""}`,
        80
      );
      const udf3 = trackingAwb;
      const udf4 = "";
      const udf5 = "";

      const hash = generatePayURequestHash(
        {
          key: payu.key,
          txnid,
          amount,
          productinfo,
          firstname,
          email,
          udf1,
          udf2,
          udf3,
          udf4,
          udf5,
        },
        payu.salt
      );

      const baseUrl = getRequestBaseUrl(request);
      const callbackUrl = `${baseUrl}/api/payu/callback`;

      return NextResponse.json({
        success: true,
        gateway: "payu",
        env: payu.env,
        actionUrl: payu.actionUrl,
        params: {
          key: payu.key,
          txnid,
          amount,
          productinfo,
          firstname,
          email,
          phone,
          surl: callbackUrl,
          furl: callbackUrl,
          udf1,
          udf2,
          udf3,
          udf4,
          udf5,
          hash,
        },
        bomeliOrderRef: txnid,
        trackingAwb,
        amount: serverTotal,
      });
    }

    // Fallback test simulation when PAYU_MERCHANT_KEY / PAYU_MERCHANT_SALT are not yet set
    return NextResponse.json({
      success: true,
      gateway: "payu_test_simulation",
      orderId: `sim_${orderId}`,
      bomeliOrderRef: orderId,
      trackingAwb,
      amount: serverTotal,
      subtotal: serverSubtotal,
      shippingFee: matchedShipping.price,
      currency: "INR",
      paymentMethod,
      status: "payment_authorized_test",
      message:
        "PayU keys are not configured yet — simulated test order placed. Add PAYU_MERCHANT_KEY and PAYU_MERCHANT_SALT to enable live PayU checkout.",
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Payment & shipping service error", details: err?.message },
      { status: 500 }
    );
  }
}
