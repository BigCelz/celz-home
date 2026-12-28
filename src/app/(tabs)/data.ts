

export type Property = {
  id: string;
  image: string;
  category: Category;
  baths: number;
  beds: number;
  sqft: number;
  price: number; // Naira per year
  title: string;
  location: string;
  rating: number;
  description: string;
  favourited: boolean;
};

export const categories = ["All", "House", "Apartment", "Villa", "Hotel", "Land", "Office", "Shop", "Warehouse", "Farm", "Garage", "Studio"] as const;

export type Category = Exclude<(typeof categories)[number], "All">;

export const properties: Property[] = [
  {
    id: "1",
    image: "https://cdn.prod.website-files.com/6790ce5b883323d6351bafc6/693a4324a7615691ca0460a3_3%20bed%20hero.jpg",
    category: "Apartment",
    beds: 3,
    baths: 3,
    sqft: 1600,
    price: 7500000,
    title: "Modern 3 Bedroom Apartment",
    location: "Lekki Phase 1, Lagos",
    rating: 4.8,
    description: "A bright, spacious apartment with a fitted kitchen, steady water supply and 24-hour security.",
    favourited: true,
  },
  {
    id: "2",
    image: "https://www.needshub.com/sites/default/files/2025-07/Collage2_768x768.jpg",
    category: "House",
    beds: 4,
    baths: 5,
    sqft: 3200,
    price: 15000000,
    title: "Luxury 4 Bedroom Duplex",
    location: "Ikoyi, Lagos",
    rating: 4.9,
    description: "An elegant duplex with en-suite bedrooms, a private parking area and a family lounge.",
    favourited: false,
  },
  {
    id: "3",
    image: "https://images.nigeriapropertycentre.com/properties/images/thumbs/2846351/06812704ae7831-3-bedroom-bungalow-at-ojo-barrack-detached-bungalows-for-sale-ojo-lagos.jpg",
    category: "Studio",
    beds: 3,
    baths: 2,
    sqft: 1800,
    price: 3500000,
    title: "Cosy Family Bungalow",
    location: "Bodija, Ibadan",
    rating: 4.5,
    description: "A quiet bungalow with a large compound, ideal for a growing family.",
    favourited: false,
  },
  {
    id: "4",
    image: "https://cdn.sanity.io/images/ifzpe7af/production/7fe76f79cedb9250e11ad4de8ecdd5d84eeb246d-1711x1141.jpg?fm=webp",
    category: "Studio",
    beds: 1,
    baths: 1,
    sqft: 500,
    price: 1800000,
    title: "Compact City Studio",
    location: "Yaba, Lagos",
    rating: 4.3,
    description: "A neat studio close to tech hubs, shops and public transport.",
    favourited: false,
  },
  {
    id: "5",
    image: "https://www.nairaland.com/attachments/13246544_img20210217wa0052_jpeg303906faad8365eb4302dc3037d2c221",
    category: "Apartment",
    beds: 2,
    baths: 2,
    sqft: 1100,
    price: 5000000,
    title: "Serene 2 Bedroom Flat",
    location: "Wuse 2, Abuja",
    rating: 4.6,
    description: "A well-finished flat in a central area, with good road access and backup power.",
    favourited: true,
  },
];