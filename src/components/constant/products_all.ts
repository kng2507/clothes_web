import { clothesProductsMen } from "./products_men";
import { clothesProductsWomen } from "./products_women";
import { clothesProductsKid } from "./products_kid";

export type Clothes = {
  //   gallery: boolean;
  id: number;
  idCategory: number;
  img: string;
  gallery?: string[];
  title1: string;
  title2: string;
};

export const clothesProductsAll: Clothes[] = [
  ...clothesProductsWomen,
  ...clothesProductsMen,
  ...clothesProductsKid,
];
