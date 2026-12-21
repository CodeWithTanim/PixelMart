"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Product } from "@/types";
import { toast } from "sonner";

interface StoreContextValue {
  cart: Product[];
  compareList: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleCompare: (product: Product) => void;
  clearCompare: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Product[]>([]);
  const [compareList, setCompareList] = useState<Product[]>([]);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("pixelmart_cart");
      if (savedCart) setCart(JSON.parse(savedCart));
      const savedCompare = localStorage.getItem("pixelmart_compare");
      if (savedCompare) setCompareList(JSON.parse(savedCompare));
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("pixelmart_cart", JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem("pixelmart_compare", JSON.stringify(compareList));
    } catch {}
  }, [compareList]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      if (prev.some((p) => p._id === product._id)) {
        toast.info("This product is already in your cart.");
        return prev;
      }
      toast.success(`Added "${product.name}" to cart`);
      return [...prev, product];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((p) => p._id !== productId));
  };

  const clearCart = () => setCart([]);

  const toggleCompare = (product: Product) => {
    setCompareList((prev) => {
      const exists = prev.some((p) => p._id === product._id);
      if (exists) {
        toast.info("Removed from comparison.");
        return prev.filter((p) => p._id !== product._id);
      }
      if (prev.length >= 3) {
        toast.error("You can compare up to 3 products at a time.");
        return prev;
      }
      toast.success("Added to comparison.");
      return [...prev, product];
    });
  };

  const clearCompare = () => setCompareList([]);

  return (
    <StoreContext.Provider
      value={{ cart, compareList, addToCart, removeFromCart, clearCart, toggleCompare, clearCompare }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
