import React from 'react';
import { CLIENTS } from '../data/catalog';
import { AppRoute } from './Navbar';

interface ClientMarqueeProps {
  onNavigate: (path: AppRoute) => void;
}

export function ClientMarquee({ onNavigate }: ClientMarqueeProps) {
  return (
    <section
      aria-label="Our clients ticker"
      data-testid="home-client-marquee"
      className="border-t border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-white dark:bg-[#15181F] overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 pt-4 pb-1 flex items-center justify-between">
        <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D8006C]">
          Our Clients
        </span>
        <a
          href="/clients"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/clients');
          }}
          className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#525866] dark:text-[#9CA3AF] hover:text-[#D8006C] transition-colors"
        >
          View All {CLIENTS.length}
        </a>
      </div>

      <div className="relative py-3.5 overflow-hidden select-none touch-pan-y">
        <div className="animate-client-marquee">
          {[0, 1].map((copyIdx) => (
            <div
              key={copyIdx}
              aria-hidden={copyIdx === 1}
              className="flex items-center shrink-0"
            >
              {CLIENTS.map((client) => (
                <a
                  key={`${copyIdx}-${client.id}`}
                  href="/clients"
                  tabIndex={copyIdx === 1 ? -1 : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/clients');
                  }}
                  className="group inline-flex items-center gap-2.5 sm:gap-3 px-4 sm:px-6 shrink-0"
                >
                  <span className="w-14 h-8 sm:w-16 sm:h-9 bg-white border border-[#111318]/12 px-1.5 py-1 flex items-center justify-center shrink-0">
                    <img
                      src={client.logo}
                      alt={copyIdx === 0 ? `${client.name} logo` : ''}
                      className="max-h-full max-w-full object-contain"
                    />
                  </span>
                  <span className="font-display font-bold text-sm sm:text-base uppercase tracking-wide text-[#111318] dark:text-[#FAF8F4] group-hover:text-[#D8006C] transition-colors whitespace-nowrap">
                    {client.name}
                  </span>
                  <span
                    className="ml-4 sm:ml-6 w-1.5 h-1.5 bg-[#D8006C] shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
