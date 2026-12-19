export type ProductCategory =
  | 'Packaging'
  | 'Marketing & Display'
  | 'Corporate & Stationery';

export interface ProductItem {
  id: string;
  number: string;
  name: string;
  category: ProductCategory;
  description: string;
  image?: string;
  featured?: boolean;
  specLabel: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  highlights: string[];
  image: string;
}

export type ClientSector =
  | 'Pharma & Healthcare'
  | 'FMCG & D2C'
  | 'Aviation & Hospitality';

export interface ClientItem {
  id: string;
  number: string;
  name: string;
  sector: ClientSector;
  tagline: string;
  deliverables: string[];
  accentColor: string;
  logo: string;
}

export interface ContactFormValues {
  name: string;
  company: string;
  email: string;
  phone: string;
  reason: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

export const CONTACT_REASONS = [
  'Request a quote',
  'Sample / dummy request',
  'Bulk order enquiry',
  'Existing order support',
  'Partnership',
  'Other',
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'offset-printing',
    number: '01',
    title: 'Offset Printing',
    summary:
      'High-volume, four-colour offset printing with consistent colour from the first sheet to the last.',
    highlights: [
      'CMYK and Pantone spot colours',
      'Lamination, UV, foiling and embossing',
      'Paper and board of every GSM',
    ],
    image: '/src/assets/images/service_offset_print_sheets_1797668493756.jpg',
  },
  {
    id: 'dummy-making',
    number: '02',
    title: 'Dummy Making for Samples',
    summary:
      'Hand-built structural dummies so you can see, hold and approve the pack before production.',
    highlights: [
      'Structural design and fit checks',
      'Blank or printed mock-ups',
      'Quick turnaround for approvals',
    ],
    image: '/src/assets/images/service_dummy_making_1795674262784.jpg',
  },
  {
    id: 'digital-prints',
    number: '03',
    title: 'Digital Prints for Samples',
    summary:
      'Short-run digital prints for colour proofs, presentations and pre-launch samples.',
    highlights: [
      'Colour-accurate proofs',
      'No plates, low minimums',
      'Ideal for client presentations',
    ],
    image: '/src/assets/images/service_digital_proofs_1795674263575.jpg',
  },
  {
    id: 'monocarton-manufacturing',
    number: '04',
    title: 'Monocarton Manufacturing',
    summary:
      'End-to-end folding carton production — printing, die-cutting, pasting and finishing under one roof.',
    highlights: [
      'Automatic die-cutting and folder-gluing',
      'Pharma, FMCG, cosmetic and food grade',
      'Strict quality checks at every stage',
    ],
    image: '/src/assets/images/product_monocarton_clear.jpg',
  },
  {
    id: 'corrugated-boxes',
    number: '05',
    title: 'Corrugated Boxes',
    summary:
      'Sturdy corrugated shippers and printed e-commerce boxes built for safe transit.',
    highlights: [
      '5-7 ply E-flute and all other types of corrugated boxes',
      'Flexo and offset-laminated print',
      'Custom sizes and inserts',
    ],
    image: '/src/assets/images/corrugated_boxes_studio_1796817306388.jpg',
  },
  {
    id: 'metpet-printing',
    number: '06',
    title: 'Metpet Printing',
    summary:
      'UV offset printing on metallized polyester laminated board for high-shelf-impact metallic packaging.',
    highlights: [
      'UV offset with opaque white underbase',
      'Silver, gold and holographic Metpet boards',
      'Spot UV, drip-off and texture finishes',
    ],
    image: '/src/assets/images/metpet_printing_studio_1796817306926.jpg',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'monocarton',
    number: '01',
    name: 'Monocarton',
    category: 'Packaging',
    description:
      'Precision die-cut folding cartons with vivid offset print, lamination and foiling.',
    image: '/src/assets/images/product_monocarton_clear.jpg',
    featured: true,
    specLabel: 'Up to 400 GSM FBB/SBS',
  },
  {
    id: 'rigid-box',
    number: '02',
    name: 'Rigid Box',
    category: 'Packaging',
    description:
      'Premium board boxes with wrapped finishes, magnetic lids and luxury inserts.',
    image: '/src/assets/images/product_rigid_box_clear.jpg',
    featured: true,
    specLabel: '1200–1600 GSM Kappa Board',
  },
  {
    id: 'corrugated-boxes',
    number: '03',
    name: 'Corrugated Boxes',
    category: 'Packaging',
    description:
      '5-7 ply E-flute and all other types of corrugated boxes engineered for strength, with printed branding.',
    image: '/src/assets/images/corrugated_boxes_studio_1796817306388.jpg',
    featured: true,
    specLabel: '5-7 Ply E-Flute & All Other Corrugated Boxes',
  },
  {
    id: 'carry-bag',
    number: '04',
    name: 'Carry Bag',
    category: 'Packaging',
    description:
      'Printed paper bags with rope or ribbon handles for retail and events.',
    image: '/src/assets/images/product_carry_bag_clear.jpg',
    featured: true,
    specLabel: '170–300 GSM Art / Kraft Board',
  },
  {
    id: 'tapes',
    number: '05',
    name: 'Tapes',
    category: 'Packaging',
    description:
      'Custom printed BOPP and paper tapes that seal and brand every shipment.',
    image: '/src/assets/images/printed_bopp_tapes_1796111166477.jpg',
    specLabel: 'BOPP & Kraft Gummed Rolls',
  },
  {
    id: 'cannister',
    number: '06',
    name: 'Cannister',
    category: 'Packaging',
    description:
      'Cylindrical paper tubes for tea, cosmetics and gifting, with custom caps.',
    image: '/src/assets/images/product_cannister_clear.jpg',
    specLabel: 'Spiral Paper Tube + Metal/Paper Lid',
  },
  {
    id: 'label',
    number: '07',
    name: 'Label',
    category: 'Packaging',
    description:
      'Self-adhesive bottle labels and product stickers in cut sheets, any shape.',
    image: '/src/assets/images/bottle_label_studio_v2_1795680092051.jpg',
    specLabel: 'Chromo, Clear BOPP & Metallic',
  },
  {
    id: 'shrink-film',
    number: '08',
    name: 'Shrink Film',
    category: 'Packaging',
    description:
      'High-clarity POF and PVC shrink films, tamper-evident neck bands, and 360° printed shrink sleeves for jars, bottles & multipack sealing.',
    image: '/src/assets/images/shrink_film_packaging_1796111574866.jpg',
    specLabel: 'POF & PVC Rolls / Printed Sleeves',
  },
  {
    id: 'tags',
    number: '09',
    name: 'Tags',
    category: 'Packaging',
    description:
      'Custom die-cut hang tags and swing tags with eyelets, strings and foil detailing.',
    image: '/src/assets/images/product_hang_tags_1796115379447.jpg',
    specLabel: '350 GSM Art Card / Kraft + Eyelet',
  },
  {
    id: 'catalogue',
    number: '10',
    name: 'Catalogue',
    category: 'Marketing & Display',
    description:
      'Perfect-bound and saddle-stitched catalogues with true-to-life colour.',
    image: '/src/assets/images/product_catalogue_clear.jpg',
    specLabel: 'Perfect Bound / Center Pin',
  },
  {
    id: 'brochure',
    number: '11',
    name: 'Brochure',
    category: 'Marketing & Display',
    description:
      'Bi-fold, tri-fold and gate-fold brochures on premium art paper.',
    image: '/src/assets/images/product_brochure_clear.jpg',
    specLabel: '130–300 GSM Matte / Gloss Art',
  },
  {
    id: 'dangler',
    number: '12',
    name: 'Dangler',
    category: 'Marketing & Display',
    description:
      'Die-cut shelf danglers that pull shopper attention at the point of sale.',
    image: '/src/assets/images/product_dangler_clear.jpg',
    specLabel: '300–350 GSM Die-Cut + Strip',
  },
  {
    id: 'bunting',
    number: '13',
    name: 'Bunting',
    category: 'Marketing & Display',
    description:
      'Colourful promotional buntings for stores, launches and festive campaigns.',
    image: '/src/assets/images/bunting_clear_v2_1795680112364.jpg',
    specLabel: 'Double-Sided Art Card String',
  },
  {
    id: 'tent-card',
    number: '14',
    name: 'Tent Card',
    category: 'Marketing & Display',
    description:
      'Folded table tents for menus, offers and counter-top messaging.',
    image: '/src/assets/images/tent_card_clear_v2_1795680112256.jpg',
    specLabel: '350 GSM Creased & Interlocked',
  },
  {
    id: 'standee',
    number: '15',
    name: 'Standee',
    category: 'Marketing & Display',
    description:
      'Roll-up and cut-out standees for exhibitions, lobbies and retail floors.',
    image: '/src/assets/images/standee_clear_v2_1795680114350.jpg',
    specLabel: 'Sunboard / Roll-Up Cassette',
  },
  {
    id: 'table-top-standee',
    number: '16',
    name: 'Table Top Standee',
    category: 'Marketing & Display',
    description:
      'Compact roll-up and easel-back displays that sell from the counter top.',
    image: '/src/assets/images/tabletop_rollup_standee_1796112431394.jpg',
    specLabel: 'Mini Roll-Up Cassette / Kappa Board',
  },
  {
    id: 'table-calendar',
    number: '17',
    name: 'Table Calendar',
    category: 'Corporate & Stationery',
    description:
      'Wiro-bound desk calendars that keep your brand in view all year.',
    image: '/src/assets/images/product_table_calendar_clear.jpg',
    specLabel: 'Wiro-Bound + Rigid Tent Stand',
  },
  {
    id: 'wall-calendar',
    number: '18',
    name: 'Wall Calendar',
    category: 'Corporate & Stationery',
    description:
      'Large-format wall calendars with rich photography and sharp detail.',
    image: '/src/assets/images/product_wall_calendar_clear_1795678991277.jpg',
    specLabel: '6 / 12 Sheet Rim or Wiro Hanger',
  },
  {
    id: 'diary',
    number: '19',
    name: 'Diary',
    category: 'Corporate & Stationery',
    description:
      'Hardbound corporate diaries with embossing, debossing and ribbon markers.',
    image: '/src/assets/images/product_diary_clear.jpg',
    specLabel: 'PU Leather / Linen Casebound',
  },
  {
    id: 'gum-writing-pad',
    number: '20',
    name: 'Gum Writing Pad',
    category: 'Corporate & Stationery',
    description:
      'Gum-bound branded notepads for offices, conferences and hotels.',
    image: '/src/assets/images/product_gum_writing_pad_clear.jpg',
    specLabel: '80–100 GSM Uncoated Maplitho',
  },
  {
    id: 'pen',
    number: '21',
    name: 'Pen',
    category: 'Corporate & Stationery',
    description:
      'Logo-printed promotional pens that travel everywhere your clients go.',
    image: '/src/assets/images/product_pen_clear.jpg',
    specLabel: 'UV / Pad / Laser Branded',
  },
];

export const CLIENTS: ClientItem[] = [
  {
    id: 'gsk',
    number: '01',
    name: 'GSK',
    sector: 'Pharma & Healthcare',
    tagline:
      'Global biopharma leader demanding strict regulatory colour consistency, micro-typography clarity, and tamper-evident folding cartons.',
    deliverables: [
      'Pharma Monocartons',
      'Patient Leaflets & Inserts',
      'Pantone Spot-Matched Prints',
    ],
    accentColor: '#F36633',
    logo: '/assets/clients/gsk.svg',
  },
  {
    id: 'apollo-pharmacy',
    number: '02',
    name: 'Apollo Pharmacy',
    sector: 'Pharma & Healthcare',
    tagline:
      'Trusted retail pharmacy network supplied with high-volume OTC cartons, branded retail carry bags, and in-store promotional displays.',
    deliverables: [
      'OTC Medicine Cartons',
      'Branded Retail Carry Bags',
      'Point-of-Sale Danglers & Tent Cards',
    ],
    accentColor: '#007C89',
    logo: '/assets/clients/apollo-pharmacy.svg',
  },
  {
    id: 'thrive-co',
    number: '03',
    name: 'Thrive Co.',
    sector: 'FMCG & D2C',
    tagline:
      'Science-backed hair and skincare D2C brand crafted with tactile matte-laminated monocartons, spot UV highlights, and rigid gift boxes.',
    deliverables: [
      'Cosmetic Monocartons',
      'Rigid Gifting Boxes',
      'Printed E-Commerce Shippers',
    ],
    accentColor: '#111318',
    logo: '/assets/clients/thrive-co.png',
  },
  {
    id: 'sbl',
    number: '04',
    name: 'SBL',
    sector: 'Pharma & Healthcare',
    tagline:
      'Leading Indian homeopathic medicine manufacturer relying on crisp micro-print cartons, tamper-evident bottle labels, and product literature.',
    deliverables: [
      'Homeopathic Monocartons',
      'Bottle & Vial Roll Labels',
      'Product Catalogues & Leaflets',
    ],
    accentColor: '#1B7F4B',
    logo: '/assets/clients/sbl.png',
  },
  {
    id: 'ozone-pharmaceutical',
    number: '05',
    name: 'Ozone Pharmaceutical Ltd.',
    sector: 'Pharma & Healthcare',
    tagline:
      'Established Indian pharmaceutical manufacturer relying on regulatory-grade folding cartons, blister foils packaging, and technical product literature.',
    deliverables: [
      'Pharma Monocartons',
      'Patient Leaflets & Inserts',
      'Corrugated Master Shippers',
    ],
    accentColor: '#104D7F',
    logo: '/assets/clients/ozone-pharmaceutical.png',
  },
  {
    id: 'dr-morepen',
    number: '06',
    name: 'Dr. Morepen',
    sector: 'Pharma & Healthcare',
    tagline:
      'Trusted consumer healthcare and OTC wellness brand partnering on high-visibility retail cartons, diagnostic device boxes, and point-of-sale displays.',
    deliverables: [
      'OTC & Wellness Cartons',
      'Medical Device Rigid & Folding Boxes',
      'Retail Shelf Displays & Labels',
    ],
    accentColor: '#0057A8',
    logo: '/assets/clients/dr-morepen.png',
  },
  {
    id: 'air-india',
    number: '07',
    name: 'Air India',
    sector: 'Aviation & Hospitality',
    tagline:
      'India’s flagship carrier partnering on precision in-flight meal boxes, amenity kit rigid packaging, boarding sleeves, and corporate stationery.',
    deliverables: [
      'In-Flight Meal & Snack Cartons',
      'Amenity & Lounge Rigid Boxes',
      'Branded Boarding Sleeves & Menus',
    ],
    accentColor: '#C8102E',
    logo: '/assets/clients/air-india.svg',
  },
  {
    id: 'bellavita',
    number: '08',
    name: 'Bellavita',
    sector: 'FMCG & D2C',
    tagline:
      'Leading luxury fragrance and personal care brand crafted with foil-stamped perfume monocartons, magnetic gift boxes, and printed retail kits.',
    deliverables: [
      'Foil-Stamped Perfume Cartons',
      'Magnetic Luxury Gift Boxes',
      'Retail Carry Bags & Display Stands',
    ],
    accentColor: '#1A4D6D',
    logo: '/assets/clients/bellavita.png',
  },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Packaging',
  'Marketing & Display',
  'Corporate & Stationery',
];

export const CLIENT_SECTORS: ClientSector[] = [
  'Pharma & Healthcare',
  'FMCG & D2C',
  'Aviation & Hospitality',
];

export function filterProductsByCategory(
  products: ProductItem[],
  category: ProductCategory | 'All',
): ProductItem[] {
  if (category === 'All') {
    return products;
  }
  return products.filter((item) => item.category === category);
}

export function getCategoryCounts(
  products: ProductItem[],
): Record<ProductCategory, number> {
  return {
    Packaging: products.filter((p) => p.category === 'Packaging').length,
    'Marketing & Display': products.filter(
      (p) => p.category === 'Marketing & Display',
    ).length,
    'Corporate & Stationery': products.filter(
      (p) => p.category === 'Corporate & Stationery',
    ).length,
  };
}

export function filterClientsBySector(
  clients: ClientItem[],
  sector: ClientSector | 'All',
): ClientItem[] {
  if (sector === 'All') {
    return clients;
  }
  return clients.filter((client) => client.sector === sector);
}

export function validateContactForm(
  values: ContactFormValues,
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  if (!values.company.trim()) {
    errors.company = 'Please enter your company name.';
  }
  const email = values.email.trim();
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.';
  } else if (digits.length < 7) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (!values.reason.trim()) {
    errors.reason = 'Please select a reason for contacting.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
