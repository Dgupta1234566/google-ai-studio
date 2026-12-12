import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CLIENTS, PRODUCTS, SERVICES } from '../data/catalog';
import { AppRoute } from '../components/Navbar';
import { CtaBanner } from '../components/CtaBanner';
import { ProductVisual } from '../components/ProductVisual';
import { ClientLogo } from '../components/ClientLogos';
import { ClientMarquee } from '../components/ClientMarquee';

interface HomePageProps {
  onNavigate: (path: AppRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredProducts = PRODUCTS.filter((p) => p.featured);

  return (
    <div>
      {/* Dotted Halftone Hero Split */}
      <section className="bg-halftone-dots">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="font-mono-tech text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#D8006C]">
                Printing • Packaging • Promotion
              </p>
              <h1 className="mt-4 sm:mt-5 font-display font-black text-[42px] sm:text-6xl xl:text-[68px] leading-[0.96] tracking-tight uppercase text-[#111318] dark:text-[#FAF8F4] text-balance">
                We Print.
                <br />
                We <span className="text-[#D8006C]">Pack.</span>
                <br />
                We{' '}
                <span className="inline-block bg-[#F7D117] text-[#111318] px-2.5 sm:px-3 py-0.5 mt-1">
                  Excel.
                </span>
              </h1>
              <p className="mt-5 sm:mt-7 text-sm sm:text-lg leading-relaxed text-[#4B5563] dark:text-[#D1D5DB] max-w-xl">
                Excel Print and Packs Pvt. Ltd. delivers sharp offset printing,
                premium monocartons, rigid boxes and corrugated packaging — plus
                every piece of marketing print your brand needs.
              </p>
              <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/products')}
                  className="inline-flex items-center gap-2.5 sm:gap-3 px-5 py-3.5 sm:px-6 sm:py-4 bg-[#111318] hover:bg-black dark:bg-[#FAF8F4] dark:hover:bg-white text-[#FAF8F4] dark:text-[#111318] font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <span>View Products</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center justify-center px-5 py-3.5 sm:px-6 sm:py-4 border-2 border-[#111318] dark:border-[#FAF8F4] text-[#111318] dark:text-[#FAF8F4] hover:bg-[#111318]/5 dark:hover:bg-[#FAF8F4]/10 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  Get a Quote
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#111318]/15 dark:border-[#FAF8F4]/15 bg-[#111318]">
                <img
                  src="/src/assets/images/hero_offset_press_1795674262436.jpg"
                  alt="Five-colour offset printing press at Excel Print and Packs"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 bg-[#D8006C] text-white px-4 py-3 sm:px-6 sm:py-4">
                  <div className="font-display font-black text-xl sm:text-3xl leading-none">
                    Offset
                  </div>
                  <div className="mt-1 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-white/90">
                    5-Colour Precision
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark KPI Strip */}
      <section className="bg-[#111318] text-[#FAF8F4] border-y border-white/10">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/12">
          <div className="py-5 sm:py-8 lg:py-9 pr-3 md:pr-5">
            <div className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#D8006C] tabular-nums">
              21+
            </div>
            <div className="mt-1.5 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] lg:tracking-[0.18em] text-[#9CA3AF]">
              Product Types
            </div>
          </div>
          <div className="py-5 sm:py-8 lg:py-9 pl-3 md:px-5 lg:px-6">
            <div className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#D8006C] tabular-nums">
              6
            </div>
            <div className="mt-1.5 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] lg:tracking-[0.18em] text-[#9CA3AF]">
              Core Services
            </div>
          </div>
          <div className="py-5 sm:py-8 lg:py-9 pr-3 md:px-5 lg:px-6">
            <div className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#D8006C]">
              CMYK+
            </div>
            <div className="mt-1.5 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] lg:tracking-[0.18em] text-[#9CA3AF]">
              Spot &amp; Pantone
            </div>
          </div>
          <div className="py-5 sm:py-8 lg:py-9 pl-3 md:pl-5 lg:pl-6">
            <div className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#D8006C] tabular-nums">
              1
            </div>
            <div className="mt-1.5 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] lg:tracking-[0.18em] text-[#9CA3AF]">
              Roof, End to End
            </div>
          </div>
        </div>
        <div className="border-t border-white/12 bg-[#171A21]">
          <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3.5 sm:py-4 flex flex-wrap items-center justify-center sm:justify-between gap-2.5 sm:gap-3">
            <span className="inline-block bg-[#F7D117] text-[#111318] font-mono-tech text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] px-2.5 py-1">
              Scale &amp; Speed
            </span>
            <p className="font-display font-bold text-sm sm:text-lg tracking-wide text-[#FAF8F4] text-center sm:text-left">
              Production Capacity: 5 Lakh Monocarton Boxes/Day
            </p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 sm:pb-8 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
          <h2 className="font-display font-black text-[28px] sm:text-5xl tracking-tight uppercase leading-[1.02] text-balance">
            Packaging that
            <br />
            <span className="text-[#D8006C]">sells itself.</span>
          </h2>
          <a
            href="/products"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/products');
            }}
            className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C] transition-colors whitespace-nowrap shrink-0"
          >
            <span>All 21 Products</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {featuredProducts.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => onNavigate('/products')}
              className="group text-left bg-white dark:bg-[#181B22] border border-[#111318]/12 dark:border-[#FAF8F4]/12 hover:border-[#D8006C] transition-colors cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFECE4] dark:bg-[#1E222B]">
                <span className="absolute top-0 left-0 z-10 bg-[#111318] text-white font-mono-tech text-xs font-semibold px-2.5 py-1">
                  {product.number}
                </span>
                <ProductVisual product={product} />
              </div>
              <div className="p-4 sm:p-5 flex-1 flex flex-col">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#D8006C]">
                  {product.category}
                </span>
                <h3 className="mt-1.5 font-display font-black text-lg sm:text-xl uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4]">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                  {product.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Our Services Preview */}
      <section className="border-t border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-white dark:bg-[#15181F]">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 sm:pb-8 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
            <div>
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#D8006C]">
                Our Services
              </p>
              <h2 className="mt-2 font-display font-black text-[28px] sm:text-5xl tracking-tight uppercase">
                Built in-house.
              </h2>
            </div>
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services');
              }}
              className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="divide-y divide-[#111318]/12 dark:divide-[#FAF8F4]/12">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/services');
                }}
                className="group py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-2.5 sm:gap-4 items-center hover:bg-[#FAF8F4] dark:hover:bg-[#1B1F28] px-2 -mx-2 sm:px-3 sm:-mx-3 transition-colors"
              >
                <div className="md:col-span-1 font-mono-tech text-sm font-bold text-[#D8006C]">
                  {service.number}
                </div>
                <div className="md:col-span-4 font-display font-black text-lg sm:text-xl uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4] group-hover:text-[#D8006C] transition-colors">
                  {service.title}
                </div>
                <div className="md:col-span-6 text-sm sm:text-base text-[#4B5563] dark:text-[#9CA3AF]">
                  {service.summary}
                </div>
                <div className="md:col-span-1 flex md:justify-end text-[#111318] dark:text-[#FAF8F4] group-hover:text-[#D8006C] transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Clients Preview */}
      <section className="border-t border-[#111318]/12 dark:border-[#FAF8F4]/12">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 sm:pb-8 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
            <div>
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#D8006C]">
                Our Clients
              </p>
              <h2 className="mt-2 font-display font-black text-[28px] sm:text-4xl tracking-tight uppercase">
                Trusted by leading brands.
              </h2>
            </div>
            <a
              href="/clients"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/clients');
              }}
              className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Client Roster</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {CLIENTS.map((client) => (
              <a
                key={client.id}
                href="/clients"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/clients');
                }}
                className="group bg-white dark:bg-[#181B22] border border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C] flex flex-col overflow-hidden transition-colors"
              >
                <div className="h-28 sm:h-32 w-full bg-white px-6 py-4 flex items-center justify-center border-b border-[#111318]/10 dark:border-[#FAF8F4]/10">
                  <ClientLogo clientId={client.id} size="lg" />
                </div>
                <div className="p-4 sm:p-5 text-center flex-1 flex flex-col justify-center">
                  <div className="font-display font-black text-base sm:text-lg uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4] group-hover:text-[#D8006C] transition-colors">
                    {client.name}
                  </div>
                  <div className="mt-0.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#525866] dark:text-[#9CA3AF]">
                    {client.sector}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner onNavigate={onNavigate} />
      <ClientMarquee onNavigate={onNavigate} />
    </div>
  );
}
