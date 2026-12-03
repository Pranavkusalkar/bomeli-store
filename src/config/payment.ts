export const PAYMENT_CONFIG = {
  currency: "INR",
  currencySymbol: "₹",
  brandName: "BOMELI SKIN & HAIR CARE",
  supportContact: "+91 7028276964",
  supportInstagram: "@Bomeli_Skincare",

  // Supported gateway modes
  activeGateway: process.env.NEXT_PUBLIC_PAYMENT_GATEWAY || "payu",

  gateways: {
    payu: {
      name: "PayU India (UPI, GPay, PhonePe, Cards, NetBanking)",
      enabled: true,
      description: "256-bit SSL PayU Hosted Checkout supporting UPI, Cards & NetBanking",
    },
    razorpay: {
      name: "Razorpay (UPI, GPay, PhonePe, Cards, NetBanking)",
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_placeholder_key",
      enabled: false,
      description: "Fast UPI & Card checkout trusted across India",
    },
    cashfree: {
      name: "Cashfree Payments",
      appId: process.env.NEXT_PUBLIC_CASHFREE_APP_ID || "cf_test_placeholder_id",
      enabled: false,
    },
    phonepe: {
      name: "PhonePe PG",
      merchantId: process.env.NEXT_PUBLIC_PHONEPE_MERCHANT_ID || "M_TEST",
      enabled: false,
    },
    whatsapp_direct: {
      name: "WhatsApp Direct Concierge Order",
      phone: "+91 7028276964",
      enabled: true,
    },
  },

  shipping: {
    standardRate: 0, // Complimentary promotional shipping
    freeShippingThreshold: 0,
    estimatedDays: "2–4 Business Days across India",
  },
};
