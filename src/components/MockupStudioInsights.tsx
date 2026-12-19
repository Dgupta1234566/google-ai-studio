import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Camera,
  Check,
  CheckSquare,
  ClipboardCopy,
  Download,
  FileCode2,
  Grid2x2,
  Layers,
  Package,
  Printer,
  RotateCcw,
  Square,
} from 'lucide-react';
import { PRODUCTS, ProductItem } from '../data/catalog';
import {
  ProductMockupSpec,
  SizeUnit,
  StandardSizeOption,
  buildDielineSvg,
  formatMockupDimensions,
} from '../data/mockups';
import {
  FaceArtworkMap,
  MATERIAL_FINISHES,
  MaterialFinish,
  Mockup3DProfile,
  formatOrderSummaryFor3D,
} from '../data/mockup3d';
import { AppRoute } from './Navbar';
import { MockupVisual } from './MockupVisual';

interface MockupStudioInsightsProps {
  product: ProductItem;
  spec: ProductMockupSpec;
  activeSize: StandardSizeOption;
  profile: Mockup3DProfile;
  unit: SizeUnit;
  finish: MaterialFinish;
  faceArtworks: FaceArtworkMap;
  hasAnyCustomPhoto: boolean;
  onSelectSize: (sizeId: string) => void;
  onSelectProduct: (productId: string) => void;
  onFocusFace: (faceId: Mockup3DProfile['editableFaces'][number]['id']) => void;
  onDownloadSnapshot: () => void;
  onNavigate: (path: AppRoute, prefill?: string) => void;
}

type InsightsTab = 'specs' | 'export' | 'planner';

const RUN_QUANTITIES = [500, 1000, 2500, 5000, 10000, 25000] as const;

const PACKING_OPTIONS = [
  { id: 'flat', label: 'Flat Packed', note: 'Lowest freight volume' },
  { id: 'assembled', label: 'Pre-Glued / Ready', note: 'Ready to use out of box' },
  { id: 'bundled', label: 'Shrink Bundled', note: 'Grouped sets of 50 / 100' },
] as const;

const ADDON_FINISHES_BY_CATEGORY: Record<
  ProductItem['category'],
  { id: string; label: string; note: string }[]
> = {
  Packaging: [
    { id: 'spot-uv', label: 'Spot UV', note: 'Raised gloss highlights' },
    { id: 'foil', label: 'Gold / Silver Foil', note: 'Metallic hot stamping' },
    { id: 'emboss', label: 'Emboss / Deboss', note: 'Tactile raised logo' },
    { id: 'window', label: 'Window Patching', note: 'Clear PET product view' },
  ],
  'Marketing & Display': [
    { id: 'spot-uv', label: 'Spot UV', note: 'Logo pop under store light' },
    { id: 'foil', label: 'Metallic Foil', note: 'High-impact title trim' },
    { id: 'uv-coat', label: 'Weather-Resistant Coat', note: 'Outdoor / retail durability' },
    { id: 'die-cut', label: 'Custom Die-Cut Shape', note: 'Contour trimmed outline' },
  ],
  'Corporate & Stationery': [
    { id: 'spot-uv', label: 'Spot UV Cover', note: 'Executive gloss contrast' },
    { id: 'foil', label: 'Foil Stamping', note: 'Cover branding & year' },
    { id: 'emboss', label: 'Blind Deboss', note: 'Subtle pressed emblem' },
    { id: 'rounded', label: 'Rounded Corners', note: 'Smooth edge finishing' },
  ],
};

function getPrePressChecklist(
  product: ProductItem,
  spec: ProductMockupSpec,
  size: StandardSizeOption,
) {
  const base = [
    {
      id: 'color-mode',
      label: 'Set artwork color mode to CMYK',
      detail: 'Convert RGB assets and tag any Pantone spot inks.',
    },
    {
      id: 'bleed',
      label: `Extend bleed past cut lines (${size.bleed})`,
      detail: 'Keep key text and logos safely inside the cyan fold/safe line.',
    },
    {
      id: 'resolution',
      label: 'Use 300+ DPI photos & linked graphics',
      detail: 'Avoid screenshots or low-resolution web images for crisp press output.',
    },
    {
      id: 'fonts',
      label: 'Outline all fonts to vector curves',
      detail: `Prevents font substitution when exporting ${spec.artworkFormat}.`,
    },
    {
      id: 'dieline',
      label: 'Place dieline on a separate overprint layer',
      detail: 'Do not merge cut or crease lines into printable background artwork.',
    },
  ];

  const productSpecific = (() => {
    if (product.id === 'table-calendar' || product.id === 'wall-calendar') {
      return {
        id: 'specific-calendar',
        label: 'Verify all 12 monthly photos & 2026 dates',
        detail: 'Leave clear top margin for wiro punching and hanging loop.',
      };
    }
    if (product.id === 'shrink-film') {
      return {
        id: 'specific-shrink',
        label: 'Account for container curve & heat shrink warp',
        detail: 'Check vertical distortion near bottle shoulders and cap neck bands.',
      };
    }
    if (product.id === 'bunting') {
      return {
        id: 'specific-bunting',
        label: 'Keep logos clear of diagonal pennant trim edges',
        detail: 'Reserve top ribbon margin for string stitching and tape.',
      };
    }
    if (product.id === 'pen') {
      return {
        id: 'specific-pen',
        label: 'Check minimum stroke weight & vector logo width',
        detail: 'Single-color screen and UV imprints read sharpest with bold type.',
      };
    }
    if (product.id === 'rigid-box') {
      return {
        id: 'specific-rigid',
        label: 'Confirm wrap turn-in & magnetic flap clearance',
        detail: 'Extend background pattern evenly around board edges and inner lips.',
      };
    }
    return {
      id: 'specific-barcode',
      label: 'Verify barcodes, batch coding & legal markings',
      detail: 'Maintain quiet zone around EAN/QR codes for reliable retail scanning.',
    };
  })();

  return [...base, productSpecific];
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Image failed to load'));
    img.src = src;
  });
}

function drawRoundedContain(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
  const boxAspect = w / Math.max(1, h);
  let dw = w;
  let dh = h;
  if (aspect > boxAspect) {
    dh = w / aspect;
  } else {
    dw = h * aspect;
  }
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}

export function MockupStudioInsights({
  product,
  spec,
  activeSize,
  profile,
  unit,
  finish,
  faceArtworks,
  hasAnyCustomPhoto,
  onSelectSize,
  onSelectProduct,
  onFocusFace,
  onDownloadSnapshot,
  onNavigate,
}: MockupStudioInsightsProps) {
  const [activeTab, setActiveTab] = useState<InsightsTab>('specs');
  const [copiedSpec, setCopiedSpec] = useState(false);
  const [isExportingSheet, setIsExportingSheet] = useState(false);
  const [sheetError, setSheetError] = useState<string | null>(null);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [quantity, setQuantity] = useState<number>(2500);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [packingMode, setPackingMode] = useState<(typeof PACKING_OPTIONS)[number]['id']>('flat');

  useEffect(() => {
    setCheckedIds({});
    setSelectedAddons([]);
    setSheetError(null);
  }, [product.id]);

  const checklist = useMemo(
    () => getPrePressChecklist(product, spec, activeSize),
    [product, spec, activeSize],
  );
  const checkedCount = checklist.filter((item) => checkedIds[item.id]).length;
  const finishInfo = MATERIAL_FINISHES.find((f) => f.id === finish);
  const addonOptions = ADDON_FINISHES_BY_CATEGORY[product.category];
  const dimensionText = formatMockupDimensions(activeSize, unit);

  const relatedProducts = useMemo(
    () =>
      PRODUCTS.filter(
        (item) => item.category === product.category && item.id !== product.id,
      ).slice(0, 4),
    [product.category, product.id],
  );

  const productionGuidance = useMemo(() => {
    if (quantity <= 1000) {
      return {
        method: 'Digital Short-Run / Offset Proof',
        turnaround: '4 – 6 working days',
        note: 'Ideal for pilot launches, events, and fast approvals with minimal plate setup.',
      };
    }
    if (quantity <= 5000) {
      return {
        method: 'Sheetfed CMYK Offset Print',
        turnaround: '7 – 10 working days',
        note: 'Balanced unit economics with true Pantone ink matching and specialty lamination.',
      };
    }
    return {
      method: 'High-Volume Automated Offset',
      turnaround: '10 – 15 working days',
      note: 'Best per-piece cost with dedicated die-cutting, automated gluing, and batch QC.',
    };
  }, [quantity]);

  const handleDownloadDielineSvg = () => {
    const svgText = buildDielineSvg(product.name, spec, activeSize, unit);
    const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${product.id}-${activeSize.id}-dieline.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopySpec = async () => {
    const summary = [
      `Product: ${product.number} · ${product.name}`,
      `Structure: ${spec.structureType}`,
      `Size: ${activeSize.label} (${dimensionText})`,
      `Format: ${spec.dimensionFormat}`,
      `Material: ${activeSize.material}`,
      `Finish: ${finishInfo?.label ?? finish} (${finishInfo?.spec ?? ''})`,
      `Bleed & Margin: ${activeSize.bleed}`,
      `Artwork File: ${spec.artworkFormat}`,
      `Typical Use: ${activeSize.useCase}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopiedSpec(true);
      window.setTimeout(() => setCopiedSpec(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = summary;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopiedSpec(true);
        window.setTimeout(() => setCopiedSpec(false), 2000);
      } catch {
        setCopiedSpec(false);
      }
      document.body.removeChild(textarea);
    }
  };

  const handleDownloadProofSheet = async () => {
    setIsExportingSheet(true);
    setSheetError(null);
    try {
      const W = 1800;
      const H = 1220;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');

      // Background
      ctx.fillStyle = '#FAF8F4';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#111318';
      ctx.lineWidth = 3;
      ctx.strokeRect(28, 28, W - 56, H - 56);

      // CMYK color registration bars
      const cmyk = ['#00A8E8', '#D8006C', '#F7D117', '#111318'];
      cmyk.forEach((hex, idx) => {
        ctx.fillStyle = hex;
        ctx.fillRect(28 + idx * 80, 28, 80, 10);
      });

      // Header
      ctx.fillStyle = '#111318';
      ctx.font = 'bold 34px Arial, sans-serif';
      ctx.fillText(
        `${product.number} · ${product.name.toUpperCase()} — 6-SIDE ARTWORK PROOF SHEET`,
        60,
        96,
      );
      ctx.fillStyle = '#D8006C';
      ctx.font = 'bold 20px monospace';
      ctx.fillText(
        `${activeSize.label} (${dimensionText})  |  ${activeSize.material}  |  ${finishInfo?.label ?? finish}`,
        60,
        132,
      );
      ctx.strokeStyle = 'rgba(17,19,24,0.16)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(60, 158);
      ctx.lineTo(W - 60, 158);
      ctx.stroke();

      // 3x2 grid for editable faces
      const faces = profile.editableFaces.slice(0, 6);
      const cols = 3;
      const padX = 60;
      const gapX = 32;
      const gapY = 30;
      const gridTop = 190;
      const cellW = Math.floor((W - padX * 2 - gapX * (cols - 1)) / cols);
      const cellH = 420;

      for (let i = 0; i < faces.length; i++) {
        const face = faces[i];
        const cfg = faceArtworks[face.id];
        const col = i % cols;
        const row = Math.floor(i / cols);
        const x = padX + col * (cellW + gapX);
        const y = gridTop + row * (cellH + gapY);

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x, y, cellW, cellH);
        ctx.strokeStyle = 'rgba(17,19,24,0.22)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, cellW, cellH);

        // Panel swatch / art area
        const artPad = 18;
        const headerH = 44;
        const artX = x + artPad;
        const artY = y + headerH + 8;
        const artW = cellW - artPad * 2;
        const artH = cellH - headerH - artPad - 12;

        ctx.fillStyle = cfg.backgroundColor || '#FAF8F4';
        ctx.fillRect(artX, artY, artW, artH);
        ctx.strokeStyle = 'rgba(17,19,24,0.12)';
        ctx.lineWidth = 1;
        ctx.strokeRect(artX, artY, artW, artH);

        if (cfg.imageDataUrl) {
          try {
            const img = await loadImageElement(cfg.imageDataUrl);
            drawRoundedContain(ctx, img, artX + 10, artY + 10, artW - 20, artH - 20);
          } catch {
            ctx.fillStyle = '#525866';
            ctx.font = 'bold 16px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('PREVIEW UNAVAILABLE', artX + artW / 2, artY + artH / 2);
            ctx.textAlign = 'left';
          }
        } else {
          ctx.fillStyle = '#525866';
          ctx.font = 'bold 16px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(
            `BASE COLOUR (${(cfg.backgroundColor || '#FAF8F4').toUpperCase()})`,
            artX + artW / 2,
            artY + artH / 2,
          );
          ctx.textAlign = 'left';
        }

        // Panel title bar
        ctx.fillStyle = '#111318';
        ctx.font = 'bold 18px monospace';
        ctx.fillText(face.label.toUpperCase(), x + artPad, y + 32);
        ctx.fillStyle = '#525866';
        ctx.font = '14px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(
          cfg.imageDataUrl ? 'ARTWORK ATTACHED' : 'BLANK FACE',
          x + cellW - artPad,
          y + 31,
        );
        ctx.textAlign = 'left';
      }

      // Footer
      ctx.strokeStyle = 'rgba(17,19,24,0.16)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(60, H - 104);
      ctx.lineTo(W - 60, H - 104);
      ctx.stroke();

      ctx.fillStyle = '#111318';
      ctx.font = 'bold 17px Arial, sans-serif';
      ctx.fillText(
        'EXCEL PRINT AND PACKS PVT. LTD.  ·  A-55, Basement, Naraina Industrial Area Phase 1, Naraina, Delhi - 110028',
        60,
        H - 64,
      );
      ctx.fillStyle = '#525866';
      ctx.font = '15px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${spec.artworkFormat}  ·  ${activeSize.bleed}`, W - 60, H - 64);
      ctx.textAlign = 'left';

      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = `${product.id}-${activeSize.id}-6side-proof-sheet.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      setSheetError('Could not generate the proof sheet right now. Try downloading the 3D PNG or SVG dieline instead.');
    } finally {
      setIsExportingSheet(false);
    }
  };

  const handleDownloadFaceImage = (
    faceId: Mockup3DProfile['editableFaces'][number]['id'],
    shortLabel: string,
  ) => {
    const src = faceArtworks[faceId].imageDataUrl;
    if (!src) return;
    const isSvg = src.startsWith('data:image/svg+xml');
    const ext = isSvg ? 'svg' : 'png';
    const link = document.createElement('a');
    link.href = src;
    link.download = `${product.id}-${activeSize.id}-${shortLabel.toLowerCase().replace(/\s+/g, '-')}.${ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const buildPlannerPrefill = () => {
    const base = formatOrderSummaryFor3D(
      product.id,
      activeSize.id,
      unit,
      finish,
      hasAnyCustomPhoto,
    );
    const addonLabels = addonOptions
      .filter((a) => selectedAddons.includes(a.id))
      .map((a) => a.label);
    const packingLabel =
      PACKING_OPTIONS.find((p) => p.id === packingMode)?.label ?? packingMode;
    return [
      base,
      `Estimated Quantity: ${quantity.toLocaleString('en-IN')} units`,
      `Recommended Press: ${productionGuidance.method}`,
      `Packing Preference: ${packingLabel}`,
      addonLabels.length > 0 ? `Optional Add-Ons: ${addonLabels.join(', ')}` : null,
      `Pre-Press Checklist: ${checkedCount}/${checklist.length} ready`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  return (
    <div
      data-testid="studio-insights-section"
      className="space-y-5"
    >
      {/* Tabbed Technical Workbench directly beneath Side Artwork Preview */}
      <div className="bg-white dark:bg-[#181B22] border border-[#111318]/14 dark:border-[#FAF8F4]/14 overflow-hidden">
        {/* Workbench Tabs */}
        <div className="px-4 py-2.5 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-[#FAF8F4]/75 dark:bg-[#14171E] flex flex-wrap items-center justify-between gap-2">
          <div
            role="tablist"
            aria-label="Mockup technical details"
            className="flex flex-wrap items-center gap-1.5"
          >
            {(
              [
                { id: 'specs', label: 'Dieline & Specs', icon: FileCode2 },
                { id: 'export', label: 'Pre-Press & Export', icon: CheckSquare },
                { id: 'planner', label: 'Production Planner', icon: Printer },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-testid={`studio-insights-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                      : 'bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/16 dark:border-[#FAF8F4]/18 hover:border-[#D8006C] hover:text-[#D8006C]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <span className="font-mono-tech text-[10px] text-[#525866] dark:text-[#9CA3AF] tabular-nums whitespace-nowrap">
            {product.number} · {activeSize.label}
          </span>
        </div>

        {/* Tab 1: Live 2D Dieline Schematic & Print Specifications */}
        {activeTab === 'specs' && (
          <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            {/* Live 2D Blueprint Preview */}
            <div className="md:col-span-5 flex flex-col border border-[#111318]/14 dark:border-[#FAF8F4]/14 overflow-hidden">
              <div className="flex-1 min-h-[225px]">
                <MockupVisual
                  product={product}
                  spec={spec}
                  selectedSize={activeSize}
                  unit={unit}
                  viewMode="blueprint"
                />
              </div>
              <div className="px-3 py-2 border-t border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-white dark:bg-[#181B22] flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#525866] dark:text-[#9CA3AF] truncate">
                  2D Structural Dieline
                </span>
                <button
                  type="button"
                  data-testid="insights-download-svg-btn"
                  onClick={handleDownloadDielineSvg}
                  className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em] text-[#D8006C] hover:text-[#B8005B] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3 h-3" aria-hidden="true" />
                  <span>SVG</span>
                </button>
              </div>
            </div>

            {/* Print Specification Matrix + Quick Export Row */}
            <div className="md:col-span-7 flex flex-col justify-between gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
                <div className="pb-2.5 border-b border-[#111318]/10 dark:border-[#FAF8F4]/10">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#525866] dark:text-[#9CA3AF]">
                    Structure Type
                  </div>
                  <div className="text-sm font-semibold text-[#111318] dark:text-[#FAF8F4] mt-0.5 leading-snug">
                    {spec.structureType}
                  </div>
                </div>

                <div className="pb-2.5 border-b border-[#111318]/10 dark:border-[#FAF8F4]/10">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#525866] dark:text-[#9CA3AF]">
                    Dimensions ({spec.dimensionFormat})
                  </div>
                  <div className="text-sm font-bold font-mono-tech tabular-nums text-[#111318] dark:text-[#FAF8F4] mt-0.5">
                    {dimensionText}
                  </div>
                </div>

                <div className="pb-2.5 border-b border-[#111318]/10 dark:border-[#FAF8F4]/10">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#525866] dark:text-[#9CA3AF]">
                    Material / Stock
                  </div>
                  <div className="text-sm font-medium text-[#111318] dark:text-[#FAF8F4] mt-0.5 leading-snug">
                    {activeSize.material}
                  </div>
                </div>

                <div className="pb-2.5 border-b border-[#111318]/10 dark:border-[#FAF8F4]/10">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#525866] dark:text-[#9CA3AF]">
                    Selected Finish
                  </div>
                  <div className="text-sm font-medium text-[#111318] dark:text-[#FAF8F4] mt-0.5 leading-snug">
                    {finishInfo?.label ?? finish}
                    <span className="text-[#525866] dark:text-[#9CA3AF] font-normal">
                      {' '}· {finishInfo?.spec}
                    </span>
                  </div>
                </div>

                <div className="pb-2.5 border-b border-[#111318]/10 dark:border-[#FAF8F4]/10">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#525866] dark:text-[#9CA3AF]">
                    Bleed &amp; Safe Margin
                  </div>
                  <div className="text-sm font-medium text-[#111318] dark:text-[#FAF8F4] mt-0.5">
                    {activeSize.bleed}
                  </div>
                </div>

                <div className="pb-2.5 border-b border-[#111318]/10 dark:border-[#FAF8F4]/10">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#525866] dark:text-[#9CA3AF]">
                    Artwork File Spec
                  </div>
                  <div className="text-sm font-medium text-[#111318] dark:text-[#FAF8F4] mt-0.5 leading-snug">
                    {spec.artworkFormat}
                  </div>
                </div>

                <div className="sm:col-span-2 pb-1">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#525866] dark:text-[#9CA3AF]">
                    Typical Application
                  </div>
                  <div className="text-sm text-[#111318] dark:text-[#FAF8F4] mt-0.5">
                    {activeSize.useCase}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                <button
                  type="button"
                  data-testid="insights-proof-sheet-btn"
                  disabled={isExportingSheet}
                  onClick={() => void handleDownloadProofSheet()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#111318] hover:bg-[#D8006C] disabled:opacity-60 text-white dark:bg-[#FAF8F4] dark:text-[#111318] dark:hover:bg-[#D8006C] dark:hover:text-white font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <Grid2x2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isExportingSheet ? 'Generating…' : 'Download 6-Side Proof'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadDielineSvg}
                  className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#111318]/20 dark:border-[#FAF8F4]/20 bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C] font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <FileCode2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Dieline SVG</span>
                </button>

                <button
                  type="button"
                  data-testid="insights-copy-spec-btn"
                  onClick={() => void handleCopySpec()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#111318]/20 dark:border-[#FAF8F4]/20 bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C] font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  {copiedSpec ? (
                    <Check className="w-3.5 h-3.5 text-[#D8006C]" aria-hidden="true" />
                  ) : (
                    <ClipboardCopy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{copiedSpec ? 'Copied' : 'Copy Spec'}</span>
                </button>
              </div>
              {sheetError && (
                <p className="text-xs text-[#D8006C]">{sheetError}</p>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Pre-Press Checklist & Individual Face Exports */}
        {activeTab === 'export' && (
          <div className="p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display font-bold text-sm uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4]">
                  Pre-Press Readiness Checklist
                </h3>
                <p className="text-xs text-[#525866] dark:text-[#9CA3AF]">
                  Verify print artwork requirements for {product.name} before production.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  data-testid="prepress-progress-label"
                  className="font-mono-tech text-[11px] font-bold tabular-nums text-[#D8006C]"
                >
                  {checkedCount} / {checklist.length} Checked
                </span>
                {checkedCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setCheckedIds({})}
                    className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#525866] dark:text-[#9CA3AF] hover:text-[#D8006C] cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>

            <div className="w-full h-1.5 bg-[#111318]/10 dark:bg-[#FAF8F4]/12 overflow-hidden">
              <div
                className="h-full bg-[#D8006C] transition-transform origin-left duration-200"
                style={{
                  transform: `scaleX(${checklist.length ? checkedCount / checklist.length : 0})`,
                }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {checklist.map((item) => {
                const isChecked = Boolean(checkedIds[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-testid={`prepress-item-${item.id}`}
                    aria-pressed={isChecked}
                    onClick={() =>
                      setCheckedIds((prev) => ({
                        ...prev,
                        [item.id]: !prev[item.id],
                      }))
                    }
                    className={`flex items-start gap-2.5 p-3 border text-left transition-colors cursor-pointer ${
                      isChecked
                        ? 'bg-[#FAF8F4] dark:bg-[#14171E] border-[#D8006C]/55'
                        : 'bg-white dark:bg-[#181B22] border-[#111318]/14 dark:border-[#FAF8F4]/14 hover:border-[#D8006C]'
                    }`}
                  >
                    {isChecked ? (
                      <CheckSquare
                        className="w-4 h-4 text-[#D8006C] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <Square
                        className="w-4 h-4 text-[#525866] dark:text-[#9CA3AF] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <div className="min-w-0">
                      <div
                        className={`text-xs font-semibold leading-snug ${
                          isChecked
                            ? 'text-[#111318] dark:text-[#FAF8F4]'
                            : 'text-[#111318] dark:text-[#FAF8F4]'
                        }`}
                      >
                        {item.label}
                      </div>
                      <div className="text-[11px] text-[#525866] dark:text-[#9CA3AF] mt-0.5 leading-snug">
                        {item.detail}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[#111318]/12 dark:border-[#FAF8F4]/12 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF]">
                  Export Artwork &amp; Mockup Files
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={onDownloadSnapshot}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#D8006C] hover:bg-[#B8005B] text-white font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>3D Snapshot PNG</span>
                  </button>
                  <button
                    type="button"
                    disabled={isExportingSheet}
                    onClick={() => void handleDownloadProofSheet()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#111318] hover:bg-[#D8006C] text-white dark:bg-[#FAF8F4] dark:text-[#111318] font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Grid2x2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>6-Side Proof PNG</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadDielineSvg}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#111318]/20 dark:border-[#FAF8F4]/20 text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C] font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FileCode2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Dieline SVG</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {profile.editableFaces.map((face) => {
                  const hasImg = Boolean(faceArtworks[face.id].imageDataUrl);
                  return (
                    <button
                      key={face.id}
                      type="button"
                      disabled={!hasImg}
                      onClick={() =>
                        handleDownloadFaceImage(face.id, face.shortLabel)
                      }
                      title={
                        hasImg
                          ? `Download ${face.label} artwork`
                          : `No artwork image on ${face.label}`
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#111318]/15 dark:border-[#FAF8F4]/18 bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C] disabled:opacity-40 disabled:cursor-not-allowed font-mono-tech text-[10px] font-semibold uppercase whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Download className="w-3 h-3" aria-hidden="true" />
                      <span>{face.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
              {sheetError && (
                <p className="text-xs text-[#D8006C]">{sheetError}</p>
              )}
            </div>
          </div>
        )}

        {/* Tab 3: Print Run Quantity & Finishing Planner */}
        {activeTab === 'planner' && (
          <div className="p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-7 space-y-4">
                {/* Quantity Selector */}
                <div>
                  <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] mb-1.5">
                    Estimated Order Quantity
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                    {RUN_QUANTITIES.map((qty) => {
                      const active = quantity === qty;
                      return (
                        <button
                          key={qty}
                          type="button"
                          data-testid={`planner-qty-${qty}`}
                          onClick={() => setQuantity(qty)}
                          className={`py-2 px-2 border font-mono-tech text-[11px] font-bold tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                              : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/18 hover:border-[#D8006C]'
                          }`}
                        >
                          {qty.toLocaleString('en-IN')}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Finishing Add-ons */}
                <div>
                  <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] mb-1.5">
                    Optional Finishing Enhancements
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {addonOptions.map((addon) => {
                      const active = selectedAddons.includes(addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleAddon(addon.id)}
                          className={`flex items-start gap-2 p-2.5 border text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#D8006C]/8 dark:bg-[#D8006C]/15 border-[#D8006C]'
                              : 'bg-[#FAF8F4] dark:bg-[#14171E] border-[#111318]/14 dark:border-[#FAF8F4]/14 hover:border-[#D8006C]'
                          }`}
                        >
                          {active ? (
                            <CheckSquare
                              className="w-3.5 h-3.5 text-[#D8006C] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          ) : (
                            <Square
                              className="w-3.5 h-3.5 text-[#525866] dark:text-[#9CA3AF] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          )}
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-[#111318] dark:text-[#FAF8F4] truncate">
                              {addon.label}
                            </div>
                            <div className="text-[10px] text-[#525866] dark:text-[#9CA3AF] truncate">
                              {addon.note}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Delivery Packing */}
                <div>
                  <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] mb-1.5">
                    Dispatch Packing Preference
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {PACKING_OPTIONS.map((opt) => {
                      const active = packingMode === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPackingMode(opt.id)}
                          className={`p-2 border text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                              : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/14 dark:border-[#FAF8F4]/18 hover:border-[#D8006C]'
                          }`}
                        >
                          <div className="font-mono-tech text-[10px] font-bold uppercase truncate">
                            {opt.label}
                          </div>
                          <div className="text-[10px] opacity-75 truncate mt-0.5">
                            {opt.note}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Production Recommendation Summary */}
              <div className="md:col-span-5 bg-[#FAF8F4] dark:bg-[#14171E] border border-[#111318]/14 dark:border-[#FAF8F4]/14 p-4 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[#D8006C]">
                    <Package className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Recommended Production Plan</span>
                  </div>

                  <div className="space-y-2.5 text-sm">
                    <div className="pb-2 border-b border-[#111318]/10 dark:border-[#FAF8F4]/10">
                      <div className="font-mono-tech text-[10px] uppercase text-[#525866] dark:text-[#9CA3AF]">
                        Print Method
                      </div>
                      <div
                        data-testid="planner-recommended-method"
                        className="font-semibold text-[#111318] dark:text-[#FAF8F4] mt-0.5"
                      >
                        {productionGuidance.method}
                      </div>
                    </div>

                    <div className="pb-2 border-b border-[#111318]/10 dark:border-[#FAF8F4]/10">
                      <div className="font-mono-tech text-[10px] uppercase text-[#525866] dark:text-[#9CA3AF]">
                        Typical Lead Time
                      </div>
                      <div className="font-bold font-mono-tech tabular-nums text-[#111318] dark:text-[#FAF8F4] mt-0.5">
                        {productionGuidance.turnaround}
                      </div>
                    </div>

                    <div className="pb-2 border-b border-[#111318]/10 dark:border-[#FAF8F4]/10">
                      <div className="font-mono-tech text-[10px] uppercase text-[#525866] dark:text-[#9CA3AF]">
                        Base Run Summary
                      </div>
                      <div className="text-xs text-[#111318] dark:text-[#FAF8F4] mt-0.5 leading-snug">
                        {quantity.toLocaleString('en-IN')} pcs · {activeSize.label} ({dimensionText}) · {finishInfo?.label ?? finish}
                      </div>
                    </div>

                    <p className="text-xs text-[#525866] dark:text-[#9CA3AF] leading-relaxed">
                      {productionGuidance.note}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  data-testid="planner-request-quote-btn"
                  onClick={() => onNavigate('/contact', buildPlannerPrefill())}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#D8006C] hover:bg-[#B8005B] text-white font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap transition-colors cursor-pointer"
                >
                  <span>Request Quote with Plan</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Always-Visible Standard Sizes Comparison Matrix + Related Products */}
      <div className="bg-white dark:bg-[#181B22] border border-[#111318]/14 dark:border-[#FAF8F4]/14 overflow-hidden">
        <div className="px-4 py-2.5 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-[#FAF8F4]/75 dark:bg-[#14171E] flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2">
            <Layers className="w-3.5 h-3.5 text-[#D8006C]" aria-hidden="true" />
            <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#111318] dark:text-[#FAF8F4]">
              Compare Standard Sizes · Click any row to load in 3D
            </span>
          </div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#525866] dark:text-[#9CA3AF] tabular-nums">
            {spec.standardSizes.length} Options · {unit}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-[#FAF8F4]/40 dark:bg-[#14171E]/60 font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#525866] dark:text-[#9CA3AF]">
                <th className="py-2 px-4 font-semibold">Format</th>
                <th className="py-2 px-3 font-semibold">Dimensions</th>
                <th className="py-2 px-3 font-semibold">Stock / Board</th>
                <th className="py-2 px-3 font-semibold">Bleed / Margin</th>
                <th className="py-2 px-4 font-semibold text-right">3D View</th>
              </tr>
            </thead>
            <tbody>
              {spec.standardSizes.map((size) => {
                const isSelected = size.id === activeSize.id;
                return (
                  <tr
                    key={size.id}
                    data-testid={`compare-size-row-${size.id}`}
                    onClick={() => {
                      onSelectSize(size.id);
                      onFocusFace('front');
                    }}
                    className={`border-b last:border-b-0 border-[#111318]/10 dark:border-[#FAF8F4]/10 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#D8006C]/7 dark:bg-[#D8006C]/14'
                        : 'hover:bg-[#FAF8F4] dark:hover:bg-[#14171E]'
                    }`}
                  >
                    <td className="py-2.5 px-4 text-xs font-semibold text-[#111318] dark:text-[#FAF8F4] whitespace-nowrap">
                      {size.label}
                    </td>
                    <td className="py-2.5 px-3 font-mono-tech text-xs font-bold tabular-nums text-[#111318] dark:text-[#FAF8F4] whitespace-nowrap">
                      {formatMockupDimensions(size, unit)}
                    </td>
                    <td className="py-2.5 px-3 text-xs text-[#525866] dark:text-[#9CA3AF] min-w-[160px]">
                      {size.material}
                    </td>
                    <td className="py-2.5 px-3 text-xs text-[#525866] dark:text-[#9CA3AF] whitespace-nowrap">
                      {size.bleed}
                    </td>
                    <td className="py-2.5 px-4 text-right whitespace-nowrap">
                      {isSelected ? (
                        <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-bold uppercase text-[#D8006C]">
                          <Check className="w-3 h-3" aria-hidden="true" />
                          Active
                        </span>
                      ) : (
                        <span className="font-mono-tech text-[10px] font-semibold uppercase text-[#525866] dark:text-[#9CA3AF]">
                          Load
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Related Products Quick Switcher */}
        {relatedProducts.length > 0 && (
          <div className="px-4 py-3 border-t border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-[#FAF8F4]/60 dark:bg-[#14171E]/60">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF]">
                More in {product.category}
              </span>
              <span className="font-mono-tech text-[10px] text-[#525866] dark:text-[#9CA3AF]">
                Instant 3D model switch
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {relatedProducts.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  data-testid={`related-product-btn-${rel.id}`}
                  onClick={() => onSelectProduct(rel.id)}
                  className="flex items-center gap-2 p-2 bg-white dark:bg-[#181B22] border border-[#111318]/14 dark:border-[#FAF8F4]/14 hover:border-[#D8006C] text-left transition-colors cursor-pointer"
                >
                  {rel.image && (
                    <img
                      src={rel.image}
                      alt={rel.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 object-cover border border-[#111318]/12 bg-white shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="font-mono-tech text-[9px] text-[#525866] dark:text-[#9CA3AF] tabular-nums leading-none">
                      {rel.number}
                    </div>
                    <div className="text-xs font-semibold text-[#111318] dark:text-[#FAF8F4] truncate mt-0.5">
                      {rel.name}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
