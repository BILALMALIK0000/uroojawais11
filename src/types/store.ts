export type CurrencyCode = 'PKR' | 'USD' | 'GBP';

export type PageRoute =
  | 'home'
  | 'shop'
  | 'collections'
  | 'lookbook'
  | 'atelier'
  | 'product'
  | 'checkout'
  | 'orders';

export type GarmentCategory =
  | 'Luxury Pret'
  | 'Formals'
  | 'Menswear'
  | 'Linen Essentials';

export type GarmentSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'Custom';

export interface ColorVariant {
  name: string;
  hex: string;
}

export interface EditorialPlateSpec {
  silhouette: 'tunic' | 'shawl' | 'bandhgala' | 'dupatta';
  primaryHex: string;
  accentHex: string;
  weaveLabel: string;
  editionCode: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: GarmentCategory;
  collectionId: string;
  collectionName: string;
  pricePkr: number;
  fabric: string;
  craftNote: string;
  description: string;
  imageUrl?: string;
  editorialPlate?: EditorialPlateSpec;
  tag?: string;
  inStock: boolean;
  featured?: boolean;
  sizes: GarmentSize[];
  colors: ColorVariant[];
  careInstructions: string[];
  deliveryEstimate: string;
}

export interface CollectionCapsule {
  id: string;
  name: string;
  season: string;
  subtitle: string;
  description: string;
  fabricOrigin: string;
  pieceCount: number;
  imageUrl: string;
}

export interface LookbookEntry {
  id: string;
  lookNumber: string;
  title: string;
  setting: string;
  narrative: string;
  imageUrl: string;
  productIds: string[];
}

export interface CustomMeasurements {
  chest: string;
  waist: string;
  length: string;
  notes?: string;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  category: GarmentCategory;
  pricePkr: number;
  imageUrl?: string;
  editorialPlate?: EditorialPlateSpec;
  size: GarmentSize;
  color: string;
  quantity: number;
  customMeasurements?: CustomMeasurements;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  paymentMethod: 'COD' | 'Card';
  promoCode?: string;
  subtotalPkr: number;
  discountPkr: number;
  shippingPkr: number;
  totalPkr: number;
  status: 'Confirmed — Preparing Shipment' | 'Tailoring in Progress';
  items: CartItem[];
}
