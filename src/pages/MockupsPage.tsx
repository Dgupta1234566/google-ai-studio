import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Box,
  Download,
  Image as ImageIcon,
  Layers,
  Maximize2,
  Ruler,
  X,
} from 'lucide-react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  ProductCategory,
  ProductItem,
  filterProductsByCategory,
  getCategoryCounts,
} from '../data/catalog';
import {
  SizeUnit,
  buildDielineSvg,
  formatMockupDimensions,
  getMockupByProductId,
} from '../data/mockups';
import { AppRoute } from '../components/Navbar';
import { CtaBanner } from '../components/CtaBanner';
import { MockupVisual } from '../components/MockupVisual';
import { Mockup3DStudio } from '../components/Mockup3DStudio';

interface MockupsPageProps {
  onNavigate: (path: AppRoute, prefill?: string) => void;
}

function triggerSvgDownload(filename: string, svgMarkup: string) {
  const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function MockupsPage({ onNavigate }: MockupsPageProps) {
  const [studioMode, setStudioMode] = useState<'2d' | '3d'>('2d');
  const [studioProductId, setStudioProductId] = useState<string>(PRODUCTS[0].id);
  const [selectedCategory, setSelectedCategory] = useState<
    ProductCategory | 'All'
  >('All');
  const [unit, setUnit] = useState<SizeUnit>('mm');
  const [globalViewMode, setGlobalViewMode] = useState<'blueprint' | 'photo'>(
    'blueprint',
  );
  const [cardViewOverrides, setCardViewOverrides] = useState<
    Record<string, 'blueprint' | 'photo'>
  >({});
  const [selectedSizeByProduct, setSelectedSizeByProduct] = useState<
    Record<string, string>
  >({});
  const [modalProduct, setModalProduct] = useState<ProductItem | null>(null);

  const openProductIn3D = (productId: string, sizeId?: string) => {
    setStudioProductId(productId);
    if (sizeId) {
      setSelectedSizeByProduct((prev) => ({ ...prev, [productId]: sizeId }));
    }
    setStudioMode('3d');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const counts = getCategoryCounts(PRODUCTS);

  useEffect(() => {
    if (!modalProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalProduct(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalProduct]);

  const categoriesToRender =
    selectedCategory === 'All'
      ? PRODUCT_CATEGORIES
      : [selectedCategory];

  const getSelectedSize = (productId: string) => {
    const spec = getMockupByProductId(productId);
    if (!spec) return null;
    const chosenId = selectedSizeByProduct[productId];
    return (
      spec.standardSizes.find((s) => s.id === chosenId) ??
      spec.standardSizes[0]
    );
  };

  const getCardViewMode = (productId: string) =>
    cardViewOverrides[productId] ?? globalViewMode;

  const toggleCardView = (productId: string) => {
    const current = getCardViewMode(productId);
    setCardViewOverrides((prev) => ({
      ...prev,
      [productId]: current === 'blueprint' ? 'photo' : 'blueprint',
    }));
  };

  const modalSpec = modalProduct ? getMockupByProductId(modalProduct.id) : null;
  const modalSelectedSize = modalProduct
    ? getSelectedSize(modalProduct.id)
    : null;

  return (
    <div>
      {/* Dotted Halftone Page Hero (compact in 3D mode so studio sits above the fold) */}
      <section className="bg-halftone-dots border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
        <div
          className={`max-w-[1600px] mx-auto px-4 sm:px-6 ${
            studioMode === '3d'
              ? 'py-5 sm:py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4'
              : 'py-10 sm:py-16 lg:py-20'
          }`}
        >
          <div>
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.22em] text-[#D8006C]">
              {PRODUCTS.length} Products · Standard Dielines &amp; Interactive 3D
            </p>
            <h1
              className={`mt-2 font-display font-black uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4] text-balance ${
                studioMode === '3d'
                  ? 'text-2xl sm:text-4xl leading-tight'
                  : 'text-3xl sm:text-5xl lg:text-6xl leading-[0.98] max-w-4xl'
              }`}
            >
              Mockups &amp; <span className="text-[#D8006C]">3D box preview</span>{' '}
              for every product.
            </h1>
            {studioMode === '2d' && (
              <p className="mt-4 sm:mt-5 text-sm sm:text-lg leading-relaxed text-[#4B5563] dark:text-[#D1D5DB] max-w-2xl">
                Compare industry-standard dimensions across all 21 products, download
                SVG dieline templates, or upload your photos into our interactive 3D
                Mockup Studio to inspect how your packaging looks in real time.
              </p>
            )}
          </div>

          <div
            className={`flex flex-wrap items-center gap-3 ${
              studioMode === '3d' ? 'shrink-0' : 'mt-6'
            }`}
          >
            <button
              type="button"
              onClick={() => setStudioMode('3d')}
              className={`inline-flex items-center gap-2.5 px-5 py-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                studioMode === '3d'
                  ? 'bg-[#111318] text-white dark:bg-[#FAF8F4] dark:text-[#111318]'
                  : 'bg-[#D8006C] hover:bg-[#B8005B] text-white'
              }`}
            >
              <Box className="w-4 h-4" />
              <span>3D Mockup Studio (Add Photos)</span>
            </button>
            <button
              type="button"
              onClick={() => setStudioMode('2d')}
              className={`inline-flex items-center gap-2.5 px-5 py-3 border-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                studioMode === '2d'
                  ? 'border-[#111318] bg-[#111318] text-white dark:border-[#FAF8F4] dark:bg-[#FAF8F4] dark:text-[#111318]'
                  : 'border-[#111318]/25 dark:border-[#FAF8F4]/25 text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C]'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>2D Dielines &amp; Sizes</span>
            </button>
          </div>
        </div>
      </section>

      {/* Mode Content: 3D Mockup Studio OR 2D Dieline Grid */}
      {studioMode === '3d' ? (
        <section className="max-w-[1600px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <Mockup3DStudio
            selectedProductId={studioProductId}
            selectedSizeId={getSelectedSize(studioProductId)?.id ?? ''}
            unit={unit}
            onSelectProduct={(nextPid, defaultSizeId) => {
              setStudioProductId(nextPid);
              setSelectedSizeByProduct((prev) =>
                prev[nextPid] ? prev : { ...prev, [nextPid]: defaultSizeId },
              );
            }}
            onSelectSize={(pid, sid) =>
              setSelectedSizeByProduct((prev) => ({ ...prev, [pid]: sid }))
            }
            onChangeUnit={setUnit}
            onNavigate={onNavigate}
          />
        </section>
      ) : (
        <>
          {/* Filter & Controls Toolbar */}
          <section className="border-b border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-white/80 dark:bg-[#15181F]">
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3.5 sm:py-4 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
              {/* Category Filters */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('All')}
                  className={`px-3 py-1.5 sm:px-4 sm:py-2 font-mono-tech text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    selectedCategory === 'All'
                      ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                      : 'bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/20 dark:border-[#FAF8F4]/20 hover:border-[#D8006C]'
                  }`}
                >
                  All ({PRODUCTS.length})
                </button>
                {PRODUCT_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3 py-1.5 sm:px-4 sm:py-2 font-mono-tech text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                          : 'bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/20 dark:border-[#FAF8F4]/20 hover:border-[#D8006C]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {/* Unit & Preview Mode Switchers */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <div
                  className="inline-flex border border-[#111318]/20 dark:border-[#FAF8F4]/20 bg-white dark:bg-[#181B22]"
                  role="group"
                  aria-label="Measurement unit"
                >
                  <button
                    type="button"
                    onClick={() => setUnit('mm')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      unit === 'mm'
                        ? 'bg-[#D8006C] text-white'
                        : 'text-[#111318] dark:text-[#FAF8F4] hover:bg-[#111318]/5 dark:hover:bg-[#FAF8F4]/10'
                    }`}
                  >
                    <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>mm</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnit('in')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      unit === 'in'
                        ? 'bg-[#D8006C] text-white'
                        : 'text-[#111318] dark:text-[#FAF8F4] hover:bg-[#111318]/5 dark:hover:bg-[#FAF8F4]/10'
                    }`}
                  >
                    <span>inches</span>
                  </button>
                </div>

                <div
                  className="inline-flex border border-[#111318]/20 dark:border-[#FAF8F4]/20 bg-white dark:bg-[#181B22]"
                  role="group"
                  aria-label="Mockup view mode"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setGlobalViewMode('blueprint');
                      setCardViewOverrides({});
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      globalViewMode === 'blueprint'
                        ? 'bg-[#111318] text-white dark:bg-[#FAF8F4] dark:text-[#111318]'
                        : 'text-[#111318] dark:text-[#FAF8F4] hover:bg-[#111318]/5 dark:hover:bg-[#FAF8F4]/10'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Dieline</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setGlobalViewMode('photo');
                      setCardViewOverrides({});
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      globalViewMode === 'photo'
                        ? 'bg-[#111318] text-white dark:bg-[#FAF8F4] dark:text-[#111318]'
                        : 'text-[#111318] dark:text-[#FAF8F4] hover:bg-[#111318]/5 dark:hover:bg-[#FAF8F4]/10'
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Photo</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Categorised Mockup Cards */}
          <section className="max-w-[1600px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-12 sm:space-y-16">
        {categoriesToRender.map((category) => {
          const items = filterProductsByCategory(PRODUCTS, category);
          const itemCount = String(counts[category]).padStart(2, '0');
          return (
            <div key={category}>
              <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
                <h2 className="font-display font-black text-xl sm:text-4xl tracking-tight uppercase text-[#111318] dark:text-[#FAF8F4]">
                  {category}
                </h2>
                <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#525866] dark:text-[#9CA3AF] shrink-0 tabular-nums">
                  {itemCount} mockups
                </span>
              </div>

              <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                {items.map((product) => {
                  const spec = getMockupByProductId(product.id);
                  const selectedSize = getSelectedSize(product.id);
                  if (!spec || !selectedSize) return null;

                  const viewMode = getCardViewMode(product.id);
                  const activeDimensions = formatMockupDimensions(
                    selectedSize,
                    unit,
                  );

                  return (
                    <article
                      key={product.id}
                      data-testid={`mockup-card-${product.id}`}
                      className="bg-white dark:bg-[#181B22] border border-[#111318]/12 dark:border-[#FAF8F4]/12 hover:border-[#D8006C] transition-colors flex flex-col"
                    >
                      {/* Top Visual Stage: Structural Dieline or Photo */}
                      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
                        <span className="absolute top-0 left-0 z-20 bg-[#111318] text-white font-mono-tech text-xs font-semibold px-3 py-1.5 tabular-nums">
                          {product.number}
                        </span>

                        <div className="absolute top-2.5 right-2.5 z-20 flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openProductIn3D(product.id, selectedSize.id)}
                            aria-label={`Open ${product.name} in 3D Studio`}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#D8006C] hover:bg-[#B8005B] text-white font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer"
                          >
                            <Box className="w-3.5 h-3.5" />
                            <span>3D View</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleCardView(product.id)}
                            aria-label={
                              viewMode === 'blueprint'
                                ? `Show product photo for ${product.name}`
                                : `Show dieline mockup for ${product.name}`
                            }
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white/95 dark:bg-[#111318]/90 text-[#111318] dark:text-[#FAF8F4] border border-[#111318]/20 dark:border-[#FAF8F4]/25 hover:border-[#D8006C] hover:text-[#D8006C] font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer"
                          >
                            {viewMode === 'blueprint' ? (
                              <>
                                <ImageIcon className="w-3.5 h-3.5" />
                                <span>Photo</span>
                              </>
                            ) : (
                              <>
                                <Layers className="w-3.5 h-3.5" />
                                <span>Dieline</span>
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => setModalProduct(product)}
                            aria-label={`Open full size chart for ${product.name}`}
                            className="inline-flex items-center justify-center w-8 h-8 bg-white/95 dark:bg-[#111318]/90 text-[#111318] dark:text-[#FAF8F4] border border-[#111318]/20 dark:border-[#FAF8F4]/25 hover:border-[#D8006C] hover:text-[#D8006C] transition-colors cursor-pointer"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <MockupVisual
                          product={product}
                          spec={spec}
                          selectedSize={selectedSize}
                          unit={unit}
                          viewMode={viewMode}
                        />
                      </div>

                      {/* Details & Interactive Standard Size Presets */}
                      <div className="p-4 sm:p-6 flex-1 flex flex-col">
                        <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF]">
                          <span className="text-[#D8006C] font-semibold">
                            {product.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{spec.dimensionFormat}</span>
                        </div>

                        <h3 className="mt-1.5 font-display font-black text-xl sm:text-2xl uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4]">
                          {product.name}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-[#4B5563] dark:text-[#9CA3AF]">
                          {spec.structureType}
                        </p>

                        {/* 4 Standard Size Options */}
                        <div className="mt-4">
                          <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#525866] dark:text-[#9CA3AF] mb-2">
                            Standard Sizes
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {spec.standardSizes.map((size) => {
                              const isSelected = size.id === selectedSize.id;
                              return (
                                <button
                                  key={size.id}
                                  type="button"
                                  onClick={() =>
                                    setSelectedSizeByProduct((prev) => ({
                                      ...prev,
                                      [product.id]: size.id,
                                    }))
                                  }
                                  className={`text-left px-3 py-2.5 border transition-colors cursor-pointer ${
                                    isSelected
                                      ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                                      : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
                                  }`}
                                >
                                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] opacity-80 truncate">
                                    {size.label}
                                  </div>
                                  <div className="mt-0.5 font-mono-tech text-xs font-bold tabular-nums truncate">
                                    {formatMockupDimensions(size, unit)}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Selected Size Technical Specs */}
                        <dl className="mt-4 pt-3.5 border-t border-[#111318]/10 dark:border-[#FAF8F4]/10 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs">
                          <div>
                            <dt className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF]">
                              Material / Stock
                            </dt>
                            <dd className="mt-0.5 font-medium text-[#111318] dark:text-[#FAF8F4]">
                              {selectedSize.material}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF]">
                              Bleed &amp; Margin
                            </dt>
                            <dd className="mt-0.5 font-medium text-[#111318] dark:text-[#FAF8F4]">
                              {selectedSize.bleed}
                            </dd>
                          </div>
                          <div className="sm:col-span-2">
                            <dt className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF]">
                              Typical Application
                            </dt>
                            <dd className="mt-0.5 text-[#4B5563] dark:text-[#D1D5DB]">
                              {selectedSize.useCase}
                            </dd>
                          </div>
                        </dl>

                        {/* Action Footer */}
                        <div className="mt-4 pt-3.5 border-t border-[#111318]/10 dark:border-[#FAF8F4]/10 flex flex-wrap items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              const svg = buildDielineSvg(
                                product.name,
                                spec,
                                selectedSize,
                                unit,
                              );
                              triggerSvgDownload(
                                `${product.id}-${selectedSize.id}-mockup.svg`,
                                svg,
                              );
                            }}
                            className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Download SVG</span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              onNavigate(
                                '/contact',
                                `Mockup / Sample request for ${product.name} — ${selectedSize.label} (${activeDimensions}, ${selectedSize.material})`,
                              )
                            }
                            className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D8006C] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>Order Dummy / Quote</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          );
        })}

        <div className="pt-2 sm:pt-4 flex flex-wrap items-center gap-4">
          <a
            href="/products"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/products');
            }}
            className="inline-flex items-center gap-3 px-5 py-3.5 sm:px-6 sm:py-4 border-2 border-[#111318] dark:border-[#FAF8F4] font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#FAF8F4] hover:bg-[#111318] hover:text-white dark:hover:bg-[#FAF8F4] dark:hover:text-[#111318] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Browse Full Product Catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
        </>
      )}

      {/* Enlarged Size Chart & Mockup Modal */}
      {modalProduct && modalSpec && modalSelectedSize && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${modalProduct.name} mockup specification`}
          onClick={() => setModalProduct(null)}
          className="fixed inset-0 z-50 bg-[#111318]/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-white dark:bg-[#181B22] border border-[#111318]/20 dark:border-[#FAF8F4]/20"
          >
            <div className="flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
              <div className="flex items-center gap-3 min-w-0">
                <span className="bg-[#111318] text-white font-mono-tech text-xs font-semibold px-2.5 py-1 shrink-0 tabular-nums">
                  {modalProduct.number}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display font-black text-lg sm:text-xl uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4] truncate">
                    {modalProduct.name} Mockup &amp; Sizes
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalProduct(null)}
                aria-label="Close mockup specification"
                className="p-1.5 text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
              <div className="aspect-[4/3] w-full border-b md:border-b-0 md:border-r border-[#111318]/12 dark:border-[#FAF8F4]/12">
                <MockupVisual
                  product={modalProduct}
                  spec={modalSpec}
                  selectedSize={modalSelectedSize}
                  unit={unit}
                  viewMode="blueprint"
                />
              </div>
              <div className="aspect-[4/3] w-full bg-[#F4F2EC] dark:bg-[#14171E] flex items-center justify-center">
                <MockupVisual
                  product={modalProduct}
                  spec={modalSpec}
                  selectedSize={modalSelectedSize}
                  unit={unit}
                  viewMode="photo"
                  photoFit="contain"
                />
              </div>
            </div>

            <div className="p-4 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tech uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF]">
                <span>{modalSpec.structureType}</span>
                <span className="text-[#D8006C]">{modalSpec.artworkFormat}</span>
              </div>

              <div className="overflow-x-auto border border-[#111318]/12 dark:border-[#FAF8F4]/12">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#FAF8F4] dark:bg-[#14171E] border-b border-[#111318]/12 dark:border-[#FAF8F4]/12 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF]">
                      <th className="py-2.5 px-3">Size Option</th>
                      <th className="py-2.5 px-3">Metric (mm)</th>
                      <th className="py-2.5 px-3">Imperial (in)</th>
                      <th className="py-2.5 px-3">Material / Stock</th>
                      <th className="py-2.5 px-3">Bleed / Margin</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#111318]/10 dark:divide-[#FAF8F4]/10">
                    {modalSpec.standardSizes.map((row) => {
                      const active = row.id === modalSelectedSize.id;
                      return (
                        <tr
                          key={row.id}
                          onClick={() =>
                            setSelectedSizeByProduct((prev) => ({
                              ...prev,
                              [modalProduct.id]: row.id,
                            }))
                          }
                          className={`cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#D8006C]/10 dark:bg-[#D8006C]/20'
                              : 'hover:bg-[#FAF8F4] dark:hover:bg-[#14171E]'
                          }`}
                        >
                          <td className="py-2.5 px-3 font-semibold text-[#111318] dark:text-[#FAF8F4]">
                            {row.label}
                          </td>
                          <td className="py-2.5 px-3 font-mono-tech text-xs tabular-nums text-[#111318] dark:text-[#FAF8F4]">
                            {row.mm}
                          </td>
                          <td className="py-2.5 px-3 font-mono-tech text-xs tabular-nums text-[#525866] dark:text-[#9CA3AF]">
                            {row.inches}
                          </td>
                          <td className="py-2.5 px-3 text-[#4B5563] dark:text-[#D1D5DB]">
                            {row.material}
                          </td>
                          <td className="py-2.5 px-3 text-[#4B5563] dark:text-[#D1D5DB]">
                            {row.bleed}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      const pid = modalProduct.id;
                      const sid = modalSelectedSize.id;
                      setModalProduct(null);
                      openProductIn3D(pid, sid);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-3 bg-[#111318] dark:bg-[#FAF8F4] text-white dark:text-[#111318] hover:opacity-90 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-opacity cursor-pointer"
                  >
                    <Box className="w-4 h-4" />
                    <span>Customize in 3D</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const svg = buildDielineSvg(
                        modalProduct.name,
                        modalSpec,
                        modalSelectedSize,
                        unit,
                      );
                      triggerSvgDownload(
                        `${modalProduct.id}-${modalSelectedSize.id}-mockup.svg`,
                        svg,
                      );
                    }}
                    className="inline-flex items-center gap-2.5 px-5 py-3 border-2 border-[#111318] dark:border-[#FAF8F4] text-[#111318] dark:text-[#FAF8F4] hover:bg-[#111318] hover:text-white dark:hover:bg-[#FAF8F4] dark:hover:text-[#111318] font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download SVG ({modalSelectedSize.label})</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const targetProduct = modalProduct;
                    const targetSize = modalSelectedSize;
                    const dim = formatMockupDimensions(targetSize, unit);
                    setModalProduct(null);
                    onNavigate(
                      '/contact',
                      `Mockup / Sample request for ${targetProduct.name} — ${targetSize.label} (${dim}, ${targetSize.material})`,
                    );
                  }}
                  className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#D8006C] hover:bg-[#B8005B] text-white font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <span>Request Sample / Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <CtaBanner onNavigate={onNavigate} />
    </div>
  );
}
