// components/header/ButtonCart.tsx  (hoặc nơi bạn đang đặt)
"use client";

import React, { useState } from "react";
import { ShoppingCartOutlined } from "@ant-design/icons";
import { Badge } from "antd";
import AppCart from "@/components/cart/AppCart"; // điều chỉnh path nếu cần
import { useCartStore } from "@/components/store/cart.store";
import useScrollHeader from "../hooks/useScrollHeader";

const ButtonCart: React.FC = () => {
  const [openCartForm, setOpenCartForm] = useState(false);
  const { cartItems } = useCartStore();

  // Tính tổng số lượng sản phẩm trong giỏ
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const scrolled = useScrollHeader({ threshold: 80 });

  return (
    <>
      {/* Nút giỏ hàng */}
      <button
        onClick={() => setOpenCartForm(true)}
        className={`
          relative flex items-center gap-2 px-5 py-3 rounded-full font-medium
          transition-all duration-300 transform hover:scale-105
          ${
            scrolled
              ? "bg-blue-600 text-white shadow-lg hover:bg-blue-700"
              : "bg-blue-600 text-white shadow-md hover:bg-blue-700"
          }
        `}
        aria-label={`Giỏ hàng (${totalItems} sản phẩm)`}
      >
        {/* <ShoppingCartOutlined className="text-xl" /> */}
        <span className="hidden sm:inline">Cart </span>

        {/* Badge số lượng */}
        {totalItems > 0 && (
          <Badge
            count={totalItems}
            size="small"
            offset={[-8, -8]}
            className="absolute -top-1 -right-1"
            style={{ backgroundColor: "#ff4d4f" }} // màu đỏ nổi bật
          />
        )}
      </button>

      {/* Modal giỏ hàng */}
      <AppCart openCartForm={openCartForm} setOpenCartForm={setOpenCartForm} />
    </>
  );
};

export default ButtonCart;
