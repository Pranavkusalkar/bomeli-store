"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { BOMELI_PRODUCT, Product } from "@/data/products";
import { trackMetaEvent } from "@/lib/metaPixel";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addToCart: (product?: Product, quantity?: number) => void;
  isCheckoutOpen: boolean;
  openCheckout: () => void;
  closeCheckout: () => void;
  buyNow: (product?: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Initialize from localStorage if present
  useEffect(() => {
    try {
      const stored = localStorage.getItem("bomeli_cart_v2");
      if (stored) {
        const parsed = JSON.parse(stored) as CartItem[];
        // Refresh saved product metadata so older carts receive the current Shopify variant ID.
        setCart(parsed.map((item) =>
          item.product.id === BOMELI_PRODUCT.id
            ? { ...item, product: { ...item.product, ...BOMELI_PRODUCT } }
            : item
        ));
      }
    } catch (e) {
      console.warn("Could not load cart from storage", e);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("bomeli_cart_v2", JSON.stringify(cart));
    } catch (e) {
      console.warn("Could not save cart to storage", e);
    }
  }, [cart]);

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);
  const toggleCart = () => setIsOpen((prev) => !prev);
  const openCheckout = () => setIsCheckoutOpen(true);
  const closeCheckout = () => setIsCheckoutOpen(false);

  const addToCart = (product: Product = BOMELI_PRODUCT, quantity = 1) => {
    trackMetaEvent("AddToCart", {
      content_name: product.name,
      content_ids: [product.shopifyVariantId || product.id],
      content_type: "product",
      value: product.price * quantity,
      currency: "INR",
      num_items: quantity,
    });
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    setIsOpen(true);
  };

  // Buy Now: Sets the cart directly to exactly the chosen product & quantity, then directly opens CheckoutModal
  const buyNow = (product: Product = BOMELI_PRODUCT, quantity = 1) => {
    setCart([{ product, quantity }]);
    setIsCheckoutOpen(false);
    setIsOpen(true);
  };

  const updateQuantity = (productId: string, quantity: number) => {
    const existingItem = cart.find((item) => item.product.id === productId);
    if (existingItem && quantity > existingItem.quantity) {
      const addedQuantity = quantity - existingItem.quantity;
      trackMetaEvent("AddToCart", {
        content_name: existingItem.product.name,
        content_ids: [existingItem.product.shopifyVariantId || existingItem.product.id],
        content_type: "product",
        value: existingItem.product.price * addedQuantity,
        currency: "INR",
        num_items: addedQuantity,
      });
    }
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        isOpen,
        isCheckoutOpen,
        openCart,
        closeCart,
        toggleCart,
        openCheckout,
        closeCheckout,
        addToCart,
        buyNow,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
