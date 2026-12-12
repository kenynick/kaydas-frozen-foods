export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  unit: string;
  isWholesale?: boolean;
}

export const CATEGORIES = [
  { id: 'chicken', name: 'Chicken', image: 'https://storage.googleapis.com/dala-prod-public-storage/attachments/851232d4-dbae-4988-9b2d-f8ac999a4f82/1783334901160_WhatsApp_Image_2025-08-01_at_13.15.37_448bfb26.jpg' },
  { id: 'fish', name: 'Fish', image: 'https://storage.googleapis.com/dala-prod-public-storage/attachments/851232d4-dbae-4988-9b2d-f8ac999a4f82/1783334932519_eeehake.jpg' },
  { id: 'turkey', name: 'Turkey', image: 'https://storage.googleapis.com/dala-prod-public-storage/attachments/851232d4-dbae-4988-9b2d-f8ac999a4f82/1783334932523_turkey_gizzrds.jpg' },
  { id: 'beef', name: 'Beef', image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/665e35cb-bebf-4175-b0eb-b8935441d1df/beef-category-4f06cdd7-1782737542135.webp' },
  { id: 'sausages', name: 'Sausages', image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/665e35cb-bebf-4175-b0eb-b8935441d1df/sausages-category-d0c9f973-1782737541640.webp' },
  { id: 'rice', name: 'Rice', image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/665e35cb-bebf-4175-b0eb-b8935441d1df/rice-category-3f406952-1782737541604.webp' },
  { id: 'oil', name: 'Cooking Oil', image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/665e35cb-bebf-4175-b0eb-b8935441d1df/cooking-oil-category-230d9ede-1782737540803.webp' },
  { id: 'seasonings', name: 'Seasonings', image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/665e35cb-bebf-4175-b0eb-b8935441d1df/seasonings-category-31bcf61e-1782737541290.webp' },
  { id: 'bulk', name: 'Bulk Orders', image: 'https://storage.googleapis.com/dala-prod-public-storage/attachments/851232d4-dbae-4988-9b2d-f8ac999a4f82/1783334932522_IMG-20250530-WA0011.jpg' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Whole Frozen Chicken',
    category: 'chicken',
    price: 4500,
    unit: 'kg',
    description: 'Freshly frozen whole chicken, processed under hygienic conditions. ...Always Fresh & Frozen.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/attachments/851232d4-dbae-4988-9b2d-f8ac999a4f82/1783334901160_WhatsApp_Image_2025-08-01_at_13.15.37_448bfb26.jpg'
  },
  {
    id: '2',
    name: 'Chicken Wings',
    category: 'chicken',
    price: 3200,
    unit: 'kg',
    description: 'Premium quality chicken wings, perfect for grilling or frying.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/attachments/851232d4-dbae-4988-9b2d-f8ac999a4f82/1783334901161_WhatsApp_Image_2025-08-30_at_04.01.46_dd74e085.jpg'
  },
  {
    id: '3',
    name: 'Titus Fish (Mackerel)',
    category: 'fish',
    price: 2800,
    unit: 'kg',
    description: 'Freshly frozen Titus fish, rich in Omega-3.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/665e35cb-bebf-4175-b0eb-b8935441d1df/fish-category-44eff086-1782737541329.webp'
  },
  {
    id: '4',
    name: 'Croaker Fish',
    category: 'fish',
    price: 3500,
    unit: 'kg',
    description: 'Large sized croaker fish, frozen to maintain freshness.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/665e35cb-bebf-4175-b0eb-b8935441d1df/fish-category-44eff086-1782737541329.webp'
  },
  {
    id: '5',
    name: 'Frozen Turkey Wings',
    category: 'turkey',
    price: 5500,
    unit: 'kg',
    description: 'Meaty turkey wings, ideal for stews and roasts.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/665e35cb-bebf-4175-b0eb-b8935441d1df/turkey-category-a3110e98-1782737540671.webp'
  },
  {
    id: '6',
    name: 'Hake Fish',
    category: 'fish',
    price: 3000,
    unit: 'kg',
    description: 'Freshly frozen hake fish, firm texture and mild flavor. ...Always Fresh & Frozen.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/attachments/851232d4-dbae-4988-9b2d-f8ac999a4f82/1783334932519_eeehake.jpg'
  },
  {
    id: '7',
    name: 'Turkey Gizzards',
    category: 'turkey',
    price: 2800,
    unit: 'kg',
    description: 'Cleaned and frozen turkey gizzards, perfect for soups and stews.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/attachments/851232d4-dbae-4988-9b2d-f8ac999a4f82/1783334932523_turkey_gizzrds.jpg'
  },
  {
    id: '8',
    name: 'Chicken Gizzards',
    category: 'chicken',
    price: 2500,
    unit: 'kg',
    description: 'Freshly cleaned chicken gizzards, frozen for maximum freshness.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/attachments/851232d4-dbae-4988-9b2d-f8ac999a4f82/1783334932521_gizzrds.jpg'
  },
  {
    id: '9',
    name: 'Frozen Chicken Parts',
    category: 'chicken',
    price: 3800,
    unit: 'kg',
    description: 'Assorted frozen chicken parts, great value for families.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/attachments/851232d4-dbae-4988-9b2d-f8ac999a4f82/1783334932522_IMG-20250530-WA0011.jpg'
  },
  {
    id: '10',
    name: 'Beef Cuts',
    category: 'beef',
    price: 4000,
    unit: 'kg',
    description: 'Lean beef cuts, freshly frozen.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/665e35cb-bebf-4175-b0eb-b8935441d1df/beef-category-4f06cdd7-1782737542135.webp'
  },
  {
    id: '11',
    name: 'Chicken Sausages',
    category: 'sausages',
    price: 1800,
    unit: 'pack',
    description: 'Delicious chicken sausages for breakfast or snacks.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/665e35cb-bebf-4175-b0eb-b8935441d1df/sausages-category-d0c9f973-1782737541640.webp'
  },
  {
    id: '12',
    name: 'Premium Parboiled Rice',
    category: 'rice',
    price: 75000,
    unit: '50kg bag',
    description: 'High quality parboiled rice, stone-free.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/665e35cb-bebf-4175-b0eb-b8935441d1df/rice-category-3f406952-1782737541604.webp'
  },
  {
    id: '13',
    name: 'Vegetable Cooking Oil',
    category: 'oil',
    price: 12000,
    unit: '5L',
    description: 'Pure vegetable oil for all your cooking needs.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/665e35cb-bebf-4175-b0eb-b8935441d1df/cooking-oil-category-230d9ede-1782737540803.webp'
  },
  {
    id: '14',
    name: 'Complete Seasoning Mix',
    category: 'seasonings',
    price: 500,
    unit: 'pack',
    description: 'A blend of natural spices for great flavor.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/665e35cb-bebf-4175-b0eb-b8935441d1df/seasonings-category-31bcf61e-1782737541290.webp'
  },
];
