"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import { SHIPPING_RATES, ShippingRate } from "@/config/shippingAndPayment";
import {
  X,
  ShieldCheck,
  CreditCard,
  Smartphone,
  Building,
  CheckCircle2,
  Lock,
  ArrowRight,
  MessageCircle,
  AlertCircle,
  Loader2,
  Truck,
  Package,
  Calendar,
  Sparkles,
  QrCode,
} from "lucide-react";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const { cart, subtotal, clearCart } = useCart();

  // Form states
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [stateName, setStateName] = useState("");

  // Shipping selection
  const [selectedShipping, setSelectedShipping] = useState<ShippingRate>(SHIPPING_RATES[0]);

  // Payment selection
  const [selectedMethod, setSelectedMethod] = useState<"upi" | "card" | "netbanking" | "cod">("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Shipping Address & Carrier, 2: Payment Gateway, 3: Success
  const [loading, setLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const totalAmount = subtotal + selectedShipping.price;

  const handleNextToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !address || !city || !pincode || !stateName) {
      setErrorMsg("Please complete all required shipping fields.");
      return;
    }
    setErrorMsg("");
    setStep(2);
  };

  const handleProcessPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subtotal,
          shippingRate: selectedShipping,
          totalAmount,
          items: cart,
          customer: { name, phone, email, address, city, pincode, state: stateName },
          paymentMethod: selectedMethod,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to process payment");
      }

      setTimeout(() => {
        setLoading(false);
        setOrderComplete({
          orderId: data.bomeliOrderRef || `BOMELI-${Date.now()}`,
          trackingAwb: data.trackingAwb || `BL-${Math.floor(Math.random() * 9000000 + 1000000)}IN`,
          amount: totalAmount,
          shippingMethod: selectedShipping.name,
          paymentMethod: selectedMethod,
          name,
          phone,
          address: `${address}, ${city}, ${stateName} - ${pincode}`,
        });
        setStep(3);
        clearCart();
      }, 1600);
    } catch (err: any) {
      setLoading(false);
      setErrorMsg(err.message || "An error occurred during payment processing");
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-forest-900/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="flex min-h-full items-center justify-center p-3 sm:p-4 text-center">
        <div className="relative transform overflow-hidden rounded-3xl bg-ivory-100 text-left shadow-2xl transition-all w-full max-w-2xl border border-champagne-500/30">
          
          {/* Header & Step Indicator */}
          <div className="bg-forest-800 text-ivory-100 p-6 border-b border-forest-700">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-champagne-400 font-semibold">
                  BOMELI Secure Checkout & Shipping
                </span>
                <h3 className="font-serif text-2xl text-ivory-100 font-bold">
                  {step === 1 && "Shipping & Address"}
                  {step === 2 && "Payment Gateway"}
                  {step === 3 && "Order Confirmed"}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-forest-700 text-ivory-200 hover:text-white transition"
                aria-label="Close checkout"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Stepper Tabs */}
            {step !== 3 && (
              <div className="flex items-center gap-3 mt-4 text-xs">
                <button
                  onClick={() => setStep(1)}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-medium transition ${
                    step === 1
                      ? "bg-champagne-500 text-forest-900 font-bold"
                      : "bg-forest-700 text-ivory-200"
                  }`}
                >
                  <span>1. Delivery & Courier</span>
                </button>
                <div className="h-0.5 w-6 bg-forest-700" />
                <span
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-medium ${
                    step === 2
                      ? "bg-champagne-500 text-forest-900 font-bold"
                      : "bg-forest-700/60 text-ivory-200/60"
                  }`}
                >
                  2. Payment Gateway
                </span>
              </div>
            )}
          </div>

          {/* STEP 1: Shipping Address & Carrier Options */}
          {step === 1 && (
            <form onSubmit={handleNextToPayment} className="p-6 sm:p-8 space-y-6">
              
              {/* Order summary box */}
              <div className="p-4 rounded-2xl bg-white border border-sage-200 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-forest-600 uppercase font-medium">Cart Summary</span>
                  <p className="font-serif text-sm font-bold text-forest-900">
                    {cart.map((i) => `${i.quantity}x ${i.product.name}`).join(", ") || "1x BOMELI Glass Skin Foaming Face Wash"}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-forest-600 block">Product Subtotal</span>
                  <span className="font-serif text-lg font-bold text-forest-900">
                    ₹{subtotal} INR
                  </span>
                </div>
              </div>

              {/* Delivery Details */}
              <div className="space-y-3">
                <h4 className="text-xs uppercase tracking-widest font-bold text-forest-800 flex items-center gap-2">
                  <Package className="w-4 h-4 text-forest-600" />
                  <span>Delivery Address</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recipient Full Name *"
                    className="p-3 bg-white border border-sage-300 rounded-xl text-xs text-forest-900 outline-none focus:border-forest-700"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Mobile / WhatsApp Number (10 digits) *"
                    className="p-3 bg-white border border-sage-300 rounded-xl text-xs text-forest-900 outline-none focus:border-forest-700"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email for dispatch updates (Optional)"
                    className="p-3 bg-white border border-sage-300 rounded-xl text-xs text-forest-900 outline-none focus:border-forest-700 sm:col-span-2"
                  />
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House / Flat No., Street, Landmark *"
                    className="p-3 bg-white border border-sage-300 rounded-xl text-xs text-forest-900 outline-none focus:border-forest-700 sm:col-span-2"
                  />
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City *"
                    className="p-3 bg-white border border-sage-300 rounded-xl text-xs text-forest-900 outline-none focus:border-forest-700"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      value={stateName}
                      onChange={(e) => setStateName(e.target.value)}
                      placeholder="State *"
                      className="p-3 bg-white border border-sage-300 rounded-xl text-xs text-forest-900 outline-none focus:border-forest-700"
                    />
                    <input
                      type="text"
                      required
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="PIN Code *"
                      className="p-3 bg-white border border-sage-300 rounded-xl text-xs text-forest-900 outline-none focus:border-forest-700"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Carriers & Speeds */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs uppercase tracking-widest font-bold text-forest-800 flex items-center gap-2">
                  <Truck className="w-4 h-4 text-forest-600" />
                  <span>Select Shipping Method (Pan-India)</span>
                </h4>

                <div className="space-y-2.5">
                  {SHIPPING_RATES.map((rate) => {
                    const isSelected = selectedShipping.id === rate.id;
                    return (
                      <div
                        key={rate.id}
                        onClick={() => setSelectedShipping(rate)}
                        className={`p-3.5 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                          isSelected
                            ? "bg-white border-forest-800 shadow-md ring-1 ring-forest-800"
                            : "bg-white/70 border-sage-200 hover:border-forest-400"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              isSelected ? "border-forest-800" : "border-sage-400"
                            }`}
                          >
                            {isSelected && <div className="w-2 h-2 rounded-full bg-forest-800" />}
                          </div>

                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-forest-900">{rate.name}</span>
                              <span className="text-[10px] font-semibold px-2 py-0.2 rounded-full bg-sage-200 text-forest-800">
                                {rate.estimatedDelivery}
                              </span>
                            </div>
                            <p className="text-[11px] text-forest-600/80 mt-0.5">{rate.description}</p>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-xs font-serif font-bold text-forest-900">
                            {rate.price === 0 ? "FREE" : `+₹${rate.price}`}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Continue to Payment button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 bg-forest-800 hover:bg-forest-900 text-ivory-100 rounded-xl font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition duration-200 shadow-lg shadow-forest-900/15"
                >
                  <span>Continue to Payment Gateway (Total: ₹{totalAmount})</span>
                  <ArrowRight className="w-4 h-4 text-champagne-400" />
                </button>
              </div>

            </form>
          )}

          {/* STEP 2: Payment Gateway Selection & Processing */}
          {step === 2 && (
            <form onSubmit={handleProcessPayment} className="p-6 sm:p-8 space-y-6">
              
              {/* Order total & Shipping confirmation */}
              <div className="p-4 rounded-2xl bg-white border border-sage-200 space-y-2 text-xs">
                <div className="flex justify-between text-forest-600">
                  <span>Product Items ({cart.reduce((a, b) => a + b.quantity, 0)}x)</span>
                  <span>₹{subtotal} INR</span>
                </div>
                <div className="flex justify-between text-forest-600">
                  <span>Shipping ({selectedShipping.name})</span>
                  <span className="font-semibold text-forest-800">
                    {selectedShipping.price === 0 ? "FREE" : `₹${selectedShipping.price} INR`}
                  </span>
                </div>
                <div className="flex justify-between text-forest-600">
                  <span>Delivery Address:</span>
                  <span className="text-forest-900 font-medium truncate max-w-[220px]">
                    {address}, {city} ({pincode})
                  </span>
                </div>
                <div className="flex justify-between text-sm font-serif font-bold text-forest-900 pt-2 border-t border-sage-200">
                  <span>Final Payable Total</span>
                  <span className="text-lg">₹{totalAmount} INR</span>
                </div>
              </div>

              {/* Gateway Method Choices */}
              <div className="space-y-3">
                <h4 className="text-xs uppercase tracking-widest font-bold text-forest-800">
                  Select Gateway Payment Mode
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedMethod("upi")}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 text-center transition ${
                      selectedMethod === "upi"
                        ? "bg-forest-800 text-ivory-100 border-forest-800 shadow-sm"
                        : "bg-white text-forest-800 border-sage-300 hover:border-forest-600"
                    }`}
                  >
                    <Smartphone className="w-5 h-5" />
                    <span className="text-[11px] font-semibold">UPI & QR</span>
                    <span className="text-[9px] opacity-75">GPay/PhonePe</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedMethod("card")}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 text-center transition ${
                      selectedMethod === "card"
                        ? "bg-forest-800 text-ivory-100 border-forest-800 shadow-sm"
                        : "bg-white text-forest-800 border-sage-300 hover:border-forest-600"
                    }`}
                  >
                    <CreditCard className="w-5 h-5" />
                    <span className="text-[11px] font-semibold">Credit/Debit</span>
                    <span className="text-[9px] opacity-75">Visa/Mastercard</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedMethod("netbanking")}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 text-center transition ${
                      selectedMethod === "netbanking"
                        ? "bg-forest-800 text-ivory-100 border-forest-800 shadow-sm"
                        : "bg-white text-forest-800 border-sage-300 hover:border-forest-600"
                    }`}
                  >
                    <Building className="w-5 h-5" />
                    <span className="text-[11px] font-semibold">NetBanking</span>
                    <span className="text-[9px] opacity-75">All Indian Banks</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedMethod("cod")}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 text-center transition ${
                      selectedMethod === "cod"
                        ? "bg-forest-800 text-ivory-100 border-forest-800 shadow-sm"
                        : "bg-white text-forest-800 border-sage-300 hover:border-forest-600"
                    }`}
                  >
                    <Lock className="w-5 h-5" />
                    <span className="text-[11px] font-semibold">COD</span>
                    <span className="text-[9px] opacity-75">Pay at doorstep</span>
                  </button>
                </div>

                {/* Sub-inputs based on method */}
                {selectedMethod === "upi" && (
                  <div className="p-4 rounded-2xl bg-white border border-sage-200 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-forest-800">
                      <QrCode className="w-4 h-4 text-champagne-600" />
                      <span>Instant UPI Payment</span>
                    </div>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="Enter your VPA / UPI ID (e.g. yourname@okhdfcbank)"
                      className="w-full p-3 bg-ivory-50 border border-sage-300 rounded-xl text-xs text-forest-900 outline-none focus:border-forest-700"
                    />
                    <div className="flex items-center justify-between text-[11px] text-forest-600">
                      <span>Supported: Google Pay, PhonePe, Paytm, BHIM, CRED</span>
                      <span className="font-semibold text-forest-800">Instant Verification</span>
                    </div>
                  </div>
                )}

                {selectedMethod === "card" && (
                  <div className="p-4 rounded-2xl bg-white border border-sage-200 space-y-3">
                    <input
                      type="text"
                      maxLength={19}
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="Card Number (16 digits)"
                      className="w-full p-3 bg-ivory-50 border border-sage-300 rounded-xl text-xs text-forest-900 outline-none focus:border-forest-700"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="p-3 bg-ivory-50 border border-sage-300 rounded-xl text-xs text-forest-900 outline-none focus:border-forest-700"
                      />
                      <input
                        type="password"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        placeholder="CVV"
                        className="p-3 bg-ivory-50 border border-sage-300 rounded-xl text-xs text-forest-900 outline-none focus:border-forest-700"
                      />
                    </div>
                  </div>
                )}

                {selectedMethod === "cod" && (
                  <div className="p-4 rounded-2xl bg-sage-100/60 border border-sage-200 text-xs text-forest-800 space-y-1">
                    <p className="font-semibold text-forest-900">Cash on Delivery Information:</p>
                    <p className="text-[11px] text-forest-600">
                      Please keep exact cash ready (₹{totalAmount}) at the time of delivery. You will receive an SMS OTP when the courier executive arrives.
                    </p>
                  </div>
                )}
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Navigation & Submit button */}
              <div className="space-y-3 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-forest-800 hover:bg-forest-900 text-ivory-100 rounded-xl font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition duration-200 shadow-lg shadow-forest-900/15 disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-champagne-400" />
                      <span>Verifying & Authorizing Gateway Payment...</span>
                    </>
                  ) : (
                    <>
                      <span>Pay ₹{totalAmount} INR & Authorize Dispatch</span>
                      <ArrowRight className="w-4 h-4 text-champagne-400" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-between text-[11px] text-forest-600/80">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="hover:underline text-forest-800 font-semibold"
                  >
                    ← Edit Address or Carrier
                  </button>
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-champagne-600" />
                    <span>Razorpay & Bank SSL Secured</span>
                  </div>
                </div>
              </div>

            </form>
          )}

          {/* STEP 3: Order Confirmed & Dispatch Receipt */}
          {step === 3 && orderComplete && (
            <div className="p-8 text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-forest-800 text-champagne-400 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-forest-700 bg-sage-200/60 px-3 py-1 rounded-full">
                  Payment Captured · Order Placed
                </span>
                <h4 className="font-serif text-3xl font-bold text-forest-900">
                  Thank you, {orderComplete.name}!
                </h4>
                <p className="text-xs text-forest-600/80">
                  Order ID: <strong className="font-mono text-forest-900">{orderComplete.orderId}</strong>
                </p>
                <p className="text-xs text-forest-600/80">
                  Shipping AWB: <strong className="font-mono text-champagne-700">{orderComplete.trackingAwb}</strong>
                </p>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-sage-200 text-left text-xs space-y-2.5 max-w-md mx-auto">
                <div className="flex justify-between border-b border-sage-100 pb-2">
                  <span className="text-forest-600">Total Paid:</span>
                  <span className="font-bold text-forest-900">₹{orderComplete.amount} INR</span>
                </div>
                <div className="flex justify-between border-b border-sage-100 pb-2">
                  <span className="text-forest-600">Shipping Courier:</span>
                  <span className="font-semibold text-forest-900">{orderComplete.shippingMethod}</span>
                </div>
                <div className="flex justify-between border-b border-sage-100 pb-2">
                  <span className="text-forest-600">Payment Status:</span>
                  <span className="font-semibold text-emerald-700 uppercase">Paid & Verified</span>
                </div>
                <div>
                  <span className="text-forest-600 block mb-1">Delivering to:</span>
                  <span className="font-medium text-forest-800">{orderComplete.address}</span>
                </div>
              </div>

              <div className="space-y-3 max-w-md mx-auto pt-2">
                <a
                  href={`https://wa.me/917028276964?text=${encodeURIComponent(
                    `Hello BOMELI Skincare! I have completed order ${orderComplete.orderId} (₹${orderComplete.amount} INR) with AWB ${orderComplete.trackingAwb}. Please share courier dispatch updates with me.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-[#25D366] hover:bg-[#1fb355] text-white rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Get Live Courier Updates on WhatsApp (+91 7028276964)</span>
                </a>

                <button
                  onClick={onClose}
                  className="w-full py-2.5 bg-forest-800 hover:bg-forest-900 text-ivory-100 rounded-xl text-xs font-medium transition"
                >
                  Return to BOMELI Store
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
