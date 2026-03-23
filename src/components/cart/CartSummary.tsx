// components/cart/CartSummary.tsx
import React from "react";

interface CartSummaryProps {
  totalPrice: number;
}

const CartSummary: React.FC<CartSummaryProps> = ({ totalPrice }) => {
  return (
    <div
      style={{
        textAlign: "right",
        marginTop: "24px",
        fontSize: "18px",
        fontWeight: "bold",
        color: "#a399f0",
      }}
    >
      Total: {totalPrice.toLocaleString("vi-VN")} ₫
    </div>
  );
};

export default CartSummary;
