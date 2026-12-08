export type MenuCategoryId =
  | 'coffee'
  | 'cold-beverages'
  | 'refreshing-drinks'
  | 'snacks'
  | 'burgers-pizza'
  | 'pasta'
  | 'desserts';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  priceText: string;
  priceStatus: 'sample-project-price';
  category: MenuCategoryId;
  note?: string;
  isPlaceholderRow?: boolean;
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
}

export interface SpecialItem {
  id: string;
  name: string;
  kicker: string;
  description: string;
  pairingNote: string;
  priceText: string;
  category: MenuCategoryId;
  imageSrc: string;
  imageAlt: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: 'Ambience' | 'Coffee & Drinks' | 'Kitchen' | 'Desserts';
  imageSrc: string;
  imageAlt: string;
  featuredSpan?: boolean;
}

/**
 * Curated royalty-free Unsplash photographs (illustrative café, coffee & food photography).
 * Replace any URL with your own genuine Caffeine, Aligarh photographs whenever ready.
 */
export const CAFE_IMAGES = {
  hero: 'https://images.unsplash.com/photo-1561522983-385a76fbb4cb?auto=format&fit=crop&w=1600&q=80',
  interior: 'https://images.unsplash.com/photo-1768400777008-148b0aae6346?auto=format&fit=crop&w=1400&q=80',
  coffeeHot: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=1200&q=80',
  coldBeverages: 'https://images.unsplash.com/photo-1775162007025-43fc31d1cb30?auto=format&fit=crop&w=1200&q=80',
  refreshingDrinks: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=1200&q=80',
  snacks: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1200&q=80',
  burger: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80',
  pizza: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80',
  pasta: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=1200&q=80',
  cakeSlice: 'https://images.unsplash.com/photo-1605807646837-485a3bc9bf1b?auto=format&fit=crop&w=1200&q=80',
  cheesecake: 'https://images.unsplash.com/photo-1792192553558-e483d1d199ed?auto=format&fit=crop&w=1200&q=80',
  tiramisu: 'https://images.unsplash.com/photo-1792354912044-2db32d86cbe2?auto=format&fit=crop&w=1200&q=80',
};

export const CAFE_INFO = {
  name: 'CAFFEINE',
  tagline: 'A Little More Coffee, A Lot More Comfort.',
  addressLine1: 'Shop No. 1, Square Tower, Marris Road, Begpur',
  addressLine2: 'Aligarh, Uttar Pradesh 202001',
  fullAddress:
    'Caffeine, Shop No. 1, Square Tower, Marris Road, Begpur, Aligarh, Uttar Pradesh 202001',
  phoneDisplay: '+91 XXXXX XXXXX',
  hoursDisplay: '11:00 AM – 11:00 PM',
  hoursNote:
    'Verified from public directory listings (opens 11:00 AM; closing around 11:00 PM). Please confirm late-evening or holiday timings directly.',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Caffeine+Aligarh,+Shop+No.+1,+Square+Tower,+Marris+Road,+Begpur,+Aligarh,+Uttar+Pradesh+202001',
  mapsPlaceUrl:
    'https://www.google.com/maps/search/?api=1&query=Caffeine+Cafe,+Square+Tower,+Marris+Road,+Begpur,+Aligarh,+Uttar+Pradesh+202001',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'coffee',
    label: 'Coffee',
    subtitle: 'Hand-crafted hot brews and freshly pulled espresso selections.',
    imageSrc: CAFE_IMAGES.coffeeHot,
    imageAlt: 'Illustrative cappuccino with latte art on a café table (Unsplash)',
  },
  {
    id: 'cold-beverages',
    label: 'Cold Beverages',
    subtitle: 'Cold brews, Irish cold coffee, shakes, and boba bliss.',
    imageSrc: CAFE_IMAGES.coldBeverages,
    imageAlt: 'Illustrative iced coffee poured with cream over ice in a glass (Unsplash)',
  },
  {
    id: 'refreshing-drinks',
    label: 'Refreshing Drinks',
    subtitle: 'Chilled mojitos, coolers, and refreshing café pours.',
    imageSrc: CAFE_IMAGES.refreshingDrinks,
    imageAlt: 'Illustrative mint and lime mojito poured into a glass (Unsplash)',
  },
  {
    id: 'snacks',
    label: 'Snacks',
    subtitle: 'Crispy bites, loaded fries, garlic breads, nachos, and sandwiches.',
    imageSrc: CAFE_IMAGES.snacks,
    imageAlt: 'Illustrative crispy golden café fries (Unsplash)',
  },
  {
    id: 'burgers-pizza',
    label: 'Burgers and Pizza',
    subtitle: 'Hand-crafted big-boy burgers and hand-crafted café pizzas.',
    imageSrc: CAFE_IMAGES.pizza,
    imageAlt: 'Illustrative freshly baked artisan pizza (Unsplash)',
  },
  {
    id: 'pasta',
    label: 'Pasta',
    subtitle: 'Comforting cheesy pasta dishes prepared fresh in the kitchen.',
    imageSrc: CAFE_IMAGES.pasta,
    imageAlt: 'Illustrative creamy pasta plated with herbs (Unsplash)',
  },
  {
    id: 'desserts',
    label: 'Desserts',
    subtitle: 'Bento cakes, cake slices, cheesecake in cans, and freshly baked cookies.',
    imageSrc: CAFE_IMAGES.cakeSlice,
    imageAlt: 'Illustrative slice of rich chocolate layer cake (Unsplash)',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Coffee (₹99–₹249)
  {
    id: 'hand-crafted-espresso',
    name: 'Hand-Crafted Espresso',
    description: 'Signature hot espresso brew listed on Caffeine’s beverage menu.',
    priceText: '₹119',
    priceStatus: 'sample-project-price',
    category: 'coffee',
    note: 'Hot Brew',
  },
  {
    id: 'hot-coffee-classics',
    name: 'Hot Coffees & Specialty Brews',
    description: 'Editable entry — customize with Cappuccino, Latte, Mocha, and Americano variants.',
    priceText: '₹179',
    priceStatus: 'sample-project-price',
    category: 'coffee',
    note: 'Editable Sample',
    isPlaceholderRow: true,
  },

  // Cold Beverages (₹129–₹249)
  {
    id: 'cold-brew',
    name: 'Cold Brew',
    description: 'Chilled cold brew listed among Caffeine’s signature beverages.',
    priceText: '₹149',
    priceStatus: 'sample-project-price',
    category: 'cold-beverages',
    note: 'Chilled',
  },
  {
    id: 'irish-cold-coffee',
    name: 'Irish Cold Coffee',
    description: 'Featured chilled coffee blend highlighted on Caffeine Aligarh listings.',
    priceText: '₹189',
    priceStatus: 'sample-project-price',
    category: 'cold-beverages',
    note: 'Signature Pour',
  },
  {
    id: 'boba-bliss',
    name: 'Boba Bliss & Popping Bobas',
    description: 'Specialty popping boba beverages offered on Caffeine’s cold drinks menu.',
    priceText: '₹219',
    priceStatus: 'sample-project-price',
    category: 'cold-beverages',
  },
  {
    id: 'cafe-shakes',
    name: 'House Shakes',
    description: 'Editable entry — customize with exact shake flavours (e.g., Chocolate, Oreo, Berry).',
    priceText: '₹199',
    priceStatus: 'sample-project-price',
    category: 'cold-beverages',
    note: 'Editable Sample',
    isPlaceholderRow: true,
  },

  // Refreshing Drinks (₹79–₹179)
  {
    id: 'refreshing-mojitos',
    name: 'Refreshing Mojitos',
    description: 'Chilled mint and citrus mojitos featured on Caffeine’s refreshment menu.',
    priceText: '₹129',
    priceStatus: 'sample-project-price',
    category: 'refreshing-drinks',
    note: 'Non-Alcoholic',
  },
  {
    id: 'refreshers-placeholder',
    name: 'Additional Coolers & Iced Teas',
    description: 'Editable entry — customize with iced teas, lemonades, or seasonal coolers.',
    priceText: '₹119',
    priceStatus: 'sample-project-price',
    category: 'refreshing-drinks',
    note: 'Editable Sample',
    isPlaceholderRow: true,
  },

  // Snacks (₹79–₹199)
  {
    id: 'crispy-corn',
    name: 'Crispy Corn',
    description: 'Seasoned crispy corn snack listed among Caffeine Aligarh’s popular bites.',
    priceText: '₹149',
    priceStatus: 'sample-project-price',
    category: 'snacks',
  },
  {
    id: 'chilli-mushroom',
    name: 'Chilli Mushroom',
    description: 'Savory chilli mushroom starter highlighted on local delivery listings.',
    priceText: '₹189',
    priceStatus: 'sample-project-price',
    category: 'snacks',
  },
  {
    id: 'yumilicious-fries',
    name: 'Yumilicious Fries',
    description: 'Crispy café fries listed on Caffeine’s munchies menu.',
    priceText: '₹119',
    priceStatus: 'sample-project-price',
    category: 'snacks',
  },
  {
    id: 'potato-wedges',
    name: 'Potato Wedges',
    description: 'Golden seasoned potato wedges served warm.',
    priceText: '₹129',
    priceStatus: 'sample-project-price',
    category: 'snacks',
  },
  {
    id: 'garlic-breads',
    name: 'Garlic Breads',
    description: 'Toasted garlic breads featured on Caffeine’s snack menu.',
    priceText: '₹139',
    priceStatus: 'sample-project-price',
    category: 'snacks',
  },
  {
    id: 'crunchy-nachos',
    name: 'Crunchy Nachos',
    description: 'Crisp nachos served with house dips and toppings.',
    priceText: '₹169',
    priceStatus: 'sample-project-price',
    category: 'snacks',
  },
  {
    id: 'tempting-maggi',
    name: 'Tempting Maggi',
    description: 'Café-style Maggi listed among Caffeine’s comfort snacks.',
    priceText: '₹89',
    priceStatus: 'sample-project-price',
    category: 'snacks',
  },
  {
    id: 'signature-sandwiches',
    name: 'Premium Signature Sandwiches',
    description: 'Freshly prepared café sandwiches listed on Caffeine’s menu.',
    priceText: '₹179',
    priceStatus: 'sample-project-price',
    category: 'snacks',
  },

  // Burgers and Pizza (₹149–₹349)
  {
    id: 'big-boy-burgers',
    name: 'Hand-Crafted Big-Boy Burgers',
    description: 'Signature hearty burgers featured on Caffeine’s main menu.',
    priceText: '₹199',
    priceStatus: 'sample-project-price',
    category: 'burgers-pizza',
    note: 'Signature',
  },
  {
    id: 'hand-crafted-pizzas',
    name: 'Hand-Crafted Pizzas',
    description: 'Freshly baked café pizzas; customize crust and topping pricing in src/data/cafeData.ts.',
    priceText: '₹279',
    priceStatus: 'sample-project-price',
    category: 'burgers-pizza',
  },
  {
    id: 'burger-pizza-placeholder',
    name: 'Additional Burger & Pizza Variants',
    description: 'Editable entry — insert exact burger & pizza names from your dine-in menu card.',
    priceText: '₹249',
    priceStatus: 'sample-project-price',
    category: 'burgers-pizza',
    note: 'Editable Sample',
    isPlaceholderRow: true,
  },

  // Pasta (₹179–₹299)
  {
    id: 'cheesy-pasta',
    name: 'Cheesy Pasta',
    description: 'Rich, creamy cheesy pasta listed among Caffeine Aligarh’s main offerings.',
    priceText: '₹229',
    priceStatus: 'sample-project-price',
    category: 'pasta',
  },
  {
    id: 'pasta-variants-placeholder',
    name: 'Sauce & Pasta Varieties',
    description: 'Editable entry — customize with White Sauce, Red Sauce, Pink Sauce, or Baked Pasta.',
    priceText: '₹249',
    priceStatus: 'sample-project-price',
    category: 'pasta',
    note: 'Editable Sample',
    isPlaceholderRow: true,
  },

  // Desserts and Cakes (₹99–₹299)
  {
    id: 'black-forest-slice',
    name: 'Black Forest Cake Slice',
    description: 'Classic layered Black Forest cake slice from the dessert counter.',
    priceText: '₹99',
    priceStatus: 'sample-project-price',
    category: 'desserts',
  },
  {
    id: 'pineapple-slice',
    name: 'Pineapple Cake Slice',
    description: 'Light cream-layered pineapple cake slice.',
    priceText: '₹99',
    priceStatus: 'sample-project-price',
    category: 'desserts',
  },
  {
    id: 'chocolate-truffle-slice',
    name: 'Chocolate Truffle Cake Slice',
    description: 'Rich chocolate truffle slice listed on Caffeine’s bakery menu.',
    priceText: '₹119',
    priceStatus: 'sample-project-price',
    category: 'desserts',
  },
  {
    id: 'chocolate-hazelnut-slice',
    name: 'Chocolate Hazelnut Cake Slice',
    description: 'Hazelnut chocolate slice listed on Caffeine’s bakery menu.',
    priceText: '₹139',
    priceStatus: 'sample-project-price',
    category: 'desserts',
  },
  {
    id: 'classic-bento-cakes',
    name: 'Vanilla / Pineapple / Black Forest Bento Cake',
    description: 'Mini celebration bento cakes from Caffeine’s bakery counter.',
    priceText: '₹249',
    priceStatus: 'sample-project-price',
    category: 'desserts',
  },
  {
    id: 'butterscotch-bento',
    name: 'Butterscotch Bento Cake',
    description: 'Mini celebration butterscotch bento cake.',
    priceText: '₹269',
    priceStatus: 'sample-project-price',
    category: 'desserts',
  },
  {
    id: 'rich-chocolate-bento',
    name: 'Rich Chocolate Bento Cake',
    description: 'Mini celebration rich chocolate bento cake.',
    priceText: '₹279',
    priceStatus: 'sample-project-price',
    category: 'desserts',
  },
  {
    id: 'chocolate-truffle-bento',
    name: 'Chocolate Truffle Bento Cake',
    description: 'Mini celebration chocolate truffle bento cake.',
    priceText: '₹299',
    priceStatus: 'sample-project-price',
    category: 'desserts',
  },
  {
    id: 'cheesecake-in-cans',
    name: 'Cheesecake in Cans & Cookies',
    description: 'Signature canned cheesecakes and baked cookies listed on Caffeine’s dessert menu.',
    priceText: '₹219',
    priceStatus: 'sample-project-price',
    category: 'desserts',
  },
];

export const SPECIALS: SpecialItem[] = [
  {
    id: 'special-cappuccino-espresso',
    name: 'Hand-Crafted Espresso & Cappuccino',
    kicker: 'Hot Brews · Illustrative Photo (Unsplash)',
    description:
      'Freshly pulled espresso shots and velvety steamed milk pours—crafted for quiet mornings and unhurried conversations on Marris Road.',
    pairingNote: 'Served hot · Pairs with Cake Slices',
    priceText: '₹119',
    category: 'coffee',
    imageSrc: CAFE_IMAGES.coffeeHot,
    imageAlt: 'Illustrative cappuccino with rosetta latte art (Unsplash)',
  },
  {
    id: 'special-irish-cold-coffee',
    name: 'Irish Cold Coffee & Iced Brews',
    kicker: 'Chilled Pours · Illustrative Photo (Unsplash)',
    description:
      'Chilled cold brews, Irish cold coffee, and popping boba refreshments balanced for warm Aligarh afternoons.',
    pairingNote: 'Pairs well with Crispy Fries & Wedges',
    priceText: '₹189',
    category: 'cold-beverages',
    imageSrc: CAFE_IMAGES.coldBeverages,
    imageAlt: 'Illustrative iced coffee with cream swirl in a clear glass (Unsplash)',
  },
  {
    id: 'special-burgers-pizzas',
    name: 'Big-Boy Burgers & Hand-Crafted Pizzas',
    kicker: 'Kitchen Highlights · Illustrative Photo (Unsplash)',
    description:
      'Hearty hand-crafted burgers, signature sandwiches, and café pizzas prepared fresh for evening gatherings.',
    pairingNote: 'Ideal for table sharing',
    priceText: '₹199',
    category: 'burgers-pizza',
    imageSrc: CAFE_IMAGES.burger,
    imageAlt: 'Illustrative gourmet café burger with melted cheese (Unsplash)',
  },
  {
    id: 'special-pasta-desserts',
    name: 'Cheesy Pasta & Celebration Bento Cakes',
    kicker: 'Dining & Bakery · Illustrative Photo (Unsplash)',
    description:
      'Warm plates of cheesy pasta alongside rich chocolate cake slices, celebration bento cakes, and cheesecake in cans.',
    pairingNote: 'Sample Project Price · Editable in src/data/cafeData.ts',
    priceText: '₹249',
    category: 'desserts',
    imageSrc: CAFE_IMAGES.cheesecake,
    imageAlt: 'Illustrative cheesecake slice drizzled with chocolate sauce (Unsplash)',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-interior',
    title: 'Café Seating & Warm Light',
    caption: 'Illustrative café interior inspiration via Unsplash (not an actual photo of Caffeine Aligarh).',
    category: 'Ambience',
    imageSrc: CAFE_IMAGES.interior,
    imageAlt: 'Illustrative cozy cafe interior with warm wooden tables (Unsplash)',
    featuredSpan: true,
  },
  {
    id: 'gal-espresso-bar',
    title: 'Barista Latte Art',
    caption: 'Illustrative espresso and cappuccino pouring photography via Unsplash.',
    category: 'Coffee & Drinks',
    imageSrc: CAFE_IMAGES.coffeeHot,
    imageAlt: 'Illustrative cappuccino cup with steamed milk art (Unsplash)',
  },
  {
    id: 'gal-cold-drinks',
    title: 'Iced Coffee & Refreshers',
    caption: 'Illustrative chilled coffee photography via Unsplash.',
    category: 'Coffee & Drinks',
    imageSrc: CAFE_IMAGES.coldBeverages,
    imageAlt: 'Illustrative iced coffee in glass with milk and ice (Unsplash)',
  },
  {
    id: 'gal-pizza',
    title: 'Hand-Crafted Pizzas',
    caption: 'Illustrative artisan pizza photography via Unsplash.',
    category: 'Kitchen',
    imageSrc: CAFE_IMAGES.pizza,
    imageAlt: 'Illustrative freshly baked pizza with basil and melted cheese (Unsplash)',
  },
  {
    id: 'gal-pasta',
    title: 'Creamy Café Pasta',
    caption: 'Illustrative plated pasta dish photography via Unsplash.',
    category: 'Kitchen',
    imageSrc: CAFE_IMAGES.pasta,
    imageAlt: 'Illustrative plate of creamy pasta with herbs (Unsplash)',
  },
  {
    id: 'gal-desserts',
    title: 'Chocolate Cakes & Tiramisu',
    caption: 'Illustrative patisserie and layered cake slice photography via Unsplash.',
    category: 'Desserts',
    imageSrc: CAFE_IMAGES.tiramisu,
    imageAlt: 'Illustrative layered tiramisu and cocoa dessert (Unsplash)',
    featuredSpan: true,
  },
];
