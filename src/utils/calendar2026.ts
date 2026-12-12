export interface Month2026Spec {
  index: number; // 0..11
  name: string;
  shortName: string;
  label: string;
  daysInMonth: number;
  startDay: number; // 0 = Sun .. 6 = Sat
  highlightDays: number[];
}

const MONTH_NAMES_2026 = [
  'JANUARY',
  'FEBRUARY',
  'MARCH',
  'APRIL',
  'MAY',
  'JUNE',
  'JULY',
  'AUGUST',
  'SEPTEMBER',
  'OCTOBER',
  'NOVEMBER',
  'DECEMBER',
] as const;

const MONTH_SHORT_2026 = [
  'JAN',
  'FEB',
  'MAR',
  'APR',
  'MAY',
  'JUN',
  'JUL',
  'AUG',
  'SEP',
  'OCT',
  'NOV',
  'DEC',
] as const;

const HIGHLIGHTS_2026: readonly number[][] = [
  [1, 26], // Jan
  [14], // Feb
  [4], // Mar
  [14], // Apr
  [1], // May
  [5], // Jun
  [15], // Jul
  [15], // Aug
  [5], // Sep
  [2], // Oct
  [8, 14], // Nov
  [25], // Dec
];

export const CALENDAR_TOP_ART_RATIO = 0.48;

export const CALENDAR_2026_MONTHS: readonly Month2026Spec[] = MONTH_NAMES_2026.map(
  (name, index) => {
    const startDay = new Date(2026, index, 1).getDay();
    const daysInMonth = new Date(2026, index + 1, 0).getDate();
    return {
      index,
      name,
      shortName: MONTH_SHORT_2026[index],
      label: `${name} 2026`,
      daysInMonth,
      startDay,
      highlightDays: HIGHLIGHTS_2026[index],
    };
  },
);

function escXml(str: string): string {
  return str
    .replace(/&(?!amp;|lt;|gt;|quot;|apos;)/g, '&amp;')
    .replace(/[<>]/g, '');
}

/**
 * Renders an exact, 6-row 2026 month grid in SVG XML cleanly (handles 4, 5, and 6-week months
 * such as May 2026 and August 2026 without truncation).
 */
export function renderSvgCalendar2026Month(
  x: number,
  y: number,
  w: number,
  h: number,
  monthIndex: number,
  accent: string,
  ink: string,
  customTitle?: string,
): string {
  const safeMonth = ((monthIndex % 12) + 12) % 12;
  const spec = CALENDAR_2026_MONTHS[safeMonth];
  const titleText = escXml(customTitle ?? spec.label);
  const badgeText = `${String(safeMonth + 1).padStart(2, '0')} / 12`;
  const days = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];

  const headerH = h * 0.21;
  const weekdayH = (h - headerH) * 0.14;
  const gridTop = y + headerH + weekdayH;
  const rows = 6;
  const rowH = (h - headerH - weekdayH - h * 0.03) / rows;
  const colW = w / 7;

  const els: string[] = [
    `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="#FFFFFF" stroke="rgba(17,19,24,0.16)" stroke-width="1.4"/>`,
    `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${headerH.toFixed(1)}" fill="${accent}"/>`,
    `<text x="${(x + w * 0.045).toFixed(1)}" y="${(y + headerH * 0.67).toFixed(1)}" font-family="Arial, sans-serif" font-size="${Math.max(8, Math.round(headerH * 0.48))}" font-weight="900" fill="#FFFFFF">${titleText}</text>`,
    `<text x="${(x + w * 0.955).toFixed(1)}" y="${(y + headerH * 0.66).toFixed(1)}" text-anchor="end" font-family="monospace" font-size="${Math.max(7, Math.round(headerH * 0.36))}" font-weight="bold" fill="rgba(255,255,255,0.88)">${badgeText}</text>`,
  ];

  const wdFs = Math.max(7, Math.round(weekdayH * 0.56));
  const dayFs = Math.max(7.5, Math.round(Math.min(rowH * 0.54, colW * 0.36)));
  const resolvedInk = ink === '#FAF8F4' ? '#111318' : ink;

  days.forEach((d, idx) => {
    const cx = x + colW * idx + colW / 2;
    const cy = y + headerH + weekdayH * 0.72;
    els.push(
      `<text x="${cx.toFixed(1)}" y="${cy.toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${wdFs}" font-weight="bold" fill="${idx === 0 ? accent : '#475569'}">${d}</text>`,
    );
  });

  els.push(
    `<line x1="${x.toFixed(1)}" y1="${gridTop.toFixed(1)}" x2="${(x + w).toFixed(1)}" y2="${gridTop.toFixed(1)}" stroke="rgba(17,19,24,0.12)" stroke-width="1"/>`,
  );

  for (let r = 0; r < rows; r++) {
    if (r > 0) {
      const ly = gridTop + r * rowH;
      els.push(
        `<line x1="${x.toFixed(1)}" y1="${ly.toFixed(1)}" x2="${(x + w).toFixed(1)}" y2="${ly.toFixed(1)}" stroke="rgba(17,19,24,0.06)" stroke-width="1"/>`,
      );
    }
    for (let c = 0; c < 7; c++) {
      const dayNum = r * 7 + c - spec.startDay + 1;
      if (dayNum < 1 || dayNum > spec.daysInMonth) continue;
      const cx = x + colW * c + colW / 2;
      const cy = gridTop + r * rowH + rowH * 0.68;
      const isHighlight = spec.highlightDays.includes(dayNum);
      if (isHighlight) {
        const radius = Math.min(colW, rowH) * 0.38;
        els.push(
          `<circle cx="${cx.toFixed(1)}" cy="${(gridTop + r * rowH + rowH * 0.50).toFixed(1)}" r="${radius.toFixed(1)}" fill="${accent}"/>`,
        );
      }
      els.push(
        `<text x="${cx.toFixed(1)}" y="${cy.toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${dayFs}" font-weight="bold" fill="${isHighlight ? '#FFFFFF' : c === 0 ? accent : resolvedInk}">${dayNum}</text>`,
      );
    }
  }

  return els.join('');
}

/**
 * Renders a compact 12-month 2026 Full-Year Overview grid (4 cols × 3 rows for landscape,
 * 3 cols × 4 rows for portrait) for the back panel of calendars.
 */
export function renderSvgYear2026Planner(
  x: number,
  y: number,
  w: number,
  h: number,
  accent: string,
  ink: string,
  isWide: boolean,
): string {
  const cols = isWide ? 4 : 3;
  const rows = isWide ? 3 : 4;
  const gapX = w * 0.032;
  const gapY = h * 0.04;
  const cellW = (w - gapX * (cols - 1)) / cols;
  const cellH = (h - gapY * (rows - 1)) / rows;
  const resolvedInk = ink === '#FAF8F4' ? '#111318' : ink;

  const chunks: string[] = [];
  for (let m = 0; m < 12; m++) {
    const spec = CALENDAR_2026_MONTHS[m];
    const col = m % cols;
    const row = Math.floor(m / cols);
    const cx = x + col * (cellW + gapX);
    const cy = y + row * (cellH + gapY);

    const headH = cellH * 0.22;
    const wdH = (cellH - headH) * 0.14;
    const subColW = cellW / 7;
    const subRowH = (cellH - headH - wdH) / 6;
    const fs = Math.max(5.5, Math.min(subRowH * 0.72, subColW * 0.56));
    const wdFs = Math.max(4.8, fs * 0.85);
    const headFs = Math.max(6.5, headH * 0.62);

    chunks.push(
      `<rect x="${cx.toFixed(1)}" y="${cy.toFixed(1)}" width="${cellW.toFixed(1)}" height="${cellH.toFixed(1)}" fill="#FFFFFF" stroke="rgba(17,19,24,0.14)" stroke-width="1"/>`,
    );
    chunks.push(
      `<rect x="${cx.toFixed(1)}" y="${cy.toFixed(1)}" width="${cellW.toFixed(1)}" height="${headH.toFixed(1)}" fill="${m % 2 === 0 ? '#111318' : accent}"/>`,
    );
    chunks.push(
      `<text x="${(cx + cellW * 0.06).toFixed(1)}" y="${(cy + headH * 0.72).toFixed(1)}" font-family="monospace" font-size="${headFs.toFixed(1)}" font-weight="bold" fill="#FFFFFF">${spec.shortName} 2026</text>`,
    );

    const wdLetters = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    wdLetters.forEach((l, wi) => {
      chunks.push(
        `<text x="${(cx + subColW * wi + subColW / 2).toFixed(1)}" y="${(cy + headH + wdH * 0.78).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${wdFs.toFixed(1)}" font-weight="bold" fill="${wi === 0 ? accent : '#64748B'}">${l}</text>`,
      );
    });

    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 7; c++) {
        const dayNum = r * 7 + c - spec.startDay + 1;
        if (dayNum < 1 || dayNum > spec.daysInMonth) continue;
        const tx = cx + subColW * c + subColW / 2;
        const ty = cy + headH + wdH + r * subRowH + subRowH * 0.78;
        chunks.push(
          `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fs.toFixed(1)}" font-weight="bold" fill="${c === 0 ? accent : resolvedInk}">${dayNum}</text>`,
        );
      }
    }
  }

  return chunks.join('');
}

/**
 * Draws an exact, edge-to-edge 2026 monthly calendar sheet (6 rows × 7 columns)
 * onto an HTML 2D Canvas.
 */
export function drawCanvasCalendar2026Month(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  monthIndex: number,
  accentHex: string,
  options?: {
    customTitle?: string;
    sheetBg?: string;
    footerTag?: string;
  },
) {
  const safeMonth = ((monthIndex % 12) + 12) % 12;
  const spec = CALENDAR_2026_MONTHS[safeMonth];
  const sheetBg = options?.sheetBg ?? '#FFFFFF';
  const titleText = options?.customTitle ?? spec.label;

  ctx.save();
  ctx.fillStyle = sheetBg;
  ctx.fillRect(x, y, w, h);

  // Header bar with month + 2026 & sheet badge (e.g. 01 / 12)
  const barH = Math.round(h * 0.175);
  ctx.fillStyle = accentHex;
  ctx.fillRect(x, y, w, barH);

  ctx.fillStyle = '#FFFFFF';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = `900 ${Math.max(14, Math.round(barH * 0.54))}px Arial, sans-serif`;
  ctx.fillText(titleText, x + w * 0.045, y + barH * 0.52, w * 0.68);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.textAlign = 'right';
  ctx.font = `700 ${Math.max(11, Math.round(barH * 0.36))}px monospace`;
  ctx.fillText(
    `${String(safeMonth + 1).padStart(2, '0')} / 12`,
    x + w * 0.955,
    y + barH * 0.52,
  );

  // Subtle horizontal divider below weekday header
  const padX = Math.round(w * 0.035);
  const innerW = w - padX * 2;
  const colW = innerW / 7;

  const weekdayH = Math.round(h * 0.11);
  const weekdayMidY = y + barH + weekdayH * 0.54;
  const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  ctx.textAlign = 'center';
  ctx.font = `700 ${Math.max(10, Math.round(weekdayH * 0.44))}px monospace`;
  days.forEach((d, idx) => {
    ctx.fillStyle = idx === 0 ? accentHex : '#475569';
    ctx.fillText(d, x + padX + colW * idx + colW / 2, weekdayMidY);
  });

  const gridTop = y + barH + weekdayH;
  const footerReserve = options?.footerTag ? Math.round(h * 0.07) : Math.round(h * 0.035);
  const gridH = Math.max(40, h - (barH + weekdayH + footerReserve));
  const rowH = gridH / 6;

  // Crisp grid rules
  ctx.strokeStyle = 'rgba(17, 19, 24, 0.14)';
  ctx.lineWidth = Math.max(1, w * 0.0018);
  ctx.beginPath();
  ctx.moveTo(x + padX, gridTop);
  ctx.lineTo(x + padX + innerW, gridTop);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(17, 19, 24, 0.07)';
  for (let row = 1; row < 6; row++) {
    const ry = gridTop + row * rowH;
    ctx.beginPath();
    ctx.moveTo(x + padX, ry);
    ctx.lineTo(x + padX + innerW, ry);
    ctx.stroke();
  }
  for (let col = 1; col < 7; col++) {
    const cx = x + padX + col * colW;
    ctx.beginPath();
    ctx.moveTo(cx, gridTop);
    ctx.lineTo(cx, gridTop + gridH);
    ctx.stroke();
  }

  const dayFontPx = Math.max(11, Math.round(Math.min(rowH * 0.52, colW * 0.36)));
  ctx.font = `700 ${dayFontPx}px Arial, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 7; col++) {
      const dayNum = row * 7 + col - spec.startDay + 1;
      if (dayNum < 1 || dayNum > spec.daysInMonth) continue;

      const cx = x + padX + col * colW + colW / 2;
      const cy = gridTop + row * rowH + rowH * 0.52;
      const isHighlight = spec.highlightDays.includes(dayNum);

      if (isHighlight) {
        const radius = Math.min(colW, rowH) * 0.36;
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = isHighlight ? '#FFFFFF' : col === 0 ? accentHex : '#111318';
      ctx.fillText(String(dayNum), cx, cy);
    }
  }

  if (options?.footerTag) {
    ctx.fillStyle = '#64748B';
    ctx.textAlign = 'right';
    ctx.font = `600 ${Math.max(9, Math.round(footerReserve * 0.48))}px monospace`;
    ctx.fillText(options.footerTag, x + w - padX, y + h - footerReserve * 0.45);
  }

  ctx.restore();
}

/**
 * Draws a compact 12-month 2026 Full-Year Overview planner grid onto a HTML 2D Canvas.
 */
export function drawCanvasYear2026Planner(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  accentHex: string,
  isWide: boolean,
) {
  const cols = isWide ? 4 : 3;
  const rows = isWide ? 3 : 4;
  const gapX = Math.round(w * 0.03);
  const gapY = Math.round(h * 0.035);
  const cellW = (w - gapX * (cols - 1)) / cols;
  const cellH = (h - gapY * (rows - 1)) / rows;

  ctx.save();
  for (let m = 0; m < 12; m++) {
    const spec = CALENDAR_2026_MONTHS[m];
    const col = m % cols;
    const row = Math.floor(m / cols);
    const cx = x + col * (cellW + gapX);
    const cy = y + row * (cellH + gapY);

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(cx, cy, cellW, cellH);
    ctx.strokeStyle = 'rgba(17, 19, 24, 0.14)';
    ctx.lineWidth = 1;
    ctx.strokeRect(cx, cy, cellW, cellH);

    const headH = cellH * 0.22;
    ctx.fillStyle = m % 2 === 0 ? '#111318' : accentHex;
    ctx.fillRect(cx, cy, cellW, headH);

    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${Math.max(8, Math.round(headH * 0.56))}px monospace`;
    ctx.fillText(`${spec.shortName} 2026`, cx + cellW * 0.06, cy + headH * 0.52);

    const wdH = (cellH - headH) * 0.14;
    const subColW = cellW / 7;
    const subRowH = (cellH - headH - wdH) / 6;
    const wdLetters = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

    ctx.textAlign = 'center';
    ctx.font = `700 ${Math.max(6, Math.round(subRowH * 0.56))}px monospace`;
    wdLetters.forEach((l, wi) => {
      ctx.fillStyle = wi === 0 ? accentHex : '#64748B';
      ctx.fillText(l, cx + subColW * wi + subColW / 2, cy + headH + wdH * 0.52);
    });

    ctx.font = `700 ${Math.max(6.5, Math.round(Math.min(subRowH * 0.65, subColW * 0.52)))}px monospace`;
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 7; c++) {
        const dayNum = r * 7 + c - spec.startDay + 1;
        if (dayNum < 1 || dayNum > spec.daysInMonth) continue;
        ctx.fillStyle = c === 0 ? accentHex : '#111318';
        ctx.fillText(
          String(dayNum),
          cx + subColW * c + subColW / 2,
          cy + headH + wdH + r * subRowH + subRowH * 0.54,
        );
      }
    }
  }
  ctx.restore();
}
