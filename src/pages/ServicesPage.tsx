import React from 'react';
import { Check } from 'lucide-react';
import { SERVICES } from '../data/catalog';
import { AppRoute } from '../components/Navbar';
import { CtaBanner } from '../components/CtaBanner';

interface ServicesPageProps {
  onNavigate: (path: AppRoute) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div>
      {/* Dotted Halftone Page Hero */}
      <section className="bg-halftone-dots border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-10 sm:py-20">
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.22em] text-[#D8006C]">
            What we do
          </p>
          <h1 className="mt-3 sm:mt-4 font-display font-black text-3xl sm:text-6xl leading-[0.98] tracking-tight uppercase max-w-3xl text-[#111318] dark:text-[#FAF8F4] text-balance">
            From first <span className="text-[#D8006C]">sample</span>
            <br />
            to final shipment.
          </h1>
          <p className="mt-4 sm:mt-5 text-sm sm:text-lg leading-relaxed text-[#4B5563] dark:text-[#D1D5DB] max-w-xl">
            Six core capabilities under one roof — so your print and packaging
            stays consistent, on time and on budget.
          </p>
          <p className="mt-5 inline-block bg-[#111318] dark:bg-[#FAF8F4] text-[#F7D117] dark:text-[#111318] font-mono-tech text-[11px] sm:text-sm font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] px-3 py-2 sm:px-4 sm:py-2.5">
            Production Capacity: 5 Lakh Monocarton Boxes/Day
          </p>
        </div>
      </section>

      {/* 5 Numbered Alternating Service Sections */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 divide-y divide-[#111318]/12 dark:divide-[#FAF8F4]/12">
        {SERVICES.map((service, index) => {
          const imageFirst = index % 2 === 0;
          return (
            <article
              key={service.id}
              className="py-10 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
            >
              {/* Image with Signature Magenta Offset Frame */}
              <div
                className={`lg:col-span-6 ${
                  imageFirst ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <div className="relative pr-2 pb-2 sm:pr-3 sm:pb-3">
                  <div
                    className="absolute inset-0 translate-x-2 translate-y-2 sm:translate-x-3 sm:translate-y-3 border-2 border-[#D8006C] pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#111318] border border-[#111318]/15 dark:border-[#FAF8F4]/15">
                    <img
                      src={service.image}
                      alt={service.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Capability Details */}
              <div
                className={`lg:col-span-6 ${
                  imageFirst ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div className="font-display font-black text-4xl sm:text-6xl leading-none text-[#D8006C]/25 dark:text-[#D8006C]/45 select-none">
                  {service.number}
                </div>
                <h2 className="mt-2 sm:mt-3 font-display font-black text-2xl sm:text-4xl tracking-tight uppercase text-[#111318] dark:text-[#FAF8F4]">
                  {service.title}
                </h2>
                <p className="mt-3 sm:mt-4 text-sm sm:text-lg leading-relaxed text-[#4B5563] dark:text-[#D1D5DB] max-w-lg">
                  {service.summary}
                </p>

                <ul className="mt-6 space-y-3">
                  {service.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-3.5 text-sm sm:text-base text-[#111318] dark:text-[#FAF8F4]"
                    >
                      <span
                        className="w-5 h-5 bg-[#F7D117] text-[#111318] flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </section>

      <CtaBanner onNavigate={onNavigate} />
    </div>
  );
}
