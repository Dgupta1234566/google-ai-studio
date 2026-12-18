import React from 'react';
import { ProductItem } from '../data/catalog';
import {
  ProductMockupSpec,
  SizeUnit,
  StandardSizeOption,
  formatMockupDimensions,
} from '../data/mockups';

interface MockupVisualProps {
  product: ProductItem;
  spec: ProductMockupSpec;
  selectedSize: StandardSizeOption;
  unit: SizeUnit;
  viewMode?: 'blueprint' | 'photo';
  photoFit?: 'cover' | 'contain';
}

function BlueprintGeometry({ productId }: { productId: string }) {
  const cutStroke = 'stroke-[#111318] dark:stroke-[#FAF8F4]';
  const foldStroke = 'stroke-[#00A8E8]';
  const bleedStroke = 'stroke-[#D8006C]';
  const panelFill = 'fill-white/90 dark:fill-[#1D222D]';
  const tintFill = 'fill-[#F7D117]/20 dark:fill-[#F7D117]/15';

  switch (productId) {
    case 'monocarton':
      return (
        <g>
          {/* Bleed outer hint */}
          <rect
            x="44"
            y="24"
            width="232"
            height="152"
            fill="none"
            className={bleedStroke}
            strokeWidth="1"
            strokeDasharray="4 3"
          />
          {/* Glue flap */}
          <polygon
            points="50,62 64,66 64,134 50,138"
            className={`${tintFill} ${cutStroke}`}
            strokeWidth="1.8"
          />
          {/* Main 4 carton panels */}
          <rect x="64" y="62" width="52" height="76" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <rect x="116" y="62" width="44" height="76" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <rect x="160" y="62" width="52" height="76" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <rect x="212" y="62" width="44" height="76" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          {/* Top tuck & dust flaps */}
          <path d="M64,62 L64,40 Q64,32 72,32 L108,32 Q116,32 116,40 L116,62" className={`${tintFill} ${cutStroke}`} strokeWidth="1.8" />
          <polygon points="116,62 120,44 156,44 160,62" className={`${panelFill} ${cutStroke}`} strokeWidth="1.5" />
          <polygon points="212,62 216,44 252,44 256,62" className={`${panelFill} ${cutStroke}`} strokeWidth="1.5" />
          {/* Bottom tuck & dust flaps */}
          <path d="M160,138 L160,160 Q160,168 168,168 L204,168 Q212,168 212,160 L212,138" className={`${tintFill} ${cutStroke}`} strokeWidth="1.8" />
          <polygon points="116,138 120,156 156,156 160,138" className={`${panelFill} ${cutStroke}`} strokeWidth="1.5" />
          <polygon points="212,138 216,156 252,156 256,138" className={`${panelFill} ${cutStroke}`} strokeWidth="1.5" />
          {/* Cyan fold creases */}
          <line x1="64" y1="62" x2="256" y2="62" className={foldStroke} strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="64" y1="138" x2="256" y2="138" className={foldStroke} strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="116" y1="62" x2="116" y2="138" className={foldStroke} strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="160" y1="62" x2="160" y2="138" className={foldStroke} strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="212" y1="62" x2="212" y2="138" className={foldStroke} strokeWidth="1.5" strokeDasharray="4 3" />
        </g>
      );

    case 'rigid-box':
      return (
        <g>
          {/* Base box isometric wireframe */}
          <polygon points="82,92 160,58 238,92 160,126" className={`${tintFill} ${cutStroke}`} strokeWidth="1.8" />
          <polygon points="82,92 160,126 160,166 82,132" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <polygon points="160,126 238,92 238,132 160,166" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          {/* Raised lid blueprint */}
          <polygon points="78,60 160,26 242,60 160,94" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <polygon points="78,60 160,94 160,108 78,74" className={`${panelFill} ${cutStroke}`} strokeWidth="1.8" />
          <polygon points="160,94 242,60 242,74 160,108" className={`${panelFill} ${cutStroke}`} strokeWidth="1.8" />
          {/* Inner shoulder & foam callout */}
          <polygon points="104,60 160,37 216,60 160,83" fill="none" className={bleedStroke} strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1="160" y1="126" x2="160" y2="166" className={foldStroke} strokeWidth="1.5" strokeDasharray="4 3" />
        </g>
      );

    case 'corrugated-boxes':
      return (
        <g>
          {/* Corrugated RSC dieline */}
          <rect x="48" y="34" width="224" height="132" fill="none" className={bleedStroke} strokeWidth="1" strokeDasharray="4 3" />
          {/* Slotted top flaps */}
          <rect x="54" y="38" width="52" height="28" className={`${panelFill} ${cutStroke}`} strokeWidth="1.8" />
          <rect x="108" y="38" width="48" height="28" className={`${tintFill} ${cutStroke}`} strokeWidth="1.8" />
          <rect x="158" y="38" width="52" height="28" className={`${panelFill} ${cutStroke}`} strokeWidth="1.8" />
          <rect x="212" y="38" width="48" height="28" className={`${tintFill} ${cutStroke}`} strokeWidth="1.8" />
          {/* Center walls */}
          <rect x="54" y="66" width="52" height="68" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <rect x="106" y="66" width="52" height="68" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <rect x="158" y="66" width="52" height="68" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <rect x="210" y="66" width="50" height="68" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          {/* Slotted bottom flaps */}
          <rect x="54" y="134" width="52" height="28" className={`${panelFill} ${cutStroke}`} strokeWidth="1.8" />
          <rect x="108" y="134" width="48" height="28" className={`${tintFill} ${cutStroke}`} strokeWidth="1.8" />
          <rect x="158" y="134" width="52" height="28" className={`${panelFill} ${cutStroke}`} strokeWidth="1.8" />
          <rect x="212" y="134" width="48" height="28" className={`${tintFill} ${cutStroke}`} strokeWidth="1.8" />
          {/* Flute wave indicator */}
          <path d="M64,100 Q72,90 80,100 T96,100" fill="none" className={foldStroke} strokeWidth="1.8" />
          <line x1="54" y1="66" x2="260" y2="66" className={foldStroke} strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="54" y1="134" x2="260" y2="134" className={foldStroke} strokeWidth="1.5" strokeDasharray="4 3" />
        </g>
      );

    case 'carry-bag':
      return (
        <g>
          {/* Cord handle */}
          <path d="M122,50 C122,22 162,22 162,50" fill="none" className={cutStroke} strokeWidth="2.4" />
          <path d="M132,50 C132,28 172,28 172,50" fill="none" className={foldStroke} strokeWidth="1.6" strokeDasharray="3 3" />
          {/* Front bag panel */}
          <rect x="92" y="44" width="104" height="124" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          {/* Side gusset panel */}
          <polygon points="196,44 228,54 228,158 196,168" className={`${tintFill} ${cutStroke}`} strokeWidth="2" />
          {/* Top turnover crease */}
          <line x1="92" y1="60" x2="196" y2="60" className={foldStroke} strokeWidth="1.5" strokeDasharray="4 3" />
          {/* Gusset center V crease */}
          <line x1="212" y1="49" x2="212" y2="146" className={foldStroke} strokeWidth="1.5" strokeDasharray="4 3" />
          <polyline points="196,168 212,146 228,158" fill="none" className={foldStroke} strokeWidth="1.5" strokeDasharray="4 3" />
          {/* Handle punch holes */}
          <circle cx="122" cy="52" r="2.5" className={bleedStroke} fill="none" strokeWidth="1.5" />
          <circle cx="162" cy="52" r="2.5" className={bleedStroke} fill="none" strokeWidth="1.5" />
          {/* Safe artwork zone */}
          <rect x="102" y="70" width="84" height="86" fill="none" className={bleedStroke} strokeWidth="1.2" strokeDasharray="4 3" />
        </g>
      );

    case 'tapes':
      return (
        <g>
          {/* Tape roll circle & core */}
          <circle cx="106" cy="100" r="46" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <circle cx="106" cy="100" r="20" className={`${tintFill} ${cutStroke}`} strokeWidth="2" />
          <circle cx="106" cy="100" r="34" fill="none" className={foldStroke} strokeWidth="1.2" strokeDasharray="4 3" />
          {/* Unrolled repeat artwork strip */}
          <rect x="148" y="76" width="122" height="48" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <rect x="154" y="82" width="110" height="36" fill="none" className={bleedStroke} strokeWidth="1.2" strokeDasharray="4 3" />
          {/* Repeat pitch markers */}
          <line x1="196" y1="76" x2="196" y2="124" className={foldStroke} strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="238" y1="76" x2="238" y2="124" className={foldStroke} strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="175" y="103" textAnchor="middle" className="fill-[#111318] dark:fill-[#FAF8F4] font-mono text-[8px] font-bold">LOGO</text>
          <text x="217" y="103" textAnchor="middle" className="fill-[#111318] dark:fill-[#FAF8F4] font-mono text-[8px] font-bold">LOGO</text>
        </g>
      );

    case 'cannister':
      return (
        <g>
          {/* Cylindrical canister wireframe */}
          <ellipse cx="116" cy="54" rx="44" ry="12" className={`${tintFill} ${cutStroke}`} strokeWidth="2" />
          <path d="M72,54 L72,150 A44,12 0 0,0 160,150 L160,54" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <line x1="72" y1="74" x2="160" y2="74" className={foldStroke} strokeWidth="1.5" strokeDasharray="4 3" />
          {/* Unrolled wrap label spec next to tube */}
          <rect x="184" y="64" width="84" height="86" className={`${panelFill} ${cutStroke}`} strokeWidth="1.8" />
          <rect x="190" y="70" width="72" height="74" fill="none" className={bleedStroke} strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="256" y1="64" x2="256" y2="150" className={foldStroke} strokeWidth="1.4" strokeDasharray="3 3" />
          <text x="226" y="110" textAnchor="middle" className="fill-[#111318] dark:fill-[#FAF8F4] font-mono text-[8px] font-bold">WRAP</text>
        </g>
      );

    case 'label':
      return (
        <g>
          {/* Backing release liner sheet */}
          <rect x="52" y="34" width="216" height="132" className={`${tintFill} ${cutStroke}`} strokeWidth="1.5" />
          {/* Primary wrap label */}
          <rect x="68" y="48" width="124" height="62" rx="6" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <rect x="74" y="54" width="112" height="50" rx="4" fill="none" className={bleedStroke} strokeWidth="1.2" strokeDasharray="4 3" />
          {/* Secondary die-cut circular sticker */}
          <circle cx="228" cy="79" r="28" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <circle cx="228" cy="79" r="22" fill="none" className={foldStroke} strokeWidth="1.2" strokeDasharray="4 3" />
          {/* Bottom vial label */}
          <rect x="68" y="122" width="188" height="32" rx="4" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <rect x="74" y="127" width="176" height="22" rx="2" fill="none" className={foldStroke} strokeWidth="1.2" strokeDasharray="4 3" />
        </g>
      );

    case 'shrink-film':
      return (
        <g>
          {/* Center-fold roll on left */}
          <rect x="58" y="48" width="76" height="104" rx="10" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <ellipse cx="96" cy="48" rx="38" ry="10" className={`${tintFill} ${cutStroke}`} strokeWidth="2" />
          <ellipse cx="96" cy="48" rx="14" ry="4" className={`${panelFill} ${cutStroke}`} strokeWidth="1.6" />
          <line x1="96" y1="58" x2="96" y2="152" className={foldStroke} strokeWidth="1.5" strokeDasharray="4 3" />
          {/* Pre-formed bottle sleeve right */}
          <path d="M188,42 L220,42 L232,74 L232,154 L176,154 L176,74 Z" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <line x1="176" y1="68" x2="232" y2="68" className={bleedStroke} strokeWidth="1.4" strokeDasharray="4 3" />
          <rect x="182" y="76" width="44" height="68" fill="none" className={foldStroke} strokeWidth="1.3" strokeDasharray="4 3" />
        </g>
      );

    case 'tags':
      return (
        <g>
          {/* Rectangular chamfered tag */}
          <polygon points="74,40 138,40 148,52 148,158 64,158 64,52" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <circle cx="106" cy="54" r="5" className={`${tintFill} ${cutStroke}`} strokeWidth="1.8" />
          <circle cx="106" cy="54" r="9" fill="none" className={bleedStroke} strokeWidth="1.2" strokeDasharray="3 2" />
          <rect x="72" y="68" width="68" height="80" fill="none" className={foldStroke} strokeWidth="1.3" strokeDasharray="4 3" />
          {/* Round tag overlapping */}
          <circle cx="212" cy="108" r="44" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <circle cx="212" cy="76" r="4.5" className={`${tintFill} ${cutStroke}`} strokeWidth="1.8" />
          <circle cx="212" cy="108" r="36" fill="none" className={foldStroke} strokeWidth="1.3" strokeDasharray="4 3" />
        </g>
      );

    case 'catalogue':
      return (
        <g>
          {/* Open spread + spine */}
          <rect x="48" y="40" width="224" height="120" fill="none" className={bleedStroke} strokeWidth="1" strokeDasharray="4 3" />
          <rect x="56" y="46" width="98" height="108" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <rect x="154" y="46" width="12" height="108" className={`${tintFill} ${cutStroke}`} strokeWidth="2" />
          <rect x="166" y="46" width="98" height="108" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          {/* Safe margins */}
          <rect x="64" y="54" width="82" height="92" fill="none" className={foldStroke} strokeWidth="1.3" strokeDasharray="4 3" />
          <rect x="174" y="54" width="82" height="92" fill="none" className={foldStroke} strokeWidth="1.3" strokeDasharray="4 3" />
        </g>
      );

    case 'brochure':
      return (
        <g>
          {/* Tri-fold open flat layout */}
          <rect x="48" y="44" width="224" height="112" fill="none" className={bleedStroke} strokeWidth="1" strokeDasharray="4 3" />
          <rect x="54" y="50" width="212" height="100" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          {/* Fold creases */}
          <line x1="124" y1="50" x2="124" y2="150" className={foldStroke} strokeWidth="1.8" strokeDasharray="5 3" />
          <line x1="196" y1="50" x2="196" y2="150" className={foldStroke} strokeWidth="1.8" strokeDasharray="5 3" />
          <rect x="62" y="58" width="54" height="84" fill="none" className={tintFill} strokeWidth="0" />
          <text x="89" y="103" textAnchor="middle" className="fill-[#525866] dark:fill-[#9CA3AF] font-mono text-[8px]">P1</text>
          <text x="160" y="103" textAnchor="middle" className="fill-[#525866] dark:fill-[#9CA3AF] font-mono text-[8px]">P2</text>
          <text x="231" y="103" textAnchor="middle" className="fill-[#525866] dark:fill-[#9CA3AF] font-mono text-[8px]">P3</text>
        </g>
      );

    case 'dangler':
      return (
        <g>
          {/* Ceiling wire + PVC wobbler strip */}
          <rect x="156" y="16" width="8" height="36" className={`${tintFill} ${cutStroke}`} strokeWidth="1.5" />
          <circle cx="160" cy="48" r="3" className={bleedStroke} fill="none" strokeWidth="1.5" />
          {/* Square & round drop preview */}
          <rect x="102" y="42" width="116" height="116" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <circle cx="160" cy="100" r="46" fill="none" className={foldStroke} strokeWidth="1.5" strokeDasharray="4 3" />
          <rect x="110" y="50" width="100" height="100" fill="none" className={bleedStroke} strokeWidth="1.2" strokeDasharray="4 3" />
        </g>
      );

    case 'bunting':
      return (
        <g>
          {/* Top ribbon string */}
          <line x1="40" y1="44" x2="280" y2="44" className={cutStroke} strokeWidth="2.5" />
          <rect x="44" y="44" width="232" height="10" className={`${tintFill} ${foldStroke}`} strokeWidth="1.2" strokeDasharray="3 2" />
          {/* 3 Pennants */}
          <polygon points="56,54 114,54 85,152" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <polygon points="131,54 189,54 160,152" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <polygon points="206,54 264,54 235,152" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <polygon points="66,62 104,62 85,134" fill="none" className={bleedStroke} strokeWidth="1.1" strokeDasharray="3 3" />
          <polygon points="141,62 179,62 160,134" fill="none" className={bleedStroke} strokeWidth="1.1" strokeDasharray="3 3" />
          <polygon points="216,62 254,62 235,134" fill="none" className={bleedStroke} strokeWidth="1.1" strokeDasharray="3 3" />
        </g>
      );

    case 'tent-card':
      return (
        <g>
          {/* Flat 3-panel tent dieline + side A-frame icon */}
          <rect x="64" y="34" width="112" height="132" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <line x1="64" y1="86" x2="176" y2="86" className={foldStroke} strokeWidth="1.6" strokeDasharray="4 3" />
          <line x1="64" y1="138" x2="176" y2="138" className={foldStroke} strokeWidth="1.6" strokeDasharray="4 3" />
          <rect x="72" y="42" width="96" height="36" fill="none" className={bleedStroke} strokeWidth="1.2" strokeDasharray="3 3" />
          <rect x="72" y="94" width="96" height="36" fill="none" className={bleedStroke} strokeWidth="1.2" strokeDasharray="3 3" />
          {/* Side A-Frame elevation */}
          <polygon points="206,154 234,54 262,154" className={`${tintFill} ${cutStroke}`} strokeWidth="2" />
          <line x1="206" y1="154" x2="262" y2="154" className={foldStroke} strokeWidth="1.8" />
        </g>
      );

    case 'standee':
      return (
        <g>
          {/* Full height floor roll-up wireframe */}
          <rect x="116" y="24" width="88" height="136" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <rect x="122" y="30" width="76" height="114" fill="none" className={bleedStroke} strokeWidth="1.2" strokeDasharray="4 3" />
          {/* Bottom 150mm tail zone */}
          <line x1="116" y1="146" x2="204" y2="146" className={foldStroke} strokeWidth="1.4" strokeDasharray="4 3" />
          {/* Weighted aluminium cassette base */}
          <rect x="108" y="160" width="104" height="14" rx="2" className={`${tintFill} ${cutStroke}`} strokeWidth="2" />
          <line x1="126" y1="174" x2="194" y2="174" className={cutStroke} strokeWidth="2.5" />
        </g>
      );

    case 'table-top-standee':
      return (
        <g>
          {/* Mini roll-up desk standee */}
          <rect x="106" y="34" width="108" height="118" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <rect x="114" y="42" width="92" height="92" fill="none" className={bleedStroke} strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="106" y1="138" x2="214" y2="138" className={foldStroke} strokeWidth="1.4" strokeDasharray="4 3" />
          {/* Silver cassette base */}
          <rect x="98" y="152" width="124" height="16" rx="3" className={`${tintFill} ${cutStroke}`} strokeWidth="2" />
          <line x1="68" y1="168" x2="252" y2="168" className={cutStroke} strokeWidth="1.4" />
        </g>
      );

    case 'table-calendar':
      return (
        <g>
          {/* Rigid tent stand back */}
          <polygon points="82,50 238,50 250,154 70,154" className={`${tintFill} ${cutStroke}`} strokeWidth="2" />
          {/* Flip leaf */}
          <rect x="82" y="54" width="156" height="82" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          {/* Wiro binding rings */}
          {[96, 114, 132, 150, 168, 186, 204, 222].map((cx) => (
            <rect key={cx} x={cx - 2} y="44" width="4" height="14" rx="2" className={`${panelFill} ${cutStroke}`} strokeWidth="1.5" />
          ))}
          {/* Base strip */}
          <line x1="72" y1="142" x2="248" y2="142" className={foldStroke} strokeWidth="1.5" strokeDasharray="4 3" />
          <rect x="90" y="64" width="140" height="64" fill="none" className={bleedStroke} strokeWidth="1.1" strokeDasharray="4 3" />
        </g>
      );

    case 'wall-calendar':
      return (
        <g>
          {/* Hanger loop */}
          <path d="M148,28 A12,12 0 0,1 172,28" fill="none" className={cutStroke} strokeWidth="2" />
          {/* Sheet */}
          <rect x="96" y="34" width="128" height="134" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          {/* Top metal rim / wiro strip */}
          <rect x="96" y="34" width="128" height="12" className={`${tintFill} ${cutStroke}`} strokeWidth="2" />
          {/* Image & date grid safe boxes */}
          <rect x="106" y="54" width="108" height="50" fill="none" className={bleedStroke} strokeWidth="1.2" strokeDasharray="4 3" />
          <rect x="106" y="110" width="108" height="48" fill="none" className={foldStroke} strokeWidth="1.2" strokeDasharray="4 3" />
        </g>
      );

    case 'diary':
      return (
        <g>
          {/* Hardbound cover + spine */}
          <rect x="94" y="36" width="16" height="128" className={`${tintFill} ${cutStroke}`} strokeWidth="2" />
          <rect x="110" y="36" width="116" height="128" rx="2" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          {/* Foil deboss safe area */}
          <rect x="132" y="64" width="72" height="44" fill="none" className={bleedStroke} strokeWidth="1.4" strokeDasharray="4 3" />
          <text x="168" y="89" textAnchor="middle" className="fill-[#D8006C] font-mono text-[8px] font-bold">FOIL ZONE</text>
          {/* Ribbon marker */}
          <polygon points="154,164 166,164 166,178 160,172 154,178" className={`${tintFill} ${cutStroke}`} strokeWidth="1.4" />
        </g>
      );

    case 'gum-writing-pad':
      return (
        <g>
          {/* Notepad stack + top gummed strip */}
          <rect x="98" y="34" width="124" height="134" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          <rect x="98" y="34" width="124" height="16" className={`${tintFill} ${cutStroke}`} strokeWidth="2" />
          <line x1="98" y1="50" x2="222" y2="50" className={foldStroke} strokeWidth="1.5" strokeDasharray="4 3" />
          {[72, 90, 108, 126, 144].map((y) => (
            <line key={y} x1="112" y1={y} x2="208" y2={y} className="stroke-[#111318]/20 dark:stroke-[#FAF8F4]/25" strokeWidth="1.2" />
          ))}
          <rect x="108" y="56" width="104" height="102" fill="none" className={bleedStroke} strokeWidth="1.1" strokeDasharray="4 3" />
        </g>
      );

    case 'pen':
    default:
      return (
        <g>
          {/* Pen barrel outline */}
          <rect x="52" y="84" width="188" height="32" rx="4" className={`${panelFill} ${cutStroke}`} strokeWidth="2" />
          {/* Tip cone */}
          <polygon points="240,88 272,100 240,112" className={`${tintFill} ${cutStroke}`} strokeWidth="2" />
          {/* Click plunger */}
          <rect x="38" y="92" width="14" height="16" className={`${tintFill} ${cutStroke}`} strokeWidth="2" />
          {/* Pocket clip */}
          <rect x="74" y="76" width="66" height="8" rx="2" className={`${panelFill} ${cutStroke}`} strokeWidth="1.8" />
          {/* Barrel imprint safe box */}
          <rect x="150" y="90" width="76" height="20" fill="none" className={bleedStroke} strokeWidth="1.4" strokeDasharray="4 3" />
          <text x="188" y="103" textAnchor="middle" className="fill-[#D8006C] font-mono text-[8px] font-bold">IMPRINT</text>
        </g>
      );
  }
}

export function MockupVisual({
  product,
  spec,
  selectedSize,
  unit,
  viewMode = 'blueprint',
  photoFit = 'cover',
}: MockupVisualProps) {
  if (viewMode === 'photo' && product.image) {
    const isPrintedShrinkSleeve =
      product.id === 'shrink-film' &&
      (selectedSize.id === 'full-sleeve' || selectedSize.id === 'neck-band');
    const photoSrc = isPrintedShrinkSleeve
      ? '/assets/aistudio/PRINTED_SHRINK_SLEEVE_007e71d5.jpg'
      : product.image;
    const effectiveFit = isPrintedShrinkSleeve ? 'contain' : photoFit;

    return (
      <div
        className={`w-full h-full ${
          isPrintedShrinkSleeve ? 'bg-white flex items-center justify-center' : ''
        }`}
      >
        <img
          src={photoSrc}
          alt={
            isPrintedShrinkSleeve
              ? `${product.name} — ${selectedSize.label}`
              : product.name
          }
          referrerPolicy="no-referrer"
          decoding="async"
          className={`w-full h-full contrast-[1.06] saturate-[1.08] ${
            effectiveFit === 'contain' ? 'object-contain p-3 sm:p-4' : 'object-cover'
          }`}
        />
      </div>
    );
  }

  const sizeReadout = formatMockupDimensions(selectedSize, unit);

  return (
    <div className="w-full h-full bg-[#FAF8F4] dark:bg-[#14171E] relative flex flex-col justify-between p-4 sm:p-5 overflow-hidden select-none">
      {/* Fine engineering millimeter grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45 dark:opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(17,19,24,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,24,0.06) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
        aria-hidden="true"
      />

      {/* Structural blueprint SVG */}
      <div className="relative z-10 flex-1 flex items-center justify-center pt-5 sm:pt-4">
        <svg
          viewBox="0 0 320 200"
          className="w-full h-full max-h-[185px]"
          role="img"
          aria-label={`${product.name} structural mockup schematic (${sizeReadout})`}
        >
          <BlueprintGeometry productId={product.id} />
        </svg>
      </div>

      {/* Legend + Live selected dimension strip */}
      <div className="relative z-10 space-y-1.5">
        <div className="flex items-center justify-end gap-3 text-[10px] font-mono-tech uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-[#111318] dark:bg-[#FAF8F4]" />
            Cut
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-[#00A8E8]" />
            Fold
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-[#D8006C]" />
            Bleed
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#111318]/12 dark:border-[#FAF8F4]/12">
          <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.1em] text-[#D8006C] truncate">
            {selectedSize.label}
          </span>
          <span className="font-mono-tech text-xs font-bold text-[#111318] dark:text-[#FAF8F4] tabular-nums whitespace-nowrap shrink-0">
            {sizeReadout}
          </span>
        </div>
      </div>
    </div>
  );
}
