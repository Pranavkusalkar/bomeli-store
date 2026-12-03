export interface ShippingRate {
  id: string;
  name: string;
  price: number;
  estimatedDelivery: string;
  badge?: string;
  description: string;
}

export const SHIPPING_RATES: ShippingRate[] = [
  {
    id: "standard_free",
    name: "Complimentary Express Delivery",
    price: 0,
    estimatedDelivery: "3–5 Business Days",
    badge: "Free",
    description: "Insured surface transit with real-time SMS & WhatsApp alerts across all India PIN codes.",
  },
  {
    id: "priority_air",
    name: "Priority Air Courier (Bluedart / Delhivery Express)",
    price: 99,
    estimatedDelivery: "1–2 Business Days",
    badge: "Fastest",
    description: "Priority air transit with direct doorstep signature dispatch.",
  },
  {
    id: "cash_on_delivery",
    name: "Cash On Delivery (COD) Handling",
    price: 49,
    estimatedDelivery: "3–5 Business Days",
    badge: "COD",
    description: "Verified Cash on Delivery handling fee with OTP verification at delivery.",
  },
];

export const PAYMENT_GATEWAY_CONFIG = {
  currency: "INR",
  currencySymbol: "₹",
  brandName: "BOMELI SKIN & HAIR CARE",
  merchantPhone: "+91 7028276964",
  merchantInstagram: "@Bomeli_Skincare",

  // Supported gateway providers
  providers: {
    payu: {
      name: "PayU Hosted Checkout (UPI, Cards, NetBanking)",
      enabled: true,
    },
    razorpay: {
      name: "Razorpay Standard Checkout",
      enabled: false,
      scriptUrl: "https://checkout.razorpay.com/v1/checkout.js",
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_placeholder",
    },
    cashfree: {
      name: "Cashfree PG",
      enabled: false,
    },
    phonepe: {
      name: "PhonePe PG",
      enabled: false,
    },
    upi_qr: {
      name: "Dynamic UPI Direct (GPay, PhonePe, Paytm, BHIM)",
      vpa: "bomeliskincare@upi", // Configurable VPA
      enabled: true,
    },
  },

  logisticsPartners: [
    { name: "Shiprocket", code: "SR", status: "Connected API Hook" },
    { name: "Delhivery", code: "DEL", status: "Connected API Hook" },
    { name: "Bluedart", code: "BD", status: "Priority Air Partner" },
  ],
};
