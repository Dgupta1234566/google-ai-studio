import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  CLIENTS,
  CLIENT_SECTORS,
  ClientSector,
  filterClientsBySector,
} from '../data/catalog';
import { ClientLogo } from '../components/ClientLogos';
import { AppRoute } from '../components/Navbar';
import { CtaBanner } from '../components/CtaBanner';

interface ClientsPageProps {
  onNavigate: (path: AppRoute, prefill?: string) => void;
}

export function ClientsPage({ onNavigate }: ClientsPageProps) {
  const [selectedSector, setSelectedSector] = useState<ClientSector | 'All'>(
    'All',
  );

  const visibleClients = filterClientsBySector(CLIENTS, selectedSector);

  return (
    <div>
      {/* Dotted Halftone Page Hero */}
      <section className="bg-halftone-dots border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-10 sm:py-20">
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.22em] text-[#D8006C]">
            Our Clients
          </p>
          <h1 className="mt-3 sm:mt-4 font-display font-black text-3xl sm:text-6xl leading-[0.98] tracking-tight uppercase max-w-3xl text-[#111318] dark:text-[#FAF8F4] text-balance">
            Brands that pack with{' '}
            <span className="text-[#D8006C]">precision.</span>
          </h1>
          <p className="mt-4 sm:mt-5 text-sm sm:text-lg leading-relaxed text-[#4B5563] dark:text-[#D1D5DB] max-w-2xl">
            From global pharmaceutical leaders and healthcare networks to
            fast-growing wellness and D2C brands — meet the clients who trust
            Excel Print &amp; Packs Pvt. Ltd.
          </p>
        </div>
      </section>

      {/* Sector Filter Bar */}
      <section className="border-b border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-white/70 dark:bg-[#15181F]">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3.5 sm:py-4 flex flex-wrap items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedSector('All')}
            className={`px-3 py-1.5 sm:px-4 sm:py-2 font-mono-tech text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              selectedSector === 'All'
                ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                : 'bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/20 dark:border-[#FAF8F4]/20 hover:border-[#D8006C]'
            }`}
          >
            All Clients ({CLIENTS.length})
          </button>
          {CLIENT_SECTORS.map((sector) => {
            const active = selectedSector === sector;
            return (
              <button
                key={sector}
                type="button"
                onClick={() => setSelectedSector(sector)}
                className={`px-3 py-1.5 sm:px-4 sm:py-2 font-mono-tech text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                    : 'bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/20 dark:border-[#FAF8F4]/20 hover:border-[#D8006C]'
                }`}
              >
                {sector}
              </button>
            );
          })}
        </div>
      </section>

      {/* Client Cards Grid with Logos and Names */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="flex items-baseline justify-between gap-4 pb-4 sm:pb-5 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
          <h2 className="font-display font-black text-xl sm:text-3xl tracking-tight uppercase text-[#111318] dark:text-[#FAF8F4]">
            Client Roster
          </h2>
          <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#525866] dark:text-[#9CA3AF] shrink-0">
            {String(visibleClients.length).padStart(2, '0')} partners
          </span>
        </div>

        <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
          {visibleClients.map((client) => (
            <article
              key={client.id}
              data-testid={`client-card-${client.id}`}
              className="relative bg-white dark:bg-[#181B22] border border-[#111318]/15 dark:border-[#FAF8F4]/15 flex flex-col hover:border-[#D8006C] transition-colors"
            >
              {/* Big Logo Showcase Stage */}
              <div className="relative h-40 sm:h-48 px-6 sm:px-8 pt-6 pb-4 flex items-center justify-center bg-white border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
                <span className="absolute top-0 left-0 bg-[#111318] text-white font-mono-tech text-xs font-semibold px-2.5 py-1">
                  {client.number}
                </span>
                <ClientLogo clientId={client.id} size="xl" />
              </div>

              {/* Client Details */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#D8006C]">
                  {client.sector}
                </div>
                <h3 className="mt-1.5 font-display font-black text-xl sm:text-3xl uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4]">
                  {client.name}
                </h3>
                <p className="mt-2.5 sm:mt-3 text-sm leading-relaxed text-[#4B5563] dark:text-[#D1D5DB]">
                  {client.tagline}
                </p>

                <ul className="mt-4 sm:mt-5 space-y-2.5 flex-1">
                  {client.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm text-[#111318] dark:text-[#FAF8F4]"
                    >
                      <span
                        className="w-4 h-4 bg-[#F7D117] text-[#111318] flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() =>
                    onNavigate(
                      '/contact',
                      `Packaging requirement similar to ${client.name} (${client.sector})`,
                    )
                  }
                  className="mt-5 sm:mt-6 pt-4 border-t border-[#111318]/12 dark:border-[#FAF8F4]/12 inline-flex items-center justify-between font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C] transition-colors cursor-pointer"
                >
                  <span>Request similar packaging</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Quality Standards Band */}
      <section className="bg-[#111318] text-[#FAF8F4] border-y border-white/10">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-10 sm:py-12 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#F7D117]">
              01 · Pharma &amp; Clinical Accuracy
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[#D1D5DB]">
              Sharp micro-text legibility, batch-consistent Pantone matching,
              and clean-room carton handling for GSK, SBL, Ozone
              Pharmaceutical Ltd., and Dr. Morepen.
            </p>
          </div>
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#00A8E8]">
              02 · Retail &amp; Shelf Presence
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[#D1D5DB]">
              High-impact offset colour and tactile finishes built for retail
              chains and luxury D2C unboxing like Apollo Pharmacy, Thrive Co.,
              and Bellavita.
            </p>
          </div>
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#D8006C]">
              03 · Reliable Bulk Turnaround
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[#D1D5DB]">
              From pre-press digital proofs and hand-built dummies to in-flight
              service packaging for Air India and 7-ply corrugated dispatch.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner onNavigate={onNavigate} />
    </div>
  );
}
