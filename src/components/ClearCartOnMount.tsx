"use client";

import { useEffect } from "react";
import { clearCart } from "@/lib/cart";

// Esvazia o carrinho quando a página de sucesso abre
export default function ClearCartOnMount() {
  useEffect(() => {
    clearCart();
  }, []);
  return null;
}
