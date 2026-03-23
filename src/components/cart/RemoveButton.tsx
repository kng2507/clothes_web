// components/cart/RemoveButton.tsx
import React from "react";
import { Button, Popconfirm } from "antd";

interface RemoveButtonProps {
  onConfirm: () => void;
}

const RemoveButton: React.FC<RemoveButtonProps> = ({ onConfirm }) => {
  return (
    <Popconfirm
      title="Are you sure you want to remove this item?"
      onConfirm={onConfirm}
      okText="Yes"
      cancelText="Cancel"
      okButtonProps={{ danger: true }}
    >
      <Button danger size="small">
        Remove
      </Button>
    </Popconfirm>
  );
};

export default RemoveButton;
