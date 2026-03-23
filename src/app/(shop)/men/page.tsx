// app/men/page.tsx
import ProductListing from "@/components/product/productListing";
import { categoryFilters } from "@/components/constant/categoryData";
import { colorData } from "@/components/constant/color";
import { sizeData } from "@/components/constant/size";
import { clothesProductsMen } from "@/components/constant/products_men";

export default function Men() {
  return (
    <ProductListing
      pageTitle="Men's clothes"
      products={clothesProductsMen}
      categories={categoryFilters}
      colors={colorData}
      sizes={sizeData}
    />
  );
}
