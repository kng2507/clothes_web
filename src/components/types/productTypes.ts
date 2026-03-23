// components/ProductListing/types.ts
export type Product = {
  id: number;
  img: string;
  title1: string;
  title2: string;
  idCategory: number;
};

export type Category = {
  idCategory: number;
  title: string;
};

export type ColorItem = {
  bg: string;
};

export type SizeItem = {
  title2: string;
};

export type ProductListingProps = {
  pageTitle: string;
  products: Product[];
  categories: Category[];
  colors?: ColorItem[];
  sizes?: SizeItem[];
};
