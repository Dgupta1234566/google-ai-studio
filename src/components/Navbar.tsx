import React, { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { CmykStrip } from './BrandMark';

export type AppRoute =
  | '/'
  | '/products'
  | '/mockups'
  | '/services'
  | '/clients'
  | '/contact';

interface NavbarProps {
  currentPath: AppRoute;
  onNavigate: (path: AppRoute) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { label: string; path: AppRoute }[] = [
  { label: 'Home', path: '/' },
  { label: 'Products', path: '/products' },
  { label: 'Mockups', path: '/mockups' },
  { label: 'Services', path: '/services' },
  { label: 'Clients', path: '/clients' },
  { label: 'Contact', path: '/contact' },
];

export function Navbar({
  currentPath,
  onNavigate,
  isDark,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: AppRoute,
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F4]/95 dark:bg-[#111318]/95 backdrop-blur border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
      <CmykStrip />
      <div className="max-w-[1600px] mx-auto px-3 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4 xl:gap-6">
        {/* Brand Lockup */}
        <div className="flex items-center gap-3 xl:gap-6 min-w-0">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            aria-label="Excel Print and Packs Pvt. Ltd. Home"
            className="flex items-center gap-2.5 sm:gap-3 xl:gap-3.5 min-w-0 lg:shrink-0 group focus-visible:outline-2 focus-visible:outline-[#D8006C]"
          >
            <span className="w-10 h-10 sm:w-12 sm:h-12 xl:w-14 xl:h-14 rounded-full bg-white border border-[#111318]/12 dark:border-[#FAF8F4]/20 p-0.5 sm:p-1 flex items-center justify-center shrink-0 overflow-hidden transition-transform duration-200 group-hover:scale-105">
              <img
                src="/assets/aistudio/EXCEL_PRINT_AND_PACKS_PVT._LTD._LOGO_9f77a6cf.jpeg"
                alt="Excel Print and Packs Pvt. Ltd. logo"
                className="w-full h-full object-contain"
              />
            </span>
            <span className="flex flex-col leading-none min-w-0">
              <span className="font-display font-black text-[12.5px] min-[360px]:text-sm sm:text-base xl:text-lg tracking-tight uppercase text-[#111318] dark:text-[#FAF8F4] truncate sm:overflow-visible">
                Excel Print <span className="text-[#D8006C]">&amp;</span> Packs
              </span>
              <span className="font-display font-bold text-[10px] sm:text-[11px] xl:text-xs tracking-[0.14em] sm:tracking-[0.16em] uppercase text-[#111318] dark:text-[#FAF8F4] mt-0.5 sm:mt-1">
                Pvt. Ltd.
              </span>
            </span>
          </a>

          <span
            className="hidden xl:block h-7 w-px bg-[#111318]/15 dark:bg-[#FAF8F4]/15 shrink-0"
            aria-hidden="true"
          />

          {/* Desktop & Tablet Landscape Navigation */}
          <nav
            aria-label="Main"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`px-2 xl:px-3.5 py-2 text-[11px] xl:text-xs font-semibold uppercase tracking-[0.06em] xl:tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#D8006C] ${
                    active
                      ? 'bg-[#111318] text-[#FAF8F4] dark:bg-[#FAF8F4] dark:text-[#111318]'
                      : 'text-[#374151] dark:text-[#D1D5DB] hover:text-[#111318] dark:hover:text-white hover:bg-[#111318]/5 dark:hover:bg-[#FAF8F4]/10'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center border border-[#111318]/15 dark:border-[#FAF8F4]/15 text-[#111318] dark:text-[#FAF8F4] hover:bg-[#111318]/5 dark:hover:bg-[#FAF8F4]/10 transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('/contact');
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 xl:px-5 py-2.5 bg-[#D8006C] hover:bg-[#B8005B] text-white text-[11px] xl:text-xs font-semibold uppercase tracking-[0.08em] xl:tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            Get a Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center border border-[#111318]/15 dark:border-[#FAF8F4]/15 text-[#111318] dark:text-[#FAF8F4] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Portrait Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-[#FAF8F4] dark:bg-[#111318] px-4 sm:px-6 py-4 space-y-2">
          <nav aria-label="Mobile" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`px-3.5 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] ${
                    active
                      ? 'bg-[#111318] text-[#FAF8F4] dark:bg-[#FAF8F4] dark:text-[#111318]'
                      : 'text-[#111318] dark:text-[#FAF8F4] hover:bg-[#111318]/5 dark:hover:bg-[#FAF8F4]/10'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('/contact');
            }}
            className="sm:hidden w-full py-3 bg-[#D8006C] text-white font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] cursor-pointer"
          >
            Get a Quote
          </button>
        </div>
      )}
    </header>
  );
}
