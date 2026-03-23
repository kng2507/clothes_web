export type Clothes = {
  id: number;
  idCategory: number;
  img: string;
  gallery?: string[];
  title1: string;
  title2: string;
};

export const clothesProductsWomen: Clothes[] = [
  {
    id: 17,
    idCategory: 1,
    img: "/hoodie1_w.avif",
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
    id: 18,
    idCategory: 1,
    img: "/hoodie2_w.avif",
    gallery: [
      "/hoodie2_detail1_w.avif",
      "/hoodie2_detail2_w.avif",
      "/hoodie2_detail3_w.avif",
      "/hoodie2_detail4_w.avif",
    ],
    title1: "Nike Solo Swoosh",
    title2: "2,990,000 VND",
  },
  {
    id: 19,
    idCategory: 1,
    img: "/hoodie3_w.avif",
    gallery: [
      "/hoodie3_detail1_w.avif",
      "/hoodie3_detail2_w.avif",
      "/hoodie3_detail3_w.avif",
      "/hoodie3_detail4_w.avif",
    ],
    title1: "Nike SB",
    title2: "2,039,000 VND",
  },
  {
    id: 20,
    idCategory: 1,
    img: "/hoodie4_w.avif",
    title1: "Nike",
    title2: "1,529,000 VND",
  },
  {
    id: 21,
    idCategory: 2,
    img: "/jacket1_w.avif",
    title1: "Nike Air",
    title2: "2,299,000 VND",
  },
  {
    id: 22,
    idCategory: 2,
    img: "/jacket2_w.avif",
    title1: "Nike Sport Club",
    title2: "1,839,000 VND",
  },
  {
    id: 23,
    idCategory: 2,
    img: "/jacket3_w.avif",
    title1: "NOCTA",
    title2: "9,189,000 VND",
  },
  {
    id: 24,
    idCategory: 2,
    img: "/jacket4_w.avif",
    title1: "Nike Icon",
    title2: "1,939,000 VND",
  },
  {
    id: 25,
    idCategory: 3,
    img: "/tee1_w.avif",
    title1: "Tee Nike",
    title2: "999,000 VND",
  },
  {
    id: 26,
    idCategory: 3,
    img: "/tee2_w.avif",
    title1: "Nike Pro",
    title2: "650,000 VND",
  },
  {
    id: 27,
    idCategory: 3,
    img: "/tee3_w.avif",
    title1: "Nike Sport",
    title2: "1,189,000 VND",
  },
  {
    id: 28,
    idCategory: 3,
    img: "/tee4_w.avif",
    title1: "Nike Sport",
    title2: "789,000 VND",
  },
  {
    id: 29,
    idCategory: 4,
    img: "/pant1_w.avif",
    title1: "Nike Essential",
    title2: "2,189,000 VND",
  },
  {
    id: 30,
    idCategory: 4,
    img: "/pant2_w.avif",
    title1: "Nike Form",
    title2: "2,000,000 VND",
  },
  {
    id: 31,
    idCategory: 4,
    img: "/pant3_w.avif",
    title1: "Nike Club Fleece",
    title2: "1,839,000 VND",
  },
  {
    id: 32,
    idCategory: 4,
    img: "/pant4_w.avif",
    title1: "Nike Solo Swoosh",
    title2: "2,299,000 VND",
  },
];
