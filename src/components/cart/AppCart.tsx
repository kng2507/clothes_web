// components/cart/AppCart.tsx
import React from "react";
import { Modal } from "antd";
import { useCartStore } from "../store/cart.store";
import CartTable from "./CartTable";
import CartSummary from "./CartSummary";

interface AppCartProps {
  openCartForm: boolean;
  setOpenCartForm: (value: boolean) => void;
}

const AppCart: React.FC<AppCartProps> = ({ openCartForm, setOpenCartForm }) => {
  const { cartItems, removeFromCart, updateQuantity } = useCartStore();

  const totalPrice = cartItems.reduce((total, item) => {
    return total + (item.price || 0) * item.quantity;
  }, 0);

  return (
    <Modal
      title="Your Shopping Cart"
      open={openCartForm}
      onCancel={() => setOpenCartForm(false)}
      footer={null}
      width={800}
      destroyOnClose
    >
      {cartItems.length > 0 ? (
        <>
          <CartTable
            cartItems={cartItems}
            updateQuantity={updateQuantity}
            removeFromCart={removeFromCart}
          />
          <CartSummary totalPrice={totalPrice} />
        </>
      ) : (
        <div style={{ textAlign: "center", padding: "40px 0", color: "#999" }}>
          <p>Your shopping cart is empty</p>
        </div>
      )}
    </Modal>
  );
};

export default AppCart;
