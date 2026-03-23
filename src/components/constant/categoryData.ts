// src/constants/categories.ts
export type Category = {
  slug: string;
  idCategory: number;
  title: string;
};

export const categoryFilters: Category[] = [
  {
    idCategory: 1,
    title: "Hoodies",
    slug: "",
  },
  {
    idCategory: 2,
    title: "Jackets",
    slug: "",
  },
  {
    idCategory: 3,
    title: "Tees",
    slug: "",
  },
  {
    idCategory: 4,
    title: "Pants ",
    slug: "pants",
  },
];
