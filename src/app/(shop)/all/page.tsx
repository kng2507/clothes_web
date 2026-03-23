// app/men/page.tsx
import ProductListing from "@/components/product/productListing";
import { categoryFilters } from "@/components/constant/categoryData";
import { colorData } from "@/components/constant/color";
import { sizeData } from "@/components/constant/size";
import { clothesProductsAll } from "@/components/constant/products_all";

export default function Men() {
  return (
    <ProductListing
      pageTitle="All clothes"
      products={clothesProductsAll}
      categories={categoryFilters}
      colors={colorData}
      sizes={sizeData}
    />
  );
}
