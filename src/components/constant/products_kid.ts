export type Clothes = {
  id: number;
  idCategory: number;
  img: string;
  gallery?: string[];
  title1: string;
  title2: string;
};

export const clothesProductsKid: Clothes[] = [
  {
    id: 1,
    idCategory: 1,
    img: "/hoodie1_kid.avif",
    gallery: [
      "/hoodie1_detail1_w.avif",
      "/hoodie1_detail2_w.avif",
      "/hoodie1_detail3_w.avif",
      "/hoodie1_detail4_w.avif",
    ],
    title1: "Nike Tech",
    title2: "3,419,000 VND ",
  },
  {
    id: 2,
    idCategory: 1,
    img: "/hoodie2_kid.avif",
    title1: "Nike Solo Swoosh",
    title2: "2,990,000 VND",
  },
  {
    id: 3,
    idCategory: 1,
    img: "/hoodie3_kid.avif",
    title1: "Nike SB",
    title2: "2,039,000 VND",
  },
  {
    id: 4,
    idCategory: 1,
    img: "/hoodie4_kid.avif",
    title1: "Nike",
    title2: "1,529,000 VND",
  },
  {
    id: 5,
    idCategory: 2,
    img: "/jacket1_kid.avif",
    title1: "Nike Air",
    title2: "2,299,000 VND",
  },
  {
    id: 6,
    idCategory: 2,
    img: "/jacket2_kid.avif",
    title1: "Nike Sport Club",
    title2: "1,839,000 VND",
  },
  {
    id: 7,
    idCategory: 2,
    img: "/jacket3_kid.avif",
    title1: "NOCTA",
    title2: "9,189,000 VND",
  },
  {
    id: 8,
    idCategory: 2,
    img: "/jacket4_kid.avif",
    title1: "Nike Icon",
    title2: "1,939,000 VND",
  },
  {
    id: 9,
    idCategory: 3,
    img: "/tee1_kid.avif",
    title1: "Tee Nike",
    title2: "999,000 VND",
  },
  {
    id: 10,
    idCategory: 3,
    img: "/tee2_kid.avif",
    title1: "Nike Pro",
    title2: "650,000 VND",
  },
  {
    id: 11,
    idCategory: 3,
    img: "/tee3_kid.avif",
    title1: "Nike Sport",
    title2: "1,189,000 VND",
  },
  {
    id: 12,
    idCategory: 3,
    img: "/tee4_kid.avif",
    title1: "Nike Sport",
    title2: "789,000 VND",
  },
  {
    id: 13,
    idCategory: 4,
    img: "/pant1_kid.avif",
    title1: "Nike Essential",
    title2: "2,189,000 VND",
  },
  {
    id: 14,
    idCategory: 4,
    img: "/pant2_kid.avif",
    title1: "Nike Form",
    title2: "2,000,000 VND",
  },
  {
    id: 15,
    idCategory: 4,
    img: "/pant3_kid.avif",
    title1: "Nike Club Fleece",
    title2: "1,839,000 VND",
  },
  {
    id: 16,
    idCategory: 4,
    img: "/pant4_kid.avif",
    title1: "Nike Solo Swoosh",
    title2: "2,299,000 VND",
  },
];
