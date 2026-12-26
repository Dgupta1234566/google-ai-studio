import React from 'react';

export function CmykStrip() {
  return (
    <div className="flex w-full h-1 gap-0" aria-hidden="true">
      <div className="flex-1 bg-[#00A8E8]" />
      <div className="flex-1 bg-[#D8006C]" />
      <div className="flex-1 bg-[#F7D117]" />
      <div className="flex-1 bg-[#111318] dark:bg-[#FAF8F4]" />
    </div>
  );
}

export function BrandMark({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="29"
        className="fill-white dark:fill-[#1A1D24] stroke-[#111318] dark:stroke-[#FAF8F4]"
        strokeWidth="2.5"
      />
      {/* CMYK Quadrant Sweeps */}
      <path
        d="M32 10 A22 22 0 0 1 54 32 L45 32 A13 13 0 0 0 32 19 Z"
        fill="#D8006C"
      />
      <path
        d="M54 32 A22 22 0 0 1 32 54 L32 45 A13 13 0 0 0 45 32 Z"
        fill="#F7D117"
      />
      <path
        d="M32 54 A22 22 0 0 1 10 32 L19 32 A13 13 0 0 0 32 45 Z"
        fill="#00A8E8"
      />
      <path
        d="M10 32 A22 22 0 0 1 32 10 L32 19 A13 13 0 0 0 19 32 Z"
        className="fill-[#111318] dark:fill-[#FAF8F4]"
      />
      <circle
        cx="32"
        cy="32"
        r="9"
        className="fill-white dark:fill-[#1A1D24] stroke-[#111318] dark:stroke-[#FAF8F4]"
        strokeWidth="2"
      />
      <path
        d="M28.5 29H35.5M28.5 32H34M28.5 35H35.5M28.5 29V35"
        className="stroke-[#111318] dark:stroke-[#FAF8F4]"
        strokeWidth="2"
        strokeLinecap="square"
      />
    </svg>
  );
}
