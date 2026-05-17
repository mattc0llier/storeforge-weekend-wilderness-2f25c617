import type { Collection, Menu, Product, ProductVariant } from "./types";

const defaultOptionName = "Title";
const defaultOptionValue = "Default Title";

export const storefront = {
  name: "Weekend Wilderness",
  tagline: "Gear up and hit the trails!",
  businessIdea:
    "A compact outdoor gear storefront providing lightweight essentials for weekend hikers.",
  audience: "Outdoor enthusiasts and weekend hikers seeking lightweight gear.",
  headline: "Adventure Awaits!",
  subheading: "Explore the great outdoors with our lightweight hiking gear.",
  visualDirection:
    "Natural and rugged, focusing on outdoor settings with a realistic touch.",
  catalogStrategy: "Minimalist focus on high-quality, lightweight hiking gear.",
  heroProductHandle: "compact-backpack",
  theme: {
    primary: "#3C6E47",
    accent: "#7AB8E5",
    earth: "#7D4C3A",
    background: "#F5F5F5",
    text: "#222222",
  },
} as const;

const fallbackProductDates = [
  "2026-05-05T08:00:00.000Z",
  "2026-05-10T08:00:00.000Z",
  "2026-05-14T08:00:00.000Z",
] as const;

const createImage = (url: string, altText: string) => ({
  url,
  altText,
  width: 1200,
  height: 1200,
});

const createVariant = (
  id: string,
  currencyCode: string,
  amount: string,
): ProductVariant => ({
  id: `fallback-variant-${id}`,
  title: defaultOptionValue,
  availableForSale: true,
  selectedOptions: [{ name: defaultOptionName, value: defaultOptionValue }],
  price: {
    amount,
    currencyCode,
  },
});

const createProduct = ({
  id,
  handle,
  title,
  description,
  price,
  currencyCode,
  imageUrl,
  imageAlt,
  updatedAt,
}: {
  id: string;
  handle: string;
  title: string;
  description: string;
  price: string;
  currencyCode: string;
  imageUrl: string;
  imageAlt: string;
  updatedAt: string;
}): Product => {
  const featuredImage = createImage(imageUrl, imageAlt);
  const variant = createVariant(id, currencyCode, price);

  return {
    id: `fallback-product-${id}`,
    handle,
    availableForSale: true,
    title,
    description,
    descriptionHtml: `<p>${description}</p>`,
    options: [
      {
        id: `fallback-option-${id}`,
        name: defaultOptionName,
        values: [defaultOptionValue],
      },
    ],
    priceRange: {
      maxVariantPrice: {
        amount: price,
        currencyCode,
      },
      minVariantPrice: {
        amount: price,
        currencyCode,
      },
    },
    variants: [variant],
    featuredImage,
    images: [featuredImage],
    seo: {
      title: `${title} | ${storefront.name}`,
      description,
    },
    tags: [],
    updatedAt,
  };
};

export const fallbackProducts: Product[] = [
  createProduct({
    id: "1",
    handle: "compact-backpack",
    title: "Compact Hiking Backpack",
    description:
      "A lightweight and durable backpack designed for day hikes, featuring adjustable straps and plenty of storage space.",
    price: "89.99",
    currencyCode: "USD",
    imageUrl:
      "https://pnfjajqha7vht6gv.public.blob.vercel-storage.com/stores/2f25c617-8541-48e0-9840-676e8b892bf6/products/compact-backpack.webp",
    imageAlt: "Compact Hiking Backpack",
    updatedAt: fallbackProductDates[0],
  }),
  createProduct({
    id: "2",
    handle: "lightweight-sleeping-bag",
    title: "Lightweight Sleeping Bag",
    description:
      "Stay warm and comfy with this ultra-light sleeping bag that packs down small and is perfect for weekend trips.",
    price: "69.99",
    currencyCode: "USD",
    imageUrl:
      "https://pnfjajqha7vht6gv.public.blob.vercel-storage.com/stores/2f25c617-8541-48e0-9840-676e8b892bf6/products/lightweight-sleeping-bag.webp",
    imageAlt: "Lightweight Sleeping Bag",
    updatedAt: fallbackProductDates[1],
  }),
  createProduct({
    id: "3",
    handle: "portable-water-filter",
    title: "Portable Water Filter",
    description:
      "Ensure clean drinking water on the go with this compact, easy-to-use water filter designed for outdoor use.",
    price: "39.99",
    currencyCode: "USD",
    imageUrl:
      "https://pnfjajqha7vht6gv.public.blob.vercel-storage.com/stores/2f25c617-8541-48e0-9840-676e8b892bf6/products/portable-water-filter.webp",
    imageAlt: "Portable Water Filter",
    updatedAt: fallbackProductDates[2],
  }),
];

export const fallbackCollections: Collection[] = [
  {
    handle: "weekend-essentials",
    title: "Weekend Essentials",
    description: storefront.catalogStrategy,
    seo: {
      title: "Weekend Essentials",
      description: storefront.catalogStrategy,
    },
    updatedAt: fallbackProductDates[2],
    path: "/search/weekend-essentials",
  },
];

export const fallbackCollectionProducts: Record<string, Product[]> = {
  "": fallbackProducts,
  "hidden-homepage-featured-items": fallbackProducts,
  "hidden-homepage-carousel": fallbackProducts,
  "weekend-essentials": fallbackProducts,
};

const sharedMenuItems: Menu[] = [
  {
    title: "Shop All",
    path: "/search",
  },
  {
    title: "Weekend Essentials",
    path: "/search/weekend-essentials",
  },
  {
    title: "Trail Pack",
    path: `/product/${storefront.heroProductHandle}`,
  },
];

export const fallbackMenus: Record<string, Menu[]> = {
  "next-js-frontend-header-menu": sharedMenuItems,
  "next-js-frontend-footer-menu": sharedMenuItems,
};
