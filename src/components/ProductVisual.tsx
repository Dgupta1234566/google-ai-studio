import React, { useState } from 'react';
import { ProductItem } from '../data/catalog';

interface ProductVisualProps {
  product: ProductItem;
}

function EditorialPrintArtwork({ product }: { product: ProductItem }) {
  const accentMap: Record<string, string> = {
    catalogue: '#D8006C',
    brochure: '#00A8E8',
    dangler: '#F7D117',
    bunting: '#D8006C',
    'tent-card': '#00A8E8',
    standee: '#111318',
    'table-top-standee': '#F7D117',
  };
  const accent = accentMap[product.id] ?? '#D8006C';

  return (
    <div className="w-full h-full bg-[#EFECE4] dark:bg-[#1E222B] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Subtle CMYK registration crosshairs */}
      <div
        className="absolute top-3 right-3 flex items-center gap-1"
        aria-hidden="true"
      >
        <span className="w-2 h-2 bg-[#00A8E8]" />
        <span className="w-2 h-2 bg-[#D8006C]" />
        <span className="w-2 h-2 bg-[#F7D117]" />
        <span className="w-2 h-2 bg-[#111318] dark:bg-[#FAF8F4]" />
      </div>

      {/* Distinct minimalist studio silhouette per product */}
      <svg
        viewBox="0 0 180 120"
        className="w-36 h-24 drop-shadow-sm"
        aria-hidden="true"
      >
        {product.id === 'catalogue' && (
          <>
            <rect x="26" y="18" width="60" height="84" fill="#FFFFFF" stroke="#111318" strokeWidth="2.5" />
            <rect x="86" y="18" width="60" height="84" fill="#FAF8F4" stroke="#111318" strokeWidth="2.5" />
            <rect x="34" y="28" width="44" height="30" fill={accent} />
            <line x1="94" y1="32" x2="136" y2="32" stroke="#111318" strokeWidth="3" />
            <line x1="94" y1="42" x2="130" y2="42" stroke="#525866" strokeWidth="2" />
            <line x1="94" y1="50" x2="124" y2="50" stroke="#525866" strokeWidth="2" />
          </>
        )}
        {product.id === 'brochure' && (
          <>
            <polygon points="24,22 64,14 64,98 24,106" fill="#FFFFFF" stroke="#111318" strokeWidth="2.5" />
            <polygon points="64,14 112,22 112,106 64,98" fill={accent} stroke="#111318" strokeWidth="2.5" />
            <polygon points="112,22 156,14 156,98 112,106" fill="#FFFFFF" stroke="#111318" strokeWidth="2.5" />
          </>
        )}
        {product.id === 'dangler' && (
          <>
            <line x1="90" y1="6" x2="90" y2="30" stroke="#111318" strokeWidth="2.5" />
            <circle cx="90" cy="66" r="38" fill={accent} stroke="#111318" strokeWidth="2.5" />
            <circle cx="90" cy="66" r="24" fill="#FFFFFF" stroke="#111318" strokeWidth="2" />
          </>
        )}
        {product.id === 'bunting' && (
          <>
            <path d="M16 26 Q90 42 164 26" fill="none" stroke="#111318" strokeWidth="2.5" />
            <polygon points="26,28 52,32 38,76" fill="#00A8E8" stroke="#111318" strokeWidth="2" />
            <polygon points="58,33 84,35 70,80" fill="#D8006C" stroke="#111318" strokeWidth="2" />
            <polygon points="92,35 118,34 104,80" fill="#F7D117" stroke="#111318" strokeWidth="2" />
            <polygon points="126,32 152,28 138,76" fill="#111318" stroke="#111318" strokeWidth="2" />
          </>
        )}
        {product.id === 'tent-card' && (
          <>
            <polygon points="44,98 76,22 116,22 86,98" fill="#FFFFFF" stroke="#111318" strokeWidth="2.5" />
            <polygon points="116,22 142,98 86,98" fill={accent} stroke="#111318" strokeWidth="2.5" />
          </>
        )}
        {product.id === 'standee' && (
          <>
            <rect x="66" y="14" width="48" height="84" fill="#FFFFFF" stroke="#111318" strokeWidth="2.5" />
            <rect x="72" y="22" width="36" height="28" fill="#D8006C" />
            <rect x="58" y="98" width="64" height="10" fill="#111318" />
          </>
        )}
        {(product.id === 'table-top-standee' ||
          ![
            'catalogue',
            'brochure',
            'dangler',
            'bunting',
            'tent-card',
            'standee',
          ].includes(product.id)) && (
          <>
            <rect x="46" y="20" width="68" height="78" fill="#FFFFFF" stroke="#111318" strokeWidth="2.5" />
            <rect x="54" y="28" width="52" height="30" fill={accent} />
            <polygon points="114,44 134,98 114,98" fill="#111318" />
          </>
        )}
      </svg>

      <div className="mt-3 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#525866] dark:text-[#9CA3AF] text-center">
        {product.specLabel}
      </div>
    </div>
  );
}

export function ProductVisual({ product }: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!product.image || imgFailed) {
    return <EditorialPrintArtwork product={product} />;
  }

  return (
    <img
      src={product.image}
      alt={product.name}
      referrerPolicy="no-referrer"
      decoding="async"
      onError={() => setImgFailed(true)}
      className="w-full h-full object-cover contrast-[1.06] saturate-[1.08] transition-transform duration-300 group-hover:scale-[1.02]"
    />
  );
}
