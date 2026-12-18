import { PRODUCTS } from './catalog';
import { SizeUnit, getMockupByProductId } from './mockups';
import {
  CALENDAR_TOP_ART_RATIO,
  renderSvgCalendar2026Month,
  renderSvgYear2026Planner,
} from '../utils/calendar2026';

export type BoxFaceId = 'front' | 'back' | 'left' | 'right' | 'top' | 'bottom';

export type MaterialFinish = 'matte' | 'gloss' | 'kraft' | 'metpet';

export type StudioBackdrop = 'studio-paper' | 'pure-white' | 'charcoal';

export type ArtworkOrientation = 'horizontal' | 'vertical';

export type Archetype3D =
  | 'monocarton'
  | 'rigid-box'
  | 'corrugated-box'
  | 'carry-bag'
  | 'cannister'
  | 'tape-roll'
  | 'shrink-sleeve'
  | 'label-bottle'
  | 'hang-tag'
  | 'booklet'
  | 'folded-leaflet'
  | 'dangler-drop'
  | 'bunting-banner'
  | 'tent-card'
  | 'rollup-standee'
  | 'desk-calendar'
  | 'wall-calendar'
  | 'gum-pad'
  | 'promo-pen';

export interface FaceArtworkConfig {
  imageDataUrl: string | null;
  fit: 'cover' | 'contain';
  scale: number;
  offsetX: number;
  offsetY: number;
  rotationDeg: number;
  backgroundColor: string;
}

export type FaceArtworkMap = Record<BoxFaceId, FaceArtworkConfig>;

export interface EditableFaceMeta {
  id: BoxFaceId;
  label: string;
  shortLabel: string;
  hint: string;
}

export interface Mockup3DProfile {
  productId: string;
  archetype: Archetype3D;
  supportsOpen: boolean;
  openLabel: string;
  editableFaces: EditableFaceMeta[];
  defaultBoxColor: string;
  recommendedFinish: MaterialFinish;
}

export interface NormalizedBoxDimensions {
  width: number;
  height: number;
  depth: number;
  rawMm: [number, number, number];
}

export type SampleMotif =
  | 'pharma'
  | 'botanical'
  | 'luxury'
  | 'minimal'
  | 'kraft'
  | 'bold';

export interface ProductSampleMockup {
  id: string;
  productId: string;
  title: string;
  brand: string;
  subtitle: string;
  badge: string;
  boxColor: string;
  accentColor: string;
  inkColor: string;
  finish: MaterialFinish;
  motif: SampleMotif;
  recommendedSizeId?: string;
  faces: Record<BoxFaceId, string>;
}

export const ALL_SIX_FACES: BoxFaceId[] = [
  'front',
  'back',
  'left',
  'right',
  'top',
  'bottom',
];

export const DEFAULT_FACE_CONFIG: FaceArtworkConfig = {
  imageDataUrl: null,
  fit: 'cover',
  scale: 1,
  offsetX: 0,
  offsetY: 0,
  rotationDeg: 0,
  backgroundColor: '#FAF6EE',
};

export function createInitialFaceMap(baseColor: string): FaceArtworkMap {
  return {
    front: { ...DEFAULT_FACE_CONFIG, backgroundColor: baseColor },
    back: { ...DEFAULT_FACE_CONFIG, backgroundColor: baseColor },
    left: { ...DEFAULT_FACE_CONFIG, backgroundColor: baseColor },
    right: { ...DEFAULT_FACE_CONFIG, backgroundColor: baseColor },
    top: { ...DEFAULT_FACE_CONFIG, backgroundColor: baseColor },
    bottom: { ...DEFAULT_FACE_CONFIG, backgroundColor: baseColor },
  };
}

export const BOX_COLOR_SWATCHES: { name: string; hex: string }[] = [
  { name: 'Ivory FBB / SBS', hex: '#FAF6EE' },
  { name: 'Pure White', hex: '#FFFFFF' },
  { name: 'Virgin Kraft', hex: '#C79B6B' },
  { name: 'Obsidian Black', hex: '#181B22' },
  { name: 'Royal Indigo', hex: '#1E2D59' },
  { name: 'Botanical Sage', hex: '#395B4A' },
  { name: 'Brand Magenta', hex: '#C9145F' },
  { name: 'Warm Sand', hex: '#E6D6C1' },
];

export const MATERIAL_FINISHES: {
  id: MaterialFinish;
  label: string;
  spec: string;
}[] = [
  { id: 'matte', label: 'Matte Lam', spec: 'Velvet soft-touch ink finish' },
  { id: 'gloss', label: 'Gloss Lam', spec: 'High-clarity reflective coat' },
  { id: 'kraft', label: 'Kraft Board', spec: 'Uncoated natural fiber grain' },
  { id: 'metpet', label: 'Metpet Foil', spec: 'Metallized silver polyester sheen' },
];

const STANDARD_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Front Panel', shortLabel: 'Front', hint: 'Primary display face' },
  { id: 'back', label: 'Back Panel', shortLabel: 'Back', hint: 'Specs, dosage & barcode' },
  { id: 'left', label: 'Left Side', shortLabel: 'Left', hint: 'Left side panel / flap' },
  { id: 'right', label: 'Right Side', shortLabel: 'Right', hint: 'Right specs / batch' },
  { id: 'top', label: 'Top / Lid', shortLabel: 'Top', hint: 'Top tuck or lid cap' },
  { id: 'bottom', label: 'Bottom Base', shortLabel: 'Bottom', hint: 'Base specs & lot code' },
];

const BAG_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Bag Front', shortLabel: 'Front', hint: 'Main retail face' },
  { id: 'back', label: 'Bag Back', shortLabel: 'Back', hint: 'Reverse bag face' },
  { id: 'left', label: 'Left Gusset', shortLabel: 'Left', hint: 'Left V-crease gusset' },
  { id: 'right', label: 'Right Gusset', shortLabel: 'Right', hint: 'Right V-crease gusset' },
  { id: 'top', label: 'Top Collar', shortLabel: 'Top', hint: 'Reinforced turnover cuff' },
  { id: 'bottom', label: 'Base Card', shortLabel: 'Bottom', hint: 'Bottom gusset card' },
];

const TAPE_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Front Wrap', shortLabel: 'Front', hint: 'Primary repeat strip' },
  { id: 'back', label: 'Back Wrap', shortLabel: 'Back', hint: 'Opposite repeat strip' },
  { id: 'left', label: 'Left Wrap', shortLabel: 'Left', hint: 'Left roll arc strip' },
  { id: 'right', label: 'Right Wrap', shortLabel: 'Right', hint: 'Right roll arc strip' },
  { id: 'top', label: 'Top Film Edge', shortLabel: 'Top', hint: 'Top concentric roll view' },
  { id: 'bottom', label: 'Bottom Core Edge', shortLabel: 'Bottom', hint: 'Bottom roll & core view' },
];

const CYLINDER_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Front Wrap', shortLabel: 'Front', hint: 'Hero label zone' },
  { id: 'back', label: 'Back Specs', shortLabel: 'Back', hint: 'Ingredients & barcode' },
  { id: 'left', label: 'Left Wrap', shortLabel: 'Left', hint: 'Brand story & origin' },
  { id: 'right', label: 'Right Wrap', shortLabel: 'Right', hint: 'Usage & net weight' },
  { id: 'top', label: 'Lid / Cap', shortLabel: 'Top', hint: 'Top cap or plug lid' },
  { id: 'bottom', label: 'Base Seal', shortLabel: 'Bottom', hint: 'Base lot & batch code' },
];

const SHRINK_ROLL_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Front Cluster', shortLabel: 'Front', hint: 'High-clarity wound film rolls' },
  { id: 'back', label: 'Back View', shortLabel: 'Back', hint: 'Reverse cylindrical film gloss' },
  { id: 'left', label: 'Left Core End', shortLabel: 'Left', hint: 'Horizontal roll & kraft core' },
  { id: 'right', label: 'Right Tall Roll', shortLabel: 'Right', hint: 'Standing roll film sheen' },
  { id: 'top', label: 'Top Cores', shortLabel: 'Top', hint: 'Concentric film layers & kraft core' },
  { id: 'bottom', label: 'Base Rings', shortLabel: 'Bottom', hint: 'Bottom film rings & kraft cores' },
];

const TAG_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Tag Front', shortLabel: 'Front', hint: 'Primary hang tag design' },
  { id: 'back', label: 'Tag Back', shortLabel: 'Back', hint: 'Care icons, price & barcode' },
  { id: 'left', label: 'Left Trim', shortLabel: 'Left', hint: 'Left card edge strip' },
  { id: 'right', label: 'Right Trim', shortLabel: 'Right', hint: 'Right card edge strip' },
  { id: 'top', label: 'Top Collar', shortLabel: 'Top', hint: 'Top eyelet header trim' },
  { id: 'bottom', label: 'Bottom Trim', shortLabel: 'Bottom', hint: 'Bottom chamfer edge' },
];

const BOOK_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Front Cover', shortLabel: 'Front', hint: 'Main cover design' },
  { id: 'back', label: 'Back Cover', shortLabel: 'Back', hint: 'Synopsis & ISBN barcode' },
  { id: 'left', label: 'Spine', shortLabel: 'Spine', hint: 'Vertical bound spine' },
  { id: 'right', label: 'Right Pages', shortLabel: 'Right', hint: 'Fore-edge page block' },
  { id: 'top', label: 'Top Pages', shortLabel: 'Top', hint: 'Top paper block edge' },
  { id: 'bottom', label: 'Bottom Pages', shortLabel: 'Bottom', hint: 'Bottom paper block edge' },
];

const BROCHURE_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Front Cover', shortLabel: 'Front', hint: 'Outer cover panel' },
  { id: 'back', label: 'Back Panel', shortLabel: 'Back', hint: 'Contact & address panel' },
  { id: 'left', label: 'Left Flap', shortLabel: 'Left', hint: 'Inside left spread flap' },
  { id: 'right', label: 'Right Flap', shortLabel: 'Right', hint: 'Inside right spread flap' },
  { id: 'top', label: 'Top Fold Trim', shortLabel: 'Top', hint: 'Upper fold accent strip' },
  { id: 'bottom', label: 'Bottom Fold Trim', shortLabel: 'Bottom', hint: 'Lower fold accent strip' },
];

const DISPLAY_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Front Display', shortLabel: 'Front', hint: 'Customer-facing display' },
  { id: 'back', label: 'Back Display', shortLabel: 'Back', hint: 'Reverse promotional side' },
  { id: 'left', label: 'Left Frame Edge', shortLabel: 'Left', hint: 'Left fold / frame edge' },
  { id: 'right', label: 'Right Frame Edge', shortLabel: 'Right', hint: 'Right fold / frame edge' },
  { id: 'top', label: 'Top Crest', shortLabel: 'Top', hint: 'Top ridge / hanger bar' },
  { id: 'bottom', label: 'Base Plate', shortLabel: 'Bottom', hint: 'Interlocking base / anchor' },
];

const STANDEE_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Banner Front', shortLabel: 'Front', hint: 'Full display graphic' },
  { id: 'back', label: 'Banner Back', shortLabel: 'Back', hint: 'Reverse liner & specs' },
  { id: 'left', label: 'Left Rail', shortLabel: 'Left', hint: 'Left cassette & frame trim' },
  { id: 'right', label: 'Right Rail', shortLabel: 'Right', hint: 'Right cassette & frame trim' },
  { id: 'top', label: 'Top Clamp Bar', shortLabel: 'Top', hint: 'Anodized clamp header' },
  { id: 'bottom', label: 'Cassette Base', shortLabel: 'Bottom', hint: 'Stand base plate' },
];

const CALENDAR_DESK_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Calendar Leaf', shortLabel: 'Front', hint: 'Monthly photo & date grid' },
  { id: 'back', label: 'Back Planner', shortLabel: 'Back', hint: 'Reverse 12-month planner' },
  { id: 'left', label: 'Left Stand Side', shortLabel: 'Left', hint: 'Left A-frame easel board' },
  { id: 'right', label: 'Right Stand Side', shortLabel: 'Right', hint: 'Right A-frame easel board' },
  { id: 'top', label: 'Wiro Top Ridge', shortLabel: 'Top', hint: 'Double-loop wiro zone' },
  { id: 'bottom', label: 'Base Brand Strip', shortLabel: 'Bottom', hint: 'Stand footer imprint' },
];

const CALENDAR_WALL_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Front Sheet', shortLabel: 'Front', hint: 'Visual banner & date grid' },
  { id: 'back', label: 'Back Sheet', shortLabel: 'Back', hint: 'Reverse full-year sheet' },
  { id: 'left', label: 'Left Sheet Edge', shortLabel: 'Left', hint: 'Left multi-sheet trim' },
  { id: 'right', label: 'Right Sheet Edge', shortLabel: 'Right', hint: 'Right multi-sheet trim' },
  { id: 'top', label: 'Metal Rim Top', shortLabel: 'Top', hint: 'Top hanger rim' },
  { id: 'bottom', label: 'Bottom Foot Trim', shortLabel: 'Bottom', hint: 'Lower brand imprint' },
];

const NOTEPAD_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Top Sheet', shortLabel: 'Front', hint: 'Letterhead & ruled lines' },
  { id: 'back', label: 'Backing Board', shortLabel: 'Back', hint: 'Rigid greyboard back' },
  { id: 'left', label: 'Left Sheet Stack', shortLabel: 'Left', hint: 'Left 50-sheet edge' },
  { id: 'right', label: 'Right Sheet Stack', shortLabel: 'Right', hint: 'Right 50-sheet edge' },
  { id: 'top', label: 'Gummed Header', shortLabel: 'Top', hint: 'Top cloth / gummed strip' },
  { id: 'bottom', label: 'Bottom Foot Edge', shortLabel: 'Bottom', hint: 'Lower sheet & board edge' },
];

const PEN_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Barrel Front', shortLabel: 'Front', hint: 'Primary barrel logo' },
  { id: 'back', label: 'Barrel Back', shortLabel: 'Back', hint: 'Reverse specs & website' },
  { id: 'left', label: 'Lower Barrel', shortLabel: 'Left', hint: 'Lower barrel edition band' },
  { id: 'right', label: 'Grip Sleeve', shortLabel: 'Right', hint: 'Contoured grip section' },
  { id: 'top', label: 'Top & Clip Zone', shortLabel: 'Top', hint: 'Upper barrel beside clip' },
  { id: 'bottom', label: 'Stand Plate', shortLabel: 'Bottom', hint: 'Display cradle nameplate' },
];

export const MOCKUP_3D_PROFILES: Mockup3DProfile[] = [
  {
    productId: 'monocarton',
    archetype: 'monocarton',
    supportsOpen: true,
    openLabel: 'Open Tuck Lid',
    editableFaces: STANDARD_SIX_FACES,
    defaultBoxColor: '#FAF6EE',
    recommendedFinish: 'matte',
  },
  {
    productId: 'rigid-box',
    archetype: 'rigid-box',
    supportsOpen: true,
    openLabel: 'Lift Rigid Lid',
    editableFaces: STANDARD_SIX_FACES,
    defaultBoxColor: '#181B22',
    recommendedFinish: 'matte',
  },
  {
    productId: 'corrugated-boxes',
    archetype: 'corrugated-box',
    supportsOpen: true,
    openLabel: 'Open Flaps',
    editableFaces: STANDARD_SIX_FACES,
    defaultBoxColor: '#C79B6B',
    recommendedFinish: 'kraft',
  },
  {
    productId: 'carry-bag',
    archetype: 'carry-bag',
    supportsOpen: true,
    openLabel: 'Flare Bag Top',
    editableFaces: BAG_SIX_FACES,
    defaultBoxColor: '#FAF6EE',
    recommendedFinish: 'matte',
  },
  {
    productId: 'tapes',
    archetype: 'tape-roll',
    supportsOpen: true,
    openLabel: 'Peel Tape Strip',
    editableFaces: TAPE_SIX_FACES,
    defaultBoxColor: '#FAF6EE',
    recommendedFinish: 'gloss',
  },
  {
    productId: 'cannister',
    archetype: 'cannister',
    supportsOpen: true,
    openLabel: 'Lift Metal Lid',
    editableFaces: CYLINDER_SIX_FACES,
    defaultBoxColor: '#395B4A',
    recommendedFinish: 'matte',
  },
  {
    productId: 'label',
    archetype: 'label-bottle',
    supportsOpen: false,
    openLabel: 'Rotate View',
    editableFaces: CYLINDER_SIX_FACES,
    defaultBoxColor: '#FAF6EE',
    recommendedFinish: 'gloss',
  },
  {
    productId: 'shrink-film',
    archetype: 'shrink-sleeve',
    supportsOpen: true,
    openLabel: 'Spread Rolls',
    editableFaces: SHRINK_ROLL_SIX_FACES,
    defaultBoxColor: '#F4F7FA',
    recommendedFinish: 'gloss',
  },
  {
    productId: 'tags',
    archetype: 'hang-tag',
    supportsOpen: true,
    openLabel: 'Tilt Swing',
    editableFaces: TAG_SIX_FACES,
    defaultBoxColor: '#FAF6EE',
    recommendedFinish: 'matte',
  },
  {
    productId: 'catalogue',
    archetype: 'booklet',
    supportsOpen: true,
    openLabel: 'Open Cover',
    editableFaces: BOOK_SIX_FACES,
    defaultBoxColor: '#FFFFFF',
    recommendedFinish: 'gloss',
  },
  {
    productId: 'brochure',
    archetype: 'folded-leaflet',
    supportsOpen: true,
    openLabel: 'Unfold Panels',
    editableFaces: BROCHURE_SIX_FACES,
    defaultBoxColor: '#FFFFFF',
    recommendedFinish: 'matte',
  },
  {
    productId: 'dangler',
    archetype: 'dangler-drop',
    supportsOpen: true,
    openLabel: 'Sway Wobbler',
    editableFaces: DISPLAY_SIX_FACES,
    defaultBoxColor: '#FAF6EE',
    recommendedFinish: 'gloss',
  },
  {
    productId: 'bunting',
    archetype: 'bunting-banner',
    supportsOpen: false,
    openLabel: 'Spread View',
    editableFaces: DISPLAY_SIX_FACES,
    defaultBoxColor: '#C9145F',
    recommendedFinish: 'gloss',
  },
  {
    productId: 'tent-card',
    archetype: 'tent-card',
    supportsOpen: true,
    openLabel: 'Lift Tent Angle',
    editableFaces: DISPLAY_SIX_FACES,
    defaultBoxColor: '#FAF6EE',
    recommendedFinish: 'matte',
  },
  {
    productId: 'standee',
    archetype: 'rollup-standee',
    supportsOpen: true,
    openLabel: 'Retract Banner',
    editableFaces: STANDEE_SIX_FACES,
    defaultBoxColor: '#FFFFFF',
    recommendedFinish: 'matte',
  },
  {
    productId: 'table-top-standee',
    archetype: 'rollup-standee',
    supportsOpen: true,
    openLabel: 'Retract Mini',
    editableFaces: STANDEE_SIX_FACES,
    defaultBoxColor: '#FFFFFF',
    recommendedFinish: 'matte',
  },
  {
    productId: 'table-calendar',
    archetype: 'desk-calendar',
    supportsOpen: true,
    openLabel: 'Flip 2026 Pages',
    editableFaces: CALENDAR_DESK_SIX_FACES,
    defaultBoxColor: '#FFFFFF',
    recommendedFinish: 'matte',
  },
  {
    productId: 'wall-calendar',
    archetype: 'wall-calendar',
    supportsOpen: true,
    openLabel: 'Flip 2026 Pages',
    editableFaces: CALENDAR_WALL_SIX_FACES,
    defaultBoxColor: '#FFFFFF',
    recommendedFinish: 'gloss',
  },
  {
    productId: 'diary',
    archetype: 'booklet',
    supportsOpen: true,
    openLabel: 'Open Hardcover',
    editableFaces: BOOK_SIX_FACES,
    defaultBoxColor: '#181B22',
    recommendedFinish: 'matte',
  },
  {
    productId: 'gum-writing-pad',
    archetype: 'gum-pad',
    supportsOpen: true,
    openLabel: 'Lift Top Sheet',
    editableFaces: NOTEPAD_SIX_FACES,
    defaultBoxColor: '#FFFFFF',
    recommendedFinish: 'matte',
  },
  {
    productId: 'pen',
    archetype: 'promo-pen',
    supportsOpen: false,
    openLabel: 'Inspect Barrel',
    editableFaces: PEN_SIX_FACES,
    defaultBoxColor: '#1E2D59',
    recommendedFinish: 'metpet',
  },
];

export function getMockup3DProfile(productId: string): Mockup3DProfile {
  return (
    MOCKUP_3D_PROFILES.find((profile) => profile.productId === productId) ??
    MOCKUP_3D_PROFILES[0]
  );
}

/**
 * Parses dimension text like "55 × 55 × 125 mm", "Ø 85 × 160 mm", or
 * "297 × 210 → 99 × 210 mm" into normalized 3D scene dimensions `[w, h, d]`
 * bounded around ~1.65 world units on the largest axis while keeping faithful aspect ratio.
 */
export function isPrintedShrinkSleeveSize(sizeId?: string | null): boolean {
  return sizeId === 'full-sleeve' || sizeId === 'neck-band';
}

export function parseDimensionsMm(
  mmString: string,
  archetype: Archetype3D,
  sizeId?: string,
): NormalizedBoxDimensions {
  const afterArrow = mmString.includes('→')
    ? mmString.split('→').pop() || mmString
    : mmString;

  const isDiameter = afterArrow.includes('Ø');
  const nums = (afterArrow.match(/\d+(?:\.\d+)?/g) || []).map((n) =>
    Number.parseFloat(n),
  );

  let rawW = nums[0] || 100;
  let rawD = nums[1] || rawW;
  let rawH = nums[2] || rawD;

  if (archetype === 'monocarton' || archetype === 'rigid-box' || archetype === 'corrugated-box') {
    rawW = nums[0] || 120;
    rawD = nums[1] || 80;
    rawH = nums[2] || 140;
  } else if (archetype === 'carry-bag') {
    rawW = nums[0] || 250;
    rawH = nums[1] || 330;
    rawD = nums[2] || 100;
  } else if (archetype === 'cannister') {
    rawW = nums[0] || 85;
    rawD = rawW;
    rawH = nums[1] || 160;
  } else if (archetype === 'shrink-sleeve') {
    if (isPrintedShrinkSleeveSize(sizeId)) {
      // Hero cylindrical supplement tub + companion slim dropper bottle with full printed sleeves
      rawW = 158;
      rawH = sizeId === 'neck-band' ? 128 : 138;
      rawD = 118;
    } else {
      // Cluster of LDPE/POF wound shrink film rolls on brown kraft cardboard cores
      const isShortBand = nums.length >= 2 && nums[1] <= 75 && /mm/i.test(afterArrow);
      const isWideRoll = nums[0] >= 380;
      rawW = 165;
      rawH = isShortBand ? 106 : isWideRoll ? 126 : 120;
      rawD = 128;
    }
  } else if (archetype === 'tape-roll') {
    rawW = 115;
    rawD = 115;
    rawH = Math.max(42, Math.min(82, nums[0] || 48));
  } else if (archetype === 'label-bottle') {
    rawW = 85;
    rawD = 85;
    rawH = 165;
  } else if (archetype === 'hang-tag' || archetype === 'dangler-drop') {
    if (isDiameter) {
      rawW = nums[0] || 120;
      rawH = rawW;
    } else {
      rawW = nums[0] || 60;
      rawH = nums[1] || 100;
    }
    rawD = Math.max(3, rawW * 0.035);
  } else if (archetype === 'booklet') {
    rawW = nums[0] || 148;
    rawH = nums[1] || 210;
    rawD = nums[2] || 20;
  } else if (archetype === 'folded-leaflet') {
    rawW = nums[0] || 99;
    rawH = nums[1] || 210;
    rawD = 10;
  } else if (
    archetype === 'tent-card' ||
    archetype === 'desk-calendar' ||
    archetype === 'rollup-standee' ||
    archetype === 'wall-calendar' ||
    archetype === 'gum-pad'
  ) {
    rawW = nums[0] || 148;
    rawH = nums[1] || 210;
    rawD =
      archetype === 'tent-card' || archetype === 'desk-calendar'
        ? Math.round(rawH * 0.48)
        : archetype === 'gum-pad'
          ? 18
          : 12;
  } else if (archetype === 'bunting-banner') {
    rawW = nums[0] || 150;
    rawH = nums[1] || 210;
    rawD = 6;
  } else if (archetype === 'promo-pen') {
    rawW = 142;
    rawH = 14;
    rawD = 14;
  }

  const maxAxis = Math.max(rawW, rawH, rawD, 1);
  const targetMax = 1.65;
  const scale = targetMax / maxAxis;

  return {
    width: Math.max(0.18, Number((rawW * scale).toFixed(4))),
    height: Math.max(0.14, Number((rawH * scale).toFixed(4))),
    depth: Math.max(0.05, Number((rawD * scale).toFixed(4))),
    rawMm: [rawW, rawH, rawD],
  };
}

function encodeSvg(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function esc(str: string): string {
  return str
    .replace(/&(?!amp;|lt;|gt;|quot;|apos;)/g, '&amp;')
    .replace(/[<>]/g, '');
}

interface SampleSeed {
  id: string;
  title: string;
  brand: string;
  subtitle: string;
  badge: string;
  boxColor: string;
  accentColor: string;
  inkColor: string;
  finish: MaterialFinish;
  motif: SampleMotif;
  recommendedSizeId?: string;
}

function renderMotifArt(
  motif: SampleMotif,
  accent: string,
  ink: string,
  cx: number,
  cy: number,
  scale = 1,
): string {
  let shape = '';
  if (motif === 'pharma') {
    shape = `<g>
      <rect x="236" y="112" width="128" height="128" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="3"/>
      <rect x="284" y="138" width="32" height="76" fill="${accent}"/>
      <rect x="262" y="160" width="76" height="32" fill="${accent}"/>
    </g>`;
  } else if (motif === 'botanical') {
    shape = `<g>
      <circle cx="300" cy="176" r="76" fill="${accent}" fill-opacity="0.14"/>
      <path d="M300 108 C334 150 338 210 300 248 C262 210 266 150 300 108 Z" fill="${accent}"/>
      <path d="M236 178 C272 180 292 204 300 238 C262 228 240 206 236 178 Z" fill="${accent}" fill-opacity="0.72"/>
      <path d="M364 178 C328 180 308 204 300 238 C338 228 360 206 364 178 Z" fill="${accent}" fill-opacity="0.72"/>
    </g>`;
  } else if (motif === 'luxury') {
    shape = `<g>
      <polygon points="300,104 358,176 300,248 242,176" fill="none" stroke="${accent}" stroke-width="3.5"/>
      <polygon points="300,128 338,176 300,224 262,176" fill="${accent}" fill-opacity="0.22"/>
      <circle cx="300" cy="176" r="14" fill="${accent}"/>
    </g>`;
  } else if (motif === 'kraft') {
    shape = `<g>
      <rect x="220" y="118" width="160" height="114" fill="none" stroke="${ink}" stroke-width="3" stroke-dasharray="10 5"/>
      <polygon points="300,136 336,198 264,198" fill="none" stroke="${accent}" stroke-width="4"/>
      <text x="300" y="218" text-anchor="middle" font-family="monospace" font-size="14" font-weight="bold" fill="${ink}">100% RECYCLED</text>
    </g>`;
  } else if (motif === 'bold') {
    shape = `<g>
      <circle cx="300" cy="176" r="70" fill="${accent}"/>
      <circle cx="332" cy="154" r="34" fill="#F7D117"/>
      <rect x="234" y="166" width="132" height="18" fill="${ink}"/>
    </g>`;
  } else {
    shape = `<g>
      <rect x="238" y="120" width="124" height="112" fill="${accent}" fill-opacity="0.16"/>
      <line x1="252" y1="146" x2="348" y2="146" stroke="${accent}" stroke-width="6"/>
      <line x1="252" y1="176" x2="348" y2="176" stroke="${ink}" stroke-width="4"/>
      <line x1="252" y1="206" x2="318" y2="206" stroke="${accent}" stroke-width="6"/>
    </g>`;
  }
  return `<g transform="translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) scale(${scale.toFixed(3)}) translate(-300, -176)">${shape}</g>`;
}

export function getProductFaceAspects(
  archetype: Archetype3D,
  dimensions?: NormalizedBoxDimensions,
  sizeId?: string,
): Record<BoxFaceId, number> {
  const W = dimensions?.width ?? 1;
  const H = Math.max(0.1, dimensions?.height ?? 1);
  const D = Math.max(0.05, dimensions?.depth ?? 0.5);

  if (archetype === 'tape-roll') {
    const tapeQuadAspect = ((Math.PI / 2) * W * 0.48) / H;
    return {
      front: tapeQuadAspect,
      back: tapeQuadAspect,
      left: tapeQuadAspect,
      right: tapeQuadAspect,
      top: 1,
      bottom: 1,
    };
  }

  if (archetype === 'dangler-drop') {
    return {
      front: 1,
      back: 1,
      left: 5,
      right: 5,
      top: 5,
      bottom: 5,
    };
  }

  if (archetype === 'promo-pen') {
    return {
      front: 900 / 210,
      back: 900 / 210,
      left: 900 / 120,
      right: 600 / 520,
      top: 900 / 120,
      bottom: 720 / 180,
    };
  }

  if (archetype === 'cannister') {
    const bodyH = H * 0.88;
    const radius = W * 0.5;
    const segAspect = ((Math.PI * 0.5) * radius) / Math.max(0.1, bodyH);
    return {
      front: segAspect,
      back: segAspect,
      left: segAspect,
      right: segAspect,
      top: 1,
      bottom: 1,
    };
  }

  if (archetype === 'label-bottle') {
    const radius = W * 0.46;
    const sleeveH = H * 0.5;
    return {
      front: (Math.PI * 0.5 * radius) / sleeveH,
      back: (Math.PI * 0.4 * radius) / sleeveH,
      left: (Math.PI * 0.48 * radius) / sleeveH,
      right: (Math.PI * 0.48 * radius) / sleeveH,
      top: 1,
      bottom: 1,
    };
  }

  if (archetype === 'shrink-sleeve') {
    if (isPrintedShrinkSleeveSize(sizeId)) {
      return {
        front: 0.92,
        back: 0.92,
        left: 0.92,
        right: 0.92,
        top: 2.8,
        bottom: 1.0,
      };
    }
    return {
      front: 1.35,
      back: 1.35,
      left: 1.05,
      right: 1.05,
      top: 1.25,
      bottom: 1.25,
    };
  }

  if (archetype === 'booklet') {
    const coverThick = 0.024;
    const spineThick = Math.max(0.14, D * 0.95);
    const pbW = Math.max(0.14, W - coverThick * 1.4);
    const pbH = Math.max(0.14, H - coverThick * 1.5);
    const pbD = Math.max(0.06, spineThick - coverThick * 2);
    return {
      front: W / H,
      back: W / H,
      left: Math.max(0.1, spineThick / H),
      right: Math.max(0.1, pbD / pbH),
      top: Math.min(10.0, pbW / pbD),
      bottom: Math.min(10.0, pbW / pbD),
    };
  }

  if (archetype === 'folded-leaflet') {
    const panelW = W * 0.72;
    const panelAspect = panelW / H;
    return {
      front: panelAspect,
      back: panelAspect,
      left: panelAspect,
      right: panelAspect,
      top: 8.5,
      bottom: 8.5,
    };
  }

  if (archetype === 'gum-pad') {
    const padThick = Math.max(0.15, D * 0.95);
    const stackSideAspect = Math.min(8.5, (H * 0.99) / padThick);
    const footAspect = Math.min(8.5, (W * 0.99) / (padThick + 0.02));
    const gumTopAspect = Math.min(8.5, (W * 0.99) / Math.max(0.08, H * 0.075));
    return {
      front: W / H,
      back: W / H,
      left: stackSideAspect,
      right: stackSideAspect,
      top: gumTopAspect,
      bottom: footAspect,
    };
  }

  if (archetype === 'desk-calendar') {
    return {
      front: W / H,
      back: W / H,
      left: 0.14,
      right: 0.14,
      top: 8.5,
      bottom: Math.min(8.5, (W * 0.96) / Math.max(0.08, H * 0.16 * 0.9)),
    };
  }

  if (archetype === 'wall-calendar') {
    return {
      front: W / H,
      back: W / H,
      left: 0.12,
      right: 0.12,
      top: 8.5,
      bottom: 8.5,
    };
  }

  if (archetype === 'tent-card') {
    const tiltAngle = 0.24;
    const halfSpread = Math.sin(tiltAngle) * H;
    return {
      front: W / H,
      back: W / H,
      left: 0.14,
      right: 0.14,
      top: 8.5,
      bottom: Math.min(6.0, (W * 0.98) / Math.max(0.12, halfSpread * 1.9)),
    };
  }

  if (archetype === 'rollup-standee') {
    const cassetteH = Math.max(0.08, H * 0.085);
    const cassetteD = Math.max(0.24, W * 0.36);
    const cassetteW = W * 1.06;
    return {
      front: W / H,
      back: W / H,
      left: (cassetteD * 0.94) / (cassetteH * 0.9),
      right: (cassetteD * 0.94) / (cassetteH * 0.9),
      top: Math.min(10.0, (W * 1.01) / (0.052 * 0.9)),
      bottom: Math.min(8.5, (cassetteW * 0.96) / (cassetteD * 0.9)),
    };
  }

  if (archetype === 'hang-tag') {
    return {
      front: W / H,
      back: W / H,
      left: 0.14,
      right: 0.14,
      top: 8.5,
      bottom: 8.5,
    };
  }

  if (archetype === 'bunting-banner') {
    return {
      front: W / H,
      back: W / H,
      left: 0.14,
      right: 0.14,
      top: 8.5,
      bottom: 8.5,
    };
  }

  if (archetype === 'carry-bag') {
    return {
      front: W / H,
      back: W / H,
      left: D / H,
      right: D / H,
      top: Math.min(8.5, (W * 1.04) / Math.max(0.08, H * 0.105)),
      bottom: W / D,
    };
  }

  // Standard 3D packaging cartons, rigid boxes, corrugated cartons
  return {
    front: W / H,
    back: W / H,
    left: D / H,
    right: D / H,
    top: W / D,
    bottom: W / D,
  };
}

function calcPanelCanvas(aspect: number): {
  vw: number;
  vh: number;
  unit: number;
  isWide: boolean;
} {
  const clamped = Math.max(0.08, Math.min(10.0, aspect || 1));
  const base = 640;
  const vw = clamped >= 1 ? base : Math.max(76, Math.round(base * clamped));
  const vh = clamped >= 1 ? Math.max(76, Math.round(base / clamped)) : base;
  return { vw, vh, unit: Math.min(vw, vh), isWide: vw / vh > 1.28 };
}

function fitFontSize(text: string, maxPx: number, maxWidthPx: number, widthRatio = 0.62): number {
  const safeLen = Math.max(4, text.length);
  return Math.max(9, Math.floor(Math.min(maxPx, maxWidthPx / (safeLen * widthRatio))));
}

function splitIntoBalancedTwoLines(text: string): [string, string] | null {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length < 2) return null;
  let bestIdx = 1;
  let bestMaxLen = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' ');
    const b = words.slice(i).join(' ');
    const maxLen = Math.max(a.length, b.length);
    if (maxLen < bestMaxLen) {
      bestMaxLen = maxLen;
      bestIdx = i;
    }
  }
  return [words.slice(0, bestIdx).join(' '), words.slice(bestIdx).join(' ')];
}

function renderFittedSvgText(opts: {
  text: string;
  x: number;
  y: number;
  maxWidth: number;
  maxFontSize: number;
  minFontSize?: number;
  anchor?: 'start' | 'middle' | 'end';
  fontFamily: string;
  fontWeight?: string | number;
  fill: string;
  widthRatio?: number;
  lineHeight?: number;
  maxLines?: number;
}): { svg: string; linesCount: number; fontSize: number } {
  const raw = opts.text.trim();
  const safeText = esc(raw);
  const ratio = opts.widthRatio ?? (opts.fontFamily.includes('mono') ? 0.68 : 0.76);
  const anchor = opts.anchor ?? 'middle';
  const weight = opts.fontWeight ?? 'bold';
  const lh = opts.lineHeight ?? 1.18;
  const minFs = opts.minFontSize ?? 9;
  const singleFs = Math.max(minFs, fitFontSize(raw, opts.maxFontSize, opts.maxWidth, ratio));

  if ((opts.maxLines ?? 2) >= 2 && singleFs < opts.maxFontSize * 0.78) {
    const split = splitIntoBalancedTwoLines(raw);
    if (split) {
      const [l1, l2] = split;
      const twoFs = Math.max(
        minFs,
        Math.min(
          fitFontSize(l1, opts.maxFontSize * 0.94, opts.maxWidth, ratio),
          fitFontSize(l2, opts.maxFontSize * 0.94, opts.maxWidth, ratio),
        ),
      );
      if (twoFs > singleFs) {
        const y1 = opts.y - twoFs * (lh * 0.42);
        const y2 = y1 + twoFs * lh;
        return {
          linesCount: 2,
          fontSize: twoFs,
          svg: `<text x="${opts.x.toFixed(1)}" y="${y1.toFixed(1)}" text-anchor="${anchor}" font-family="${opts.fontFamily}" font-size="${twoFs}" font-weight="${weight}" fill="${opts.fill}">${esc(l1)}</text>
                <text x="${opts.x.toFixed(1)}" y="${y2.toFixed(1)}" text-anchor="${anchor}" font-family="${opts.fontFamily}" font-size="${twoFs}" font-weight="${weight}" fill="${opts.fill}">${esc(l2)}</text>`,
        };
      }
    }
  }

  return {
    linesCount: 1,
    fontSize: singleFs,
    svg: `<text x="${opts.x.toFixed(1)}" y="${opts.y.toFixed(1)}" text-anchor="${anchor}" font-family="${opts.fontFamily}" font-size="${singleFs}" font-weight="${weight}" fill="${opts.fill}">${safeText}</text>`,
  };
}

function renderSvgBarcode(
  x: number,
  y: number,
  w: number,
  h: number,
  label: string,
): string {
  const bars = [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 2, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 3];
  const padX = w * 0.08;
  const innerW = w - padX * 2;
  const totalUnits = bars.reduce((a, b) => a + b * 2, 0);
  let cursor = x + padX;
  const barY = y + h * 0.12;
  const barH = h * 0.54;
  const rects: string[] = [];

  bars.forEach((u, idx) => {
    const bw = (u / totalUnits) * innerW * 1.65;
    if (idx % 2 === 0) {
      rects.push(
        `<rect x="${cursor.toFixed(1)}" y="${barY.toFixed(1)}" width="${Math.max(1.8, bw).toFixed(1)}" height="${barH.toFixed(1)}"/>`,
      );
    }
    cursor += bw + (u / totalUnits) * innerW * 0.35;
  });

  const safeLabel = esc(label);
  const txtFs = fitFontSize(label, h * 0.19, w * 0.88, 0.62);
  return `<g>
    <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="#FFFFFF"/>
    <g fill="#111318">${rects.join('')}</g>
    <text x="${(x + w / 2).toFixed(1)}" y="${(y + h * 0.87).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${txtFs}" font-weight="bold" fill="#111318">${safeLabel}</text>
  </g>`;
}


function renderSvgPageEdges(
  vw: number,
  vh: number,
  coverHex: string,
  accent: string,
  mode: 'book-fore' | 'book-headfoot' | 'pad-edge',
): string {
  const lines: string[] = [];
  const trim = Math.max(8, Math.round(Math.min(vw, vh) * 0.11));

  if (mode === 'book-headfoot') {
    // Top head-edge & Bottom foot-edge of hardcover book/diary:
    // Top (y=0..trim) & Bottom (y=vh-trim..vh) = cover boards, Left (x=0..headbandW) = woven spine headband, Right (x=vw) = open fore-edge
    const headbandW = Math.max(12, Math.round(vw * 0.032));
    lines.push(`<rect width="${vw}" height="${vh}" fill="#F6F1E5"/>`);
    lines.push(`<rect x="0" y="0" width="${vw}" height="${trim}" fill="${coverHex}"/>`);
    lines.push(`<rect x="0" y="${vh - trim}" width="${vw}" height="${trim}" fill="${coverHex}"/>`);
    lines.push(`<rect x="0" y="${trim}" width="${headbandW}" height="${Math.max(4, vh - trim * 2)}" fill="${accent}"/>`);
    lines.push(`<line x1="0" y1="${trim}" x2="${vw}" y2="${trim}" stroke="${accent}" stroke-width="2.5"/>`);
    lines.push(`<line x1="0" y1="${vh - trim}" x2="${vw}" y2="${vh - trim}" stroke="${accent}" stroke-width="2.5"/>`);
    const innerH = vh - trim * 2;
    const count = 14;
    const step = innerH / count;
    for (let i = 1; i < count; i++) {
      const ly = trim + i * step;
      lines.push(
        `<line x1="${headbandW}" y1="${ly.toFixed(1)}" x2="${vw}" y2="${ly.toFixed(1)}" stroke="${i % 3 === 0 ? 'rgba(17,19,24,0.28)' : 'rgba(17,19,24,0.14)'}" stroke-width="${i % 3 === 0 ? '1.8' : '1.1'}"/>`,
      );
    }
  } else if (mode === 'pad-edge') {
    // Stacked horizontal writing sheets (gum-pad left, right & bottom): 400 GSM kraft greyboard ONLY along bottom (y=vh-boardH..vh)
    const boardH = Math.max(8, Math.round(vh * 0.16));
    const sheetH = vh - boardH;
    lines.push(`<rect width="${vw}" height="${vh}" fill="#FAF6EC"/>`);
    lines.push(`<rect x="0" y="${sheetH}" width="${vw}" height="${boardH}" fill="${coverHex}"/>`);
    lines.push(`<line x1="0" y1="${sheetH}" x2="${vw}" y2="${sheetH}" stroke="${accent}" stroke-width="2.5"/>`);
    const count = 12;
    const step = sheetH / count;
    for (let i = 1; i < count; i++) {
      lines.push(
        `<line x1="0" y1="${(i * step).toFixed(1)}" x2="${vw}" y2="${(i * step).toFixed(1)}" stroke="${i % 3 === 0 ? 'rgba(17,19,24,0.26)' : 'rgba(17,19,24,0.13)'}" stroke-width="${i % 3 === 0 ? '1.8' : '1.1'}"/>`,
      );
    }
  } else {
    // Vertical page striations (book fore-edge right panel: front cover on left u=0, back cover on right u=1)
    lines.push(`<rect width="${vw}" height="${vh}" fill="#F6F1E5"/>`);
    lines.push(`<rect x="0" y="0" width="${trim}" height="${vh}" fill="${coverHex}"/>`);
    lines.push(`<rect x="${vw - trim}" y="0" width="${trim}" height="${vh}" fill="${coverHex}"/>`);
    lines.push(`<rect x="${trim}" y="0" width="4" height="${vh}" fill="${accent}"/>`);
    const innerW = vw - trim * 2;
    const count = 18;
    const step = innerW / count;
    for (let i = 1; i < count; i++) {
      const lx = trim + i * step;
      lines.push(
        `<line x1="${lx.toFixed(1)}" y1="0" x2="${lx.toFixed(1)}" y2="${vh}" stroke="${i % 3 === 0 ? 'rgba(17,19,24,0.28)' : 'rgba(17,19,24,0.14)'}" stroke-width="${i % 3 === 0 ? '2' : '1.2'}"/>`,
      );
    }
  }
  return encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}">${lines.join('')}</svg>`);
}

function buildSixSampleFaces(
  seed: SampleSeed,
  productId: string,
  archetype: Archetype3D,
  dimensions?: NormalizedBoxDimensions,
  artworkOrientation?: ArtworkOrientation,
  sizeId?: string,
): Record<BoxFaceId, string> {
  const brand = esc(seed.brand);
  const sub = esc(seed.subtitle);
  const badge = esc(seed.badge);
  const bg = seed.boxColor;
  const accent = seed.accentColor;
  const ink = seed.inkColor;
  const muted = ink === '#FAF8F4' ? '#E2E8F0' : '#334155';
  const divider = ink === '#FAF8F4' ? 'rgba(250,248,244,0.34)' : 'rgba(17,19,24,0.24)';

  const isPrintedShrinkSample =
    archetype === 'shrink-sleeve' &&
    (seed.id === 'shr-printed-tub' ||
      seed.id === 'shr-printed-neck' ||
      isPrintedShrinkSleeveSize(sizeId));

  const effectiveSizeId = isPrintedShrinkSample
    ? isPrintedShrinkSleeveSize(sizeId)
      ? sizeId
      : seed.recommendedSizeId ?? 'full-sleeve'
    : sizeId;

  const aspects = getProductFaceAspects(archetype, dimensions, effectiveSizeId);

  const f = calcPanelCanvas(aspects.front);
  const b = calcPanelCanvas(aspects.back);
  const l = calcPanelCanvas(aspects.left);
  const r = calcPanelCanvas(aspects.right);
  const t = calcPanelCanvas(aspects.top);
  const bot = calcPanelCanvas(aspects.bottom);
  const s = l;

  // ── 1. CALENDAR ORIGINAL LAYOUTS (Table Calendar & Wall Calendar) ────────
  if (archetype === 'desk-calendar' || archetype === 'wall-calendar') {
    const isDesk = archetype === 'desk-calendar';
    const calTopH = Math.round(f.vh * CALENDAR_TOP_ART_RATIO);
    const calFrontHorizontal = artworkOrientation
      ? artworkOrientation === 'horizontal'
      : f.vw / calTopH > 1.35;
    const calHeaderInner = calFrontHorizontal
      ? `${renderMotifArt(seed.motif, accent, ink, f.vw * 0.25, calTopH * 0.56, Math.min(f.vw / 560, calTopH / 340) * 0.85)}
         <text x="${(f.vw * 0.64).toFixed(1)}" y="${(calTopH * 0.52).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, f.unit * 0.085, f.vw * 0.48, 0.62)}" font-weight="900" fill="${ink}">${brand}</text>
         <text x="${(f.vw * 0.64).toFixed(1)}" y="${(calTopH * 0.72).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(sub, f.unit * 0.042, f.vw * 0.50)}" font-weight="bold" fill="${accent}">${sub}</text>`
      : `${renderMotifArt(seed.motif, accent, ink, f.vw / 2, calTopH * 0.40, Math.min(f.vw / 520, calTopH / 380) * 0.72)}
         <text x="${f.vw / 2}" y="${(calTopH * 0.72).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, Math.min(f.unit * 0.082, calTopH * 0.22), f.vw * 0.86, 0.62)}" font-weight="900" fill="${ink}">${brand}</text>
         <text x="${f.vw / 2}" y="${(calTopH * 0.89).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(sub, Math.min(f.unit * 0.040, calTopH * 0.13), f.vw * 0.86)}" font-weight="bold" fill="${accent}">${sub}</text>`;
    const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
      <rect width="${f.vw}" height="${f.vh}" fill="#FFFFFF"/>
      <rect x="0" y="0" width="${f.vw}" height="${calTopH}" fill="${bg}"/>
      <rect x="0" y="0" width="${f.vw}" height="${Math.round(calTopH * 0.14)}" fill="${accent}"/>
      ${calHeaderInner}
      ${renderSvgCalendar2026Month(0, calTopH, f.vw, f.vh - calTopH, 0, accent, '#111318')}
    </svg>`);

    // Back = Complete 12-Month 2026 Full Year Overview Planner
    const calBackIconScale = Math.min(b.vw / 1600, (b.vh * 0.11) / 150);
    const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.vw} ${b.vh}">
      <rect width="${b.vw}" height="${b.vh}" fill="#FAF8F4"/>
      <rect x="0" y="0" width="${b.vw}" height="${Math.round(b.vh * 0.13)}" fill="${accent}"/>
      ${renderMotifArt(seed.motif, '#FFFFFF', '#FFFFFF', b.vw * 0.06, b.vh * 0.065, calBackIconScale)}
      <text x="${(b.vw * 0.53).toFixed(1)}" y="${(b.vh * 0.085).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(`${brand} · 2026 FULL YEAR PLANNER`, b.unit * 0.052, b.vw * 0.80)}" font-weight="900" fill="#FFFFFF">${brand} · 2026 FULL YEAR PLANNER</text>
      ${renderSvgYear2026Planner(b.vw * 0.045, b.vh * 0.16, b.vw * 0.91, b.vh * 0.72, accent, '#111318', b.isWide)}
      <rect x="0" y="${Math.round(b.vh * 0.91)}" width="${b.vw}" height="${Math.round(b.vh * 0.09)}" fill="#111318"/>
      <text x="${b.vw / 2}" y="${(b.vh * 0.965).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(badge, b.unit * 0.036, b.vw * 0.88)}" font-weight="bold" fill="#FFFFFF">${badge}</text>
    </svg>`);

    // Side edge trim calibrated to vertical board edge aspect (never squished horizontal text)
    const sideBoard = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l.vw} ${l.vh}">
      <rect width="${l.vw}" height="${l.vh}" fill="${isDesk ? '#1E222B' : bg}"/>
      <rect x="0" y="0" width="${l.vw}" height="${Math.round(l.vh * 0.09)}" fill="${accent}"/>
      <line x1="${(l.vw * 0.35).toFixed(1)}" y1="0" x2="${(l.vw * 0.35).toFixed(1)}" y2="${l.vh}" stroke="${divider}" stroke-width="2"/>
      <line x1="${(l.vw * 0.65).toFixed(1)}" y1="0" x2="${(l.vw * 0.65).toFixed(1)}" y2="${l.vh}" stroke="${divider}" stroke-width="2"/>
      <rect x="0" y="${Math.round(l.vh * 0.91)}" width="${l.vw}" height="${Math.round(l.vh * 0.09)}" fill="${accent}"/>
    </svg>`);

    const top = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t.vw} ${t.vh}">
      <rect width="${t.vw}" height="${t.vh}" fill="#1E222B"/>
      <rect x="0" y="0" width="${t.vw}" height="${Math.round(t.vh * 0.28)}" fill="${accent}"/>
      <rect x="0" y="${Math.round(t.vh * 0.72)}" width="${t.vw}" height="${Math.round(t.vh * 0.28)}" fill="${accent}"/>
    </svg>`);

    const calBotIconScale = Math.min(bot.vw / 1600, bot.vh / 210);
    const bottom = isDesk
      ? encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${bot.vw} ${bot.vh}">
          <rect width="${bot.vw}" height="${bot.vh}" fill="${bg}"/>
          <rect x="0" y="0" width="${bot.vw}" height="${Math.round(bot.vh * 0.16)}" fill="${accent}"/>
          ${renderMotifArt(seed.motif, accent, ink, bot.vw * 0.075, bot.vh * 0.52, calBotIconScale)}
          <text x="${Math.round(bot.vw * 0.14)}" y="${(bot.vh * 0.62).toFixed(1)}" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, bot.vh * 0.30, bot.vw * 0.44)}" font-weight="900" fill="${ink}">${brand}</text>
          <text x="${Math.round(bot.vw * 0.95)}" y="${(bot.vh * 0.62).toFixed(1)}" text-anchor="end" font-family="monospace" font-size="${fitFontSize('EXCEL PRINT & PACKS', bot.vh * 0.20, bot.vw * 0.36)}" font-weight="bold" fill="${accent}">EXCEL PRINT &amp; PACKS</text>
          <rect x="0" y="${Math.round(bot.vh * 0.86)}" width="${bot.vw}" height="${Math.round(bot.vh * 0.14)}" fill="${ink}"/>
        </svg>`)
      : encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${bot.vw} ${bot.vh}">
          <rect width="${bot.vw}" height="${bot.vh}" fill="${ink}"/>
          <rect x="0" y="0" width="${bot.vw}" height="${Math.round(bot.vh * 0.28)}" fill="${accent}"/>
        </svg>`);

    return { front, back, left: sideBoard, right: sideBoard, top, bottom };
  }

  // ── 2. GUM WRITING PAD ORIGINAL LAYOUT ──────────────────────────────────
  if (archetype === 'gum-pad') {
    const headH = Math.round(f.vh * 0.20);
    const rules: string[] = [];
    const ruleStart = headH + Math.round(f.vh * 0.08);
    const ruleGap = Math.round((f.vh - ruleStart - f.vh * 0.08) / 11);
    for (let i = 0; i < 12; i++) {
      const ry = ruleStart + i * ruleGap;
      rules.push(`<line x1="${Math.round(f.vw * 0.08)}" y1="${ry}" x2="${Math.round(f.vw * 0.92)}" y2="${ry}" stroke="#CBD5E1" stroke-width="1.6"/>`);
    }
    const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
      <rect width="${f.vw}" height="${f.vh}" fill="#FFFDF9"/>
      <rect x="0" y="0" width="${f.vw}" height="${Math.round(headH * 0.32)}" fill="${accent}"/>
      ${renderMotifArt(seed.motif, accent, '#111318', f.vw * 0.11, headH * 0.64, Math.min(f.vw / 1300, headH / 250))}
      <text x="${Math.round(f.vw * 0.18)}" y="${(headH * 0.72).toFixed(1)}" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, headH * 0.30, f.vw * 0.48)}" font-weight="900" fill="#111318">${brand}</text>
      <text x="${Math.round(f.vw * 0.92)}" y="${(headH * 0.72).toFixed(1)}" text-anchor="end" font-family="monospace" font-size="${fitFontSize('DATE: ___ / ___', headH * 0.20, f.vw * 0.26)}" fill="#475569">DATE: ___ / ___</text>
      <line x1="${Math.round(f.vw * 0.08)}" y1="${headH}" x2="${Math.round(f.vw * 0.92)}" y2="${headH}" stroke="${accent}" stroke-width="2.5"/>
      <line x1="${Math.round(f.vw * 0.16)}" y1="${headH}" x2="${Math.round(f.vw * 0.16)}" y2="${Math.round(f.vh * 0.94)}" stroke="rgba(216,0,108,0.24)" stroke-width="1.5"/>
      ${rules.join('')}
      <text x="${f.vw / 2}" y="${(f.vh * 0.96).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(sub, f.unit * 0.036, f.vw * 0.85)}" fill="#64748B">${sub}</text>
    </svg>`);

    const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.vw} ${b.vh}">
      <rect width="${b.vw}" height="${b.vh}" fill="#A78B67"/>
      <rect x="0" y="${Math.round(b.vh * 0.82)}" width="${b.vw}" height="${Math.round(b.vh * 0.18)}" fill="#1E222B"/>
      ${renderMotifArt(seed.motif, accent, '#1F2937', b.vw / 2, b.vh * 0.27, Math.min(b.vw / 640, b.vh / 640) * 0.76)}
      <text x="${b.vw / 2}" y="${(b.vh * 0.48).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize('400 GSM GREYBOARD BACK', b.unit * 0.062, b.vw * 0.85)}" font-weight="800" fill="#1F2937">400 GSM GREYBOARD BACK</text>
      <text x="${b.vw / 2}" y="${(b.vh * 0.57).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(badge, b.unit * 0.044, b.vw * 0.85)}" fill="#1F2937">${badge}</text>
      <text x="${b.vw / 2}" y="${(b.vh * 0.92).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('EXCEL PRINT & PACKS', b.unit * 0.044, b.vw * 0.85)}" font-weight="bold" fill="#FFFFFF">EXCEL PRINT &amp; PACKS</text>
    </svg>`);

    const leftStack = renderSvgPageEdges(l.vw, l.vh, '#A78B67', accent, 'pad-edge');
    const rightStack = renderSvgPageEdges(r.vw, r.vh, '#A78B67', accent, 'pad-edge');
    const botStack = renderSvgPageEdges(bot.vw, bot.vh, '#A78B67', accent, 'pad-edge');
    const topGum = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t.vw} ${t.vh}">
      <rect width="${t.vw}" height="${t.vh}" fill="${accent}"/>
      ${renderMotifArt(seed.motif, '#FFFFFF', '#FFFFFF', t.vw * 0.08, t.vh * 0.50, Math.min(t.vw / 1600, t.vh / 175))}
      <text x="${(t.vw * 0.54).toFixed(1)}" y="${(t.vh * 0.62).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('TOP GUMMED BINDING', t.vh * 0.40, t.vw * 0.76)}" font-weight="bold" fill="#FFFFFF">TOP GUMMED BINDING</text>
    </svg>`);

    return { front, back, left: leftStack, right: rightStack, top: topGum, bottom: botStack };
  }

  // ── 3. BOOKS & DIARIES (Catalogue & Diary) ──────────────────────────────
  if (archetype === 'booklet') {
    const isDiary = productId === 'diary';
    const spineBandW = Math.round(f.vw * 0.055);
    const bookHorizontal = artworkOrientation === 'horizontal';
    const bookBodyW = f.vw - spineBandW;
    const bookBodyInner = bookHorizontal
      ? `${renderMotifArt(seed.motif, accent, ink, spineBandW + bookBodyW * 0.24, f.vh * 0.49, Math.min(bookBodyW * 0.28 / 210, f.vh * 0.45 / 190) * 0.92)}
         <text x="${(spineBandW + bookBodyW * 0.44).toFixed(1)}" y="${(f.vh * 0.47).toFixed(1)}" text-anchor="start" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, f.unit * 0.095, bookBodyW * 0.50, 0.63)}" font-weight="900" fill="${ink}">${brand}</text>
         <text x="${(spineBandW + bookBodyW * 0.44).toFixed(1)}" y="${(f.vh * 0.58).toFixed(1)}" text-anchor="start" font-family="monospace" font-size="${fitFontSize(sub, f.unit * 0.045, bookBodyW * 0.50)}" font-weight="bold" fill="${accent}">${sub}</text>`
      : `${renderMotifArt(seed.motif, accent, ink, f.vw * 0.53, f.vh * 0.36, Math.min(f.vw / 500, f.vh / 500) * 1.05)}
         <text x="${(f.vw * 0.53).toFixed(1)}" y="${(f.vh * 0.68).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, f.unit * 0.095, f.vw * 0.76, 0.63)}" font-weight="900" fill="${ink}">${brand}</text>
         <text x="${(f.vw * 0.53).toFixed(1)}" y="${(f.vh * 0.76).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(sub, f.unit * 0.045, f.vw * 0.76)}" font-weight="bold" fill="${accent}">${sub}</text>`;
    const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
      <rect width="${f.vw}" height="${f.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${spineBandW}" height="${f.vh}" fill="${accent}"/>
      <rect x="${spineBandW}" y="0" width="${f.vw - spineBandW}" height="${Math.round(f.vh * 0.09)}" fill="${accent}"/>
      ${bookBodyInner}
      <rect x="0" y="${Math.round(f.vh * 0.89)}" width="${f.vw}" height="${Math.round(f.vh * 0.11)}" fill="${ink}"/>
      <text x="${(f.vw * 0.53).toFixed(1)}" y="${(f.vh * 0.96).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(badge, f.unit * 0.042, f.vw * 0.82)}" font-weight="bold" fill="${bg}">${badge}</text>
    </svg>`);

    // Back cover: spine is on RIGHT edge (u=1) facing -X, so matching 5.5% accent hinge runs along RIGHT edge
    const bSpineW = Math.round(b.vw * 0.055);
    const bCenterX = (b.vw - bSpineW) * 0.5;
    const bHeadH = Math.round(b.vh * 0.09);
    const bFootH = Math.round(b.vh * 0.11);
    const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.vw} ${b.vh}">
      <rect width="${b.vw}" height="${b.vh}" fill="${bg}"/>
      <rect x="${b.vw - bSpineW}" y="0" width="${bSpineW}" height="${b.vh}" fill="${accent}"/>
      <rect x="0" y="0" width="${b.vw}" height="${bHeadH}" fill="${accent}"/>
      <text x="${bCenterX.toFixed(1)}" y="${(bHeadH * 0.65).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, bHeadH * 0.50, (b.vw - bSpineW) * 0.84)}" font-weight="900" fill="#FFFFFF">${brand}</text>
      ${renderMotifArt(seed.motif, accent, ink, bCenterX, b.vh * 0.21, Math.min((b.vw - bSpineW) / 560, b.vh / 640) * 0.66)}
      <text x="${bCenterX.toFixed(1)}" y="${(b.vh * 0.37).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(isDiary ? 'EDITION 2026 · CASEBOUND' : 'PRODUCT INDEX & SPECS', b.unit * 0.054, (b.vw - bSpineW) * 0.82)}" font-weight="800" fill="${ink}">${isDiary ? 'EDITION 2026 · CASEBOUND' : 'PRODUCT INDEX &amp; SPECS'}</text>
      <text x="${bCenterX.toFixed(1)}" y="${(b.vh * 0.44).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(sub, b.unit * 0.042, (b.vw - bSpineW) * 0.82)}" fill="${muted}">${sub}</text>
      <text x="${bCenterX.toFixed(1)}" y="${(b.vh * 0.51).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('EXCEL PRINT & PACKS PVT. LTD.', b.unit * 0.04, (b.vw - bSpineW) * 0.82)}" fill="${muted}">EXCEL PRINT &amp; PACKS PVT. LTD.</text>
      ${renderSvgBarcode(bCenterX - (b.vw - bSpineW) * 0.32, b.vh * 0.62, (b.vw - bSpineW) * 0.64, b.vh * 0.16, 'ISBN 978-93-2026-01')}
      <rect x="0" y="${b.vh - bFootH}" width="${b.vw}" height="${bFootH}" fill="${ink}"/>
      <text x="${bCenterX.toFixed(1)}" y="${(b.vh - bFootH * 0.34).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(badge, b.unit * 0.04, (b.vw - bSpineW) * 0.84)}" font-weight="bold" fill="${bg}">${badge}</text>
    </svg>`);

    const spineLabel = /2026/i.test(seed.brand) ? `${brand} · EDITION` : `${brand} · 2026`;
    const spineFs = fitFontSize(spineLabel, l.vw * 0.54, l.vh * 0.58, 0.62);
    const spineLogoScale = Math.min(l.vw / 185, (l.vh * 0.09) / 145);
    const leftSpine = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l.vw} ${l.vh}">
      <rect width="${l.vw}" height="${l.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${l.vw}" height="${Math.round(l.vh * 0.09)}" fill="${accent}"/>
      <rect x="0" y="${Math.round(l.vh * 0.89)}" width="${l.vw}" height="${Math.round(l.vh * 0.11)}" fill="${ink}"/>
      ${renderMotifArt(seed.motif, accent, ink, l.vw * 0.50, l.vh * 0.165, spineLogoScale)}
      <text transform="translate(${(l.vw * 0.50).toFixed(1)}, ${(l.vh * 0.55).toFixed(1)}) rotate(-90)" text-anchor="middle" dominant-baseline="central" font-family="Arial, sans-serif" font-size="${spineFs}" font-weight="900" letter-spacing="2" fill="${ink}">${spineLabel}</text>
    </svg>`);

    const rightPages = renderSvgPageEdges(r.vw, r.vh, bg, accent, 'book-fore');
    const topPages = renderSvgPageEdges(t.vw, t.vh, bg, accent, 'book-headfoot');
    const bottomPages = renderSvgPageEdges(bot.vw, bot.vh, bg, accent, 'book-headfoot');
    return { front, back, left: leftSpine, right: rightPages, top: topPages, bottom: bottomPages };
  }

  // ── 4. BOPP / KRAFT TAPE ROLL ORIGINAL LAYOUT ───────────────────────────
  if (archetype === 'tape-roll') {
    const emblemBg =
      ink === '#FAF8F4' ? 'rgba(0, 168, 232, 0.14)' : 'rgba(17, 19, 24, 0.08)';
    const hairlineColor =
      ink === '#FAF8F4' ? 'rgba(250, 248, 244, 0.45)' : 'rgba(17, 19, 24, 0.30)';
    const tapeBandScale = Math.min(f.vw / 580, f.vh / 320);
    const band = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
      <rect width="${f.vw}" height="${f.vh}" fill="${bg}"/>
      <rect x="${(f.vw * 0.39).toFixed(1)}" y="${(f.vh * 0.065).toFixed(1)}" width="${(f.vw * 0.22).toFixed(1)}" height="${(f.vh * 0.29).toFixed(1)}" fill="${emblemBg}"/>
      ${renderMotifArt(seed.motif, accent, ink, f.vw / 2, f.vh * 0.21, Math.max(0.45, tapeBandScale * 0.72))}
      <text x="${f.vw / 2}" y="${(f.vh * 0.65).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, f.vh * 0.18, f.vw * 0.76, 0.62)}" font-weight="900" letter-spacing="2.0" fill="${ink}">${brand}</text>
      <text x="${f.vw / 2}" y="${(f.vh * 0.80).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(sub, f.vh * 0.085, f.vw * 0.76, 0.62)}" font-weight="800" letter-spacing="1.8" fill="${accent}">${sub}</text>
      <rect x="0" y="${Math.round(f.vh * 0.92)}" width="${f.vw}" height="${Math.max(2, Math.round(f.vh * 0.01))}" fill="${hairlineColor}"/>
    </svg>`);

    const sideBand = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l.vw} ${l.vh}">
      <rect width="${l.vw}" height="${l.vh}" fill="${bg}"/>
      ${renderMotifArt(seed.motif, accent, ink, l.vw / 2, l.vh * 0.24, Math.max(0.42, tapeBandScale * 0.65))}
      <text x="${l.vw / 2}" y="${(l.vh * 0.61).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, l.vh * 0.16, l.vw * 0.76, 0.62)}" font-weight="900" letter-spacing="1.8" fill="${ink}">${brand}</text>
      <text x="${l.vw / 2}" y="${(l.vh * 0.79).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(badge, l.vh * 0.09, l.vw * 0.76, 0.62)}" font-weight="bold" fill="${accent}">${badge}</text>
      <rect x="0" y="${Math.round(l.vh * 0.92)}" width="${l.vw}" height="${Math.max(2, Math.round(l.vh * 0.01))}" fill="${hairlineColor}"/>
    </svg>`);

    // Concentric annular roll ring (RingGeometry cuts out inner r < 168; render text + twin motifs cleanly inside visible r ∈ [178..286])
    const ringFace = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
      <rect width="600" height="600" fill="${bg}"/>
      <circle cx="300" cy="300" r="290" fill="${bg}" stroke="${accent}" stroke-width="10"/>
      <circle cx="300" cy="300" r="256" fill="none" stroke="rgba(17,19,24,0.12)" stroke-width="2" stroke-dasharray="10 6"/>
      <circle cx="300" cy="300" r="218" fill="none" stroke="rgba(17,19,24,0.12)" stroke-width="2"/>
      <circle cx="300" cy="300" r="184" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="2"/>
      <circle cx="300" cy="300" r="168" fill="#B88758" stroke="#8B5A2B" stroke-width="8"/>
      ${renderMotifArt(seed.motif, accent, ink, 71, 300, 0.34)}
      ${renderMotifArt(seed.motif, accent, ink, 529, 300, 0.34)}
      <text x="300" y="96" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, 26, 260)}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="300" y="514" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(badge, 18, 250)}" font-weight="bold" fill="${accent}">${badge}</text>
    </svg>`);

    return { front: band, right: sideBand, back: band, left: sideBand, top: ringFace, bottom: ringFace };
  }

  // ── 5A. PRINTED SHRINK SLEEVE OR CLEAR LDPE / POF SHRINK FILM ROLLS ─────
  if (archetype === 'shrink-sleeve') {
    if (isPrintedShrinkSample) {
      const sleeveHorizontal = artworkOrientation === 'horizontal';
      const splitX1 = (f.vw * 0.56).toFixed(1);
      const splitX2 = (f.vw * 0.72).toFixed(1);
      const bandTop = Math.round(f.vh * 0.085);
      const bandBot = Math.round(f.vh * 0.875);

      const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
        <rect width="${f.vw}" height="${f.vh}" fill="${bg}"/>
        <polygon points="${splitX1},0 ${f.vw},0 ${f.vw},${f.vh} ${splitX2},${f.vh}" fill="${accent}"/>
        <rect x="0" y="0" width="${f.vw}" height="${bandTop}" fill="#FFFFFF" fill-opacity="0.16"/>
        ${
          sleeveHorizontal
            ? `${renderMotifArt(seed.motif, '#FFFFFF', ink, f.vw * 0.25, f.vh * 0.44, Math.min(f.vw / 500, f.vh / 500) * 0.78)}
               <text x="${(f.vw * 0.45).toFixed(1)}" y="${(f.vh * 0.42).toFixed(1)}" text-anchor="start" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, f.unit * 0.115, f.vw * 0.5, 0.62)}" font-weight="900" fill="${ink}">${brand}</text>
               <text x="${(f.vw * 0.45).toFixed(1)}" y="${(f.vh * 0.55).toFixed(1)}" text-anchor="start" font-family="monospace" font-size="${fitFontSize(sub, f.unit * 0.048, f.vw * 0.5)}" font-weight="bold" fill="#FFFFFF">${sub}</text>`
            : `<text x="${f.vw / 2}" y="${(f.vh * 0.21).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(sub, f.unit * 0.048, f.vw * 0.84)}" font-weight="bold" fill="#FFFFFF" letter-spacing="1">${sub}</text>
               <text x="${f.vw / 2}" y="${(f.vh * 0.34).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, f.unit * 0.135, f.vw * 0.88, 0.60)}" font-weight="900" fill="${ink}">${brand}</text>
               ${renderMotifArt(seed.motif, '#FFFFFF', '#111318', f.vw / 2, f.vh * 0.58, Math.min(f.vw / 420, f.vh / 440) * 0.92)}
               <rect x="${Math.round(f.vw * 0.18)}" y="${Math.round(f.vh * 0.73)}" width="${Math.round(f.vw * 0.64)}" height="${Math.round(f.vh * 0.085)}" rx="6" fill="#FFFFFF"/>
               <text x="${f.vw / 2}" y="${(f.vh * 0.788).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize('360° PRINTED SHRINK SLEEVE', f.unit * 0.052, f.vw * 0.58)}" font-weight="900" fill="${bg}">360° PRINTED SHRINK SLEEVE</text>`
        }
        <rect x="0" y="${bandBot}" width="${f.vw}" height="${f.vh - bandBot}" fill="#FFFFFF" fill-opacity="0.94"/>
        <text x="${f.vw / 2}" y="${(f.vh * 0.955).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(badge, f.unit * 0.046, f.vw * 0.88)}" font-weight="bold" fill="#111318">${badge}</text>
      </svg>`);

      const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.vw} ${b.vh}">
        <rect width="${b.vw}" height="${b.vh}" fill="${bg}"/>
        <rect x="0" y="0" width="${b.vw}" height="${Math.round(b.vh * 0.10)}" fill="${accent}"/>
        <text x="${b.vw / 2}" y="${(b.vh * 0.068).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('SUPPLEMENT FACTS & DIRECTIONS', b.unit * 0.052, b.vw * 0.88)}" font-weight="bold" fill="#FFFFFF">SUPPLEMENT FACTS &amp; DIRECTIONS</text>
        <rect x="${Math.round(b.vw * 0.08)}" y="${Math.round(b.vh * 0.14)}" width="${Math.round(b.vw * 0.84)}" height="${Math.round(b.vh * 0.44)}" rx="8" fill="#FFFFFF" fill-opacity="0.95"/>
        <text x="${Math.round(b.vw * 0.13)}" y="${(b.vh * 0.22).toFixed(1)}" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, b.unit * 0.068, b.vw * 0.74)}" font-weight="900" fill="#111318">${brand}</text>
        <line x1="${Math.round(b.vw * 0.13)}" y1="${(b.vh * 0.255).toFixed(1)}" x2="${Math.round(b.vw * 0.87)}" y2="${(b.vh * 0.255).toFixed(1)}" stroke="#111318" stroke-width="3"/>
        <text x="${Math.round(b.vw * 0.13)}" y="${(b.vh * 0.325).toFixed(1)}" font-family="monospace" font-size="${fitFontSize('SLEEVE FILM: 50u ROTOGRAVURE PVC', b.unit * 0.04, b.vw * 0.74)}" font-weight="bold" fill="#334155">SLEEVE: 50μ ROTOGRAVURE PVC</text>
        <text x="${Math.round(b.vw * 0.13)}" y="${(b.vh * 0.395).toFixed(1)}" font-family="monospace" font-size="${fitFontSize('NECK BAND: PERFORATED TAMPER SEAL', b.unit * 0.04, b.vw * 0.74)}" font-weight="bold" fill="#334155">NECK: PERFORATED TAMPER SEAL</text>
        <text x="${Math.round(b.vw * 0.13)}" y="${(b.vh * 0.465).toFixed(1)}" font-family="monospace" font-size="${fitFontSize('HIGH-GLOSS SCUFF RESISTANT', b.unit * 0.04, b.vw * 0.74)}" font-weight="bold" fill="${bg}">GLOSS SCUFF RESISTANT PRINT</text>
        <text x="${Math.round(b.vw * 0.13)}" y="${(b.vh * 0.535).toFixed(1)}" font-family="monospace" font-size="${fitFontSize('EXCEL PRINT & PACKS', b.unit * 0.04, b.vw * 0.74)}" fill="#475569">EXCEL PRINT &amp; PACKS PVT. LTD.</text>
        ${renderSvgBarcode(b.vw * 0.10, b.vh * 0.63, b.vw * 0.80, b.vh * 0.21, '8 904556 320184')}
        <rect x="0" y="${Math.round(b.vh * 0.89)}" width="${b.vw}" height="${Math.round(b.vh * 0.11)}" fill="#FFFFFF" fill-opacity="0.95"/>
        <text x="${b.vw / 2}" y="${(b.vh * 0.96).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('360° HEAT-SHRINK SLEEVE', b.unit * 0.044, b.vw * 0.86)}" font-weight="bold" fill="#111318">360° HEAT-SHRINK SLEEVE</text>
      </svg>`);

      const makeSleeveSide = (panel: { vw: number; vh: number; unit: number }, heading: string, detail: string) =>
        encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${panel.vw} ${panel.vh}">
          <rect width="${panel.vw}" height="${panel.vh}" fill="${bg}"/>
          <polygon points="0,0 ${Math.round(panel.vw * 0.36)},0 ${Math.round(panel.vw * 0.16)},${panel.vh} 0,${panel.vh}" fill="${accent}"/>
          <rect x="0" y="0" width="${panel.vw}" height="${Math.round(panel.vh * 0.085)}" fill="#FFFFFF" fill-opacity="0.18"/>
          ${renderMotifArt(seed.motif, '#FFFFFF', ink, panel.vw * 0.56, panel.vh * 0.28, Math.min(panel.vw / 420, panel.vh / 520) * 0.62)}
          <text x="${(panel.vw * 0.56).toFixed(1)}" y="${(panel.vh * 0.49).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(heading, panel.unit * 0.08, panel.vw * 0.72)}" font-weight="900" fill="#FFFFFF">${esc(heading)}</text>
          <text x="${(panel.vw * 0.56).toFixed(1)}" y="${(panel.vh * 0.61).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, panel.unit * 0.088, panel.vw * 0.74)}" font-weight="900" fill="${ink}">${brand}</text>
          <text x="${(panel.vw * 0.56).toFixed(1)}" y="${(panel.vh * 0.72).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(detail, panel.unit * 0.044, panel.vw * 0.74)}" fill="#FFFFFF">${esc(detail)}</text>
          <rect x="0" y="${Math.round(panel.vh * 0.875)}" width="${panel.vw}" height="${Math.round(panel.vh * 0.125)}" fill="#FFFFFF" fill-opacity="0.94"/>
          <text x="${panel.vw / 2}" y="${(panel.vh * 0.955).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(badge, panel.unit * 0.042, panel.vw * 0.88)}" font-weight="bold" fill="#111318">${badge}</text>
        </svg>`);

      const neckBandRepeat = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t.vw} ${t.vh}">
        <rect width="${t.vw}" height="${t.vh}" fill="${bg}"/>
        <rect x="0" y="0" width="${t.vw}" height="${Math.round(t.vh * 0.12)}" fill="${accent}"/>
        <rect x="0" y="${Math.round(t.vh * 0.78)}" width="${t.vw}" height="${Math.round(t.vh * 0.22)}" fill="#FFFFFF" fill-opacity="0.94"/>
        <line x1="0" y1="${Math.round(t.vh * 0.76)}" x2="${t.vw}" y2="${Math.round(t.vh * 0.76)}" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="10 8"/>
        ${[0.125, 0.375, 0.625, 0.875]
          .map(
            (rx) => `<g>
              ${renderMotifArt(seed.motif, '#FFFFFF', '#111318', t.vw * rx, t.vh * 0.44, Math.min(t.vw / 960, t.vh / 240) * 0.44)}
              <text x="${(t.vw * rx).toFixed(1)}" y="${(t.vh * 0.93).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(brand, t.vh * 0.14, t.vw * 0.22)}" font-weight="bold" fill="#111318">${brand}</text>
            </g>`,
          )
          .join('')}
      </svg>`);

      const baseSeal = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${bot.vw} ${bot.vh}">
        <rect width="${bot.vw}" height="${bot.vh}" fill="#FAF8F4"/>
        <circle cx="${bot.vw / 2}" cy="${bot.vh / 2}" r="${Math.round(bot.unit * 0.43)}" fill="${bg}" stroke="${accent}" stroke-width="10"/>
        <circle cx="${bot.vw / 2}" cy="${bot.vh / 2}" r="${Math.round(bot.unit * 0.35)}" fill="#FAF8F4"/>
        <text x="${bot.vw / 2}" y="${(bot.vh * 0.46).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, bot.unit * 0.075, bot.vw * 0.56)}" font-weight="900" fill="#111318">${brand}</text>
        <text x="${bot.vw / 2}" y="${(bot.vh * 0.58).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('HEAT-SHRINK BASE SEAL', bot.unit * 0.045, bot.vw * 0.56)}" font-weight="bold" fill="${accent}">HEAT-SHRINK BASE SEAL</text>
      </svg>`);

      return {
        front,
        back,
        left: makeSleeveSide(l, 'CONTOUR WRAP', 'ROTOGRAVURE 360°'),
        right: makeSleeveSide(r, 'TAMPER SEAL', 'HIGH-GLOSS SLEEVE'),
        top: neckBandRepeat,
        bottom: baseSeal,
      };
    }

    const filmBase = seed.boxColor || '#F4F7FA';
    const filmEdge = seed.accentColor || '#CFD8E3';

    const makeFilmRollTile = (view: 'cluster' | 'standing' | 'corering') => {
      if (view === 'corering') {
        return encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
          <defs>
            <radialGradient id="coilG" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#FFFFFF"/>
              <stop offset="55%" stop-color="${filmBase}"/>
              <stop offset="100%" stop-color="${filmEdge}"/>
            </radialGradient>
          </defs>
          <rect width="600" height="600" fill="#F6F7F9"/>
          <circle cx="300" cy="300" r="245" fill="url(#coilG)" stroke="#B9C3CF" stroke-width="4"/>
          <circle cx="300" cy="300" r="222" fill="none" stroke="#94A3B8" stroke-opacity="0.32" stroke-width="1.8"/>
          <circle cx="300" cy="300" r="198" fill="none" stroke="#FFFFFF" stroke-opacity="0.65" stroke-width="2"/>
          <circle cx="300" cy="300" r="172" fill="none" stroke="#94A3B8" stroke-opacity="0.30" stroke-width="1.6"/>
          <circle cx="300" cy="300" r="146" fill="none" stroke="#94A3B8" stroke-opacity="0.28" stroke-width="1.5"/>
          <circle cx="300" cy="300" r="122" fill="none" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="2"/>
          <circle cx="300" cy="300" r="98" fill="#8C6038" stroke="#644122" stroke-width="6"/>
          <circle cx="300" cy="300" r="76" fill="#3D2612" stroke="#A6784C" stroke-width="3"/>
        </svg>`);
      }

      if (view === 'standing') {
        return encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
          <defs>
            <linearGradient id="rollCyl" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#CFD6DF"/>
              <stop offset="28%" stop-color="#F7F9FC"/>
              <stop offset="56%" stop-color="#FFFFFF"/>
              <stop offset="82%" stop-color="${filmBase}"/>
              <stop offset="100%" stop-color="#C5CED8"/>
            </linearGradient>
          </defs>
          <rect width="600" height="600" fill="#F6F7F9"/>
          <ellipse cx="300" cy="500" rx="146" ry="26" fill="rgba(17,19,24,0.12)"/>
          <rect x="256" y="76" width="88" height="44" rx="4" fill="#8C6038"/>
          <ellipse cx="300" cy="76" rx="44" ry="12" fill="#9E7147"/>
          <ellipse cx="300" cy="76" rx="30" ry="7.5" fill="#3B2410"/>
          <rect x="165" y="108" width="270" height="390" rx="18" fill="url(#rollCyl)" stroke="#C2CBD6" stroke-width="2"/>
          <ellipse cx="300" cy="108" rx="135" ry="26" fill="${filmBase}" stroke="#C2CBD6" stroke-width="2"/>
          <ellipse cx="300" cy="108" rx="92" ry="17" fill="none" stroke="#94A3B8" stroke-opacity="0.35" stroke-width="1.5"/>
          <ellipse cx="300" cy="108" rx="44" ry="11" fill="#8C6038"/>
          <ellipse cx="300" cy="108" rx="30" ry="7" fill="#3B2410"/>
          <rect x="240" y="136" width="38" height="340" rx="12" fill="#FFFFFF" fill-opacity="0.45"/>
        </svg>`);
      }

      return encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 600">
        <defs>
          <linearGradient id="filmGloss" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#CFD6DF"/>
            <stop offset="26%" stop-color="#F5F8FB"/>
            <stop offset="52%" stop-color="#FFFFFF"/>
            <stop offset="78%" stop-color="${filmBase}"/>
            <stop offset="100%" stop-color="#C4CDD8"/>
          </linearGradient>
        </defs>
        <rect width="780" height="600" fill="#F6F7F9"/>
        <ellipse cx="390" cy="492" rx="305" ry="38" fill="rgba(17,19,24,0.09)"/>
        <!-- Back Tall Roll -->
        <rect x="362" y="102" width="160" height="342" rx="12" fill="url(#filmGloss)" stroke="#BFC8D3" stroke-width="1.8"/>
        <ellipse cx="442" cy="102" rx="80" ry="16" fill="${filmBase}" stroke="#BFC8D3" stroke-width="1.5"/>
        <ellipse cx="442" cy="96" rx="28" ry="8" fill="#8C6038"/>
        <ellipse cx="442" cy="96" rx="18" ry="5" fill="#3D2612"/>
        <!-- Front Right Tall Roll -->
        <rect x="492" y="182" width="174" height="312" rx="12" fill="url(#filmGloss)" stroke="#BFC8D3" stroke-width="1.8"/>
        <ellipse cx="579" cy="182" rx="87" ry="18" fill="${filmBase}" stroke="#BFC8D3" stroke-width="1.5"/>
        <ellipse cx="579" cy="176" rx="30" ry="8.5" fill="#8C6038"/>
        <ellipse cx="579" cy="176" rx="19" ry="5.5" fill="#3D2612"/>
        <!-- Mid Left Roll -->
        <rect x="148" y="218" width="166" height="220" rx="12" fill="url(#filmGloss)" stroke="#BFC8D3" stroke-width="1.8"/>
        <ellipse cx="231" cy="218" rx="83" ry="17" fill="${filmBase}" stroke="#BFC8D3" stroke-width="1.5"/>
        <ellipse cx="231" cy="212" rx="28" ry="8" fill="#8C6038"/>
        <ellipse cx="231" cy="212" rx="18" ry="5" fill="#3D2612"/>
        <!-- Front Center Short Roll -->
        <rect x="278" y="308" width="184" height="176" rx="12" fill="url(#filmGloss)" stroke="#BFC8D3" stroke-width="1.8"/>
        <ellipse cx="370" cy="308" rx="92" ry="18" fill="${filmBase}" stroke="#BFC8D3" stroke-width="1.5"/>
        <ellipse cx="370" cy="302" rx="31" ry="8.5" fill="#8C6038"/>
        <ellipse cx="370" cy="302" rx="20" ry="5.5" fill="#3D2612"/>
        <!-- Horizontal Front Left Roll -->
        <g transform="rotate(14 198 426)">
          <rect x="86" y="346" width="212" height="156" rx="16" fill="url(#filmGloss)" stroke="#BFC8D3" stroke-width="1.8"/>
          <ellipse cx="298" cy="424" rx="46" ry="78" fill="${filmBase}" stroke="#BFC8D3" stroke-width="1.8"/>
          <ellipse cx="298" cy="424" rx="32" ry="56" fill="none" stroke="#94A3B8" stroke-opacity="0.38" stroke-width="1.5"/>
          <ellipse cx="304" cy="424" rx="18" ry="30" fill="#8C6038"/>
          <ellipse cx="306" cy="424" rx="12" ry="20" fill="#3D2612"/>
        </g>
      </svg>`);
    };

    return {
      front: makeFilmRollTile('cluster'),
      back: makeFilmRollTile('cluster'),
      left: makeFilmRollTile('standing'),
      right: makeFilmRollTile('standing'),
      top: makeFilmRollTile('corering'),
      bottom: makeFilmRollTile('corering'),
    };
  }

  // ── 5B. CYLINDER CANNISTERS & WRAP LABEL BOTTLES ────────────────────────
  if (archetype === 'cannister' || archetype === 'label-bottle') {
    const cylHorizontal = artworkOrientation === 'horizontal';
    const cylInner = cylHorizontal
      ? `${renderMotifArt(seed.motif, accent, ink, f.vw * 0.24, f.vh * 0.48, Math.min((f.vw * 0.28) / 210, (f.vh * 0.52) / 200) * 0.95)}
         <text x="${(f.vw * 0.42).toFixed(1)}" y="${(f.vh * 0.46).toFixed(1)}" text-anchor="start" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, f.unit * 0.11, f.vw * 0.52, 0.62)}" font-weight="900" fill="${ink}">${brand}</text>
         <text x="${(f.vw * 0.42).toFixed(1)}" y="${(f.vh * 0.59).toFixed(1)}" text-anchor="start" font-family="monospace" font-size="${fitFontSize(sub, f.unit * 0.052, f.vw * 0.52)}" font-weight="bold" fill="${accent}">${sub}</text>`
      : `${renderMotifArt(seed.motif, accent, ink, f.vw / 2, f.vh * 0.34, Math.min(f.vw / 420, f.vh / 440) * 0.95)}
         <text x="${f.vw / 2}" y="${(f.vh * 0.62).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, f.unit * 0.11, f.vw * 0.86, 0.62)}" font-weight="900" fill="${ink}">${brand}</text>
         <text x="${f.vw / 2}" y="${(f.vh * 0.72).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(sub, f.unit * 0.055, f.vw * 0.86)}" font-weight="bold" fill="${accent}">${sub}</text>`;
    const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
      <rect width="${f.vw}" height="${f.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${f.vw}" height="${Math.round(f.vh * 0.10)}" fill="${accent}"/>
      ${cylInner}
      <rect x="0" y="${Math.round(f.vh * 0.86)}" width="${f.vw}" height="${Math.round(f.vh * 0.14)}" fill="${ink}"/>
      <text x="${f.vw / 2}" y="${(f.vh * 0.945).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(badge, f.unit * 0.048, f.vw * 0.86)}" font-weight="bold" fill="${bg}">${badge}</text>
    </svg>`);

    const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.vw} ${b.vh}">
      <rect width="${b.vw}" height="${b.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${b.vw}" height="${Math.round(b.vh * 0.10)}" fill="${accent}"/>
      <text x="${b.vw / 2}" y="${(b.vh * 0.068).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('INGREDIENTS & DIRECTIONS', b.unit * 0.055, b.vw * 0.86)}" font-weight="bold" fill="#FFFFFF">INGREDIENTS &amp; DIRECTIONS</text>
      ${renderMotifArt(seed.motif, accent, ink, b.vw / 2, b.vh * 0.20, Math.min(b.vw / 440, b.vh / 640) * 0.48)}
      <text x="${Math.round(b.vw * 0.08)}" y="${(b.vh * 0.34).toFixed(1)}" font-family="monospace" font-size="${fitFontSize(brand, b.unit * 0.045, b.vw * 0.84)}" font-weight="bold" fill="${ink}">${brand}</text>
      <text x="${Math.round(b.vw * 0.08)}" y="${(b.vh * 0.405).toFixed(1)}" font-family="monospace" font-size="${fitFontSize('STORE COOL & DRY PLACE', b.unit * 0.038, b.vw * 0.84)}" fill="${muted}">• ${sub}</text>
      <text x="${Math.round(b.vw * 0.08)}" y="${(b.vh * 0.465).toFixed(1)}" font-family="monospace" font-size="${fitFontSize('SEAL TIGHTLY AFTER USE', b.unit * 0.038, b.vw * 0.84)}" fill="${muted}">• SEAL TIGHTLY AFTER USE</text>
      <text x="${Math.round(b.vw * 0.08)}" y="${(b.vh * 0.525).toFixed(1)}" font-family="monospace" font-size="${fitFontSize('MFG BY EXCEL PACKS', b.unit * 0.038, b.vw * 0.84)}" fill="${muted}">• EXCEL PRINT &amp; PACKS</text>
      ${renderSvgBarcode(b.vw * 0.10, b.vh * 0.59, b.vw * 0.80, b.vh * 0.20, '8 904123 550419')}
      <rect x="0" y="${Math.round(b.vh * 0.88)}" width="${b.vw}" height="${Math.round(b.vh * 0.12)}" fill="${ink}"/>
      <text x="${b.vw / 2}" y="${(b.vh * 0.955).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('RECYCLABLE · BATCH 09', b.unit * 0.042, b.vw * 0.86)}" font-weight="bold" fill="${bg}">RECYCLABLE · BATCH 09</text>
    </svg>`);

    const sideWrap = (panel: { vw: number; vh: number; unit: number }, heading: string, detail: string) =>
      encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${panel.vw} ${panel.vh}">
        <rect width="${panel.vw}" height="${panel.vh}" fill="${bg}"/>
        <rect x="0" y="0" width="${panel.vw}" height="${Math.round(panel.vh * 0.10)}" fill="${accent}"/>
        <rect x="0" y="${Math.round(panel.vh * 0.88)}" width="${panel.vw}" height="${Math.round(panel.vh * 0.12)}" fill="${accent}"/>
        ${renderMotifArt(seed.motif, accent, ink, panel.vw / 2, panel.vh * 0.24, Math.min(panel.vw / 420, panel.vh / 580) * 0.54)}
        <text x="${panel.vw / 2}" y="${(panel.vh * 0.42).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(heading, panel.unit * 0.072, panel.vw * 0.86)}" font-weight="900" fill="${accent}">${esc(heading)}</text>
        <text x="${panel.vw / 2}" y="${(panel.vh * 0.54).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, panel.unit * 0.084, panel.vw * 0.86)}" font-weight="900" fill="${ink}">${brand}</text>
        <text x="${panel.vw / 2}" y="${(panel.vh * 0.64).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(detail, panel.unit * 0.044, panel.vw * 0.86)}" fill="${muted}">${esc(detail)}</text>
        <text x="${panel.vw / 2}" y="${(panel.vh * 0.955).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(badge, panel.unit * 0.042, panel.vw * 0.86)}" font-weight="bold" fill="#FFFFFF">${badge}</text>
      </svg>`);

    const lidFace = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
      <rect width="600" height="600" fill="${bg}"/>
      <circle cx="300" cy="300" r="245" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="10"/>
      ${renderMotifArt(seed.motif, accent, ink, 300, 205, 0.48)}
      <text x="300" y="320" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, 42, 400)}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="300" y="362" text-anchor="middle" font-family="monospace" font-size="19" font-weight="bold" fill="${accent}">${sub}</text>
    </svg>`);

    const baseSeal = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
      <rect width="600" height="600" fill="${bg}"/>
      <circle cx="300" cy="300" r="230" fill="none" stroke="${ink}" stroke-width="6"/>
      ${renderMotifArt(seed.motif, accent, ink, 300, 195, 0.42)}
      <text x="300" y="295" text-anchor="middle" font-family="monospace" font-size="22" font-weight="bold" fill="${ink}">LOT EP-2026-09</text>
      <text x="300" y="335" text-anchor="middle" font-family="monospace" font-size="18" fill="${muted}">MFG 12/2026 · EXCEL</text>
      <text x="300" y="375" text-anchor="middle" font-family="monospace" font-size="18" font-weight="bold" fill="${accent}">PAP 21 · RECYCLABLE</text>
    </svg>`);

    return {
      front,
      back,
      left: sideWrap(l, 'CRAFT & ORIGIN', 'PREMIUM GRADE PRINT'),
      right: sideWrap(r, 'KEY BENEFITS', badge),
      top: lidFace,
      bottom: baseSeal,
    };
  }

  // ── 6A. CIRCULAR DIE-CUT CEILING DANGLER (Everything centered safely inside circle) ──
  if (archetype === 'dangler-drop') {
    const danglerHorizontal = artworkOrientation === 'horizontal';
    const danglerBody = danglerHorizontal
      ? `${renderMotifArt(seed.motif, accent, ink, 175, 290, 0.60)}
         <text x="255" y="276" text-anchor="start" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, 40, 275, 0.63)}" font-weight="900" fill="${ink}">${brand}</text>
         <text x="255" y="324" text-anchor="start" font-family="monospace" font-size="${fitFontSize(sub, 19, 275)}" font-weight="bold" fill="${accent}">${sub}</text>`
      : `${renderMotifArt(seed.motif, accent, ink, 300, 198, 0.72)}
         <text x="300" y="340" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, 44, 395, 0.63)}" font-weight="900" fill="${ink}">${brand}</text>
         <text x="300" y="390" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(sub, 20, 355)}" font-weight="bold" fill="${accent}">${sub}</text>`;
    const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
      <rect width="600" height="600" fill="${bg}"/>
      <circle cx="300" cy="300" r="282" fill="none" stroke="${accent}" stroke-width="14"/>
      <circle cx="300" cy="300" r="260" fill="none" stroke="${accent}" stroke-opacity="0.34" stroke-width="3"/>
      ${danglerBody}
      <rect x="135" y="426" width="330" height="48" rx="24" fill="${ink}"/>
      <text x="300" y="456" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(badge, 18, 290)}" font-weight="bold" fill="${bg}">${badge}</text>
    </svg>`);

    const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
      <rect width="600" height="600" fill="${bg}"/>
      <circle cx="300" cy="300" r="282" fill="none" stroke="${accent}" stroke-width="14"/>
      <circle cx="300" cy="300" r="260" fill="none" stroke="${accent}" stroke-opacity="0.30" stroke-width="3"/>
      <rect x="170" y="96" width="260" height="38" rx="19" fill="${accent}"/>
      <text x="300" y="121" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, 19, 220)}" font-weight="900" fill="#FFFFFF">${brand}</text>
      ${renderMotifArt(seed.motif, accent, ink, 300, 212, 0.54)}
      <text x="300" y="302" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, 34, 385, 0.63)}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="300" y="340" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(sub, 18, 340)}" fill="${muted}">${sub}</text>
      ${renderSvgBarcode(165, 368, 270, 68, 'EXCEL PRINT & PACKS')}
      <rect x="170" y="464" width="260" height="40" rx="20" fill="${ink}"/>
      <text x="300" y="490" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(badge, 16, 224)}" font-weight="bold" fill="${bg}">${badge}</text>
    </svg>`);

    const rimBand = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 120">
      <rect width="600" height="120" fill="${bg}"/>
      <rect x="0" y="30" width="600" height="60" fill="${accent}"/>
    </svg>`);

    return {
      front,
      back,
      left: rimBand,
      right: rimBand,
      top: rimBand,
      bottom: rimBand,
    };
  }

  // ── 6B. BOUTIQUE PAPER CARRY BAG (Real 3D Gussets, Turned-in Cuffs & Handles) ──
  if (archetype === 'carry-bag') {
    const bagHorizontal = artworkOrientation === 'horizontal';
    const bagBody = bagHorizontal
      ? `${renderMotifArt(seed.motif, accent, ink, f.vw * 0.25, f.vh * 0.48, Math.min((f.vw * 0.24) / 210, (f.vh * 0.42) / 200) * 0.9)}
         <text x="${(f.vw * 0.42).toFixed(1)}" y="${(f.vh * 0.46).toFixed(1)}" text-anchor="start" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, f.unit * 0.095, f.vw * 0.48, 0.72)}" font-weight="900" fill="${ink}">${brand}</text>
         <text x="${(f.vw * 0.42).toFixed(1)}" y="${(f.vh * 0.58).toFixed(1)}" text-anchor="start" font-family="monospace" font-size="${fitFontSize(sub, f.unit * 0.044, f.vw * 0.48, 0.66)}" font-weight="bold" fill="${accent}">${sub}</text>`
      : `${renderMotifArt(seed.motif, accent, ink, f.vw / 2, f.vh * 0.43, Math.min(f.vw / 500, f.vh / 520) * 0.86)}
         <text x="${f.vw / 2}" y="${(f.vh * 0.66).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, f.unit * 0.095, f.vw * 0.80, 0.72)}" font-weight="900" fill="${ink}">${brand}</text>
         <text x="${f.vw / 2}" y="${(f.vh * 0.74).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(sub, f.unit * 0.044, f.vw * 0.80, 0.66)}" font-weight="bold" fill="${accent}">${sub}</text>`;
    const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
      <rect width="${f.vw}" height="${f.vh}" fill="${bg}"/>
      <line x1="0" y1="${(f.vh * 0.095).toFixed(1)}" x2="${f.vw}" y2="${(f.vh * 0.095).toFixed(1)}" stroke="${ink}" stroke-opacity="0.14" stroke-width="1.5"/>
      <rect x="${Math.round(f.vw * 0.06)}" y="${Math.round(f.vh * 0.13)}" width="${Math.round(f.vw * 0.88)}" height="${Math.round(f.vh * 0.71)}" fill="none" stroke="${accent}" stroke-opacity="0.28" stroke-width="2.5"/>
      ${bagBody}
      <rect x="0" y="${Math.round(f.vh * 0.90)}" width="${f.vw}" height="${Math.round(f.vh * 0.10)}" fill="${ink}"/>
      <text x="${f.vw / 2}" y="${(f.vh * 0.965).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(badge, f.unit * 0.040, f.vw * 0.86, 0.66)}" font-weight="bold" fill="${bg}">${badge}</text>
    </svg>`);

    const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.vw} ${b.vh}">
      <rect width="${b.vw}" height="${b.vh}" fill="${bg}"/>
      <line x1="0" y1="${(b.vh * 0.095).toFixed(1)}" x2="${b.vw}" y2="${(b.vh * 0.095).toFixed(1)}" stroke="${ink}" stroke-opacity="0.14" stroke-width="1.5"/>
      ${renderMotifArt(seed.motif, accent, ink, b.vw / 2, b.vh * 0.39, Math.min(b.vw / 560, b.vh / 580) * 0.68)}
      <text x="${b.vw / 2}" y="${(b.vh * 0.59).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, b.unit * 0.084, b.vw * 0.80, 0.72)}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="${b.vw / 2}" y="${(b.vh * 0.67).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(sub, b.unit * 0.040, b.vw * 0.80, 0.66)}" font-weight="bold" fill="${muted}">${sub}</text>
      <rect x="${Math.round(b.vw * 0.18)}" y="${Math.round(b.vh * 0.73)}" width="${Math.round(b.vw * 0.64)}" height="${Math.round(b.vh * 0.075)}" fill="none" stroke="${divider}" stroke-width="2"/>
      <text x="${b.vw / 2}" y="${(b.vh * 0.78).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('EXCEL PRINT & PACKS', b.unit * 0.036, b.vw * 0.58, 0.66)}" font-weight="bold" fill="${ink}">EXCEL PRINT &amp; PACKS</text>
      <rect x="0" y="${Math.round(b.vh * 0.90)}" width="${b.vw}" height="${Math.round(b.vh * 0.10)}" fill="${accent}"/>
      <text x="${b.vw / 2}" y="${(b.vh * 0.965).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(badge, b.unit * 0.040, b.vw * 0.86, 0.66)}" font-weight="bold" fill="#FFFFFF">${badge}</text>
    </svg>`);

    const gussetSvg = (panel: { vw: number; vh: number; unit: number }, label: string) =>
      encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${panel.vw} ${panel.vh}">
        <rect width="${panel.vw}" height="${panel.vh}" fill="${bg}"/>
        <rect x="0" y="0" width="${(panel.vw / 2).toFixed(1)}" height="${panel.vh}" fill="#000000" fill-opacity="0.04"/>
        <rect x="0" y="0" width="${panel.vw}" height="${Math.round(panel.vh * 0.09)}" fill="${accent}"/>
        <line x1="${(panel.vw / 2).toFixed(1)}" y1="0" x2="${(panel.vw / 2).toFixed(1)}" y2="${(panel.vh * 0.87).toFixed(1)}" stroke="${ink}" stroke-opacity="0.28" stroke-width="2.5" stroke-dasharray="10 6"/>
        <polyline points="0,${panel.vh} ${(panel.vw / 2).toFixed(1)},${(panel.vh * 0.87).toFixed(1)} ${panel.vw},${panel.vh}" fill="none" stroke="${ink}" stroke-opacity="0.28" stroke-width="2.5"/>
        ${renderMotifArt(seed.motif, accent, ink, panel.vw / 2, panel.vh * 0.255, Math.min(panel.vw / 320, panel.vh / 640) * 0.56)}
        <text x="${panel.vw / 2}" y="${(panel.vh * 0.48).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, panel.unit * 0.105, panel.vw * 0.80, 0.72)}" font-weight="900" fill="${ink}">${brand}</text>
        <text x="${panel.vw / 2}" y="${(panel.vh * 0.59).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(label, panel.unit * 0.054, panel.vw * 0.80, 0.66)}" font-weight="bold" fill="${accent}">${esc(label)}</text>
        <rect x="0" y="${Math.round(panel.vh * 0.92)}" width="${panel.vw}" height="${Math.round(panel.vh * 0.08)}" fill="${ink}"/>
      </svg>`);

    const topCuff = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t.vw} ${t.vh}">
      <rect width="${t.vw}" height="${t.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${t.vw}" height="${Math.round(t.vh * 0.18)}" fill="${accent}"/>
      <rect x="0" y="${Math.round(t.vh * 0.82)}" width="${t.vw}" height="${Math.round(t.vh * 0.18)}" fill="${accent}"/>
      ${renderMotifArt(seed.motif, accent, ink, t.vw * 0.365, t.vh * 0.50, Math.min(t.vw / 1800, t.vh / 215))}
      <text x="${(t.vw * 0.54).toFixed(1)}" y="${(t.vh * 0.52).toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, t.vh * 0.34, t.vw * 0.28, 0.72)}" font-weight="900" fill="${ink}">${brand}</text>
    </svg>`);

    const bagBottomSvg = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${bot.vw} ${bot.vh}">
      <rect width="${bot.vw}" height="${bot.vh}" fill="${bg}"/>
      <rect x="${Math.round(bot.vw * 0.04)}" y="${Math.round(bot.vh * 0.06)}" width="${Math.round(bot.vw * 0.92)}" height="${Math.round(bot.vh * 0.88)}" fill="none" stroke="${ink}" stroke-opacity="0.22" stroke-width="2.5"/>
      <polyline points="0,0 ${(bot.vw * 0.24).toFixed(1)},${(bot.vh * 0.5).toFixed(1)} 0,${bot.vh}" fill="none" stroke="${ink}" stroke-opacity="0.22" stroke-width="2"/>
      <polyline points="${bot.vw},0 ${(bot.vw * 0.76).toFixed(1)},${(bot.vh * 0.5).toFixed(1)} ${bot.vw},${bot.vh}" fill="none" stroke="${ink}" stroke-opacity="0.22" stroke-width="2"/>
      <line x1="${(bot.vw * 0.24).toFixed(1)}" y1="${(bot.vh * 0.5).toFixed(1)}" x2="${(bot.vw * 0.76).toFixed(1)}" y2="${(bot.vh * 0.5).toFixed(1)}" stroke="${ink}" stroke-opacity="0.16" stroke-width="2" stroke-dasharray="8 6"/>
      ${renderMotifArt(seed.motif, accent, ink, bot.vw / 2, bot.vh * 0.27, Math.min(bot.vw / 560, bot.vh / 520) * 0.48)}
      <text x="${bot.vw / 2}" y="${(bot.vh * 0.55).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, bot.unit * 0.095, bot.vw * 0.66)}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="${bot.vw / 2}" y="${(bot.vh * 0.74).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('REINFORCED BASE CARD', bot.vh * 0.105, bot.vw * 0.66)}" font-weight="bold" fill="${accent}">REINFORCED BASE CARD</text>
    </svg>`);

    return {
      front,
      back,
      left: gussetSvg(l, 'SIDE GUSSET'),
      right: gussetSvg(r, badge),
      top: topCuff,
      bottom: bagBottomSvg,
    };
  }

  // ── 6B-PEN. PROMOTIONAL CLICK PEN (Horizontal High-Contrast Barrel & Grip Artwork) ─
  if (archetype === 'promo-pen') {
    const vw = 900;
    const vh = 210;
    const trimW = 32;
    const motifScale = 0.64;
    const emblemX = 110;
    const textLeftX = 186;
    const maxTextW = vw - textLeftX - 96;
    const penBrandFs = fitFontSize(brand, 68, maxTextW, 0.72);
    const penSubFs = fitFontSize(sub, 26, maxTextW, 0.65);

    const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}">
      <rect width="${vw}" height="${vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${trimW}" height="${vh}" fill="${accent}"/>
      <rect x="${vw - trimW}" y="0" width="${trimW}" height="${vh}" fill="${accent}"/>
      <rect x="${trimW + 10}" y="0" width="6" height="${vh}" fill="${accent}" fill-opacity="0.78"/>
      <rect x="${vw - trimW - 16}" y="0" width="6" height="${vh}" fill="${accent}" fill-opacity="0.78"/>
      <line x1="${trimW + 24}" y1="16" x2="${vw - trimW - 24}" y2="16" stroke="${divider}" stroke-width="2"/>
      <line x1="${trimW + 24}" y1="${vh - 16}" x2="${vw - trimW - 24}" y2="${vh - 16}" stroke="${divider}" stroke-width="2"/>
      ${renderMotifArt(seed.motif, accent, ink, emblemX, vh * 0.5, motifScale)}
      <text x="${textLeftX}" y="${Math.round(vh * 0.49)}" text-anchor="start" font-family="Arial, sans-serif" font-size="${penBrandFs}" font-weight="900" letter-spacing="1.6" fill="${ink}">${brand}</text>
      <text x="${textLeftX}" y="${Math.round(vh * 0.78)}" text-anchor="start" font-family="monospace" font-size="${penSubFs}" font-weight="bold" letter-spacing="1.4" fill="${accent}">${sub}</text>
    </svg>`);

    const backHeadline = `${brand} · ${badge}`;
    const backFs = fitFontSize(backHeadline, 40, vw - 250, 0.68);
    const backMetaFs = fitFontSize('CUSTOM IMPRINT · WWW.EXCELPRINTPACKS.COM', 22, vw - 250, 0.62);
    const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}">
      <rect width="${vw}" height="${vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${trimW}" height="${vh}" fill="${accent}"/>
      <rect x="${vw - trimW}" y="0" width="${trimW}" height="${vh}" fill="${accent}"/>
      <rect x="0" y="${vh - 20}" width="${vw}" height="20" fill="${accent}"/>
      ${renderMotifArt(seed.motif, accent, ink, 105, vh * 0.47, 0.54)}
      <text x="176" y="${Math.round(vh * 0.43)}" text-anchor="start" font-family="Arial, sans-serif" font-size="${backFs}" font-weight="900" letter-spacing="1.4" fill="${ink}">${esc(backHeadline)}</text>
      <text x="176" y="${Math.round(vh * 0.71)}" text-anchor="start" font-family="monospace" font-size="${backMetaFs}" font-weight="bold" letter-spacing="1.1" fill="${muted}">CUSTOM IMPRINT · WWW.EXCELPRINTPACKS.COM</text>
    </svg>`);

    const stripW = 900;
    const stripH = 120;
    const makeLowerBand = (labelText: string) => {
      const stripFs = fitFontSize(labelText, 34, stripW - 220, 0.66);
      return encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${stripW} ${stripH}">
        <rect width="${stripW}" height="${stripH}" fill="${bg}"/>
        <rect x="0" y="0" width="28" height="${stripH}" fill="${accent}"/>
        <rect x="${stripW - 28}" y="0" width="28" height="${stripH}" fill="${accent}"/>
        ${renderMotifArt(seed.motif, accent, ink, 92, stripH * 0.50, 0.38)}
        <text x="152" y="${Math.round(stripH * 0.54)}" text-anchor="start" dominant-baseline="central" font-family="Arial, sans-serif" font-size="${stripFs}" font-weight="900" letter-spacing="1.4" fill="${ink}">${esc(labelText)}</text>
      </svg>`);
    };

    // Top barrel segment sits underneath spring-steel clip across x ∈ [0..0.60*W]; shift motif + top text cleanly into uncovered right barrel [0.63..0.95*W]
    const topBrandFs = fitFontSize(brand, 28, stripW * 0.22, 0.65);
    const topClipBand = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${stripW} ${stripH}">
      <rect width="${stripW}" height="${stripH}" fill="${bg}"/>
      <rect x="0" y="0" width="28" height="${stripH}" fill="${accent}"/>
      <rect x="${stripW - 28}" y="0" width="28" height="${stripH}" fill="${accent}"/>
      <line x1="40" y1="${Math.round(stripH * 0.5)}" x2="${Math.round(stripW * 0.59)}" y2="${Math.round(stripH * 0.5)}" stroke="${accent}" stroke-width="5" stroke-opacity="0.5"/>
      ${renderMotifArt(seed.motif, accent, ink, Math.round(stripW * 0.665), stripH * 0.50, 0.34)}
      <text x="${Math.round(stripW * 0.71)}" y="${Math.round(stripH * 0.52)}" text-anchor="start" dominant-baseline="central" font-family="Arial, sans-serif" font-size="${topBrandFs}" font-weight="900" letter-spacing="1.0" fill="${ink}">${brand}</text>
    </svg>`);

    // 3D tactile rubber rings sit near nib (right u ∈ [0.68..0.95] on gripFront); center emblem + brand on smooth left grip [0.08..0.60]
    const gripW = 600;
    const gripH = 520;
    const isDarkBg = ink === '#FAF8F4';
    const gripBase = isDarkBg ? '#13161D' : '#232834';
    const gripStripe = 'rgba(255,255,255,0.12)';
    const gripLines = Array.from({ length: 3 }, (_, i) => {
      const gx = 415 + i * 52;
      return `<rect x="${gx}" y="0" width="12" height="${gripH}" fill="${gripStripe}"/>`;
    }).join('');
    const gripBrandFs = fitFontSize(brand, 34, 290, 0.66);
    const right = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${gripW} ${gripH}">
      <rect width="${gripW}" height="${gripH}" fill="${gripBase}"/>
      ${gripLines}
      <rect x="0" y="0" width="26" height="${gripH}" fill="${accent}"/>
      <rect x="${gripW - 26}" y="0" width="26" height="${gripH}" fill="${accent}"/>
      ${renderMotifArt(seed.motif, accent, '#FAF8F4', 208, Math.round(gripH * 0.36), 0.72)}
      <text x="208" y="${Math.round(gripH * 0.66)}" text-anchor="middle" dominant-baseline="central" font-family="monospace" font-size="${gripBrandFs}" font-weight="bold" letter-spacing="1.6" fill="#FAF8F4">${brand}</text>
    </svg>`);

    const sw = 720;
    const sh = 180;
    const standBrandFs = fitFontSize(brand, 40, sw - 220, 0.60);
    const standSubFs = fitFontSize(`${sub} · ${badge}`, 19, sw - 220, 0.58);
    const bottom = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${sw} ${sh}">
      <rect width="${sw}" height="${sh}" fill="#171A22"/>
      <rect x="14" y="14" width="${sw - 28}" height="${sh - 28}" fill="none" stroke="${accent}" stroke-width="4"/>
      <rect x="0" y="0" width="${sw}" height="10" fill="${accent}"/>
      ${renderMotifArt(seed.motif, accent, '#FAF8F4', 100, sh * 0.50, 0.54)}
      <text x="172" y="84" text-anchor="start" font-family="Arial, sans-serif" font-size="${standBrandFs}" font-weight="900" letter-spacing="2.4" fill="#FAF8F4">${brand}</text>
      <text x="172" y="130" text-anchor="start" font-family="monospace" font-size="${standSubFs}" font-weight="bold" letter-spacing="1.4" fill="${accent}">${esc(sub)} · ${badge}</text>
    </svg>`);

    return {
      front,
      back,
      left: makeLowerBand(`${brand}  ·  ${badge}`),
      right,
      top: topClipBand,
      bottom,
    };
  }

  // ── 6C. FOLDED TRI-FOLD BROCHURE / LEAFLET (3 Full-Height Proportional Wings) ──
  if (archetype === 'folded-leaflet') {
    const leafletHorizontal = artworkOrientation === 'horizontal';
    const frontBrandHoriz = renderFittedSvgText({
      text: seed.brand,
      x: f.vw * 0.41,
      y: f.vh * 0.45,
      maxWidth: f.vw * 0.49,
      maxFontSize: f.unit * 0.102,
      anchor: 'start',
      fontFamily: 'Arial, sans-serif',
      fontWeight: 900,
      fill: ink,
      widthRatio: 0.76,
      maxLines: 2,
    });
    const frontSubHoriz = renderFittedSvgText({
      text: seed.subtitle,
      x: f.vw * 0.41,
      y: frontBrandHoriz.linesCount === 2 ? f.vh * 0.61 : f.vh * 0.58,
      maxWidth: f.vw * 0.49,
      maxFontSize: f.unit * 0.048,
      anchor: 'start',
      fontFamily: 'monospace',
      fontWeight: 'bold',
      fill: accent,
      widthRatio: 0.68,
      maxLines: 2,
    });
    const frontBrandVert = renderFittedSvgText({
      text: seed.brand,
      x: f.vw / 2,
      y: f.vh * 0.64,
      maxWidth: f.vw * 0.78,
      maxFontSize: f.unit * 0.112,
      anchor: 'middle',
      fontFamily: 'Arial, sans-serif',
      fontWeight: 900,
      fill: ink,
      widthRatio: 0.76,
      maxLines: 2,
    });
    const frontSubVert = renderFittedSvgText({
      text: seed.subtitle,
      x: f.vw / 2,
      y: frontBrandVert.linesCount === 2 ? f.vh * 0.78 : f.vh * 0.75,
      maxWidth: f.vw * 0.78,
      maxFontSize: f.unit * 0.050,
      anchor: 'middle',
      fontFamily: 'monospace',
      fontWeight: 'bold',
      fill: accent,
      widthRatio: 0.68,
      maxLines: 2,
    });

    const leafletInner = leafletHorizontal
      ? `${renderMotifArt(seed.motif, accent, ink, f.vw * 0.23, f.vh * 0.49, Math.min((f.vw * 0.25) / 210, (f.vh * 0.48) / 200) * 0.88)}
         ${frontBrandHoriz.svg}
         ${frontSubHoriz.svg}`
      : `${renderMotifArt(seed.motif, accent, ink, f.vw / 2, f.vh * 0.35, Math.min(f.vw / 420, f.vh / 480) * 0.94)}
         ${frontBrandVert.svg}
         ${frontSubVert.svg}`;
    const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
      <rect width="${f.vw}" height="${f.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${f.vw}" height="${Math.round(f.vh * 0.09)}" fill="${accent}"/>
      <rect x="0" y="${Math.round(f.vh * 0.89)}" width="${f.vw}" height="${Math.round(f.vh * 0.11)}" fill="${ink}"/>
      ${leafletInner}
      <text x="${f.vw / 2}" y="${(f.vh * 0.96).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(badge, f.unit * 0.046, f.vw * 0.80, 0.68)}" font-weight="bold" fill="${bg}">${badge}</text>
    </svg>`);

    const backBrand = renderFittedSvgText({
      text: seed.brand,
      x: b.vw / 2,
      y: b.vh * 0.355,
      maxWidth: b.vw * 0.78,
      maxFontSize: b.unit * 0.088,
      anchor: 'middle',
      fontFamily: 'Arial, sans-serif',
      fontWeight: 900,
      fill: ink,
      widthRatio: 0.76,
      maxLines: 2,
    });
    const backSub = renderFittedSvgText({
      text: seed.subtitle,
      x: b.vw / 2,
      y: backBrand.linesCount === 2 ? b.vh * 0.448 : b.vh * 0.425,
      maxWidth: b.vw * 0.78,
      maxFontSize: b.unit * 0.046,
      anchor: 'middle',
      fontFamily: 'monospace',
      fontWeight: 'bold',
      fill: accent,
      widthRatio: 0.68,
      maxLines: 1,
    });
    const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.vw} ${b.vh}">
      <rect width="${b.vw}" height="${b.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${b.vw}" height="${Math.round(b.vh * 0.09)}" fill="${accent}"/>
      <text x="${b.vw / 2}" y="${(b.vh * 0.06).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize('CONTACT & SPECS', b.unit * 0.064, b.vw * 0.80, 0.74)}" font-weight="900" fill="#FFFFFF">CONTACT &amp; SPECS</text>
      ${renderMotifArt(seed.motif, accent, ink, b.vw / 2, b.vh * 0.205, Math.min(b.vw / 480, b.vh / 580) * 0.56)}
      ${backBrand.svg}
      ${backSub.svg}
      <line x1="${Math.round(b.vw * 0.11)}" y1="${(b.vh * 0.488).toFixed(1)}" x2="${Math.round(b.vw * 0.89)}" y2="${(b.vh * 0.488).toFixed(1)}" stroke="${divider}" stroke-width="2"/>
      <text x="${Math.round(b.vw * 0.11)}" y="${(b.vh * 0.55).toFixed(1)}" font-family="monospace" font-size="${fitFontSize('• OFFSET 4-COLOUR PRINT', b.unit * 0.042, b.vw * 0.78, 0.68)}" fill="${muted}">• OFFSET 4-COLOUR PRINT</text>
      <text x="${Math.round(b.vw * 0.11)}" y="${(b.vh * 0.608).toFixed(1)}" font-family="monospace" font-size="${fitFontSize('• PRECISION CREASE FOLD', b.unit * 0.042, b.vw * 0.78, 0.68)}" fill="${muted}">• PRECISION CREASE FOLD</text>
      <text x="${Math.round(b.vw * 0.11)}" y="${(b.vh * 0.666).toFixed(1)}" font-family="monospace" font-size="${fitFontSize('• EXCEL PRINT & PACKS', b.unit * 0.042, b.vw * 0.78, 0.68)}" fill="${muted}">• EXCEL PRINT &amp; PACKS</text>
      ${renderSvgBarcode(b.vw * 0.12, b.vh * 0.705, b.vw * 0.76, b.vh * 0.145, 'WWW.EXCELPRINTPACKS.COM')}
      <rect x="0" y="${Math.round(b.vh * 0.89)}" width="${b.vw}" height="${Math.round(b.vh * 0.11)}" fill="${ink}"/>
      <text x="${b.vw / 2}" y="${(b.vh * 0.96).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(badge, b.unit * 0.046, b.vw * 0.80, 0.68)}" font-weight="bold" fill="${bg}">${badge}</text>
    </svg>`);

    const makeWingPanel = (
      panel: { vw: number; vh: number; unit: number },
      kicker: string,
      headline: string,
      lines: string[],
    ) => {
      const wingHead = renderFittedSvgText({
        text: headline,
        x: Math.round(panel.vw * 0.11),
        y: panel.vh * 0.20,
        maxWidth: panel.vw * 0.78,
        maxFontSize: panel.unit * 0.090,
        anchor: 'start',
        fontFamily: 'Arial, sans-serif',
        fontWeight: 900,
        fill: ink,
        widthRatio: 0.76,
        maxLines: 2,
      });
      const ruleY = wingHead.linesCount === 2 ? panel.vh * 0.285 : panel.vh * 0.255;
      const lineBaseY = wingHead.linesCount === 2 ? panel.vh * 0.37 : panel.vh * 0.35;
      const lineStep = panel.vh * 0.068;
      return encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${panel.vw} ${panel.vh}">
        <rect width="${panel.vw}" height="${panel.vh}" fill="${bg}"/>
        <rect x="0" y="0" width="${panel.vw}" height="${Math.round(panel.vh * 0.09)}" fill="${accent}"/>
        <text x="${panel.vw / 2}" y="${(panel.vh * 0.06).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(kicker, panel.unit * 0.056, panel.vw * 0.80, 0.68)}" font-weight="bold" fill="#FFFFFF">${esc(kicker)}</text>
        ${wingHead.svg}
        <line x1="${Math.round(panel.vw * 0.11)}" y1="${ruleY.toFixed(1)}" x2="${Math.round(panel.vw * 0.89)}" y2="${ruleY.toFixed(1)}" stroke="${accent}" stroke-width="3"/>
        <text x="${Math.round(panel.vw * 0.11)}" y="${lineBaseY.toFixed(1)}" font-family="monospace" font-size="${fitFontSize(lines[0], panel.unit * 0.044, panel.vw * 0.78, 0.68)}" fill="${muted}">${esc(lines[0])}</text>
        <text x="${Math.round(panel.vw * 0.11)}" y="${(lineBaseY + lineStep).toFixed(1)}" font-family="monospace" font-size="${fitFontSize(lines[1], panel.unit * 0.044, panel.vw * 0.78, 0.68)}" fill="${muted}">${esc(lines[1])}</text>
        <text x="${Math.round(panel.vw * 0.11)}" y="${(lineBaseY + lineStep * 2).toFixed(1)}" font-family="monospace" font-size="${fitFontSize(lines[2], panel.unit * 0.044, panel.vw * 0.78, 0.68)}" fill="${muted}">${esc(lines[2])}</text>
        ${renderMotifArt(seed.motif, accent, ink, panel.vw / 2, panel.vh * 0.70, Math.min(panel.vw / 500, panel.vh / 580) * 0.70)}
        <rect x="0" y="${Math.round(panel.vh * 0.89)}" width="${panel.vw}" height="${Math.round(panel.vh * 0.11)}" fill="${ink}"/>
        <text x="${panel.vw / 2}" y="${(panel.vh * 0.96).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(badge, panel.unit * 0.044, panel.vw * 0.80, 0.68)}" font-weight="bold" fill="${bg}">${badge}</text>
      </svg>`);
    };

    const thinFoldRim = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t.vw} ${t.vh}">
      <rect width="${t.vw}" height="${t.vh}" fill="${accent}"/>
    </svg>`);

    return {
      front,
      back,
      left: makeWingPanel(l, '01 · HIGHLIGHTS', seed.brand, [`• ${seed.subtitle}`, '• CRISP COLOR GAMUT', '• SHARP SCORE FOLD']),
      right: makeWingPanel(r, '02 · DETAILS', seed.subtitle, ['• HIGH-GLOSS COATED', '• READY TO DISTRIBUTE', `• ${seed.badge}`]),
      top: thinFoldRim,
      bottom: thinFoldRim,
    };
  }

  // ── 6C-B. CURVED TRIANGULAR BUNTING GARLAND (Artwork fitted cleanly inside triangle pennant) ─
  if (archetype === 'bunting-banner') {
    const triHorizontal = artworkOrientation === 'horizontal';
    const triBrand = renderFittedSvgText({
      text: seed.brand,
      x: triHorizontal ? f.vw * 0.42 : f.vw / 2,
      y: triHorizontal ? f.vh * 0.28 : f.vh * 0.43,
      maxWidth: triHorizontal ? f.vw * 0.31 : f.vw * 0.45,
      maxFontSize: f.unit * (triHorizontal ? 0.070 : 0.090),
      minFontSize: 12,
      anchor: triHorizontal ? 'start' : 'middle',
      fontFamily: 'Arial, sans-serif',
      fontWeight: 900,
      fill: ink,
      widthRatio: 0.74,
      maxLines: 2,
    });
    const triSub = renderFittedSvgText({
      text: seed.subtitle,
      x: f.vw / 2,
      y: triHorizontal ? f.vh * 0.49 : f.vh * 0.56,
      maxWidth: triHorizontal ? f.vw * 0.36 : f.vw * 0.32,
      maxFontSize: f.unit * 0.042,
      minFontSize: 10,
      anchor: 'middle',
      fontFamily: 'monospace',
      fontWeight: 'bold',
      fill: accent,
      widthRatio: 0.68,
      maxLines: 2,
    });

    const frontTriBody = triHorizontal
      ? `${renderMotifArt(seed.motif, accent, ink, f.vw * 0.32, f.vh * 0.29, Math.min(f.vw / 640, f.vh / 640) * 0.48)}
         ${triBrand.svg}
         ${triSub.svg}`
      : `${renderMotifArt(seed.motif, accent, ink, f.vw / 2, f.vh * 0.22, Math.min(f.vw / 560, f.vh / 580) * 0.72)}
         ${triBrand.svg}
         ${triSub.svg}`;

    const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
      <rect width="${f.vw}" height="${f.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${f.vw}" height="${Math.round(f.vh * 0.085)}" fill="${accent}"/>
      <line x1="0" y1="${(f.vh * 0.068).toFixed(1)}" x2="${f.vw}" y2="${(f.vh * 0.068).toFixed(1)}" stroke="#FFFFFF" stroke-opacity="0.48" stroke-width="2" stroke-dasharray="7 5"/>
      <polygon points="${(f.vw * 0.065).toFixed(1)},${(f.vh * 0.098).toFixed(1)} ${(f.vw * 0.935).toFixed(1)},${(f.vh * 0.098).toFixed(1)} ${(f.vw * 0.5).toFixed(1)},${(f.vh * 0.905).toFixed(1)}" fill="none" stroke="${accent}" stroke-opacity="0.38" stroke-width="2.5"/>
      ${frontTriBody}
      <polygon points="${(f.vw * 0.5).toFixed(1)},${(f.vh * 0.695).toFixed(1)} ${(f.vw * 0.525).toFixed(1)},${(f.vh * 0.725).toFixed(1)} ${(f.vw * 0.5).toFixed(1)},${(f.vh * 0.755).toFixed(1)} ${(f.vw * 0.475).toFixed(1)},${(f.vh * 0.725).toFixed(1)}" fill="${accent}" fill-opacity="0.85"/>
      <polyline points="0,0 ${(f.vw / 2).toFixed(1)},${f.vh} ${f.vw},0" fill="none" stroke="${ink}" stroke-opacity="0.16" stroke-width="2" stroke-dasharray="6 5"/>
    </svg>`);

    const backBrand = renderFittedSvgText({
      text: seed.brand,
      x: b.vw / 2,
      y: b.vh * 0.42,
      maxWidth: b.vw * 0.44,
      maxFontSize: b.unit * 0.086,
      minFontSize: 12,
      anchor: 'middle',
      fontFamily: 'Arial, sans-serif',
      fontWeight: 900,
      fill: ink,
      widthRatio: 0.74,
      maxLines: 2,
    });
    const backSub = renderFittedSvgText({
      text: seed.subtitle,
      x: b.vw / 2,
      y: b.vh * 0.55,
      maxWidth: b.vw * 0.31,
      maxFontSize: b.unit * 0.041,
      minFontSize: 10,
      anchor: 'middle',
      fontFamily: 'monospace',
      fontWeight: 'bold',
      fill: muted,
      widthRatio: 0.68,
      maxLines: 2,
    });
    const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.vw} ${b.vh}">
      <rect width="${b.vw}" height="${b.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${b.vw}" height="${Math.round(b.vh * 0.085)}" fill="${accent}"/>
      <text x="${b.vw / 2}" y="${(b.vh * 0.056).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('DOUBLE-SIDED BUNTING', b.vh * 0.040, b.vw * 0.78, 0.68)}" font-weight="bold" fill="#FFFFFF">DOUBLE-SIDED BUNTING</text>
      <polygon points="${(b.vw * 0.065).toFixed(1)},${(b.vh * 0.098).toFixed(1)} ${(b.vw * 0.935).toFixed(1)},${(b.vh * 0.098).toFixed(1)} ${(b.vw * 0.5).toFixed(1)},${(b.vh * 0.905).toFixed(1)}" fill="none" stroke="${accent}" stroke-opacity="0.34" stroke-width="2.5"/>
      ${renderMotifArt(seed.motif, accent, ink, b.vw / 2, b.vh * 0.22, Math.min(b.vw / 560, b.vh / 580) * 0.68)}
      ${backBrand.svg}
      ${backSub.svg}
      <text x="${b.vw / 2}" y="${(b.vh * 0.665).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('EXCEL PRINT', b.unit * 0.036, b.vw * 0.23, 0.68)}" font-weight="bold" fill="${accent}">EXCEL PRINT</text>
      <polyline points="0,0 ${(b.vw / 2).toFixed(1)},${b.vh} ${b.vw},0" fill="none" stroke="${ink}" stroke-opacity="0.16" stroke-width="2" stroke-dasharray="6 5"/>
    </svg>`);

    const thinTriEdge = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l.vw} ${l.vh}">
      <rect width="${l.vw}" height="${l.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${l.vw}" height="${Math.round(l.vh * 0.085)}" fill="${accent}"/>
    </svg>`);
    const topStitchBand = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t.vw} ${t.vh}">
      <rect width="${t.vw}" height="${t.vh}" fill="${accent}"/>
    </svg>`);

    return {
      front,
      back,
      left: thinTriEdge,
      right: thinTriEdge,
      top: topStitchBand,
      bottom: topStitchBand,
    };
  }

  // ── 6D. RETAIL DISPLAYS, HANG TAG & STANDEES ────────────────────────────
  if (
    archetype === 'hang-tag' ||
    archetype === 'tent-card' ||
    archetype === 'rollup-standee'
  ) {
    const displayHorizontal = artworkOrientation === 'horizontal';
    const displayBody = displayHorizontal
      ? `${renderMotifArt(seed.motif, accent, ink, f.vw * 0.24, f.vh * 0.49, Math.min((f.vw * 0.26) / 210, (f.vh * 0.48) / 200) * 0.92)}
         <text x="${(f.vw * 0.41).toFixed(1)}" y="${(f.vh * 0.46).toFixed(1)}" text-anchor="start" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, f.unit * 0.095, f.vw * 0.52, 0.63)}" font-weight="900" fill="${ink}">${brand}</text>
         <text x="${(f.vw * 0.41).toFixed(1)}" y="${(f.vh * 0.58).toFixed(1)}" text-anchor="start" font-family="monospace" font-size="${fitFontSize(sub, f.unit * 0.046, f.vw * 0.52)}" font-weight="bold" fill="${accent}">${sub}</text>`
      : `${renderMotifArt(seed.motif, accent, ink, f.vw / 2, f.vh * 0.36, Math.min(f.vw / 500, f.vh / 480) * 1.0)}
         <text x="${f.vw / 2}" y="${(f.vh * 0.67).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, f.unit * 0.10, f.vw * 0.86, 0.63)}" font-weight="900" fill="${ink}">${brand}</text>
         <text x="${f.vw / 2}" y="${(f.vh * 0.76).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(sub, f.unit * 0.048, f.vw * 0.86)}" font-weight="bold" fill="${accent}">${sub}</text>`;
    const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
      <rect width="${f.vw}" height="${f.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${f.vw}" height="${Math.round(f.vh * 0.09)}" fill="${accent}"/>
      <rect x="0" y="${Math.round(f.vh * 0.89)}" width="${f.vw}" height="${Math.round(f.vh * 0.11)}" fill="${ink}"/>
      ${displayBody}
      <text x="${f.vw / 2}" y="${(f.vh * 0.96).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(badge, f.unit * 0.044, f.vw * 0.86)}" font-weight="bold" fill="${bg}">${badge}</text>
    </svg>`);

    const isHangTag = archetype === 'hang-tag';
    const backHeadline = isHangTag
      ? 'CARE & AUTHENTICITY'
      : archetype === 'rollup-standee'
        ? 'DISPLAY SPECIFICATION'
        : `${brand} · INFO`;

    // Hang-tag brass eyelet sits at top center (~5..12% from top); push back header cleanly below eyelet so grommet never punches text
    const backHeadBandH = Math.round(
      b.vh * (isHangTag ? 0.05 : archetype === 'rollup-standee' ? 0.135 : 0.11),
    );
    const backTitleBannerY = isHangTag ? Math.round(b.vh * 0.14) : 0;
    const backTitleBannerH = isHangTag ? Math.round(b.vh * 0.085) : backHeadBandH;
    const backTitleTextY =
      archetype === 'rollup-standee'
        ? backTitleBannerY + backTitleBannerH * 0.72
        : backTitleBannerY + backTitleBannerH * 0.64;

    const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.vw} ${b.vh}">
      <rect width="${b.vw}" height="${b.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${b.vw}" height="${backHeadBandH}" fill="${accent}"/>
      ${isHangTag ? `<rect x="0" y="${backTitleBannerY}" width="${b.vw}" height="${backTitleBannerH}" fill="${accent}"/>` : ''}
      <text x="${b.vw / 2}" y="${backTitleTextY.toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(backHeadline, b.unit * 0.056, b.vw * 0.86)}" font-weight="900" fill="#FFFFFF">${esc(backHeadline)}</text>
      ${renderMotifArt(seed.motif, accent, ink, b.vw / 2, b.vh * (isHangTag ? 0.36 : 0.30), Math.min(b.vw / 640, b.vh / 580) * 0.72)}
      <text x="${b.vw / 2}" y="${(b.vh * (isHangTag ? 0.56 : 0.52)).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, b.unit * 0.08, b.vw * 0.84)}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="${b.vw / 2}" y="${(b.vh * (isHangTag ? 0.635 : 0.60)).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(sub, b.unit * 0.045, b.vw * 0.84)}" fill="${muted}">${sub}</text>
      ${renderSvgBarcode(b.vw * 0.16, b.vh * (isHangTag ? 0.70 : 0.69), b.vw * 0.68, b.vh * 0.15, 'EXCEL PRINT & PACKS')}
      <rect x="0" y="${Math.round(b.vh * 0.90)}" width="${b.vw}" height="${Math.round(b.vh * 0.10)}" fill="${ink}"/>
      <text x="${b.vw / 2}" y="${(b.vh * 0.965).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(badge, b.unit * 0.042, b.vw * 0.86)}" font-weight="bold" fill="${bg}">${badge}</text>
    </svg>`);

    if (archetype === 'rollup-standee') {
      const makeEndcap = (panel: { vw: number; vh: number; unit: number }, text: string) =>
        encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${panel.vw} ${panel.vh}">
          <rect width="${panel.vw}" height="${panel.vh}" fill="#1E222B"/>
          <rect x="0" y="0" width="${panel.vw}" height="${Math.round(panel.vh * 0.16)}" fill="${accent}"/>
          ${renderMotifArt(seed.motif, accent, '#FAF8F4', panel.vw * 0.14, panel.vh * 0.50, Math.min(panel.vw / 640, panel.vh / 240))}
          <text x="${(panel.vw * 0.56).toFixed(1)}" y="${(panel.vh * 0.60).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(text, panel.vh * 0.24, panel.vw * 0.70)}" font-weight="bold" fill="#FAF8F4">${esc(text)}</text>
          <rect x="0" y="${Math.round(panel.vh * 0.84)}" width="${panel.vw}" height="${Math.round(panel.vh * 0.16)}" fill="${accent}"/>
        </svg>`);
      const topRail = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t.vw} ${t.vh}">
        <rect width="${t.vw}" height="${t.vh}" fill="${accent}"/>
        ${renderMotifArt(seed.motif, '#FFFFFF', '#FFFFFF', t.vw * 0.08, t.vh * 0.50, Math.min(t.vw / 1800, t.vh / 170))}
        <text x="${(t.vw * 0.54).toFixed(1)}" y="${(t.vh * 0.54).toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, t.vh * 0.46, t.vw * 0.76)}" font-weight="900" fill="#FFFFFF">${brand}</text>
      </svg>`);
      // Banner sheet sits across cassette mid-line (y = 50%); place motif + base deck text cleanly on front deck (y = 72%)
      const baseDeck = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${bot.vw} ${bot.vh}">
        <rect width="${bot.vw}" height="${bot.vh}" fill="#1E222B"/>
        <rect x="0" y="0" width="${bot.vw}" height="${Math.round(bot.vh * 0.14)}" fill="${accent}"/>
        <rect x="0" y="${Math.round(bot.vh * 0.86)}" width="${bot.vw}" height="${Math.round(bot.vh * 0.14)}" fill="${accent}"/>
        ${renderMotifArt(seed.motif, accent, '#FAF8F4', bot.vw * 0.10, bot.vh * 0.69, Math.min(bot.vw / 1600, bot.vh / 320))}
        <text x="${(bot.vw * 0.54).toFixed(1)}" y="${(bot.vh * 0.72).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(`${brand} · ${badge}`, bot.vh * 0.14, bot.vw * 0.76)}" font-weight="bold" fill="#FAF8F4">${brand} · ${badge}</text>
      </svg>`);
      return {
        front,
        back,
        left: makeEndcap(l, brand),
        right: makeEndcap(r, badge),
        top: topRail,
        bottom: baseDeck,
      };
    }

    // Cardstock thin vertical rims (hang-tag, tent-card) -> crisp trim, never squished text
    const thinVTrim = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l.vw} ${l.vh}">
      <rect width="${l.vw}" height="${l.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${l.vw}" height="${Math.round(l.vh * 0.09)}" fill="${accent}"/>
      <rect x="0" y="${Math.round(l.vh * 0.89)}" width="${l.vw}" height="${Math.round(l.vh * 0.11)}" fill="${ink}"/>
    </svg>`);
    const thinHTrim = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t.vw} ${t.vh}">
      <rect width="${t.vw}" height="${t.vh}" fill="${accent}"/>
    </svg>`);

    const bottomDisplay =
      archetype === 'tent-card'
        ? encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${bot.vw} ${bot.vh}">
            <rect width="${bot.vw}" height="${bot.vh}" fill="${bg}"/>
            <rect x="0" y="0" width="${bot.vw}" height="${Math.round(bot.vh * 0.16)}" fill="${accent}"/>
            ${renderMotifArt(seed.motif, accent, ink, bot.vw * 0.13, bot.vh * 0.50, Math.min(bot.vw / 1000, bot.vh / 240))}
            <text x="${(bot.vw * 0.56).toFixed(1)}" y="${(bot.vh * 0.56).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, bot.unit * 0.20, bot.vw * 0.72)}" font-weight="900" fill="${ink}">${brand}</text>
            <rect x="0" y="${Math.round(bot.vh * 0.82)}" width="${bot.vw}" height="${Math.round(bot.vh * 0.18)}" fill="${ink}"/>
            <text x="${bot.vw / 2}" y="${(bot.vh * 0.94).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(badge, bot.vh * 0.10, bot.vw * 0.86)}" font-weight="bold" fill="${bg}">${badge}</text>
          </svg>`)
        : thinHTrim;

    return {
      front,
      back,
      left: thinVTrim,
      right: thinVTrim,
      top: thinHTrim,
      bottom: bottomDisplay,
    };
  }

  // ── 7. BOXES & CARTONS (Monocarton, Rigid Box, Corrugated Boxes) ────────
  const isCorrugated = archetype === 'corrugated-box';
  const isRigid = archetype === 'rigid-box';
  // 1. FRONT — 100% edge-to-edge bleed with flush top & bottom bands (horizontal landscape layout on wide/shallow boxes)
  const fTopH = Math.round(f.vh * (isRigid ? 0.11 : f.isWide ? 0.14 : 0.085));
  const fBotH = Math.round(f.vh * (f.isWide ? 0.16 : 0.11));
  const fLidBottomY = Math.round(f.vh * 0.32);
  const fSafeTop = isRigid ? fLidBottomY : fTopH;
  const fBodyH = Math.max(40, f.vh - fSafeTop - fBotH);
  const fLandscape = artworkOrientation
    ? artworkOrientation === 'horizontal'
    : f.vw / f.vh > 1.75 || (isRigid && f.isWide);
  const fBadgeFs = fitFontSize(badge, fBotH * 0.44, f.vw * 0.88, 0.62);

  let frontInnerSvg = '';
  if (fLandscape) {
    const fMotifScale = Math.min(f.vw * 0.22 / 220, (fBodyH * 0.82) / 170) * 0.95;
    const fMotifCx = f.vw * 0.22;
    const fMotifCy = fSafeTop + fBodyH * 0.50;
    const fTextX = f.vw * 0.37;
    const fTextMaxW = f.vw * 0.56;
    const fBrandFs = fitFontSize(brand, Math.min(f.unit * 0.145, fBodyH * 0.40), fTextMaxW, 0.62);
    const fSubFs = fitFontSize(sub, Math.min(f.unit * 0.072, fBodyH * 0.20), fTextMaxW, 0.60);
    frontInnerSvg = `
      ${renderMotifArt(seed.motif, accent, ink, fMotifCx, fMotifCy, fMotifScale)}
      <text x="${fTextX.toFixed(1)}" y="${(fSafeTop + fBodyH * 0.45).toFixed(1)}" text-anchor="start" font-family="Arial, sans-serif" font-size="${fBrandFs}" font-weight="900" letter-spacing="1.4" fill="${ink}">${brand}</text>
      <text x="${fTextX.toFixed(1)}" y="${(fSafeTop + fBodyH * 0.72).toFixed(1)}" text-anchor="start" font-family="Arial, sans-serif" font-size="${fSubFs}" font-weight="700" letter-spacing="1.1" fill="${accent}">${sub}</text>
    `;
  } else {
    const fMotifScale =
      Math.min(f.vw / 520, (f.vh - fTopH - fBotH) / 480) *
      (isRigid ? 0.82 : f.isWide ? 0.86 : 1.04);
    const fMotifCy = fSafeTop + fBodyH * (f.isWide ? 0.28 : 0.29);
    const fBrandFs = fitFontSize(brand, Math.min(f.unit * 0.095, fBodyH * 0.22), f.vw * 0.86, 0.63);
    const fSubFs = fitFontSize(sub, Math.min(f.unit * 0.045, fBodyH * 0.12), f.vw * 0.88, 0.60);
    const fBrandY = fSafeTop + fBodyH * 0.64;
    const fSubY = Math.min(f.vh - fBotH - 12, fBrandY + Math.max(16, fBrandFs * 0.92));
    frontInnerSvg = `
      ${renderMotifArt(seed.motif, accent, ink, f.vw / 2, fMotifCy, fMotifScale)}
      <text x="${f.vw / 2}" y="${fBrandY.toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fBrandFs}" font-weight="900" letter-spacing="1.5" fill="${ink}">${brand}</text>
      <text x="${f.vw / 2}" y="${fSubY.toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fSubFs}" font-weight="700" letter-spacing="1.2" fill="${accent}">${sub}</text>
      <line x1="${(f.vw * 0.14).toFixed(1)}" y1="${Math.min(f.vh - fBotH - 5, fSubY + f.vh * 0.04).toFixed(1)}" x2="${(f.vw * 0.86).toFixed(1)}" y2="${Math.min(f.vh - fBotH - 5, fSubY + f.vh * 0.04).toFixed(1)}" stroke="${divider}" stroke-width="2"/>
    `;
  }

  const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
  <rect width="${f.vw}" height="${f.vh}" fill="${bg}"/>
  <rect x="0" y="0" width="${f.vw}" height="${fTopH}" fill="${accent}"/>
  ${isRigid ? `<text x="${f.vw / 2}" y="${(fLidBottomY * 0.66).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(sub, Math.min(f.unit * 0.044, (fLidBottomY - fTopH) * 0.38), f.vw * 0.84)}" font-weight="bold" letter-spacing="1.6" fill="${accent}">${sub}</text><line x1="0" y1="${fLidBottomY}" x2="${f.vw}" y2="${fLidBottomY}" stroke="${accent}" stroke-opacity="0.45" stroke-width="2.5"/>` : ''}
  <rect x="0" y="${f.vh - fBotH}" width="${f.vw}" height="${fBotH}" fill="${ink}"/>
  ${frontInnerSvg}
  <text x="${f.vw / 2}" y="${(f.vh - fBotH * 0.36).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fBadgeFs}" font-weight="bold" fill="${bg}">${badge}</text>
</svg>`);

  // 2. BACK — full-bleed header & footer bands + aligned logo emblem + specs & barcode (clears rigid lid seam cleanly)
  const bHeadH = Math.round(b.vh * (isRigid ? 0.11 : b.isWide ? 0.16 : 0.11));
  const bFootH = Math.round(b.vh * (b.isWide ? 0.10 : 0.055));
  const bLidY = Math.round(b.vh * 0.32);
  const bSafeTop = isRigid ? bLidY : bHeadH;
  const bBodyH = Math.max(40, b.vh - bSafeTop - bFootH);
  const bPad = Math.round(b.unit * 0.075);
  const bHeadFs = fitFontSize(brand, bHeadH * 0.48, b.vw - bPad * 2 - bHeadH * 1.1, 0.62);
  let backBody = '';
  if (b.isWide) {
    const colW = b.vw * 0.52;
    const specTitleFs = fitFontSize('SPECIFICATION & USAGE', Math.min(b.unit * 0.075, bBodyH * 0.18), colW, 0.60);
    const lineFs = fitFontSize(`SERIES : ${sub}`, Math.min(b.unit * 0.048, bBodyH * 0.13), colW, 0.60);
    const barW = b.vw * 0.32;
    const barH = Math.min(bBodyH * 0.72, (b.vh - bSafeTop - bFootH) * 0.68);
    const textTop = bSafeTop + bBodyH * 0.24;
    const textStep = bBodyH * 0.20;
    backBody = `
      ${isRigid ? `<text x="${bPad}" y="${(bLidY * 0.74).toFixed(1)}" font-family="monospace" font-size="${fitFontSize(sub, Math.max(10, (bLidY - bHeadH) * 0.38), b.vw - bPad * 2)}" font-weight="bold" fill="${accent}">${sub}</text>` : ''}
      <text x="${bPad}" y="${textTop.toFixed(1)}" font-family="Arial, sans-serif" font-size="${specTitleFs}" font-weight="800" fill="${ink}">SPECIFICATION &amp; USAGE</text>
      <text x="${bPad}" y="${(textTop + textStep).toFixed(1)}" font-family="monospace" font-size="${lineFs}" fill="${muted}">SERIES  : ${sub}</text>
      <text x="${bPad}" y="${(textTop + textStep * 1.9).toFixed(1)}" font-family="monospace" font-size="${lineFs}" fill="${muted}">EDITION : ${badge}</text>
      <text x="${bPad}" y="${(textTop + textStep * 2.8).toFixed(1)}" font-family="monospace" font-size="${lineFs}" fill="${muted}">${isCorrugated ? 'KEEP DRY · DO NOT DROP' : 'ISO 9001 OFFSET PRINTED'}</text>
      ${renderSvgBarcode(b.vw - bPad - barW, bSafeTop + (bBodyH - barH) / 2, barW, barH, '8 904123 550912')}`;
  } else {
    const innerW = b.vw - bPad * 2;
    const specTitleFs = fitFontSize('SPECIFICATION & USAGE', b.unit * 0.068, innerW * 0.72, 0.60);
    const lineFs = fitFontSize(`EDITION : ${badge}`, b.unit * 0.044, innerW * 0.72, 0.62);
    const y0 = bSafeTop + Math.round(bBodyH * 0.11);
    const step = Math.round(bBodyH * 0.088);
    const barH = Math.round(b.vh * 0.16);
    const barY = b.vh - bFootH - bPad - barH;
    const bMotifScale = Math.min((innerW * 0.28) / 160, (step * 3.2) / 145);
    backBody = `
      ${renderMotifArt(seed.motif, accent, ink, b.vw - bPad - innerW * 0.13, y0 + step * 1.4, bMotifScale)}
      <text x="${bPad}" y="${y0}" font-family="Arial, sans-serif" font-size="${specTitleFs}" font-weight="800" fill="${ink}">SPECIFICATION &amp; USAGE</text>
      <text x="${bPad}" y="${y0 + step * 1.2}" font-family="monospace" font-size="${lineFs}" fill="${muted}">SERIES : ${sub}</text>
      <text x="${bPad}" y="${y0 + step * 2.1}" font-family="monospace" font-size="${lineFs}" fill="${muted}">FINISH : ${badge}</text>
      <text x="${bPad}" y="${y0 + step * 3.0}" font-family="monospace" font-size="${lineFs}" fill="${muted}">STORAGE: COOL &amp; DRY PLACE</text>
      <line x1="0" y1="${y0 + step * 3.8}" x2="${b.vw}" y2="${y0 + step * 3.8}" stroke="${divider}" stroke-width="2"/>
      <text x="${bPad}" y="${y0 + step * 4.7}" font-family="Arial, sans-serif" font-size="${fitFontSize('QUALITY ASSURANCE', b.unit * 0.055, innerW)}" font-weight="700" fill="${ink}">QUALITY ASSURANCE</text>
      <text x="${bPad}" y="${y0 + step * 5.6}" font-family="monospace" font-size="${lineFs}" fill="${muted}">• Precision offset litho colour</text>
      ${renderSvgBarcode(bPad, barY, innerW, barH, '8 904123 550912')}`;
  }

  const bHeadIconScale = Math.min((bHeadH * 0.72) / 145, 0.42);
  const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.vw} ${b.vh}">
  <rect width="${b.vw}" height="${b.vh}" fill="${bg}"/>
  <rect x="0" y="0" width="${b.vw}" height="${bHeadH}" fill="${accent}"/>
  <text x="${bPad}" y="${Math.round(bHeadH * 0.65)}" font-family="Arial, sans-serif" font-size="${bHeadFs}" font-weight="900" fill="#FFFFFF">${brand}</text>
  ${renderMotifArt(seed.motif, '#FFFFFF', '#FFFFFF', b.vw - bPad - bHeadH * 0.42, bHeadH * 0.50, bHeadIconScale)}
  ${isRigid ? `<line x1="0" y1="${bLidY}" x2="${b.vw}" y2="${bLidY}" stroke="${accent}" stroke-opacity="0.45" stroke-width="2.5"/>` : ''}
  ${backBody}
  <rect x="0" y="${b.vh - bFootH}" width="${b.vw}" height="${bFootH}" fill="${ink}"/>
  <text x="${b.vw / 2}" y="${(b.vh - bFootH * 0.32).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('RECYCLABLE CARTON · PAP 21', bFootH * 0.48, b.vw * 0.88)}" font-weight="bold" fill="${bg}">RECYCLABLE CARTON · PAP 21</text>
</svg>`);

  // 3. LEFT — flush matching top/bottom bands + upright crest & brand connecting seamlessly across corners
  const sBandH = Math.round(l.vh * (isRigid ? 0.11 : l.isWide ? 0.14 : 0.085));
  const sBotH = Math.round(l.vh * (l.isWide ? 0.16 : 0.11));
  const sLidY = Math.round(l.vh * 0.32);
  const lSafeTop = isRigid ? sLidY : sBandH;
  const lBodyH = Math.max(36, l.vh - lSafeTop - sBotH);
  const lLandscape = l.vw / l.vh > 1.5;
  const sBadgeFs = fitFontSize(badge, sBotH * 0.44, l.vw * 0.86, 0.62);

  let leftInnerSvg = '';
  if (lLandscape) {
    const lMotifScale = Math.min((l.vw * 0.22) / 160, (lBodyH * 0.72) / 145) * 0.92;
    const lTextX = l.vw * 0.35;
    const lTextW = l.vw * 0.60;
    leftInnerSvg = `
      ${renderMotifArt(seed.motif, accent, ink, l.vw * 0.18, lSafeTop + lBodyH * 0.50, lMotifScale)}
      <text x="${lTextX.toFixed(1)}" y="${(lSafeTop + lBodyH * 0.36).toFixed(1)}" text-anchor="start" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, Math.min(l.unit * 0.12, lBodyH * 0.32), lTextW, 0.64)}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="${lTextX.toFixed(1)}" y="${(lSafeTop + lBodyH * 0.60).toFixed(1)}" text-anchor="start" font-family="monospace" font-size="${fitFontSize(sub, Math.min(l.unit * 0.055, lBodyH * 0.16), lTextW, 0.62)}" font-weight="700" fill="${accent}">${sub}</text>
      <text x="${lTextX.toFixed(1)}" y="${(lSafeTop + lBodyH * 0.84).toFixed(1)}" text-anchor="start" font-family="monospace" font-size="${fitFontSize('HANDLE WITH CARE · KEEP DRY', Math.min(l.unit * 0.048, lBodyH * 0.14), lTextW)}" fill="${muted}">${isCorrugated ? '↑ THIS WAY UP · KEEP DRY' : 'HANDLE WITH CARE · KEEP DRY'}</text>
    `;
  } else {
    const lMotifScale = Math.min(l.vw / 360, lBodyH / 420) * 0.72;
    const sBrandFs = fitFontSize(brand, Math.min(l.unit * 0.10, lBodyH * 0.22), l.vw * 0.84, 0.64);
    const sSubFs = fitFontSize(sub, Math.min(l.unit * 0.048, lBodyH * 0.12), l.vw * 0.86, 0.62);
    leftInnerSvg = `
      ${renderMotifArt(seed.motif, accent, ink, l.vw / 2, lSafeTop + lBodyH * 0.24, lMotifScale)}
      <text x="${l.vw / 2}" y="${(lSafeTop + lBodyH * 0.52).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${sBrandFs}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="${l.vw / 2}" y="${(lSafeTop + lBodyH * 0.66).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${sSubFs}" font-weight="700" fill="${accent}">${sub}</text>
      <line x1="0" y1="${(lSafeTop + lBodyH * 0.75).toFixed(1)}" x2="${l.vw}" y2="${(lSafeTop + lBodyH * 0.75).toFixed(1)}" stroke="${divider}" stroke-width="2"/>
      <text x="${l.vw / 2}" y="${(lSafeTop + lBodyH * 0.89).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('HANDLE WITH CARE', Math.min(l.unit * 0.048, lBodyH * 0.13), l.vw * 0.84)}" fill="${muted}">${isCorrugated ? '↑ THIS WAY UP · KEEP DRY' : 'HANDLE WITH CARE · KEEP DRY'}</text>
    `;
  }

  const left = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l.vw} ${l.vh}">
  <rect width="${l.vw}" height="${l.vh}" fill="${bg}"/>
  <rect x="0" y="0" width="${l.vw}" height="${sBandH}" fill="${accent}"/>
  ${isRigid ? `<line x1="0" y1="${sLidY}" x2="${l.vw}" y2="${sLidY}" stroke="${accent}" stroke-opacity="0.45" stroke-width="2.5"/>` : ''}
  <rect x="0" y="${l.vh - sBotH}" width="${l.vw}" height="${sBotH}" fill="${accent}"/>
  ${leftInnerSvg}
  <text x="${l.vw / 2}" y="${(l.vh - sBotH * 0.36).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${sBadgeFs}" font-weight="bold" fill="#FFFFFF">${badge}</text>
</svg>`);

  // 4. RIGHT — flush top ink header + aligned crest + responsive specs & barcode
  const rHeadFs = fitFontSize('PRODUCT SPECS', sBandH * 0.45, r.vw * 0.84);
  const rSafeTop = isRigid ? sLidY : sBandH;
  const rBotStripH = Math.round(sBotH * 0.55);
  const rBodyH = Math.max(36, r.vh - rSafeTop - rBotStripH);
  const rLandscape = r.vw / r.vh > 1.5;

  let rightInnerSvg = '';
  if (rLandscape) {
    const rMotifScale = Math.min((r.vw * 0.16) / 160, (rBodyH * 0.72) / 145) * 0.90;
    const rColX = r.vw * 0.21;
    const rColW = r.vw * 0.37;
    const rPillH = Math.max(18, Math.round(rBodyH * 0.25));
    const rPillY = rSafeTop + rBodyH * 0.62;
    const rBarW = r.vw * 0.32;
    const rBarH = Math.min(rBodyH * 0.76, r.vh * 0.42);
    const rBarY = rSafeTop + (rBodyH - rBarH) * 0.5;
    rightInnerSvg = `
      ${renderMotifArt(seed.motif, accent, ink, r.vw * 0.105, rSafeTop + rBodyH * 0.50, rMotifScale)}
      <text x="${rColX.toFixed(1)}" y="${(rSafeTop + rBodyH * 0.28).toFixed(1)}" text-anchor="start" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, Math.min(r.unit * 0.105, rBodyH * 0.28), rColW, 0.63)}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="${rColX.toFixed(1)}" y="${(rSafeTop + rBodyH * 0.48).toFixed(1)}" text-anchor="start" font-family="monospace" font-size="${fitFontSize('OFFSET LITHO PRINTED', Math.min(r.unit * 0.05, rBodyH * 0.15), rColW)}" fill="${muted}">${isCorrugated ? 'HIGH-BURST FLUTED BOARD' : 'OFFSET LITHO PRINTED'}</text>
      <rect x="${rColX.toFixed(1)}" y="${rPillY.toFixed(1)}" width="${rColW.toFixed(1)}" height="${rPillH}" fill="${accent}"/>
      <text x="${(rColX + rColW / 2).toFixed(1)}" y="${(rPillY + rPillH * 0.62).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(badge, rPillH * 0.44, rColW * 0.90)}" font-weight="bold" fill="#FFFFFF">${badge}</text>
      ${renderSvgBarcode(r.vw * 0.62, rBarY, rBarW, rBarH, 'BATCH 09-2026')}
    `;
  } else {
    const rMotifScale = Math.min(r.vw / 420, rBodyH / 480) * 0.58;
    const rPillH = Math.round(rBodyH * 0.125);
    const rPillY = rSafeTop + rBodyH * 0.47;
    const rBarW = r.vw * 0.84;
    const rBarH = Math.round(rBodyH * 0.26);
    const rBarY = Math.max(rPillY + rPillH + 8, r.vh - rBotStripH - Math.round(r.unit * 0.05) - rBarH);
    rightInnerSvg = `
      ${renderMotifArt(seed.motif, accent, ink, r.vw / 2, rSafeTop + rBodyH * 0.16, rMotifScale)}
      <text x="${r.vw / 2}" y="${(rSafeTop + rBodyH * 0.33).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, Math.min(r.unit * 0.09, rBodyH * 0.14), r.vw * 0.84, 0.63)}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="${r.vw / 2}" y="${(rSafeTop + rBodyH * 0.42).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('OFFSET LITHO PRINTED', Math.min(r.unit * 0.046, rBodyH * 0.09), r.vw * 0.86)}" fill="${muted}">${isCorrugated ? 'HIGH-BURST FLUTED BOARD' : 'OFFSET LITHO PRINTED'}</text>
      <rect x="0" y="${rPillY.toFixed(1)}" width="${r.vw}" height="${rPillH}" fill="${accent}"/>
      <text x="${r.vw / 2}" y="${(rPillY + rPillH * 0.62).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(badge, rPillH * 0.42, r.vw * 0.88)}" font-weight="bold" fill="#FFFFFF">${badge}</text>
      ${renderSvgBarcode((r.vw - rBarW) / 2, rBarY, rBarW, Math.max(24, Math.min(rBarH, r.vh - rBotStripH - rBarY - 6)), 'BATCH 09-2026')}
    `;
  }

  const right = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r.vw} ${r.vh}">
  <rect width="${r.vw}" height="${r.vh}" fill="${bg}"/>
  <rect x="0" y="0" width="${r.vw}" height="${sBandH}" fill="${ink}"/>
  <text x="${r.vw / 2}" y="${(sBandH * 0.64).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${rHeadFs}" font-weight="bold" fill="${bg}">PRODUCT SPECS</text>
  ${isRigid ? `<line x1="0" y1="${sLidY}" x2="${r.vw}" y2="${sLidY}" stroke="${accent}" stroke-opacity="0.45" stroke-width="2.5"/>` : ''}
  ${rightInnerSvg}
  <rect x="0" y="${r.vh - rBotStripH}" width="${r.vw}" height="${rBotStripH}" fill="${accent}"/>
</svg>`);

  // 5. TOP — 100% full-bleed with crest + clear tape clearance for corrugated flaps
  const tSealH = Math.round(t.vh * (t.isWide ? 0.22 : 0.13));
  const tTopH = Math.round(t.vh * 0.08);
  const tMidH = Math.max(40, t.vh - tSealH - tTopH);
  const tBrandFs = fitFontSize(brand, Math.min(t.unit * 0.095, tMidH * 0.24), t.vw * (t.isWide ? 0.58 : 0.82), 0.64);
  let topInnerSvg = '';
  if (isCorrugated) {
    const tapeY = t.vh * 0.42;
    const tapeH = t.vh * 0.16;
    const tMotifScale = Math.min((t.vw * 0.18) / 160, (tapeY - tTopH) / 160) * 0.85;
    topInnerSvg = `
      <rect x="0" y="${tapeY.toFixed(1)}" width="${t.vw}" height="${tapeH.toFixed(1)}" fill="${accent}" fill-opacity="0.22"/>
      <line x1="0" y1="${(t.vh * 0.50).toFixed(1)}" x2="${t.vw}" y2="${(t.vh * 0.50).toFixed(1)}" stroke="${ink}" stroke-width="3" stroke-dasharray="10 6"/>
      ${renderMotifArt(seed.motif, accent, ink, t.vw * 0.22, tTopH + (tapeY - tTopH) * 0.50, tMotifScale)}
      <text x="${(t.vw * 0.36).toFixed(1)}" y="${(tTopH + (tapeY - tTopH) * 0.60).toFixed(1)}" text-anchor="start" font-family="Arial, sans-serif" font-size="${tBrandFs}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="${t.vw / 2}" y="${(tapeY + tapeH + (t.vh - tSealH - (tapeY + tapeH)) * 0.58).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(sub, t.unit * 0.052, t.vw * 0.86)}" font-weight="bold" fill="${accent}">${sub}</text>
    `;
  } else if (t.isWide) {
    const tMidCy = tTopH + tMidH * 0.50;
    const tMotifScale = Math.min((t.vw * 0.22) / 160, (tMidH * 0.78) / 145) * 0.92;
    topInnerSvg = `
      ${renderMotifArt(seed.motif, accent, ink, t.vw * 0.22, tMidCy, tMotifScale)}
      <text x="${(t.vw * 0.36).toFixed(1)}" y="${(tTopH + tMidH * 0.44).toFixed(1)}" text-anchor="start" font-family="Arial, sans-serif" font-size="${tBrandFs}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="${(t.vw * 0.36).toFixed(1)}" y="${(tTopH + tMidH * 0.72).toFixed(1)}" text-anchor="start" font-family="monospace" font-size="${fitFontSize(sub, Math.min(t.unit * 0.055, tMidH * 0.18), t.vw * 0.58)}" font-weight="bold" fill="${accent}">${sub}</text>
    `;
  } else {
    const tCircleR = Math.round(Math.min(t.vw, tMidH) * 0.34);
    const tCircleCy = tTopH + tMidH * 0.44;
    const tMotifScale = Math.min((tCircleR * 1.15) / 160, (tMidH * 0.36) / 145);
    topInnerSvg = `
      <circle cx="${t.vw / 2}" cy="${tCircleCy.toFixed(1)}" r="${tCircleR}" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="3"/>
      ${renderMotifArt(seed.motif, accent, ink, t.vw / 2, tCircleCy - tCircleR * 0.22, tMotifScale)}
      <text x="${t.vw / 2}" y="${(tCircleCy + tCircleR * 0.44).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${tBrandFs}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="${t.vw / 2}" y="${(t.vh - tSealH - t.unit * 0.05).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(sub, t.unit * 0.052, t.vw * 0.86)}" font-weight="bold" fill="${accent}">${sub}</text>
    `;
  }

  const top = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t.vw} ${t.vh}">
  <rect width="${t.vw}" height="${t.vh}" fill="${bg}"/>
  <rect x="0" y="0" width="${t.vw}" height="${tTopH}" fill="${accent}"/>
  ${topInnerSvg}
  <rect x="0" y="${t.vh - tSealH}" width="${t.vw}" height="${tSealH}" fill="${ink}"/>
  <text x="${t.vw / 2}" y="${(t.vh - tSealH * 0.34).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('TOP SEAL · OPEN HERE', tSealH * 0.44, t.vw * 0.86)}" font-weight="bold" fill="${bg}">TOP SEAL · OPEN HERE</text>
</svg>`);

  // 6. BOTTOM — 100% full-bleed with zero inset outer rectangle + crisp emblem badge
  const bHeadBarH = Math.round(bot.vh * (bot.isWide ? 0.22 : 0.13));
  const bBotBarH = Math.round(bot.vh * (bot.isWide ? 0.12 : 0.07));
  const bMargin = Math.round(bot.unit * 0.07);
  const bMidH = bot.vh - bHeadBarH - bBotBarH;
  const bLineFs = fitFontSize('LOT / BATCH : EP-2026-12', Math.min(bot.unit * 0.058, bMidH * 0.16), bot.vw * 0.58, 0.62);
  const bMotifScale = Math.min((bot.vw * 0.22) / 160, (bMidH * 0.56) / 145) * 0.88;

  const bottom = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${bot.vw} ${bot.vh}">
  <rect width="${bot.vw}" height="${bot.vh}" fill="${bg}"/>
  <rect x="0" y="0" width="${bot.vw}" height="${bHeadBarH}" fill="${accent}"/>
  <text x="${bot.vw / 2}" y="${(bHeadBarH * 0.64).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('BASE LOT & RECYCLE INFO', bHeadBarH * 0.44, bot.vw * 0.88)}" font-weight="bold" fill="#FFFFFF">BASE LOT &amp; RECYCLE INFO</text>
  ${renderMotifArt(seed.motif, accent, ink, bot.vw * 0.82, bHeadBarH + bMidH * 0.38, bMotifScale)}
  <text x="${bMargin}" y="${(bHeadBarH + bMidH * 0.26).toFixed(1)}" font-family="monospace" font-size="${bLineFs}" font-weight="bold" fill="${ink}">LOT / BATCH : EP-2026-12</text>
  <text x="${bMargin}" y="${(bHeadBarH + bMidH * 0.44).toFixed(1)}" font-family="monospace" font-size="${bLineFs}" fill="${muted}">MFG DATE    : 12 / 2026</text>
  <text x="${bMargin}" y="${(bHeadBarH + bMidH * 0.62).toFixed(1)}" font-family="monospace" font-size="${bLineFs}" fill="${muted}">PACKED BY   : EXCEL PRINT</text>
  <text x="${bot.vw / 2}" y="${(bHeadBarH + bMidH * 0.86).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(brand, Math.min(bot.unit * 0.08, bMidH * 0.22), bot.vw * 0.84)}" font-weight="900" fill="${ink}">${brand}</text>
  <rect x="0" y="${bot.vh - bBotBarH}" width="${bot.vw}" height="${bBotBarH}" fill="${ink}"/>
  <text x="${bot.vw / 2}" y="${(bot.vh - bBotBarH * 0.30).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('PAP 21 · 100% RECYCLABLE', bBotBarH * 0.52, bot.vw * 0.88)}" font-weight="bold" fill="${bg}">PAP 21 · 100% RECYCLABLE</text>
</svg>`);

  return { front, back, left, right, top, bottom };
}

const SAMPLE_SEEDS_BY_PRODUCT: Record<string, SampleSeed[]> = {
  monocarton: [
    {
      id: 'mono-pharma',
      title: 'CareVita Pharma Rx',
      brand: 'CAREVITA PRO',
      subtitle: 'D3 + ZINC ORAL SUSPENSION',
      badge: 'UP TO 400 GSM FBB/SBS',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'pharma',
      recommendedSizeId: 'pharma-vial',
    },
    {
      id: 'mono-botanical',
      title: 'Verdant Cream',
      brand: 'VERDANT',
      subtitle: 'BOTANICAL SKIN ESSENCE',
      badge: '400 GSM FBB/SBS · MATTE',
      boxColor: '#F3EFE6',
      accentColor: '#395B4A',
      inkColor: '#1D2B24',
      finish: 'matte',
      motif: 'botanical',
      recommendedSizeId: 'jar-carton',
    },
    {
      id: 'mono-serum',
      title: 'GlowC 20% Serum',
      brand: 'LUMINA LABS',
      subtitle: 'VITAMIN C FACE DROPS',
      badge: 'METPET UV PRINT',
      boxColor: '#FAF6EE',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'metpet',
      motif: 'bold',
      recommendedSizeId: 'cosmetic-serum',
    },
    {
      id: 'mono-soap',
      title: 'PureOat Soap Bar',
      brand: 'PUREOAT NATURALS',
      subtitle: 'COLD PROCESS BOTANICAL SOAP',
      badge: '400 GSM FBB/SBS · GLOSS',
      boxColor: '#E6D6C1',
      accentColor: '#8B5A2B',
      inkColor: '#1E1A15',
      finish: 'gloss',
      motif: 'kraft',
      recommendedSizeId: 'soap-cream',
    },
  ],
  'rigid-box': [
    {
      id: 'rigid-aurum',
      title: 'Aurum No.09 Oud',
      brand: 'AURUM NO. 09',
      subtitle: 'EXTRAIT DE PARFUM 100 ML',
      badge: '1400 GSM KAPPA · FOIL',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'luxury',
      recommendedSizeId: 'perfume-box',
    },
    {
      id: 'rigid-watch',
      title: 'Kronos Horizon',
      brand: 'KRONOS GENEVE',
      subtitle: 'AUTOMATIC CHRONOGRAPH',
      badge: 'RIGID JEWELLERY BOX',
      boxColor: '#1E2D59',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'metpet',
      motif: 'luxury',
      recommendedSizeId: 'jewellery-watch',
    },
    {
      id: 'rigid-hamper',
      title: 'Solstice Hamper',
      brand: 'SOLSTICE GIFTING',
      subtitle: 'CURATED FESTIVE COLLECTION',
      badge: 'MATTE WRAP · INSERT',
      boxColor: '#FAF6EE',
      accentColor: '#C9145F',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'bold',
      recommendedSizeId: 'gift-hamper',
    },
    {
      id: 'rigid-apparel',
      title: 'Atelier Couture',
      brand: 'ATELIER NOIR',
      subtitle: 'SIGNATURE APPAREL COFFRET',
      badge: 'MAGNETIC KAPPA BOX',
      boxColor: '#395B4A',
      accentColor: '#E6D6C1',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'minimal',
      recommendedSizeId: 'apparel-magnetic',
    },
  ],
  'corrugated-boxes': [
    {
      id: 'corr-terrapack',
      title: 'TerraPack Mailer',
      brand: 'TERRAPACK CO.',
      subtitle: 'ECO D2C MAILER SHIPPER',
      badge: '5-7 PLY E-FLUTE KRAFT',
      boxColor: '#C79B6B',
      accentColor: '#111318',
      inkColor: '#111318',
      finish: 'kraft',
      motif: 'kraft',
      recommendedSizeId: 'ecom-mailer-sm',
    },
    {
      id: 'corr-vedafresh',
      title: 'VedaFresh Kit',
      brand: 'VEDAFRESH ORGANICS',
      subtitle: 'WELLNESS SUBSCRIPTION KIT',
      badge: '5-7 PLY E-FLUTE · VIRGIN',
      boxColor: '#FAF6EE',
      accentColor: '#395B4A',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'botanical',
      recommendedSizeId: 'd2c-kit-md',
    },
    {
      id: 'corr-voltguard',
      title: 'VoltGuard Tech',
      brand: 'VOLTGUARD AUDIO',
      subtitle: 'PROTECTIVE TRANSIT CARTON',
      badge: '5-7 PLY E-FLUTE & ALL',
      boxColor: '#181B22',
      accentColor: '#00A8E8',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'minimal',
      recommendedSizeId: 'rsc-dispatch',
    },
    {
      id: 'corr-export',
      title: 'Apex Freight Master',
      brand: 'APEX LOGISTICS',
      subtitle: '7-PLY EXPORT MASTER PACK',
      badge: '5-7 PLY E-FLUTE MASTER',
      boxColor: '#C79B6B',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'kraft',
      motif: 'kraft',
      recommendedSizeId: 'export-master',
    },
  ],
  'carry-bag': [
    {
      id: 'bag-maison',
      title: 'Maison Rose Tote',
      brand: 'MAISON ROSE',
      subtitle: 'BOUTIQUE RETAIL CARRIER',
      badge: '250 GSM · ROPE CORD',
      boxColor: '#FAF6EE',
      accentColor: '#C9145F',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'luxury',
      recommendedSizeId: 'boutique-small',
    },
    {
      id: 'bag-apothecary',
      title: 'HerbCraft Carry Bag',
      brand: 'HERBCRAFT CLINIC',
      subtitle: 'BOTANICAL WELLNESS BAG',
      badge: '270 GSM SBS · MATTE',
      boxColor: '#395B4A',
      accentColor: '#E6D6C1',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'botanical',
      recommendedSizeId: 'retail-medium',
    },
    {
      id: 'bag-noir',
      title: 'Savile Suit Carrier',
      brand: 'SAVILE ROW STUDIO',
      subtitle: 'LUXURY VERTICAL APPAREL',
      badge: '300 GSM · SATIN RIBBON',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'luxury',
      recommendedSizeId: 'apparel-tall',
    },
    {
      id: 'bag-roaster',
      title: 'Kraft Café Hamper',
      brand: 'ORIGIN ROASTERY',
      subtitle: 'ARTISAN COFFEE & BAKERY',
      badge: 'WIDE GUSSET KRAFT',
      boxColor: '#C79B6B',
      accentColor: '#111318',
      inkColor: '#111318',
      finish: 'kraft',
      motif: 'kraft',
      recommendedSizeId: 'wide-hamper',
    },
  ],
  tapes: [
    {
      id: 'tape-fragile',
      title: 'Fragile Seal Tape',
      brand: 'HANDLE WITH CARE',
      subtitle: 'TAMPER ALERT BOPP ROLL',
      badge: '45 MICRON BOPP',
      boxColor: '#FFFFFF',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'bold',
      recommendedSizeId: 'bopp-60',
    },
    {
      id: 'tape-brandpop',
      title: 'Cyan Studio Tape',
      brand: 'EXCEL PACKS',
      subtitle: 'HIGH-TACK BRANDING ROLL',
      badge: '42 MICRON PRINTED',
      boxColor: '#1E2D59',
      accentColor: '#00A8E8',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'minimal',
      recommendedSizeId: 'bopp-48',
    },
    {
      id: 'tape-kraft',
      title: 'Eco Kraft Gummed',
      brand: '100% RECYCLABLE',
      subtitle: 'PLASTIC-FREE CARTON SEAL',
      badge: '130 GSM GUMMED KRAFT',
      boxColor: '#C79B6B',
      accentColor: '#395B4A',
      inkColor: '#111318',
      finish: 'kraft',
      motif: 'kraft',
      recommendedSizeId: 'kraft-48',
    },
    {
      id: 'tape-export',
      title: 'Prime Dispatch 72mm',
      brand: 'PRIORITY EXPORT',
      subtitle: 'SECURITY SEALING ROLL',
      badge: '50 MICRON WIDE BOPP',
      boxColor: '#181B22',
      accentColor: '#F7D117',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'bold',
      recommendedSizeId: 'bopp-72',
    },
  ],
  cannister: [
    {
      id: 'can-darjeeling',
      title: 'Darjeeling Flush',
      brand: 'HIMALAYA ESTATE',
      subtitle: 'FIRST FLUSH LOOSE LEAF TEA',
      badge: 'SPIRAL TUBE · TIN LID',
      boxColor: '#395B4A',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'botanical',
      recommendedSizeId: 'tea-small',
    },
    {
      id: 'can-saffron',
      title: 'Kashmir Saffron Tin',
      brand: 'ROYAL SPICE CO.',
      subtitle: 'PURE MONGRA THREADS',
      badge: 'FOIL STAMPED CYLINDER',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'metpet',
      motif: 'luxury',
      recommendedSizeId: 'cosmetic-tube',
    },
    {
      id: 'can-candle',
      title: 'Cedar & Bergamot',
      brand: 'ATELIER AROMA',
      subtitle: 'HAND-POURED SOY CANDLE',
      badge: 'RIGID GIFT TUBE',
      boxColor: '#FAF6EE',
      accentColor: '#C9145F',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'minimal',
      recommendedSizeId: 'gift-jar',
    },
    {
      id: 'can-coffee',
      title: 'Monsoon Malabar',
      brand: 'ESTATE ROASTERS',
      subtitle: 'SINGLE ORIGIN WHOLE BEAN',
      badge: 'KRAFT TUBE + METAL CAP',
      boxColor: '#C79B6B',
      accentColor: '#111318',
      inkColor: '#111318',
      finish: 'kraft',
      motif: 'kraft',
      recommendedSizeId: 'bottle-tall',
    },
  ],
  label: [
    {
      id: 'lbl-argan',
      title: 'Cold-Pressed Argan',
      brand: 'MOROCCAN OIL',
      subtitle: '100% PURE FACIAL SERUM',
      badge: 'CLEAR / METALLIC BOPP',
      boxColor: '#FAF6EE',
      accentColor: '#395B4A',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'botanical',
      recommendedSizeId: 'vial-dropper',
    },
    {
      id: 'lbl-syrup',
      title: 'TussRelief Syrup',
      brand: 'MEDILIFE CARE',
      subtitle: 'HERBAL COUGH FORMULA',
      badge: 'CHROMO + VARNISH',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'pharma',
      recommendedSizeId: 'syrup-wrap',
    },
    {
      id: 'lbl-honey',
      title: 'Wild Forest Honey',
      brand: 'NILGIRI APIARY',
      subtitle: 'RAW UNFILTERED HARVEST',
      badge: 'GOLD METPET STICKER',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'metpet',
      motif: 'luxury',
      recommendedSizeId: 'square-jar',
    },
    {
      id: 'lbl-kombucha',
      title: 'Ginger Kombucha',
      brand: 'FERMENT CULT',
      subtitle: 'SPARKLING PROBIOTIC TONIC',
      badge: 'WATERPROOF WHITE BOPP',
      boxColor: '#1E2D59',
      accentColor: '#D8006C',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'bold',
      recommendedSizeId: 'beverage-500',
    },
  ],
  'shrink-film': [
    {
      id: 'shr-energy',
      title: 'LDPE Clear Rolls',
      brand: 'HIGH CLARITY LDPE',
      subtitle: 'CLEAR WOUND SHRINK ROLLS',
      badge: 'HIGH CLARITY · KRAFT CORE',
      boxColor: '#F4F7FA',
      accentColor: '#CBD5E1',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'minimal',
      recommendedSizeId: 'pof-12in',
    },
    {
      id: 'shr-multipack',
      title: 'Heavy Industrial POF',
      brand: 'HEAVY DUTY WRAP',
      subtitle: 'MULTI-PACK SHRINK ROLLS',
      badge: '19–50 MICRON · KRAFT CORE',
      boxColor: '#EEF2F6',
      accentColor: '#B8C4D0',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'minimal',
      recommendedSizeId: 'pof-16in',
    },
    {
      id: 'shr-printed-tub',
      title: 'Printed Full-Body Sleeve',
      brand: 'NUTRIPEAK ISOLATE',
      subtitle: '360° CONTOUR PRINTED SLEEVE',
      badge: '50 MICRON PVC · TUB & BOTTLE',
      boxColor: '#0E7EC8',
      accentColor: '#D8006C',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'bold',
      recommendedSizeId: 'full-sleeve',
    },
    {
      id: 'shr-printed-neck',
      title: 'Printed Neck & Bottle Sleeve',
      brand: 'HYDROLYTE ZERO',
      subtitle: 'PERFORATED TAMPER BAND + SLEEVE',
      badge: '40 MICRON PERFORATED PVC',
      boxColor: '#151822',
      accentColor: '#F4C400',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'minimal',
      recommendedSizeId: 'neck-band',
    },
  ],
  tags: [
    {
      id: 'tag-denim',
      title: 'Selvedge Apparel Tag',
      brand: 'RAW CRAFT DENIM',
      subtitle: '14 OZ JAPANESE SELVEDGE',
      badge: '400 GSM + BRASS EYELET',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'luxury',
      recommendedSizeId: 'garment-std',
    },
    {
      id: 'tag-botanical',
      title: 'Artisan Soap Swing Tag',
      brand: 'MEADOW SOAP CO.',
      subtitle: 'HANDMADE IN SMALL BATCHES',
      badge: '350 GSM VIRGIN KRAFT',
      boxColor: '#C79B6B',
      accentColor: '#395B4A',
      inkColor: '#111318',
      finish: 'kraft',
      motif: 'kraft',
      recommendedSizeId: 'round-gift',
    },
    {
      id: 'tag-boutique',
      title: 'Boutique Linen Tag',
      brand: 'LOOM & LEAF',
      subtitle: 'PURE HANDSPUN COTTON',
      badge: 'SQUARE TEXTURE CARD',
      boxColor: '#FAF6EE',
      accentColor: '#C9145F',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'minimal',
      recommendedSizeId: 'square-boutique',
    },
    {
      id: 'tag-care',
      title: 'Folded Care Booklet',
      brand: 'MERINO KNITS',
      subtitle: 'GARMENT CARE & ORIGIN',
      badge: 'CENTER CREASE BOOKLET',
      boxColor: '#1E2D59',
      accentColor: '#00A8E8',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'minimal',
      recommendedSizeId: 'folded-care',
    },
  ],
  catalogue: [
    {
      id: 'cat-pharma',
      title: 'Pharma Formulary',
      brand: 'MEDICORP 2026',
      subtitle: 'CLINICAL PRODUCT INDEX',
      badge: '170 GSM PERFECT BOUND',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'pharma',
      recommendedSizeId: 'a4-standard',
    },
    {
      id: 'cat-lookbook',
      title: 'Autumn Lookbook',
      brand: 'ATELIER STUDIO',
      subtitle: 'SEASONAL COLLECTION VOL. 4',
      badge: 'SQUARE PORTFOLIO',
      boxColor: '#FAF6EE',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'bold',
      recommendedSizeId: 'square-portfolio',
    },
    {
      id: 'cat-decor',
      title: 'Architectural Marble',
      brand: 'STONE & FORM',
      subtitle: 'SURFACE DESIGN SPEC GUIDE',
      badge: '300 GSM SPOT UV COVER',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'luxury',
      recommendedSizeId: 'b5-editorial',
    },
    {
      id: 'cat-pocket',
      title: 'Industrial Spec Guide',
      brand: 'VALVE TECH INDIA',
      subtitle: 'PRECISION COMPONENTS',
      badge: 'A5 COMPACT GUIDE',
      boxColor: '#1E2D59',
      accentColor: '#F7D117',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'minimal',
      recommendedSizeId: 'a5-compact',
    },
  ],
  brochure: [
    {
      id: 'bro-clinic',
      title: 'Clinic Tri-Fold',
      brand: 'CITYCARE HOSPITAL',
      subtitle: 'PREVENTIVE HEALTH CHECKS',
      badge: 'A4 TRI-FOLD (DL)',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'pharma',
      recommendedSizeId: 'a4-trifold',
    },
    {
      id: 'bro-spa',
      title: 'Ayurvedic Spa Menu',
      brand: 'SERENE WELLNESS',
      subtitle: 'THERAPIES & PACKAGES',
      badge: '170 GSM MATTE ART',
      boxColor: '#F3EFE6',
      accentColor: '#395B4A',
      inkColor: '#1D2B24',
      finish: 'matte',
      motif: 'botanical',
      recommendedSizeId: 'a4-bifold',
    },
    {
      id: 'bro-estate',
      title: 'Gate-Fold Launch',
      brand: 'SKYLINE RESIDENCES',
      subtitle: 'PENTHOUSE BROCHURE',
      badge: '6-PANEL GATE-FOLD',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'metpet',
      motif: 'luxury',
      recommendedSizeId: 'gate-fold',
    },
    {
      id: 'bro-corp',
      title: 'Corporate Profile A3',
      brand: 'EXCEL PACKS',
      subtitle: 'PRINTING CAPABILITIES',
      badge: 'A3 BI-FOLD TO A4',
      boxColor: '#FAF6EE',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'bold',
      recommendedSizeId: 'a3-bifold',
    },
  ],
  dangler: [
    {
      id: 'dng-offer',
      title: 'Flat 25% Off Wobbler',
      brand: 'FLAT 25% OFF',
      subtitle: 'SEASONAL PHARMACY PROMO',
      badge: 'Ø 150 MM · PVC STRIP',
      boxColor: '#FAF6EE',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'bold',
      recommendedSizeId: 'round-150',
    },
    {
      id: 'dng-launch',
      title: 'New Vitamin Launch',
      brand: 'NEW ARRIVAL',
      subtitle: 'DAILY IMMUNITY GUMMIES',
      badge: '350 GSM DOUBLE-SIDE',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'pharma',
      recommendedSizeId: 'square-180',
    },
    {
      id: 'dng-coffee',
      title: 'Freshly Brewed POS',
      brand: 'FRESH ROAST',
      subtitle: 'TRY OUR NEW ESPRESSO',
      badge: 'A5 VERTICAL DROP',
      boxColor: '#C79B6B',
      accentColor: '#111318',
      inkColor: '#111318',
      finish: 'kraft',
      motif: 'kraft',
      recommendedSizeId: 'a5-vertical',
    },
    {
      id: 'dng-aisle',
      title: 'Zero Sugar Aisle Drop',
      brand: 'ZERO SUGAR',
      subtitle: 'HIGH-SHELF VISIBILITY',
      badge: '3 MM SUNBOARD DROP',
      boxColor: '#1E2D59',
      accentColor: '#F7D117',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'minimal',
      recommendedSizeId: 'a4-aisle',
    },
  ],
  bunting: [
    {
      id: 'bnt-grand',
      title: 'Grand Opening Flags',
      brand: 'GRAND OPENING',
      subtitle: 'WELCOME IN-STORE EVENT',
      badge: '150×210 MM · 3 M STRING',
      boxColor: '#C9145F',
      accentColor: '#F7D117',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'bold',
      recommendedSizeId: 'triangle-std',
    },
    {
      id: 'bnt-wellness',
      title: 'Pharmacy Health Week',
      brand: 'WELLNESS WEEK',
      subtitle: 'FREE VITAMIN CONSULT',
      badge: '300 GSM GLOSS PENNANT',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'pharma',
      recommendedSizeId: 'rect-flag',
    },
    {
      id: 'bnt-festive',
      title: 'Festive Retail Fair',
      brand: 'FESTIVE SALE',
      subtitle: 'LIMITED TIME OFFERS',
      badge: '350 GSM SATIN TAPE',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'metpet',
      motif: 'luxury',
      recommendedSizeId: 'large-promo',
    },
    {
      id: 'bnt-dealer',
      title: 'Outdoor Dealer Flags',
      brand: 'AUTHORIZED PARTNER',
      subtitle: 'WEATHERPROOF SYNTHETIC',
      badge: '250 MICRON TEAR-PROOF',
      boxColor: '#395B4A',
      accentColor: '#E6D6C1',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'botanical',
      recommendedSizeId: 'shield-cut',
    },
  ],
  'tent-card': [
    {
      id: 'tnt-qr',
      title: 'Café QR Table Tent',
      brand: 'SCAN FOR MENU',
      subtitle: 'FRESH PASTRIES & COFFEE',
      badge: '350 GSM + GLOSS LAM',
      boxColor: '#FAF6EE',
      accentColor: '#C9145F',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'bold',
      recommendedSizeId: 'cafe-compact',
    },
    {
      id: 'tnt-clinic',
      title: 'Pharmacy Offer Tent',
      brand: 'HEALTHY LIVING',
      subtitle: 'ASK YOUR PHARMACIST',
      badge: 'A5 COUNTER TENT',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'pharma',
      recommendedSizeId: 'a5-counter',
    },
    {
      id: 'tnt-lounge',
      title: 'Evening Reserve Menu',
      brand: 'LOUNGE SPECIALS',
      subtitle: 'CHEF CURATED DRINKS',
      badge: '400 GSM SPOT UV',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'luxury',
      recommendedSizeId: 'slim-menu',
    },
    {
      id: 'tnt-desk',
      title: 'Zero-Fee Desk Card',
      brand: 'INSTANT CHECKOUT',
      subtitle: 'NO CONVENIENCE FEE',
      badge: 'WIDE LANDSCAPE TENT',
      boxColor: '#1E2D59',
      accentColor: '#00A8E8',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'minimal',
      recommendedSizeId: 'wide-counter',
    },
  ],
  standee: [
    {
      id: 'std-expo',
      title: 'Medical Expo Banner',
      brand: 'MEDITECH SUMMIT',
      subtitle: 'NEXT-GEN DIAGNOSTICS',
      badge: '2.5×6 FT · ALU CASSETTE',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'pharma',
      recommendedSizeId: 'rollup-25x6',
    },
    {
      id: 'std-sale',
      title: 'Retail Mega Roll-Up',
      brand: 'SEASON CLEARANCE',
      subtitle: 'UP TO 40% IN-STORE',
      badge: '3×6 FT STARFLEX',
      boxColor: '#FAF6EE',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'bold',
      recommendedSizeId: 'rollup-3x6',
    },
    {
      id: 'std-lobby',
      title: 'Grand Lobby Pillar',
      brand: 'AURA HOSPITALITY',
      subtitle: 'CONFERENCE & BANQUETS',
      badge: '3×6.5 FT HEAVY BASE',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'luxury',
      recommendedSizeId: 'rollup-tall',
    },
    {
      id: 'std-botanic',
      title: 'Organic Store Tower',
      brand: 'PURE HARVEST',
      subtitle: 'FARM TO TABLE WELLNESS',
      badge: '5 MM SUNBOARD STAND',
      boxColor: '#395B4A',
      accentColor: '#E6D6C1',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'botanical',
      recommendedSizeId: 'sunboard-cutout',
    },
  ],
  'table-top-standee': [
    {
      id: 'tts-special',
      title: 'Special Offer Desk',
      brand: 'SPECIAL OFFER',
      subtitle: 'EXCLUSIVE DESK DEAL · CHECKOUT',
      badge: 'MINI ROLL-UP (A4)',
      boxColor: '#FFFFFF',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'bold',
      recommendedSizeId: 'mini-a4',
    },
    {
      id: 'tts-clinic',
      title: 'Clinic Check-In QR',
      brand: 'PATIENT CHECK-IN',
      subtitle: 'SCAN FOR FAST TOKEN',
      badge: 'SILVER MINI CASSETTE',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'pharma',
      recommendedSizeId: 'kappa-a5',
    },
    {
      id: 'tts-loyalty',
      title: 'VIP Counter Rewards',
      brand: 'VIP MEMBERS',
      subtitle: 'EARN POINTS ON EVERY ORDER',
      badge: '1400 GSM KAPPA EASEL',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'luxury',
      recommendedSizeId: 'kappa-a4',
    },
    {
      id: 'tts-botanical',
      title: 'Skincare Tester Desk',
      brand: 'TRY ME FREE',
      subtitle: 'PURE PLANT HYDRATION',
      badge: 'WIDE MINI STAND (A3)',
      boxColor: '#F3EFE6',
      accentColor: '#395B4A',
      inkColor: '#1D2B24',
      finish: 'matte',
      motif: 'botanical',
      recommendedSizeId: 'mini-a3',
    },
  ],
  'table-calendar': [
    {
      id: 'tcal-botanical',
      title: 'Botanical 2026 Desk',
      brand: '2026 BOTANICALS',
      subtitle: 'MONTHLY NATURE EDITIONS',
      badge: '250 GSM WIRO STAND',
      boxColor: '#F3EFE6',
      accentColor: '#395B4A',
      inkColor: '#1D2B24',
      finish: 'matte',
      motif: 'botanical',
      recommendedSizeId: 'compact-land',
    },
    {
      id: 'tcal-exec',
      title: 'Corporate Executive',
      brand: 'EXCEL PLANNER',
      subtitle: 'YEAR-ROUND DESK COMPANION',
      badge: '300 GSM + FOIL BASE',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'luxury',
      recommendedSizeId: 'exec-wiro',
    },
    {
      id: 'tcal-clinic',
      title: 'Physician Clinic Desk',
      brand: 'WELLNESS 2026',
      subtitle: 'PORTRAIT MEDICAL CALENDAR',
      badge: 'A5 PORTRAIT HARDBOARD',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'pharma',
      recommendedSizeId: 'portrait-tent',
    },
    {
      id: 'tcal-square',
      title: 'Studio CMYK Grid',
      brand: 'DESIGN NOTES',
      subtitle: 'MODERN SQUARE CALENDAR',
      badge: '180×180 MM TEXTURED',
      boxColor: '#FAF6EE',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'bold',
      recommendedSizeId: 'square-desk',
    },
  ],
  'wall-calendar': [
    {
      id: 'wcal-corporate',
      title: 'Corporate 12-Sheet',
      brand: '2026 YEAR PLANNER',
      subtitle: 'FULL CORPORATE HOLIDAYS',
      badge: '15×20 IN · WIRO HANGER',
      boxColor: '#FFFFFF',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'bold',
      recommendedSizeId: 'wall-15x20',
    },
    {
      id: 'wcal-clinic',
      title: 'Clinic Health Wall',
      brand: 'DAILY WELLNESS',
      subtitle: 'CLINIC REFERENCE EDITION',
      badge: '12×18 IN ART PAPER',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'pharma',
      recommendedSizeId: 'wall-12x18',
    },
    {
      id: 'wcal-heritage',
      title: 'Executive Heritage',
      brand: 'HERITAGE INDIA',
      subtitle: 'LIMITED COLLECTOR SHEETS',
      badge: '18×23 IN + EYELET',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'luxury',
      recommendedSizeId: 'wall-18x23',
    },
    {
      id: 'wcal-poster',
      title: 'Distributor Poster',
      brand: 'TRADE CALENDAR',
      subtitle: 'SINGLE-SHEET METAL RIM',
      badge: '20×30 IN TIN RIM',
      boxColor: '#1E2D59',
      accentColor: '#F7D117',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'minimal',
      recommendedSizeId: 'wall-20x30',
    },
  ],
  diary: [
    {
      id: 'dry-obsidian',
      title: 'Obsidian Executive',
      brand: 'EXECUTIVE 2026',
      subtitle: 'HARDCOVER PU · GOLD FOIL',
      badge: 'A5 DATED · 368 PAGES',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'luxury',
      recommendedSizeId: 'a5-exec',
    },
    {
      id: 'dry-indigo',
      title: 'Royal Board Planner',
      brand: 'LEADERSHIP EDITION',
      subtitle: 'LINEN CASEBOUND JOURNAL',
      badge: 'B5 MANAGER SIZE',
      boxColor: '#1E2D59',
      accentColor: '#E6D6C1',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'minimal',
      recommendedSizeId: 'b5-manager',
    },
    {
      id: 'dry-sage',
      title: 'Botanical Hardcover',
      brand: 'FIELD NOTES',
      subtitle: 'UNCOATED CREAM MAPLITHO',
      badge: 'A4 STUDIO JOURNAL',
      boxColor: '#395B4A',
      accentColor: '#E6D6C1',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'botanical',
      recommendedSizeId: 'a4-planner',
    },
    {
      id: 'dry-pocket',
      title: 'Pocket Field Diary',
      brand: 'SALES EDITION',
      subtitle: 'COMPACT TRAVEL ORGANIZER',
      badge: '110×165 MM SOFT PU',
      boxColor: '#C79B6B',
      accentColor: '#111318',
      inkColor: '#111318',
      finish: 'kraft',
      motif: 'kraft',
      recommendedSizeId: 'pocket-diary',
    },
  ],
  'gum-writing-pad': [
    {
      id: 'pad-hotel',
      title: 'Grand Hotel Note Pad',
      brand: 'GRAND RESIDENCY',
      subtitle: 'GUEST DESK WRITING PAD',
      badge: 'A5 · 90 GSM UNCOATED',
      boxColor: '#FAF6EE',
      accentColor: '#D4AF37',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'luxury',
      recommendedSizeId: 'a5-hotel',
    },
    {
      id: 'pad-rx',
      title: 'Physician Rx Pad',
      brand: 'DR. CONSULT PAD',
      subtitle: 'TEAR-OFF CLINICAL HEADER',
      badge: '100 GSM MAPLITHO',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'pharma',
      recommendedSizeId: 'a5-hotel',
    },
    {
      id: 'pad-conf',
      title: 'Summit Boardroom Pad',
      brand: 'ANNUAL SUMMIT',
      subtitle: 'TOP-GUMMED CONFERENCE NOTES',
      badge: 'A4 · 400 GSM BACK',
      boxColor: '#FFFFFF',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'bold',
      recommendedSizeId: 'a4-conference',
    },
    {
      id: 'pad-memo',
      title: 'Pocket Hospital Slip',
      brand: 'RECEPTION MEMO',
      subtitle: 'QUICK APPOINTMENT PAD',
      badge: 'A6 · 50 SHEETS',
      boxColor: '#F3EFE6',
      accentColor: '#395B4A',
      inkColor: '#1D2B24',
      finish: 'matte',
      motif: 'minimal',
      recommendedSizeId: 'a6-memo',
    },
  ],
  pen: [
    {
      id: 'pen-cobalt',
      title: 'Cobalt Exec Metallic',
      brand: 'EXCEL EXECUTIVE',
      subtitle: 'LASER ENGRAVED BARREL',
      badge: '40×6 MM METAL LASER',
      boxColor: '#1E2D59',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'metpet',
      motif: 'luxury',
      recommendedSizeId: 'metal-laser',
    },
    {
      id: 'pen-clinic',
      title: 'Clinic Rx Click Pen',
      brand: 'CAREVITA RX',
      subtitle: 'ABS PLASTIC BARREL PRINT',
      badge: '45×7 MM UV IMPRINT',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'pharma',
      recommendedSizeId: 'plastic-barrel',
    },
    {
      id: 'pen-noir',
      title: 'Matte Noir Soft-Touch',
      brand: 'ATELIER NOIR',
      subtitle: 'MATTE CHROME TRIM PEN',
      badge: 'CLIP + BARREL ZONE',
      boxColor: '#181B22',
      accentColor: '#D8006C',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'minimal',
      recommendedSizeId: 'clip-zone',
    },
    {
      id: 'pen-wrap',
      title: '360° Brand Pop Pen',
      brand: 'EXCEL PRINT EXPO',
      subtitle: 'FULL-WRAP ROTARY CMYK',
      badge: '80×28 MM FULL BARREL',
      boxColor: '#FAF6EE',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'bold',
      recommendedSizeId: 'wrap-360',
    },
  ],
};

const BUILT_SAMPLES_CACHE: Record<string, ProductSampleMockup[]> = {};

export function getSampleMockupsForProduct(
  productId: string,
  dimensions?: NormalizedBoxDimensions,
  artworkOrientation?: ArtworkOrientation,
  sizeId?: string,
): ProductSampleMockup[] {
  const orientationKey = artworkOrientation ?? 'auto';
  const sizeKey = sizeId ?? '';
  const cacheKey = dimensions
    ? `${productId}::${dimensions.width.toFixed(3)}x${dimensions.height.toFixed(3)}x${dimensions.depth.toFixed(3)}::${orientationKey}::${sizeKey}`
    : `${productId}::${orientationKey}::${sizeKey}`;
  if (BUILT_SAMPLES_CACHE[cacheKey]) {
    return BUILT_SAMPLES_CACHE[cacheKey];
  }
  const profile = getMockup3DProfile(productId);
  const seeds =
    SAMPLE_SEEDS_BY_PRODUCT[productId] ?? SAMPLE_SEEDS_BY_PRODUCT.monocarton;
  const built: ProductSampleMockup[] = seeds.map((seed) => ({
    ...seed,
    productId,
    faces: buildSixSampleFaces(
      seed,
      productId,
      profile.archetype,
      dimensions,
      artworkOrientation,
      sizeId,
    ),
  }));
  BUILT_SAMPLES_CACHE[cacheKey] = built;
  return built;
}

export function formatOrderSummaryFor3D(
  productId: string,
  sizeId: string,
  unit: SizeUnit,
  finish: MaterialFinish,
  hasCustomArtwork: boolean,
): string {
  const product = PRODUCTS.find((p) => p.id === productId);
  const spec = getMockupByProductId(productId);
  const size =
    spec?.standardSizes.find((s) => s.id === sizeId) ?? spec?.standardSizes[0];
  const finishLabel =
    MATERIAL_FINISHES.find((f) => f.id === finish)?.label ?? finish;
  const dimText = size ? (unit === 'mm' ? size.mm : size.inches) : '';
  return `3D Mockup Sample Request: ${product?.name ?? productId} — ${
    size?.label ?? sizeId
  } (${dimText}), Finish: ${finishLabel}${
    hasCustomArtwork ? ' [Custom artwork previewed in 3D Studio]' : ''
  }`;
}
