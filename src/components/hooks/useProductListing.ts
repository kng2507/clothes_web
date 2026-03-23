// components/ProductListing/useProductListingLogic.ts
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Product, Category } from "../types/productTypes";

type LogicReturn = {
  filteredProducts: Product[];
  activeFilterCount: number;
  isFilterOpen: boolean;
  tempCategories: boolean[];
  tempColors: boolean[];
  previewCount: number;
  openFilter: () => void;
  closeFilter: () => void;
  applyFilters: () => void;
  clearFilters: () => void;
  toggleTempCategory: (index: number) => void;
  toggleTempColor: (index: number) => void;
  addToCart: (item: Product) => (e: React.MouseEvent) => void;
  goToDetail: (id: number) => () => void;
};

export function useProductListingLogic(
  products: Product[],
  categories: Category[],
  colorsCount: number = 0
): LogicReturn {
  const router = useRouter();

  // State filter đã áp dụng
  const [appliedCategories, setAppliedCategories] = useState<boolean[]>(
    new Array(categories.length).fill(false)
  );
  const [appliedColors] = useState<boolean[]>(
    new Array(colorsCount).fill(false)
  );

  // State tạm trong drawer
  const [tempCategories, setTempCategories] =
    useState<boolean[]>(appliedCategories);
  const [tempColors] = useState<boolean[]>(appliedColors);

  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Lọc sản phẩm theo category đã áp dụng
  const selectedCategoryIds = categories
    .filter((_, i) => appliedCategories[i])
    .map((c) => c.idCategory);

  const filteredProducts =
    selectedCategoryIds.length === 0
      ? products
      : products.filter((p) => selectedCategoryIds.includes(p.idCategory));

  // Đếm filter active
  const activeFilterCount = appliedCategories.filter(Boolean).length;

  // Preview số sản phẩm khi áp dụng filter tạm
  const previewCount = products.filter((p) => {
    if (tempCategories.every((v) => !v)) return true;
    const idx = categories.findIndex((c) => c.idCategory === p.idCategory);
    return idx !== -1 && tempCategories[idx];
  }).length;

  // Các hàm xử lý
  const openFilter = () => {
    setTempCategories([...appliedCategories]);
    setIsFilterOpen(true);
  };

  const closeFilter = () => setIsFilterOpen(false);

  const applyFilters = () => {
    setAppliedCategories([...tempCategories]);
    setIsFilterOpen(false);
  };

  const clearFilters = () => {
    const empty = new Array(categories.length).fill(false);
    setTempCategories(empty);
    setAppliedCategories(empty);
  };

  const toggleTempCategory = (index: number) => {
    const newTemp = [...tempCategories];
    newTemp[index] = !newTemp[index];
    setTempCategories(newTemp);
  };

  const toggleTempColor = (index: number) => {
    // Nếu sau này muốn filter theo màu thì mở ra
    // const newTemp = [...tempColors];
    // newTemp[index] = !newTemp[index];
    // setTempColors(newTemp);
  };

  const addToCart = (item: Product) => (e: React.MouseEvent) => {
    e.stopPropagation();
    const cart = JSON.parse(localStorage.getItem("cartItems") || "[]");
    localStorage.setItem("cartItems", JSON.stringify([...cart, item]));
  };

  const goToDetail = (id: number) => () => {
    router.push(`/details/${id}`);
  };

  return {
    filteredProducts,
    activeFilterCount,
    isFilterOpen,
    tempCategories,
    tempColors,
    previewCount,
    openFilter,
    closeFilter,
    applyFilters,
    clearFilters,
    toggleTempCategory,
    toggleTempColor,
    addToCart,
    goToDetail,
  };
}
