import { CartItem, CollectionCapsule, CurrencyCode, LookbookEntry, OrderRecord, Product } from '../types/store';

export const HERO_CAMPAIGN_IMAGE =
  '/src/assets/images/hero_urooj_campaign_1797192023591.jpg';

export const ATELIER_CRAFT_IMAGE =
  '/src/assets/images/atelier_craft_embroidery_1797192025680.jpg';

export const FREE_DELIVERY_THRESHOLD_PKR = 25000;
export const STANDARD_DELIVERY_PKR = 650;

export const WHATSAPP_DISPLAY_NUMBER = '0332-9199090';
export const WHATSAPP_BASE_URL = 'https://wa.me/923329199090';
export const STORE_LOCATION = 'Tariq Road, Karachi';

export const CURRENCY_RATES: Record<CurrencyCode, { symbol: string; rate: number }> = {
  PKR: { symbol: 'PKR ', rate: 1 },
  USD: { symbol: '$', rate: 1 / 278 },
  GBP: { symbol: '£', rate: 1 / 352 },
};

export function formatMoney(amountPkr: number, currency: CurrencyCode): string {
  const { symbol, rate } = CURRENCY_RATES[currency];
  const converted = amountPkr * rate;
  if (currency === 'PKR') {
    return `${symbol}${Math.round(converted).toLocaleString('en-US')}`;
  }
  return `${symbol}${Math.round(converted).toLocaleString('en-US')}`;
}

export function buildWhatsAppOrderMessage(order: OrderRecord, currency: CurrencyCode): string {
  const itemLines = order.items.map((item, idx) => {
    const customPart = item.customMeasurements
      ? ` [Custom: Chest ${item.customMeasurements.chest}, Waist ${item.customMeasurements.waist}, Length ${item.customMeasurements.length}${item.customMeasurements.notes ? `, Notes: ${item.customMeasurements.notes}` : ''}]`
      : '';
    return `${idx + 1}. ${item.quantity}x ${item.name} (${item.size}, ${item.color})${customPart} — ${formatMoney(
      item.pricePkr * item.quantity,
      currency
    )}`;
  });

  const lines = [
    `*Urooj Awais — New Order #${order.orderNumber}*`,
    '',
    `*Customer:* ${order.customerName}`,
    `*Phone:* ${order.phone}`,
    ...(order.email ? [`*Email:* ${order.email}`] : []),
    `*Address:* ${order.address}, ${order.city} (${order.postalCode})`,
    `*Payment:* ${order.paymentMethod === 'COD' ? 'Cash on Delivery (COD)' : 'Bank Transfer / Card'}`,
    '',
    '*Items Ordered:*',
    ...itemLines,
    '',
    ...(order.discountPkr > 0
      ? [`*Promo (${order.promoCode}):* -${formatMoney(order.discountPkr, currency)}`]
      : []),
    `*Delivery:* ${order.shippingPkr === 0 ? 'Complimentary' : formatMoney(order.shippingPkr, currency)}`,
    `*Total Payable:* ${formatMoney(order.totalPkr, currency)}`,
  ];

  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(order: OrderRecord, currency: CurrencyCode): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(buildWhatsAppOrderMessage(order, currency))}`;
}

export function buildWhatsAppCartUrl(
  items: CartItem[],
  totalPkr: number,
  currency: CurrencyCode
): string {
  const itemLines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.quantity}x ${item.name} (${item.size}, ${item.color}) — ${formatMoney(
        item.pricePkr * item.quantity,
        currency
      )}`
  );
  const msg = [
    '*Urooj Awais — Shopping Bag Inquiry*',
    '',
    ...itemLines,
    '',
    `*Estimated Total:* ${formatMoney(totalPkr, currency)}`,
    'Please share availability & delivery details.',
  ].join('\n');
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(msg)}`;
}

export const COLLECTIONS: CollectionCapsule[] = [
  {
    id: 'sadaf-silk',
    name: 'Sadaf Evening Silk',
    season: 'Autumn / Winter',
    subtitle: 'Hand-finished raw silk tunics with antique brass zardozi',
    description:
      'Rooted in architectural restraint, Sadaf translates heirloom neckline embroidery onto fluid raw silk tailored for evening gatherings.',
    fabricOrigin: 'Pure Mulberry Raw Silk · Karachi Atelier',
    pieceCount: 3,
    imageUrl: '/src/assets/images/product_ivory_silk_pret_1797192025021.jpg',
  },
  {
    id: 'noor-velvet',
    name: 'Noor Winter Velvet',
    season: 'Winter Couture',
    subtitle: 'Deep forest silk-velvet silhouettes paired with zari shawls',
    description:
      'Cut in plush micro-silk velvet with handwoven metallic brocade borders, crafted for formal winter receptions and quiet celebrations.',
    fabricOrigin: 'Silk-Blend Velvet & Banarsi Zari',
    pieceCount: 2,
    imageUrl: '/src/assets/images/product_emerald_velvet_formal_1797192025642.jpg',
  },
  {
    id: 'waqar-menswear',
    name: 'Waqar Tailored Menswear',
    season: 'Year-Round Atelier',
    subtitle: 'Structured wool bandhgala jackets and crisp Egyptian cotton kurtas',
    description:
      'Architectural shoulders, horn buttons, and balanced collar stands designed for modern formal menswear.',
    fabricOrigin: 'Merino-Cashmere Weave & Fine Cotton',
    pieceCount: 2,
    imageUrl: '/src/assets/images/product_obsidian_mens_sherwani_1797192023857.jpg',
  },
  {
    id: 'zarq-linen',
    name: 'Zarq Handloom Linen',
    season: 'Resort & Daywear',
    subtitle: 'Breathable hand-spun linen co-ords in mineral tones',
    description:
      'Effortless wide-leg trousers and relaxed mandarin-collar tunics finished with mother-of-pearl closures.',
    fabricOrigin: 'Unbleached Belgian & Organic Handloom Linen',
    pieceCount: 2,
    imageUrl: '/src/assets/images/product_sand_linen_coord_1797192026111.jpg',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'ua-ivory-silk-kurta',
    slug: 'sadaf-ivory-raw-silk-kurta',
    name: 'Sadaf Ivory Raw Silk Kurta Set',
    category: 'Luxury Pret',
    collectionId: 'sadaf-silk',
    collectionName: 'Sadaf Evening Silk',
    pricePkr: 24500,
    fabric: '100% Pure Mulberry Raw Silk',
    craftNote: '18 hours of hand-worked antique brass dabka & resham neckline embroidery',
    description:
      'Tailored in warm ivory raw silk with a slit mandarin collar and side vents. Paired with matching straight-leg raw silk trousers for understated day-to-evening elegance.',
    imageUrl: '/src/assets/images/product_ivory_silk_pret_1797192025021.jpg',
    tag: 'Signature Piece',
    inStock: true,
    featured: true,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
    colors: [
      { name: 'Warm Ivory', hex: '#F3EDE0' },
      { name: 'Chalk Pearl', hex: '#EBE7DF' },
    ],
    careInstructions: [
      'Dry clean only',
      'Steam press on reverse side under cotton muslin',
      'Store folded in breathable cotton garment bag',
    ],
    deliveryEstimate: 'Ships in 3–5 business days',
  },
  {
    id: 'ua-emerald-velvet-ensemble',
    slug: 'noor-emerald-velvet-formal-ensemble',
    name: 'Noor Emerald Velvet Formal & Zari Shawl',
    category: 'Formals',
    collectionId: 'noor-velvet',
    collectionName: 'Noor Winter Velvet',
    pricePkr: 48000,
    fabric: 'Silk-Blend Micro Velvet & Handwoven Banarsi Shawl',
    craftNote: 'Draped bodice pleats with a 2.5-meter woven metallic zari pallu shawl',
    description:
      'A floor-grazing deep forest emerald velvet gown with subtle asymmetric bodice draping and structured cuffs, accompanied by an heirloom woven zari shawl.',
    imageUrl: '/src/assets/images/product_emerald_velvet_formal_1797192025642.jpg',
    tag: 'Limited Run',
    inStock: true,
    featured: true,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
    colors: [
      { name: 'Forest Emerald', hex: '#143D32' },
      { name: 'Deep Garnet', hex: '#4F1D24' },
    ],
    careInstructions: [
      'Specialist dry clean only',
      'Hang on padded velvet hanger away from direct sunlight',
      'Do not apply direct iron heat to velvet pile',
    ],
    deliveryEstimate: 'Ships in 7–10 business days',
  },
  {
    id: 'ua-obsidian-wool-bandhgala',
    slug: 'waqar-obsidian-wool-bandhgala-set',
    name: 'Waqar Obsidian Wool Bandhgala Set',
    category: 'Menswear',
    collectionId: 'waqar-menswear',
    collectionName: 'Waqar Tailored Menswear',
    pricePkr: 42500,
    fabric: 'Textured Merino Wool & Crisp Egyptian Cotton',
    craftNote: 'Hand-canvassed chest structure with smoked horn buttons',
    description:
      'Three-piece menswear ensemble featuring a charcoal obsidian textured wool bandhgala jacket, tailored trousers, and a crisp ivory cotton inner kurta.',
    imageUrl: '/src/assets/images/product_obsidian_mens_sherwani_1797192023857.jpg',
    tag: 'Made to Order',
    inStock: true,
    featured: true,
    sizes: ['S', 'M', 'L', 'XL', 'Custom'],
    colors: [
      { name: 'Obsidian Charcoal', hex: '#222426' },
      { name: 'Midnight Navy', hex: '#1C2536' },
    ],
    careInstructions: [
      'Dry clean jacket & trousers only',
      'Gentle cold wash or dry clean inner cotton kurta',
      'Brush wool gently with soft garment brush',
    ],
    deliveryEstimate: 'Ships in 5–8 business days',
  },
  {
    id: 'ua-sand-linen-coord',
    slug: 'zarq-sand-handloom-linen-coord',
    name: 'Zarq Sand Handloom Linen Co-ord',
    category: 'Linen Essentials',
    collectionId: 'zarq-linen',
    collectionName: 'Zarq Handloom Linen',
    pricePkr: 16800,
    fabric: '100% Organic Handloom Linen',
    craftNote: 'Natural mother-of-pearl buttons with felled interior seams',
    description:
      'Relaxed dropped-shoulder linen tunic with split hem paired with high-waisted wide-leg pleated trousers. Breathable, stone-washed for immediate softness.',
    imageUrl: '/src/assets/images/product_sand_linen_coord_1797192026111.jpg',
    tag: 'In Stock',
    inStock: true,
    featured: true,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Warm Sand', hex: '#CBB89D' },
      { name: 'Oatmeal Stone', hex: '#DCD4C6' },
    ],
    careInstructions: [
      'Hand wash cold or gentle machine cycle',
      'Line dry in shade',
      'Warm steam iron while slightly damp',
    ],
    deliveryEstimate: 'Ships in 2–3 business days',
  },
  {
    id: 'ua-travertine-drape-cape',
    slug: 'sadaf-travertine-three-piece-drape',
    name: 'Sadaf Travertine Three-Piece Cape Set',
    category: 'Luxury Pret',
    collectionId: 'sadaf-silk',
    collectionName: 'Sadaf Evening Silk',
    pricePkr: 31500,
    fabric: 'Raw Silk Tunic & Handloom Organza Outer Cape',
    craftNote: 'Tonal ivory-on-ivory architectural floral embroidery along cape edges',
    description:
      'As featured in our Autumn campaign: an elongated ivory tunic and wide-leg silk trouser layered beneath a sweeping tonal embroidered outer cape.',
    imageUrl: HERO_CAMPAIGN_IMAGE,
    tag: 'Campaign Look',
    inStock: true,
    featured: true,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
    colors: [
      { name: 'Travertine Ivory', hex: '#EFECE4' },
    ],
    careInstructions: [
      'Dry clean only',
      'Steam lightly from inside',
    ],
    deliveryEstimate: 'Ships in 4–6 business days',
  },
  {
    id: 'ua-atelier-zardozi-dupatta',
    slug: 'sadaf-organza-zardozi-dupatta',
    name: 'Sadaf Hand-Embroidered Silk Organza Dupatta',
    category: 'Formals',
    collectionId: 'sadaf-silk',
    collectionName: 'Sadaf Evening Silk',
    pricePkr: 14500,
    fabric: 'Pure Silk Organza',
    craftNote: 'Hand-stretched adda zardozi vine borders in muted antique gold',
    description:
      'Lightweight pure silk organza wrap framed with botanical filigree worked on our Tariq Road atelier frames.',
    imageUrl: ATELIER_CRAFT_IMAGE,
    tag: 'Artisan Edition',
    inStock: true,
    featured: true,
    sizes: ['M'],
    colors: [
      { name: 'Antique Ivory & Gold', hex: '#E6DEC8' },
    ],
    careInstructions: [
      'Dry clean only',
      'Store rolled in acid-free tissue paper',
    ],
    deliveryEstimate: 'Ships in 3–5 business days',
  },
  {
    id: 'ua-zarq-charcoal-kurta',
    slug: 'zarq-slate-linen-mens-kurta',
    name: 'Zarq Slate Linen Straight Kurta',
    category: 'Menswear',
    collectionId: 'zarq-linen',
    collectionName: 'Zarq Handloom Linen',
    pricePkr: 13500,
    fabric: 'Washed Mid-Weight Belgian Linen',
    craftNote: 'Single-needle French seams with concealed placket',
    description:
      'Clean architectural menswear kurta tailored in slate grey washed linen with side pockets and crisp mandarin collar.',
    editorialPlate: {
      silhouette: 'bandhgala',
      primaryHex: '#353839',
      accentHex: '#B8A99A',
      weaveLabel: 'BELGIAN HANDLOOM LINEN · 195 GSM',
      editionCode: 'UA-M04',
    },
    tag: 'In Stock',
    inStock: true,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Slate Charcoal', hex: '#353839' },
      { name: 'Bone', hex: '#E4DFD5' },
    ],
    careInstructions: [
      'Cold gentle wash',
      'Warm iron on reverse',
    ],
    deliveryEstimate: 'Ships in 2–4 business days',
  },
  {
    id: 'ua-noor-bronze-tunic',
    slug: 'noor-burnished-bronze-velvet-tunic',
    name: 'Noor Burnished Bronze Velvet Tunic',
    category: 'Luxury Pret',
    collectionId: 'noor-velvet',
    collectionName: 'Noor Winter Velvet',
    pricePkr: 28900,
    fabric: 'Silk-Blend Velvet & Raw Silk Trousers',
    craftNote: 'Minimalist piped neckline with antique bronze metallic cord',
    description:
      'An effortless two-piece winter velvet tunic in muted burnished bronze, sculpted for intimate dinners and seasonal gatherings.',
    editorialPlate: {
      silhouette: 'tunic',
      primaryHex: '#5A4434',
      accentHex: '#C5A880',
      weaveLabel: 'SILK MICRO-VELVET · HAND PIPED',
      editionCode: 'UA-W08',
    },
    tag: 'In Stock',
    inStock: true,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Burnished Bronze', hex: '#5A4434' },
      { name: 'Espresso', hex: '#2D241E' },
    ],
    careInstructions: [
      'Dry clean only',
      'Steam lightly without touching pile',
    ],
    deliveryEstimate: 'Ships in 4–6 business days',
  },
];

export const LOOKBOOK_ENTRIES: LookbookEntry[] = [
  {
    id: 'look-01',
    lookNumber: 'Look 01',
    title: 'Sunlit Travertine & Tonal Silk',
    setting: 'Autumn Campaign · Courtyard Pavilion',
    narrative:
      'Layers of unbleached mulberry silk and sheer organza move effortlessly across warm limestone arches, anchored by tonal botanical stitchwork.',
    imageUrl: HERO_CAMPAIGN_IMAGE,
    productIds: ['ua-travertine-drape-cape', 'ua-ivory-silk-kurta'],
  },
  {
    id: 'look-02',
    lookNumber: 'Look 02',
    title: 'The Forest Velvet Drape',
    setting: 'Winter Couture · Evening Salon',
    narrative:
      'Deep emerald silk-velvet absorbs late afternoon light while handwoven zari borders bring heritage weight to a clean modern silhouette.',
    imageUrl: '/src/assets/images/product_emerald_velvet_formal_1797192025642.jpg',
    productIds: ['ua-emerald-velvet-ensemble', 'ua-atelier-zardozi-dupatta'],
  },
  {
    id: 'look-03',
    lookNumber: 'Look 03',
    title: 'Architectural Menswear Tailoring',
    setting: 'Waqar Capsule · Studio Edition',
    narrative:
      'Structured merino wool meets soft ivory cotton. Designed with balanced collar proportions and understated smoked horn hardware.',
    imageUrl: '/src/assets/images/product_obsidian_mens_sherwani_1797192023857.jpg',
    productIds: ['ua-obsidian-wool-bandhgala', 'ua-zarq-charcoal-kurta'],
  },
];

export const SIZE_GUIDE_ROWS = [
  { size: 'XS', bust: '34"', waist: '27"', hip: '37"', length: '41"' },
  { size: 'S', bust: '36"', waist: '29"', hip: '39"', length: '42"' },
  { size: 'M', bust: '38.5"', waist: '31.5"', hip: '41.5"', length: '43"' },
  { size: 'L', bust: '41"', waist: '34"', hip: '44"', length: '44"' },
  { size: 'XL', bust: '44"', waist: '37"', hip: '47"', length: '45"' },
];
