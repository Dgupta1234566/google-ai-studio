import React from 'react';
import { MapPin } from 'lucide-react';
import { CmykStrip } from './BrandMark';
import { AppRoute } from './Navbar';

interface FooterProps {
  onNavigate: (path: AppRoute) => void;
}

const EXPLORE_LINKS: { label: string; path: AppRoute }[] = [
  { label: 'Home', path: '/' },
  { label: 'Products', path: '/products' },
  { label: 'Mockups', path: '/mockups' },
  { label: 'Services', path: '/services' },
  { label: 'Clients', path: '/clients' },
  { label: 'Contact', path: '/contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: AppRoute,
  ) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#111318] text-[#FAF8F4]">
      <CmykStrip />
      <div className="h-px w-full bg-[#FAF8F4]/65 dark:bg-white/20" aria-hidden="true" />
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 pb-8 sm:pb-12 border-b border-white/12">
          <div>
            <div className="flex items-center gap-3.5">
              <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white p-1 flex items-center justify-center shrink-0 overflow-hidden">
                <img
                  src="/assets/aistudio/EXCEL_PRINT_AND_PACKS_PVT._LTD._LOGO_9f77a6cf.jpeg"
                  alt="Excel Print and Packs Pvt. Ltd. logo"
                  className="w-full h-full object-contain"
                />
              </span>
              <div>
                <div className="font-display font-black text-base sm:text-lg tracking-tight uppercase leading-none">
                  Excel Print <span className="text-[#D8006C]">&amp;</span> Packs
                </div>
                <div className="font-display font-bold text-xs tracking-[0.16em] uppercase text-[#FAF8F4] mt-1">
                  Pvt. Ltd.
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF] max-w-xs">
              Offset printing, monocartons, rigid boxes, corrugated packaging
              and promotional print — made to impress, built to last.
            </p>
            <div className="mt-5 flex items-start gap-2.5 max-w-sm">
              <span
                className="mt-0.5 w-6 h-6 rounded-full bg-[#D8006C] text-white flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <MapPin className="w-3.5 h-3.5" strokeWidth={2.25} />
              </span>
              <address className="not-italic text-sm font-medium leading-snug text-[#FAF8F4]">
                A-55, Basement, Naraina Industrial Area Phase 1, Naraina, Delhi - 110028
              </address>
            </div>
          </div>

          <div>
            <div className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#9CA3AF]">
              Explore
            </div>
            <ul className="mt-3.5 sm:mt-4 grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2.5">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLink(e, item.path)}
                    className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4] hover:text-[#D8006C] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#9CA3AF]">
              Start a project
            </div>
            <p className="mt-3.5 sm:mt-4 text-sm leading-relaxed text-[#9CA3AF] max-w-xs">
              Tell us what you need printed or packed and we will get back with a
              quote.
            </p>
            <a
              href="/contact"
              onClick={(e) => handleLink(e, '/contact')}
              className="mt-5 inline-flex items-center justify-center px-5 py-3 bg-[#D8006C] hover:bg-[#B8005B] text-white font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              Contact us
            </a>
          </div>
        </div>

        <div className="pt-6 sm:pt-8">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#9CA3AF]">
            © 2026 Excel Print and Packs Pvt. Ltd. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
