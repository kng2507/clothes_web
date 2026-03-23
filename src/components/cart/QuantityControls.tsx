// components/cart/QuantityControls.tsx
import React from "react";
import { Button } from "antd";

interface QuantityControlsProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

const QuantityControls: React.FC<QuantityControlsProps> = ({
  quantity,
  onIncrease,
  onDecrease,
}) => {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <Button size="small" onClick={onDecrease}>
        −
      </Button>
      <span style={{ minWidth: "30px", textAlign: "center" }}>{quantity}</span>
      <Button size="small" onClick={onIncrease}>
        +
      </Button>
    </div>
  );
};

export default QuantityControls;
