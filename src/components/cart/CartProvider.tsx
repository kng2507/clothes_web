// components/cart/CartProvider.tsx
"use client";

import { useCartStore } from "../store/cart.store";
import AppCart from "./AppCart";

export default function CartProvider() {
  const { openCartForm, setOpenCartForm } = useCartStore();

  return (
    <AppCart openCartForm={openCartForm} setOpenCartForm={setOpenCartForm} />
  );
}
