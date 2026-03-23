// components/cart/CartTable.tsx
import React from "react";
import { Table, TableColumnsType } from "antd";
import { CartItem } from "../store/cart.store";
import QuantityControls from "./QuantityControls";
import RemoveButton from "./RemoveButton";

interface CartTableProps {
  cartItems: CartItem[];
  updateQuantity: (id: string, action: "increase" | "decrease") => void;
  removeFromCart: (id: string) => void;
}

const CartTable: React.FC<CartTableProps> = ({
  cartItems,
  updateQuantity,
  removeFromCart,
}) => {
  const columns: TableColumnsType<CartItem> = [
    {
      title: "Product",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price: number | undefined) =>
        (price || 0).toLocaleString("vi-VN") + " ₫",
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "quantity",
      render: (quantity: number, record: CartItem) => (
        <QuantityControls
          quantity={quantity}
          onIncrease={() => updateQuantity(record.id, "increase")}
          onDecrease={() => updateQuantity(record.id, "decrease")}
        />
      ),
    },
    {
      title: "Total",
      key: "total",
      render: (_: any, record: CartItem) =>
        ((record.price || 0) * (record.quantity || 0)).toLocaleString("vi-VN") +
        " ₫",
    },
    {
      title: "Action",
      key: "action",
      render: (_: any, record: CartItem) => (
        <RemoveButton onConfirm={() => removeFromCart(record.id)} />
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={cartItems}
      pagination={false}
      rowKey="id"
      locale={{ emptyText: "No products in the cart" }}
    />
  );
};

export default CartTable;
