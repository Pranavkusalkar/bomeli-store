"use client";

import React, { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { trackMetaEvent } from "@/lib/metaPixel";
import { CheckCircle2, AlertCircle, MessageCircle, X } from "lucide-react";

export function PaymentResultModal() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { clearCart } = useCart();

  const paymentStatus = searchParams.get("payment");
  const txnid = searchParams.get("txnid") || "";
  const mihpayid = searchParams.get("mihpayid") || "";
  const amount = searchParams.get("amount") || "";
  const name = searchParams.get("name") || "Customer";
  const shipping = searchParams.get("shipping") || "Complimentary Express Delivery";
  const awb = searchParams.get("awb") || "";
  const reason = searchParams.get("reason") || "Payment was cancelled or declined.";

  useEffect(() => {
    if (paymentStatus === "success") {
      clearCart();
      if (txnid && typeof window !== "undefined") {
        const purchaseKey = `bomeli_meta_purchase_${txnid}`;
        if (!window.sessionStorage.getItem(purchaseKey)) {
          trackMetaEvent("Purchase", {
            value: Number(amount) || 0,
            currency: "INR",
            content_type: "product",
            order_id: txnid,
          });
          window.sessionStorage.setItem(purchaseKey, "1");
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paymentStatus]);

  if (paymentStatus !== "success" && paymentStatus !== "failure") {
    return null;
  }

  const handleDismiss = () => {
    router.replace("/", { scroll: false });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-forest-900/75 backdrop-blur-sm"
        onClick={handleDismiss}
      />

      <div className="flex min-h-full items-center justify-center p-4 text-center">
        <div className="relative w-full max-w-md rounded-3xl bg-ivory-100 p-8 shadow-2xl border border-champagne-500/30">
          <button
            onClick={handleDismiss}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-sage-200/60 text-forest-700 transition"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>

          {paymentStatus === "success" ? (
            <div className="space-y-5">
              <div className="w-16 h-16 rounded-full bg-forest-800 text-champagne-400 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-forest-700 bg-sage-200/60 px-3 py-1 rounded-full inline-block">
                  PayU Payment Verified
                </span>
                <h3 className="font-serif text-2xl font-bold text-forest-900">
                  Thank you, {name}!
                </h3>
                {txnid && (
                  <p className="text-xs text-forest-600">
                    Order ID: <strong className="font-mono text-forest-900">{txnid}</strong>
                  </p>
                )}
                {mihpayid && (
                  <p className="text-xs text-forest-600">
                    PayU Ref: <strong className="font-mono text-forest-900">{mihpayid}</strong>
                  </p>
                )}
                {awb && (
                  <p className="text-xs text-forest-600">
                    Shipping AWB: <strong className="font-mono text-champagne-700">{awb}</strong>
                  </p>
                )}
              </div>

              <div className="bg-white rounded-2xl p-4 border border-sage-200 text-left text-xs space-y-2">
                {amount && (
                  <div className="flex justify-between border-b border-sage-100 pb-2">
                    <span className="text-forest-600">Amount Paid:</span>
                    <span className="font-bold text-forest-900">₹{amount} INR</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-forest-600">Shipping:</span>
                  <span className="font-semibold text-forest-900">{shipping}</span>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <a
                  href={`https://wa.me/917028276964?text=${encodeURIComponent(
                    `Hello BOMELI Skincare! I completed PayU order ${txnid} (PayU Ref: ${mihpayid}, ₹${amount} INR). Please share dispatch updates.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-[#25D366] hover:bg-[#1fb355] text-white rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Get Live Updates on WhatsApp</span>
                </a>

                <button
                  onClick={handleDismiss}
                  className="w-full py-2.5 bg-forest-800 hover:bg-forest-900 text-ivory-100 rounded-xl text-xs font-medium transition"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="w-16 h-16 rounded-full bg-red-100 text-red-700 mx-auto flex items-center justify-center">
                <AlertCircle className="w-9 h-9" />
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-red-700 bg-red-100 px-3 py-1 rounded-full inline-block">
                  Payment Incomplete
                </span>
                <h3 className="font-serif text-2xl font-bold text-forest-900">
                  Payment Not Completed
                </h3>
                <p className="text-xs text-forest-600">{reason}</p>
                {txnid && (
                  <p className="text-[11px] text-forest-500 font-mono">Ref: {txnid}</p>
                )}
              </div>

              <button
                onClick={handleDismiss}
                className="w-full py-3 bg-forest-800 hover:bg-forest-900 text-ivory-100 rounded-xl text-xs font-semibold uppercase tracking-wider transition"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
