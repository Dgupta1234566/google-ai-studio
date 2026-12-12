import React, { useEffect, useState } from 'react';
import { ArrowRight, Maximize2, X } from 'lucide-react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  ProductCategory,
  ProductItem,
  filterProductsByCategory,
  getCategoryCounts,
} from '../data/catalog';
import { AppRoute } from '../components/Navbar';
import { CtaBanner } from '../components/CtaBanner';
import { ProductVisual } from '../components/ProductVisual';

interface ProductsPageProps {
  onNavigate: (path: AppRoute, prefill?: string) => void;
}

export function ProductsPage({ onNavigate }: ProductsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    ProductCategory | 'All'
  >('All');
  const [zoomedProduct, setZoomedProduct] = useState<ProductItem | null>(null);
  const counts = getCategoryCounts(PRODUCTS);

  useEffect(() => {
    if (!zoomedProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomedProduct(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedProduct]);

  const categoriesToRender =
    selectedCategory === 'All'
      ? PRODUCT_CATEGORIES
      : [selectedCategory];

  return (
    <div>
      {/* Dotted Halftone Page Hero */}
      <section className="bg-halftone-dots border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-10 sm:py-20">
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.22em] text-[#D8006C]">
            21 Products / 3 Categories
          </p>
          <h1 className="mt-3 sm:mt-4 font-display font-black text-3xl sm:text-6xl leading-[0.98] tracking-tight uppercase max-w-3xl text-[#111318] dark:text-[#FAF8F4] text-balance">
            Everything you need,{' '}
            <span className="text-[#D8006C]">printed</span> &amp; packed.
          </h1>
          <p className="mt-4 sm:mt-5 text-sm sm:text-lg leading-relaxed text-[#4B5563] dark:text-[#D1D5DB] max-w-xl">
            From luxury rigid boxes to everyday corrugated shippers, from
            point-of-sale displays to corporate diaries — explore our full
            range.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-white/70 dark:bg-[#15181F]">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3.5 sm:py-4 flex flex-wrap items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`px-3 py-1.5 sm:px-4 sm:py-2 font-mono-tech text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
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
                className={`px-3 py-1.5 sm:px-4 sm:py-2 font-mono-tech text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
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
      </section>

      {/* Categorised Product Grids */}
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
                <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#525866] dark:text-[#9CA3AF] shrink-0">
                  {itemCount} items
                </span>
              </div>

              <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {items.map((product) => (
                  <article
                    key={product.id}
                    className="group bg-white dark:bg-[#181B22] border border-[#111318]/12 dark:border-[#FAF8F4]/12 hover:border-[#D8006C] transition-colors flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => setZoomedProduct(product)}
                      aria-label={`View larger photo of ${product.name}`}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFECE4] dark:bg-[#1E222B] cursor-zoom-in block text-left"
                    >
                      <span className="absolute top-0 left-0 z-10 bg-[#111318] text-white font-mono-tech text-xs font-semibold px-3 py-1.5">
                        {product.number}
                      </span>
                      <span
                        className="absolute bottom-3 right-3 z-10 inline-flex items-center justify-center w-9 h-9 bg-white/95 dark:bg-[#111318]/90 text-[#111318] dark:text-[#FAF8F4] border border-[#111318]/20 dark:border-[#FAF8F4]/25 opacity-90 group-hover:opacity-100 group-hover:border-[#D8006C] group-hover:text-[#D8006C] transition-all"
                        aria-hidden="true"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </span>
                      <ProductVisual product={product} />
                    </button>
                    <div className="p-4 sm:p-6 flex-1 flex flex-col">
                      <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#D8006C]">
                        {product.category}
                      </span>
                      <h3 className="mt-1.5 font-display font-black text-lg sm:text-xl uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4]">
                        {product.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF] flex-1">
                        {product.description}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate(
                            '/contact',
                            `Enquiry for ${product.name} (${product.specLabel})`,
                          )
                        }
                        className="mt-4 pt-3 border-t border-[#111318]/10 dark:border-[#FAF8F4]/10 inline-flex items-center justify-between font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C] transition-colors cursor-pointer"
                      >
                        <span>Enquire</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          );
        })}

        <div className="pt-2 sm:pt-4 flex flex-wrap items-center gap-3 sm:gap-4">
          <a
            href="/mockups"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/mockups');
            }}
            className="inline-flex items-center gap-3 px-5 py-3.5 sm:px-6 sm:py-4 bg-[#111318] dark:bg-[#FAF8F4] font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-white dark:text-[#111318] hover:bg-[#D8006C] dark:hover:bg-[#D8006C] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Mockups &amp; Standard Sizes</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/services');
            }}
            className="inline-flex items-center gap-3 px-5 py-3.5 sm:px-6 sm:py-4 border-2 border-[#111318] dark:border-[#FAF8F4] font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#FAF8F4] hover:bg-[#111318] hover:text-white dark:hover:bg-[#FAF8F4] dark:hover:text-[#111318] transition-colors whitespace-nowrap shrink-0"
          >
            <span>See how we make them</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {zoomedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedProduct.name}
          onClick={() => setZoomedProduct(null)}
          className="fixed inset-0 z-50 bg-[#111318]/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-white dark:bg-[#181B22] border border-[#111318]/20 dark:border-[#FAF8F4]/20"
          >
            <div className="flex items-center justify-between px-4 py-3 sm:px-5 sm:py-3.5 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
              <div className="flex items-center gap-3 min-w-0">
                <span className="bg-[#111318] text-white font-mono-tech text-xs font-semibold px-2.5 py-1 shrink-0">
                  {zoomedProduct.number}
                </span>
                <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#D8006C] truncate">
                  {zoomedProduct.category}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setZoomedProduct(null)}
                aria-label="Close product preview"
                className="p-1.5 text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-[4/3] w-full bg-[#F4F2EC] dark:bg-[#14171E] p-3 sm:p-5 flex items-center justify-center">
              <img
                src={zoomedProduct.image}
                alt={zoomedProduct.name}
                className="w-full h-full object-contain contrast-[1.06] saturate-[1.08]"
              />
            </div>
            <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#111318]/12 dark:border-[#FAF8F4]/12">
              <div>
                <h3 className="font-display font-black text-xl sm:text-2xl uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4]">
                  {zoomedProduct.name}
                </h3>
                <p className="mt-1 text-sm text-[#4B5563] dark:text-[#9CA3AF]">
                  {zoomedProduct.description}
                </p>
                <p className="mt-1.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#525866] dark:text-[#9CA3AF]">
                  {zoomedProduct.specLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const target = zoomedProduct;
                  setZoomedProduct(null);
                  onNavigate(
                    '/contact',
                    `Enquiry for ${target.name} (${target.specLabel})`,
                  );
                }}
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-[#111318] hover:bg-[#D8006C] dark:bg-[#FAF8F4] dark:text-[#111318] dark:hover:bg-[#D8006C] dark:hover:text-white text-white font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <span>Enquire</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      <CtaBanner onNavigate={onNavigate} />
    </div>
  );
}
