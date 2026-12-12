import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AppRoute } from './Navbar';

interface CtaBannerProps {
  onNavigate: (path: AppRoute) => void;
}

export function CtaBanner({ onNavigate }: CtaBannerProps) {
  return (
    <section className="max-w-[1600px] mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <div className="bg-[#D8006C] text-white px-5 py-8 sm:px-12 sm:py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 sm:gap-6">
        <h2 className="font-display font-black text-2xl sm:text-4xl tracking-tight uppercase max-w-xl leading-[1.08] text-balance">
          Have a print or packaging job in mind?
        </h2>
        <a
          href="/contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/contact');
          }}
          className="inline-flex items-center gap-3 px-5 py-3.5 sm:px-6 sm:py-4 bg-[#111318] hover:bg-black text-white font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors"
        >
          <span>Request a quote</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}
