export type SizeUnit = 'mm' | 'in';

export interface StandardSizeOption {
  id: string;
  label: string;
  /** Primary dimensions in mm [width/length, height/width, depth/height] */
  mm: string;
  /** Equivalent dimensions in inches */
  inches: string;
  /** Recommended board/paper/film specification */
  material: string;
  /** Artwork bleed / fold allowance */
  bleed: string;
  /** Typical industry application */
  useCase: string;
}

export interface ProductMockupSpec {
  productId: string;
  structureType: string;
  dimensionFormat: string;
  artworkFormat: string;
  standardSizes: StandardSizeOption[];
}

export const PRODUCT_MOCKUPS: ProductMockupSpec[] = [
  {
    productId: 'monocarton',
    structureType: 'Reverse / Straight Tuck-In Folding Carton',
    dimensionFormat: 'L × W × H',
    artworkFormat: 'PDF / AI (CMYK + 3 mm Bleed)',
    standardSizes: [
      {
        id: 'pharma-vial',
        label: 'Pharma Vial / Syrup',
        mm: '55 × 55 × 125 mm',
        inches: '2.2 × 2.2 × 4.9 in',
        material: 'Up to 400 GSM FBB/SBS',
        bleed: '3 mm Bleed · 4 mm Safe',
        useCase: '100 ml syrups, dropper bottles & vials',
      },
      {
        id: 'cosmetic-serum',
        label: 'Cosmetic Serum',
        mm: '45 × 45 × 140 mm',
        inches: '1.8 × 1.8 × 5.5 in',
        material: 'Up to 400 GSM FBB/SBS (Cyber XL)',
        bleed: '3 mm Bleed · 4 mm Safe',
        useCase: '30 ml serums, tubes & ampoules',
      },
      {
        id: 'soap-cream',
        label: 'FMCG / Soap Box',
        mm: '85 × 35 × 60 mm',
        inches: '3.3 × 1.4 × 2.4 in',
        material: 'Up to 400 GSM FBB/SBS',
        bleed: '3 mm Bleed · 4 mm Safe',
        useCase: 'Bar soaps, OTC creams & blisters',
      },
      {
        id: 'jar-carton',
        label: 'Large Jar Carton',
        mm: '75 × 75 × 180 mm',
        inches: '3.0 × 3.0 × 7.1 in',
        material: 'Up to 400 GSM FBB/SBS + Lamination',
        bleed: '3 mm Bleed · 5 mm Safe',
        useCase: 'Supplements, cosmetics & tall jars',
      },
    ],
  },
  {
    productId: 'rigid-box',
    structureType: 'Kappa Board Top-Bottom / Magnetic Lid Box',
    dimensionFormat: 'L × W × H',
    artworkFormat: 'Wrap Sheet PDF + Foil Mask (15 mm Turn-In)',
    standardSizes: [
      {
        id: 'jewellery-watch',
        label: 'Jewellery / Watch',
        mm: '110 × 110 × 65 mm',
        inches: '4.3 × 4.3 × 2.6 in',
        material: '1200 GSM Kappa + 150 GSM Art Wrap',
        bleed: '15 mm Wrap Turn-In',
        useCase: 'Watches, fine jewellery & keepsakes',
      },
      {
        id: 'perfume-box',
        label: 'Fragrance / Perfume',
        mm: '150 × 100 × 70 mm',
        inches: '5.9 × 3.9 × 2.8 in',
        material: '1400 GSM Kappa + Foam Insert',
        bleed: '15 mm Wrap Turn-In',
        useCase: '50–100 ml luxury perfume bottles',
      },
      {
        id: 'gift-hamper',
        label: 'Medium Gift Hamper',
        mm: '250 × 200 × 90 mm',
        inches: '9.8 × 7.9 × 3.5 in',
        material: '1400 GSM Kappa + Matte Wrap',
        bleed: '18 mm Wrap Turn-In',
        useCase: 'Festive gifting, D2C PR kits & combos',
      },
      {
        id: 'apparel-magnetic',
        label: 'Magnetic Apparel Box',
        mm: '320 × 240 × 110 mm',
        inches: '12.6 × 9.4 × 4.3 in',
        material: '1600 GSM Kappa + Concealed Magnets',
        bleed: '18 mm Wrap Turn-In',
        useCase: 'Shirts, footwear & corporate hampers',
      },
    ],
  },
  {
    productId: 'corrugated-boxes',
    structureType: 'Slotted RSC & Die-Cut Mailer Carton',
    dimensionFormat: 'L × W × H',
    artworkFormat: 'Flexo Vector / Offset Top-Liner PDF',
    standardSizes: [
      {
        id: 'ecom-mailer-sm',
        label: 'E-Com Mailer (Small)',
        mm: '200 × 150 × 75 mm',
        inches: '7.9 × 5.9 × 3.0 in',
        material: '5-7 Ply E-Flute & All Other Types of Corrugated Boxes',
        bleed: '5 mm Print Margin',
        useCase: 'D2C skincare, small electronics & kits',
      },
      {
        id: 'd2c-kit-md',
        label: 'D2C Kit (Medium)',
        mm: '305 × 230 × 100 mm',
        inches: '12.0 × 9.1 × 3.9 in',
        material: '5-7 Ply E-Flute & All Other Types of Corrugated Boxes',
        bleed: '5 mm Print Margin',
        useCase: 'Subscription boxes & multi-item orders',
      },
      {
        id: 'rsc-dispatch',
        label: 'Warehouse RSC',
        mm: '400 × 300 × 250 mm',
        inches: '15.7 × 11.8 × 9.8 in',
        material: '5-7 Ply E-Flute & All Other Types of Corrugated Boxes',
        bleed: '10 mm Safe Zone',
        useCase: 'Pharma & FMCG secondary shippers',
      },
      {
        id: 'export-master',
        label: 'Export Master Carton',
        mm: '600 × 400 × 400 mm',
        inches: '23.6 × 15.7 × 15.7 in',
        material: '5-7 Ply E-Flute & All Other Types of Corrugated Boxes',
        bleed: '10 mm Safe Zone',
        useCase: 'Bulk palletized & export freight',
      },
    ],
  },
  {
    productId: 'carry-bag',
    structureType: 'Gusseted Paper Bag with Reinforced Turnover Top',
    dimensionFormat: 'W × H × Gusset',
    artworkFormat: 'Full-Sheet Spread PDF (40 mm Top Fold)',
    standardSizes: [
      {
        id: 'boutique-small',
        label: 'Boutique Small',
        mm: '180 × 230 × 80 mm',
        inches: '7.1 × 9.1 × 3.1 in',
        material: '250 GSM Art Card + Cotton Cord',
        bleed: '3 mm Bleed · 40 mm Top Turn',
        useCase: 'Cosmetics, jewellery & small retail',
      },
      {
        id: 'retail-medium',
        label: 'Pharmacy / Retail Med',
        mm: '250 × 330 × 100 mm',
        inches: '9.8 × 13.0 × 3.9 in',
        material: '270 GSM SBS Board + Ribbon',
        bleed: '3 mm Bleed · 40 mm Top Turn',
        useCase: 'Retail stores, gifting & pharmacies',
      },
      {
        id: 'apparel-tall',
        label: 'Apparel Vertical',
        mm: '300 × 400 × 120 mm',
        inches: '11.8 × 15.7 × 4.7 in',
        material: '300 GSM Art Board + Bottom Base',
        bleed: '3 mm Bleed · 45 mm Top Turn',
        useCase: 'Garment retail & corporate brochures',
      },
      {
        id: 'wide-hamper',
        label: 'Wide Landscape Bag',
        mm: '420 × 320 × 140 mm',
        inches: '16.5 × 12.6 × 5.5 in',
        material: '300 GSM Board + 400 GSM Base',
        bleed: '3 mm Bleed · 45 mm Top Turn',
        useCase: 'Shoe boxes, hampers & bulk retail',
      },
    ],
  },
  {
    productId: 'tapes',
    structureType: 'Continuous Printed BOPP / Gummed Roll',
    dimensionFormat: 'Width × Roll Length',
    artworkFormat: '1-3 Colour Vector Repeat (150–250 mm Pitch)',
    standardSizes: [
      {
        id: 'bopp-48',
        label: 'Standard Seal (48 mm)',
        mm: '48 mm × 65 m',
        inches: '1.9 in × 71 yd',
        material: '42 Micron Printed BOPP',
        bleed: '2 mm Edge Margin',
        useCase: 'Standard courier & monocarton sealing',
      },
      {
        id: 'bopp-60',
        label: 'Heavy Duty (60 mm)',
        mm: '60 mm × 65 m',
        inches: '2.4 in × 71 yd',
        material: '45 Micron Printed BOPP',
        bleed: '2 mm Edge Margin',
        useCase: '5-ply corrugated box sealing',
      },
      {
        id: 'bopp-72',
        label: 'Wide Export (72 mm)',
        mm: '72 mm × 100 m',
        inches: '2.8 in × 109 yd',
        material: '50 Micron High-Tack BOPP',
        bleed: '3 mm Edge Margin',
        useCase: 'Master cartons & heavy dispatch',
      },
      {
        id: 'kraft-48',
        label: 'Kraft Gummed Tape',
        mm: '48 mm × 50 m',
        inches: '1.9 in × 55 yd',
        material: '130 GSM Reinforced Kraft',
        bleed: '2 mm Edge Margin',
        useCase: 'Eco-friendly D2C brand sealing',
      },
    ],
  },
  {
    productId: 'cannister',
    structureType: 'Spiral Wound Cylindrical Tube + Seamed / Plug Lid',
    dimensionFormat: 'Diameter × Height',
    artworkFormat: 'Cylindrical Wrap Label (Circumference × H)',
    standardSizes: [
      {
        id: 'tea-small',
        label: 'Tea / Spice Tube',
        mm: 'Ø 73 × 120 mm',
        inches: 'Ø 2.9 × 4.7 in',
        material: '1.5 mm Spiral Kraft + Tin Lid',
        bleed: '3 mm Overlap Seam',
        useCase: 'Loose leaf tea, coffee & spices',
      },
      {
        id: 'cosmetic-tube',
        label: 'Cosmetic Cylinder',
        mm: 'Ø 85 × 160 mm',
        inches: 'Ø 3.3 × 6.3 in',
        material: '1.8 mm Rolled-Edge Paper Tube',
        bleed: '3 mm Overlap Seam',
        useCase: 'Essential oils, candles & serums',
      },
      {
        id: 'bottle-tall',
        label: 'Tall Bottle Tube',
        mm: 'Ø 99 × 320 mm',
        inches: 'Ø 3.9 × 12.6 in',
        material: '2.0 mm Rigid Tube + Metal Cap',
        bleed: '4 mm Overlap Seam',
        useCase: 'Beverage bottles, posters & scrolls',
      },
      {
        id: 'gift-jar',
        label: 'Wide Gift Cannister',
        mm: 'Ø 110 × 180 mm',
        inches: 'Ø 4.3 × 7.1 in',
        material: '2.0 mm Tube + Foil Wrapped Lid',
        bleed: '4 mm Overlap Seam',
        useCase: 'Dry fruits, confections & festive kits',
      },
    ],
  },
  {
    productId: 'label',
    structureType: 'Self-Adhesive Die-Cut Sticker / Wrap Label',
    dimensionFormat: 'W × H',
    artworkFormat: 'Vector Die-Line + 2 mm Bleed (Sheet / Cut)',
    standardSizes: [
      {
        id: 'vial-dropper',
        label: 'Vial / Dropper Label',
        mm: '60 × 30 mm',
        inches: '2.4 × 1.2 in',
        material: 'Clear BOPP / Chromo Paper',
        bleed: '2 mm Bleed · 2 mm Safe',
        useCase: '10–30 ml serums, eye drops & vials',
      },
      {
        id: 'syrup-wrap',
        label: '100 ml Bottle Wrap',
        mm: '110 × 55 mm',
        inches: '4.3 × 2.2 in',
        material: 'Gloss Chromo + Aqua Varnish',
        bleed: '2 mm Bleed · 3 mm Safe',
        useCase: 'Pharma syrups & tonic bottles',
      },
      {
        id: 'square-jar',
        label: 'Square Jar / Seal',
        mm: '75 × 75 mm',
        inches: '3.0 × 3.0 in',
        material: 'Matte / Metallic Silver BOPP',
        bleed: '2 mm Bleed · 3 mm Safe',
        useCase: 'Cosmetic jars, pouches & carton seals',
      },
      {
        id: 'beverage-500',
        label: '500 ml Wrap Label',
        mm: '210 × 80 mm',
        inches: '8.3 × 3.1 in',
        material: 'Waterproof White BOPP',
        bleed: '3 mm Bleed · 4 mm Safe',
        useCase: 'Beverage, oil & household bottles',
      },
    ],
  },
  {
    productId: 'shrink-film',
    structureType: 'Center-Fold POF Roll & Pre-Formed Shrink Sleeve',
    dimensionFormat: 'Layflat Width × Cut / Length',
    artworkFormat: 'Distortion-Compensated Sleeve Vector',
    standardSizes: [
      {
        id: 'neck-band',
        label: 'Neck Tamper Band',
        mm: '95 × 50 mm',
        inches: '3.7 × 2.0 in',
        material: '40 Micron Perforated PVC',
        bleed: '3 mm Cut Margin',
        useCase: 'Tamper-evident cap & jar seals',
      },
      {
        id: 'pof-12in',
        label: 'POF Overwrap (12 in)',
        mm: '305 mm × 1500 m',
        inches: '12.0 in × 4920 ft',
        material: '15 Micron High-Clarity POF',
        bleed: 'Center-Folded Roll',
        useCase: 'Monocartons, trays & gift packs',
      },
      {
        id: 'pof-16in',
        label: 'Multipack POF (16 in)',
        mm: '406 mm × 1330 m',
        inches: '16.0 in × 4360 ft',
        material: '19 Micron Heavy Duty POF',
        bleed: 'Center-Folded Roll',
        useCase: 'Combo packs, books & carton bundles',
      },
      {
        id: 'full-sleeve',
        label: 'Printed Full-Body Sleeve',
        mm: '140 × 165 mm',
        inches: '5.5 × 6.5 in',
        material: '50 Micron Rotogravure PVC',
        bleed: '5 mm Top/Bottom Shrink',
        useCase: 'Contoured bottles & energy drinks',
      },
    ],
  },
  {
    productId: 'tags',
    structureType: 'Die-Cut Hang Tag with Punched Eyelet & String',
    dimensionFormat: 'W × H (4 mm Eyelet Hole)',
    artworkFormat: 'Print + Foil / Emboss Spot Channel PDF',
    standardSizes: [
      {
        id: 'garment-std',
        label: 'Standard Apparel Tag',
        mm: '50 × 90 mm',
        inches: '2.0 × 3.5 in',
        material: '350 GSM Art Card + Matte Lam',
        bleed: '3 mm Bleed · 10 mm Hole Zone',
        useCase: 'Shirts, denim & fashion retail',
      },
      {
        id: 'square-boutique',
        label: 'Square Boutique Tag',
        mm: '65 × 65 mm',
        inches: '2.6 × 2.6 in',
        material: '400 GSM Textured Card + Eyelet',
        bleed: '3 mm Bleed · 10 mm Hole Zone',
        useCase: 'Accessories, jars & artisanal goods',
      },
      {
        id: 'folded-care',
        label: 'Folded Booklet Tag',
        mm: '55 × 110 mm',
        inches: '2.2 × 4.3 in',
        material: '350 GSM Art Card + Brass Eyelet',
        bleed: '3 mm Bleed · Center Crease',
        useCase: 'Multi-language care & brand story',
      },
      {
        id: 'round-gift',
        label: 'Round Die-Cut Tag',
        mm: 'Ø 60 mm',
        inches: 'Ø 2.4 in',
        material: '350 GSM Virgin Kraft / Art Card',
        bleed: '3 mm Bleed · 8 mm Hole Offset',
        useCase: 'Carry bags, hampers & bottle necks',
      },
    ],
  },
  {
    productId: 'catalogue',
    structureType: 'Perfect-Bound / Saddle-Stitched Multi-Page Book',
    dimensionFormat: 'Closed W × H (+ Spine)',
    artworkFormat: 'Single-Page PDF + Cover Spread with Spine',
    standardSizes: [
      {
        id: 'a5-compact',
        label: 'A5 Compact Lookbook',
        mm: '148 × 210 mm',
        inches: '5.8 × 8.3 in',
        material: '130 GSM Inner / 300 GSM Cover',
        bleed: '3 mm Bleed · 5 mm Inner Safe',
        useCase: 'Pocket product guides & price books',
      },
      {
        id: 'b5-editorial',
        label: 'B5 Editorial Catalogue',
        mm: '176 × 250 mm',
        inches: '6.9 × 9.8 in',
        material: '150 GSM Art + Perfect Binding',
        bleed: '3 mm Bleed · 6 mm Gutter Safe',
        useCase: 'Pharma formularies & seasonal lines',
      },
      {
        id: 'a4-standard',
        label: 'A4 Standard Corporate',
        mm: '210 × 297 mm',
        inches: '8.3 × 11.7 in',
        material: '170 GSM Matte Art + 300 Cover',
        bleed: '3 mm Bleed · 8 mm Spine Margin',
        useCase: 'Industrial, hardware & brand manuals',
      },
      {
        id: 'square-portfolio',
        label: 'Square Showcase Book',
        mm: '210 × 210 mm',
        inches: '8.3 × 8.3 in',
        material: '170 GSM Art + Spot UV Cover',
        bleed: '3 mm Bleed · 6 mm Gutter Safe',
        useCase: 'Design portfolios, decor & jewellery',
      },
    ],
  },
  {
    productId: 'brochure',
    structureType: 'Creased Multi-Panel Bi-Fold / Tri-Fold / Gate-Fold',
    dimensionFormat: 'Open Size → Folded Size',
    artworkFormat: '2-Sided Flat Spread with Crease Guides',
    standardSizes: [
      {
        id: 'a4-trifold',
        label: 'A4 Tri-Fold (DL)',
        mm: '297 × 210 → 99 × 210 mm',
        inches: '11.7 × 8.3 → 3.9 × 8.3 in',
        material: '170 GSM Matte / Gloss Art Paper',
        bleed: '3 mm Bleed · 97/100/100 Panels',
        useCase: 'Pharma detailing & service mailers',
      },
      {
        id: 'a4-bifold',
        label: 'A4 Bi-Fold (A5)',
        mm: '297 × 210 → 148.5 × 210 mm',
        inches: '11.7 × 8.3 → 5.8 × 8.3 in',
        material: '250 GSM Art Card + Crease',
        bleed: '3 mm Bleed · 5 mm Margin',
        useCase: 'Hospital, clinic & clinic flyers',
      },
      {
        id: 'a3-bifold',
        label: 'A3 Bi-Fold (A4)',
        mm: '420 × 297 → 210 × 297 mm',
        inches: '16.5 × 11.7 → 8.3 × 11.7 in',
        material: '250–300 GSM Matte Laminated',
        bleed: '3 mm Bleed · 6 mm Margin',
        useCase: 'Corporate profiles & product folders',
      },
      {
        id: 'gate-fold',
        label: '6-Panel Gate-Fold',
        mm: '420 × 210 → 210 × 210 mm',
        inches: '16.5 × 8.3 → 8.3 × 8.3 in',
        material: '300 GSM Art Card + Soft Touch',
        bleed: '3 mm Bleed · Twin Front Flaps',
        useCase: 'Launch reveals & premium menus',
      },
    ],
  },
  {
    productId: 'dangler',
    structureType: 'Double-Sided Die-Cut POS Dangler + PVC Strip',
    dimensionFormat: 'W × H (3 mm Top Punch)',
    artworkFormat: 'Front & Back PDF + Cut Contour Path',
    standardSizes: [
      {
        id: 'round-150',
        label: 'Round Shelf Wobbler',
        mm: 'Ø 150 mm',
        inches: 'Ø 5.9 in',
        material: '350 GSM Art Card + PVC Strip',
        bleed: '3 mm Bleed · Clear Hanging Strip',
        useCase: 'Grocery & pharmacy shelf talkers',
      },
      {
        id: 'square-180',
        label: 'Square POS Dangler',
        mm: '180 × 180 mm',
        inches: '7.1 × 7.1 in',
        material: '350 GSM Duplex Both-Side Print',
        bleed: '3 mm Bleed · 6 mm Margin',
        useCase: 'Retail counter offers & new launches',
      },
      {
        id: 'a5-vertical',
        label: 'A5 Vertical Drop',
        mm: '148 × 210 mm',
        inches: '5.8 × 8.3 in',
        material: '400 GSM Laminated + Eyelet',
        bleed: '3 mm Bleed · Nylon Thread',
        useCase: 'Ceiling drops & aisle markers',
      },
      {
        id: 'a4-aisle',
        label: 'Large Aisle Dangler',
        mm: '210 × 297 mm',
        inches: '8.3 × 11.7 in',
        material: '3 mm Sunboard / 400 GSM Card',
        bleed: '4 mm Bleed · Double-Sided',
        useCase: 'Supermarket & showroom overhead drops',
      },
    ],
  },
  {
    productId: 'bunting',
    structureType: 'Stitched Ribbon String of Die-Cut Promo Pennants',
    dimensionFormat: 'Flag W × H (10–15 Flags / String)',
    artworkFormat: 'Single Flag Artwork + 15 mm Top Stitch Band',
    standardSizes: [
      {
        id: 'triangle-std',
        label: 'Triangular Pennant',
        mm: '150 × 210 mm',
        inches: '5.9 × 8.3 in',
        material: '300 GSM Art Card (3 m String)',
        bleed: '3 mm Bleed · 15 mm Top Tape',
        useCase: 'Store openings & festive retail',
      },
      {
        id: 'rect-flag',
        label: 'Rectangular Flag',
        mm: '140 × 200 mm',
        inches: '5.5 × 7.9 in',
        material: '300 GSM Gloss Laminated Card',
        bleed: '3 mm Bleed · Double-Sided',
        useCase: 'Pharmacy, FMCG & showroom aisles',
      },
      {
        id: 'large-promo',
        label: 'Large Promo Pennant',
        mm: '200 × 280 mm',
        inches: '7.9 × 11.0 in',
        material: '350 GSM Card (5 m Satin Tape)',
        bleed: '4 mm Bleed · Weather Varnish',
        useCase: 'Outdoor canopies & dealer meets',
      },
      {
        id: 'shield-cut',
        label: 'Shield Die-Cut Flag',
        mm: '175 × 240 mm',
        inches: '6.9 × 9.4 in',
        material: '250 Micron Tear-Proof Synthetic',
        bleed: '3 mm Bleed · Custom Contour',
        useCase: 'Long-term outdoor dealer branding',
      },
    ],
  },
  {
    productId: 'tent-card',
    structureType: '3-Panel Creased & Interlocked Counter Tent',
    dimensionFormat: 'Face W × H (Base Flap Folded)',
    artworkFormat: 'Flat 3-Panel Sheet (Front + Back + Base)',
    standardSizes: [
      {
        id: 'cafe-compact',
        label: 'Compact Table Tent',
        mm: '100 × 150 mm',
        inches: '3.9 × 5.9 in',
        material: '350 GSM Art Card + Gloss Lam',
        bleed: '3 mm Bleed · 40 mm Base Lock',
        useCase: 'QR menus, cafés & reception desks',
      },
      {
        id: 'a5-counter',
        label: 'A5 Counter Tent',
        mm: '148 × 210 mm',
        inches: '5.8 × 8.3 in',
        material: '350 GSM Matte Laminated Board',
        bleed: '3 mm Bleed · Die-Cut Lock',
        useCase: 'Pharmacy POS offers & bank desks',
      },
      {
        id: 'slim-menu',
        label: 'Tall Slim Tent',
        mm: '105 × 210 mm',
        inches: '4.1 × 8.3 in',
        material: '400 GSM Art Card + Spot UV',
        bleed: '3 mm Bleed · Bottom Gusset',
        useCase: 'Drink specials & product specs',
      },
      {
        id: 'wide-counter',
        label: 'Wide Landscape Tent',
        mm: '210 × 148 mm',
        inches: '8.3 × 5.8 in',
        material: '350 GSM Interlocked Board',
        bleed: '3 mm Bleed · 50 mm Base Lock',
        useCase: 'Cash counters & hospitality suites',
      },
    ],
  },
  {
    productId: 'standee',
    structureType: 'Retractable Aluminium Roll-Up Cassette & Sunboard Cut-Out',
    dimensionFormat: 'Visual W × H (+ 150 mm Bottom Roll)',
    artworkFormat: 'CMYK Large-Format PDF (150 DPI at 1:1)',
    standardSizes: [
      {
        id: 'rollup-25x6',
        label: 'Standard Roll-Up (2.5 × 6 ft)',
        mm: '762 × 1829 mm',
        inches: '30 × 72 in',
        material: 'PP Matte Synthetic + Alu Base',
        bleed: '150 mm Bottom Cassette Tail',
        useCase: 'Trade shows, clinics & store entrances',
      },
      {
        id: 'rollup-3x6',
        label: 'Wide Roll-Up (3 × 6 ft)',
        mm: '914 × 1829 mm',
        inches: '36 × 72 in',
        material: 'Starflex / Grey-Back Vinyl',
        bleed: '150 mm Bottom Cassette Tail',
        useCase: 'Exhibitions, conferences & lobbies',
      },
      {
        id: 'rollup-tall',
        label: 'Tall Lobby Roll-Up (3 × 6.5 ft)',
        mm: '914 × 2000 mm',
        inches: '36 × 78.7 in',
        material: 'Heavy-Duty Broad Base Cassette',
        bleed: '150 mm Bottom Cassette Tail',
        useCase: 'Airports, malls & corporate foyers',
      },
      {
        id: 'sunboard-cutout',
        label: 'Sunboard Cut-Out (2 × 5 ft)',
        mm: '610 × 1524 mm',
        inches: '24 × 60 in',
        material: '5 mm Sunboard + Folding Easel',
        bleed: '5 mm Die-Cut Path Margin',
        useCase: 'Product-shaped retail floor cut-outs',
      },
    ],
  },
  {
    productId: 'table-top-standee',
    structureType: 'Desktop Mini Roll-Up Cassette / Kappa Easel Display',
    dimensionFormat: 'Visual W × H',
    artworkFormat: 'High-Res CMYK PDF (300 DPI + 50 mm Tail)',
    standardSizes: [
      {
        id: 'mini-a4',
        label: 'Mini Roll-Up (A4)',
        mm: '210 × 297 mm',
        inches: '8.3 × 11.7 in',
        material: 'Silver Mini Cassette + PP Film',
        bleed: '50 mm Bottom Roll Margin',
        useCase: 'Doctor clinics, reception & retail POS',
      },
      {
        id: 'mini-a3',
        label: 'Wide Mini Roll-Up (A3)',
        mm: '297 × 420 mm',
        inches: '11.7 × 16.5 in',
        material: 'Aluminium Mini Cassette + Matte',
        bleed: '50 mm Bottom Roll Margin',
        useCase: 'Exhibition desks & counter launches',
      },
      {
        id: 'kappa-a5',
        label: 'Kappa Easel (A5)',
        mm: '148 × 210 mm',
        inches: '5.8 × 8.3 in',
        material: '1200 GSM Kappa + Back Easel',
        bleed: '15 mm Wrap Turn-In',
        useCase: 'Billing counters & shelf promos',
      },
      {
        id: 'kappa-a4',
        label: 'Kappa Easel (A4)',
        mm: '210 × 297 mm',
        inches: '8.3 × 11.7 in',
        material: '1400 GSM Kappa + Laminated Face',
        bleed: '15 mm Wrap Turn-In',
        useCase: 'Showroom desks & seasonal offers',
      },
    ],
  },
  {
    productId: 'table-calendar',
    structureType: 'Wiro-Bound Desk Calendar on Rigid Triangular Stand',
    dimensionFormat: 'Leaf W × H (+ Base Branding Strip)',
    artworkFormat: '13-Leaf PDF (20 mm Top Wiro Punch Margin)',
    standardSizes: [
      {
        id: 'compact-land',
        label: 'Compact Landscape',
        mm: '210 × 140 mm',
        inches: '8.3 × 5.5 in',
        material: '250 GSM Art + Kappa Tent Stand',
        bleed: '3 mm Bleed · 18 mm Wiro Zone',
        useCase: 'Standard office desks & gifting',
      },
      {
        id: 'exec-wiro',
        label: 'Executive Wiro',
        mm: '230 × 165 mm',
        inches: '9.1 × 6.5 in',
        material: '300 GSM Matte + 30 mm Base Strip',
        bleed: '3 mm Bleed · 18 mm Wiro Zone',
        useCase: 'Corporate client year-end gifting',
      },
      {
        id: 'square-desk',
        label: 'Square Modern Desk',
        mm: '180 × 180 mm',
        inches: '7.1 × 7.1 in',
        material: '300 GSM Texture + Foil Accent',
        bleed: '3 mm Bleed · 18 mm Wiro Zone',
        useCase: 'Design studios & executive desks',
      },
      {
        id: 'portrait-tent',
        label: 'Portrait A5 Desk',
        mm: '148 × 210 mm',
        inches: '5.8 × 8.3 in',
        material: '250 GSM Art + Hardboard Stand',
        bleed: '3 mm Bleed · 18 mm Wiro Zone',
        useCase: 'Pharma physician desks & clinics',
      },
    ],
  },
  {
    productId: 'wall-calendar',
    structureType: 'Single / 6-Sheet / 12-Sheet Metal Rim or Wiro Calendar',
    dimensionFormat: 'W × H',
    artworkFormat: 'CMYK Sheet PDF (15 mm Top Rim / Hanger Zone)',
    standardSizes: [
      {
        id: 'wall-12x18',
        label: 'Compact Wall (12 × 18 in)',
        mm: '305 × 457 mm',
        inches: '12.0 × 18.0 in',
        material: '170 GSM Art Paper + Wiro Hanger',
        bleed: '3 mm Bleed · 15 mm Top Loop',
        useCase: 'Clinic walls & compact offices',
      },
      {
        id: 'wall-15x20',
        label: 'Standard Corporate (15 × 20 in)',
        mm: '381 × 508 mm',
        inches: '15.0 × 20.0 in',
        material: '170 GSM Gloss Art (6 / 12 Sheets)',
        bleed: '3 mm Bleed · Tin Rim / Wiro',
        useCase: 'Distributor & dealer branding',
      },
      {
        id: 'wall-18x23',
        label: 'Executive Wall (18 × 23 in)',
        mm: '457 × 584 mm',
        inches: '18.0 × 23.0 in',
        material: '210 GSM Matte Art + Eyelet Loop',
        bleed: '4 mm Bleed · Heavy Tin Rim',
        useCase: 'Showrooms, warehouses & banks',
      },
      {
        id: 'wall-20x30',
        label: 'Poster Calendar (20 × 30 in)',
        mm: '508 × 762 mm',
        inches: '20.0 × 30.0 in',
        material: '170 GSM Single Sheet + Metal Rim',
        bleed: '4 mm Bleed · 18 mm Rim',
        useCase: 'Trade partners & mass distribution',
      },
    ],
  },
  {
    productId: 'diary',
    structureType: 'Hardbound Casebound Diary with Foil / Blind Deboss',
    dimensionFormat: 'W × H × Spine',
    artworkFormat: 'Cover Spread PDF + 80×50 mm Logo Foil Vector',
    standardSizes: [
      {
        id: 'pocket-diary',
        label: 'Pocket Executive',
        mm: '110 × 165 × 16 mm',
        inches: '4.3 × 6.5 × 0.6 in',
        material: '80 GSM Cream Maplitho + PU Cover',
        bleed: '15 mm Hardcover Wrap',
        useCase: 'Field sales teams & pocket notes',
      },
      {
        id: 'a5-exec',
        label: 'A5 Executive Standard',
        mm: '148 × 210 × 22 mm',
        inches: '5.8 × 8.3 × 0.9 in',
        material: 'PU Leather / Linen + Ribbon Marker',
        bleed: '15 mm Hardcover Wrap',
        useCase: 'Most popular corporate gifting size',
      },
      {
        id: 'b5-manager',
        label: 'B5 Manager Edition',
        mm: '176 × 250 × 24 mm',
        inches: '6.9 × 9.8 × 0.9 in',
        material: '368 Dated Pages + Foil Deboss',
        bleed: '18 mm Hardcover Wrap',
        useCase: 'Leadership planners & board kits',
      },
      {
        id: 'a4-planner',
        label: 'A4 Conference Journal',
        mm: '210 × 297 × 22 mm',
        inches: '8.3 × 11.7 × 0.9 in',
        material: '90 GSM Uncoated + Rigid Linen Board',
        bleed: '18 mm Hardcover Wrap',
        useCase: 'Medical conferences & training logs',
      },
    ],
  },
  {
    productId: 'gum-writing-pad',
    structureType: 'Top-Gummed Tear-Off Notepad with Rigid Backing Board',
    dimensionFormat: 'W × H (50 / 100 Sheets)',
    artworkFormat: 'Single Leaf PDF (12 mm Top Gum Margin)',
    standardSizes: [
      {
        id: 'a6-memo',
        label: 'A6 Pocket Memo',
        mm: '105 × 148 mm',
        inches: '4.1 × 5.8 in',
        material: '80 GSM Maplitho (50 Sheets)',
        bleed: '3 mm Bleed · 10 mm Header Safe',
        useCase: 'Hospital bedside & reception slips',
      },
      {
        id: 'a5-hotel',
        label: 'A5 Desk / Hotel Pad',
        mm: '148 × 210 mm',
        inches: '5.8 × 8.3 in',
        material: '90 GSM Uncoated + 350 GSM Back',
        bleed: '3 mm Bleed · 12 mm Top Gum',
        useCase: 'Hotel rooms, clinics & doctor pads',
      },
      {
        id: 'b5-seminar',
        label: 'B5 Seminar Pad',
        mm: '176 × 250 mm',
        inches: '6.9 × 9.8 in',
        material: '100 GSM Maplitho (100 Sheets)',
        bleed: '3 mm Bleed · 12 mm Top Gum',
        useCase: 'Workshops & corporate welcome kits',
      },
      {
        id: 'a4-conference',
        label: 'A4 Conference Pad',
        mm: '210 × 297 mm',
        inches: '8.3 × 11.7 in',
        material: '90 GSM Uncoated + 400 GSM Back',
        bleed: '3 mm Bleed · 15 mm Top Gum',
        useCase: 'Boardrooms & legal/executive desks',
      },
    ],
  },
  {
    productId: 'pen',
    structureType: 'Promotional Click / Twist Pen Imprint Zones',
    dimensionFormat: 'Print Area W × H',
    artworkFormat: '100% Vector EPS / AI / PDF (Outlined Text)',
    standardSizes: [
      {
        id: 'plastic-barrel',
        label: 'Plastic Click Barrel',
        mm: '45 × 7 mm',
        inches: '1.8 × 0.28 in',
        material: 'ABS Plastic · Screen / UV Print',
        bleed: '0.3 mm Min Stroke Weight',
        useCase: 'Trade shows, clinics & mass branding',
      },
      {
        id: 'metal-laser',
        label: 'Metal Executive Barrel',
        mm: '40 × 6 mm',
        inches: '1.6 × 0.24 in',
        material: 'Anodized Brass / Matte Metal · Laser',
        bleed: '0.25 mm Min Stroke Weight',
        useCase: 'Corporate gift sets with diaries',
      },
      {
        id: 'clip-zone',
        label: 'Wide Clip Print Zone',
        mm: '25 × 4 mm',
        inches: '1.0 × 0.16 in',
        material: 'Pad Print / Full-Colour UV',
        bleed: 'Centered Icon / Short Wordmark',
        useCase: 'Pocket-visible brand logo placement',
      },
      {
        id: 'wrap-360',
        label: '360° Full-Wrap Barrel',
        mm: '80 × 28 mm',
        inches: '3.1 × 1.1 in',
        material: 'Rotary CMYK + White UV Print',
        bleed: '2 mm Seam Margin',
        useCase: 'Full-colour brand patterns & campaigns',
      },
    ],
  },
];

export function getMockupByProductId(
  productId: string,
): ProductMockupSpec | undefined {
  return PRODUCT_MOCKUPS.find((spec) => spec.productId === productId);
}

export function formatMockupDimensions(
  size: StandardSizeOption,
  unit: SizeUnit,
): string {
  return unit === 'mm' ? size.mm : size.inches;
}

export function buildDielineSvg(
  productName: string,
  spec: ProductMockupSpec,
  size: StandardSizeOption,
  unit: SizeUnit,
): string {
  const dimText = formatMockupDimensions(size, unit);
  const safeName = productName.replace(/[<>&"']/g, '');
  const safeSizeLabel = size.label.replace(/[<>&"']/g, '');
  const safeDim = dimText.replace(/[<>&"']/g, '');
  const safeMaterial = size.material.replace(/[<>&"']/g, '');
  const safeBleed = size.bleed.replace(/[<>&"']/g, '');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560" width="800" height="560">
  <rect width="800" height="560" fill="#FAF8F4" />
  <rect x="24" y="24" width="752" height="512" fill="none" stroke="#111318" stroke-width="1.5" />
  <!-- CMYK Color Bars -->
  <rect x="24" y="24" width="40" height="6" fill="#00A8E8" />
  <rect x="64" y="24" width="40" height="6" fill="#D8006C" />
  <rect x="104" y="24" width="40" height="6" fill="#F7D117" />
  <rect x="144" y="24" width="40" height="6" fill="#111318" />

  <!-- Header Spec Block -->
  <text x="44" y="64" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="#111318">${safeName.toUpperCase()} — STANDARD DIELINE MOCKUP</text>
  <text x="44" y="88" font-family="monospace" font-size="13" fill="#D8006C">${safeSizeLabel} (${safeDim}) | ${safeMaterial}</text>

  <!-- Bleed / Cut / Fold Blueprint Frame -->
  <rect x="130" y="130" width="540" height="300" fill="#FFFFFF" stroke="#D8006C" stroke-width="1.5" stroke-dasharray="6 4" />
  <rect x="150" y="150" width="500" height="260" fill="none" stroke="#111318" stroke-width="2.5" />
  <rect x="170" y="170" width="460" height="220" fill="none" stroke="#00A8E8" stroke-width="1.5" stroke-dasharray="4 4" />

  <!-- Crosshair Guides -->
  <line x1="400" y1="120" x2="400" y2="440" stroke="#111318" stroke-opacity="0.2" stroke-width="1" stroke-dasharray="3 3" />
  <line x1="120" y1="280" x2="680" y2="280" stroke="#111318" stroke-opacity="0.2" stroke-width="1" stroke-dasharray="3 3" />

  <!-- Dimension Label -->
  <text x="400" y="274" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#111318">${safeDim}</text>
  <text x="400" y="298" text-anchor="middle" font-family="monospace" font-size="12" fill="#4B5563">${spec.dimensionFormat} · ${safeBleed}</text>

  <!-- Legend & Footer -->
  <line x1="44" y1="478" x2="72" y2="478" stroke="#111318" stroke-width="2.5" />
  <text x="80" y="482" font-family="monospace" font-size="11" fill="#111318">CUT LINE</text>
  <line x1="168" y1="478" x2="196" y2="478" stroke="#00A8E8" stroke-width="1.5" stroke-dasharray="4 4" />
  <text x="204" y="482" font-family="monospace" font-size="11" fill="#111318">FOLD / SAFE</text>
  <line x1="306" y1="478" x2="334" y2="478" stroke="#D8006C" stroke-width="1.5" stroke-dasharray="6 4" />
  <text x="342" y="482" font-family="monospace" font-size="11" fill="#111318">BLEED</text>

  <text x="756" y="514" text-anchor="end" font-family="monospace" font-size="11" fill="#525866">Excel Print and Packs Pvt. Ltd. · ${spec.artworkFormat}</text>
</svg>`;
}
