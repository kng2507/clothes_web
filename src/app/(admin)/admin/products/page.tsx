"use client";

import { useEffect, useState } from "react";
import { Table, Button, Space, Modal, Form, Input, Popconfirm } from "antd";
import { SearchOutlined } from "@ant-design/icons";

import { useSearchParams } from "next/navigation";

export default function ProductsPage() {
  //   const {
  //     products,
  //     loading,
  //     loadProducts,
  //     addProduct,
  //     editProduct,
  //     removeProduct,
  //   } = useProductStore();

  const [searchParams, setSearchParams] = useSearchParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [form] = Form.useForm();

  const [searchText, setSearchText] = useState("");

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
  };

  // const filteredProducts = products.filter(p =>
  //     (typeof p.name === "string" && p.name.toLowerCase().includes(searchText.toLowerCase())) ||
  //     (typeof p.productname === "string" && p.productname.toLowerCase().includes(searchText.toLowerCase())) ||
  //     (typeof p.price === "string" && p.price.toLowerCase().includes(searchText.toLowerCase()))
  // );

  // Load data once
  //   useEffect(() => {
  //     loadProducts();
  //   }, [loadProducts]);

  const openCreateModal = () => {
    setEditingProduct(null);
    form.resetFields();
    setIsModalOpen(true);
  };
  const openEditModal = (record: any) => {
    setEditingProduct(record);
    form.setFieldsValue(record);
    setIsModalOpen(true);
  };

  //   const handleSubmit = async () => {
  //     const values = await form.validateFields();

  //     if (editingProduct) {
  //       await editProduct(editingProduct.id, values);
  //     } else {
  //       await addProduct(values);
  //     }

  //     setIsModalOpen(false);
  //   };

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
    },
    {
      title: "Productname",
      dataIndex: "productname",
    },
    {
      title: "Price",
      dataIndex: "price",
    },
    {
      title: "Image",
      dataIndex: "image",
    },
    {
      title: "Actions",
      render: (_: any, record: any) => (
        <Space>
          <Button type="link" onClick={() => openEditModal(record)}>
            Edit
          </Button>

          <Popconfirm
            title="Delete product?"
            // onConfirm={() => removeProduct(record.id)}
          >
            <Button type="link" danger>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];
  return (
    <div style={{ padding: 20, paddingTop: 100 }}>
      <h1 style={{ marginBottom: 20 }}>User Management</h1>

      <div
        style={{
          display: "flex",
          gap: 16,
          alignItems: "center",
          paddingBottom: 20,
        }}
      >
        <Input
          placeholder="Searching..."
          value={searchText}
          onChange={handleSearch}
          prefix={<SearchOutlined />}
          style={{ width: 300 }}
          allowClear
        />
        {/* <Table
                    rowKey="id"
                    columns={columns}
                    dataSource={filteredProducts} // dùng filteredProducts trực tiếp
                    loading={loading}
                /> */}
      </div>

      <Button
        type="primary"
        onClick={openCreateModal}
        style={{ marginBottom: 20, background: "black", color: "white" }}
      >
        + Add new
      </Button>

      <Table
        rowKey="id"
        columns={columns}
        // dataSource={Array.isArray(products) ? products : []}
        // loading={loading}
      />

      <Modal
        title={editingProduct ? "Edit Product" : "Create Product"}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        // onOk={handleSubmit}
        // confirmLoading={loading}
      >
        <Form form={form} layout="vertical">
          <Form.Item label="Name" name="name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item
            label="Productname"
            name="productname"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item label="Price" name="price" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item label="Image" name="image" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
