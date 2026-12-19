import {
  Archetype3D,
  ArtworkOrientation,
  BoxFaceId,
  FaceArtworkMap,
  NormalizedBoxDimensions,
  getProductFaceAspects,
  isPrintedShrinkSleeveSize,
} from '../data/mockup3d';
import {
  CALENDAR_TOP_ART_RATIO,
  drawCanvasCalendar2026Month,
  drawCanvasYear2026Planner,
} from './calendar2026';

export interface ExtractedPhotoPalette {
  backgroundHex: string;
  accentHex: string;
  inkHex: string;
  secondaryHex: string;
  isDarkBackground: boolean;
  isFramedLogo: boolean;
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((x) => x.toString(16).padStart(2, '0'))
      .join('')
  );
}

function luminance(r: number, g: number, b: number): number {
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

function saturation(r: number, g: number, b: number): number {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max === 0) return 0;
  return (max - min) / max;
}

/**
 * Samples border pixels for background matching and central high-saturation
 * pixels for brand accent color directly from an uploaded HTMLImageElement.
 */
export function extractPaletteFromImage(
  img: HTMLImageElement,
): ExtractedPhotoPalette {
  const sampleSize = 48;
  const canvas = document.createElement('canvas');
  canvas.width = sampleSize;
  canvas.height = sampleSize;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return {
      backgroundHex: '#FAF6EE',
      accentHex: '#D8006C',
      inkHex: '#111318',
      secondaryHex: '#E8E2D5',
      isDarkBackground: false,
      isFramedLogo: false,
    };
  }

  ctx.drawImage(img, 0, 0, sampleSize, sampleSize);
  const data = ctx.getImageData(0, 0, sampleSize, sampleSize).data;

  let edgeR = 0;
  let edgeG = 0;
  let edgeB = 0;
  let edgeCount = 0;
  let transparentEdgeCount = 0;
  const borderPixels: [number, number, number][] = [];

  let bestAccent = { r: 216, g: 0, b: 108, score: -1 };
  let avgCenterR = 0;
  let avgCenterG = 0;
  let avgCenterB = 0;
  let centerCount = 0;

  for (let y = 0; y < sampleSize; y++) {
    for (let x = 0; x < sampleSize; x++) {
      const idx = (y * sampleSize + x) * 4;
      const a = data[idx + 3];
      const isBorder =
        x <= 2 || y <= 2 || x >= sampleSize - 3 || y >= sampleSize - 3;

      if (a < 200 && isBorder) {
        transparentEdgeCount++;
      }
      if (a < 32) continue;

      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      if (isBorder) {
        edgeR += r;
        edgeG += g;
        edgeB += b;
        edgeCount++;
        borderPixels.push([r, g, b]);
      } else {
        avgCenterR += r;
        avgCenterG += g;
        avgCenterB += b;
        centerCount++;
        const sat = saturation(r, g, b);
        const lum = luminance(r, g, b);
        const score = sat * (1 - Math.abs(lum - 0.5) * 0.7);
        if (score > bestAccent.score) {
          bestAccent = { r, g, b, score };
        }
      }
    }
  }

  const bgR = edgeCount > 0 ? edgeR / edgeCount : 250;
  const bgG = edgeCount > 0 ? edgeG / edgeCount : 246;
  const bgB = edgeCount > 0 ? edgeB / edgeCount : 238;
  const bgLum = luminance(bgR, bgG, bgB);
  const isDarkBackground = bgLum < 0.42;

  let borderDiffSum = 0;
  for (let i = 0; i < borderPixels.length; i++) {
    const [br, bg, bb] = borderPixels[i];
    borderDiffSum +=
      (Math.abs(br - bgR) + Math.abs(bg - bgG) + Math.abs(bb - bgB)) / 3;
  }
  const avgBorderColorDiff =
    borderPixels.length > 0 ? borderDiffSum / borderPixels.length : 0;
  const isFramedLogo =
    transparentEdgeCount > 12 ||
    (borderPixels.length > 0 && avgBorderColorDiff < 18);

  const backgroundHex = rgbToHex(bgR, bgG, bgB);
  const inkHex = isDarkBackground ? '#FAF8F4' : '#111318';

  const accentHex =
    bestAccent.score > 0.16
      ? rgbToHex(bestAccent.r, bestAccent.g, bestAccent.b)
      : isDarkBackground
        ? '#D4AF37'
        : '#D8006C';

  const secR = centerCount > 0 ? (avgCenterR / centerCount + bgR * 2) / 3 : bgR * 0.92;
  const secG = centerCount > 0 ? (avgCenterG / centerCount + bgG * 2) / 3 : bgG * 0.92;
  const secB = centerCount > 0 ? (avgCenterB / centerCount + bgB * 2) / 3 : bgB * 0.92;
  const secondaryHex = rgbToHex(secR, secG, secB);

  return {
    backgroundHex,
    accentHex,
    inkHex,
    secondaryHex,
    isDarkBackground,
    isFramedLogo,
  };
}

function drawBarcode(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  bg: string,
) {
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(17, 19, 24, 0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);

  const bars = [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 2, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 3];
  const padX = w * 0.08;
  const innerW = w - padX * 2;
  const totalUnits = bars.reduce((a, b) => a + b * 2, 0);
  let cursor = x + padX;
  const barH = h * 0.58;

  ctx.fillStyle = '#111318';
  bars.forEach((u, i) => {
    const bw = (u / totalUnits) * innerW * 1.65;
    if (i % 2 === 0) {
      ctx.fillRect(cursor, y + h * 0.12, Math.max(2, bw), barH);
    }
    cursor += bw + (u / totalUnits) * innerW * 0.35;
  });

  ctx.fillStyle = '#111318';
  ctx.font = `600 ${Math.max(11, Math.round(h * 0.18))}px monospace`;
  ctx.textAlign = 'center';
  ctx.fillText('8 904123 550184', x + w / 2, y + h * 0.88);
  ctx.fillStyle = bg;
}

function drawCroppedArtworkThumb(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  mode: 'contain' | 'cover',
) {
  const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
  const boxAspect = dw / Math.max(1, dh);
  ctx.save();
  ctx.beginPath();
  ctx.rect(dx, dy, dw, dh);
  ctx.clip();

  let rw = dw;
  let rh = dh;
  if (mode === 'cover') {
    if (aspect > boxAspect) {
      rh = dh;
      rw = dh * aspect;
    } else {
      rw = dw;
      rh = dw / aspect;
    }
  } else {
    if (aspect > boxAspect) {
      rw = dw;
      rh = dw / aspect;
    } else {
      rh = dh;
      rw = dh * aspect;
    }
  }
  ctx.drawImage(img, dx + (dw - rw) / 2, dy + (dh - rh) / 2, rw, rh);
  ctx.restore();
}

function drawArtworkBox(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  bgHex: string,
  mode: 'contain' | 'cover',
  padRatio = 0.08,
) {
  if (mode === 'contain') {
    ctx.fillStyle = bgHex;
    ctx.fillRect(dx, dy, dw, dh);
    const pad = Math.round(Math.min(dw, dh) * padRatio);
    drawCroppedArtworkThumb(
      ctx,
      img,
      dx + pad,
      dy + pad,
      Math.max(4, dw - pad * 2),
      Math.max(4, dh - pad * 2),
      'contain',
    );
    return;
  }
  drawCroppedArtworkThumb(ctx, img, dx, dy, dw, dh, 'cover');
}

function drawCircularLogoBadge(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cx: number,
  cy: number,
  r: number,
  bgHex: string,
  ringHex: string,
) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = bgHex;
  ctx.fill();
  ctx.clip();
  const inset = r * 0.16;
  drawCroppedArtworkThumb(
    ctx,
    img,
    cx - r + inset,
    cy - r + inset,
    (r - inset) * 2,
    (r - inset) * 2,
    'contain',
  );
  ctx.restore();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = ringHex;
  ctx.lineWidth = Math.max(2, Math.round(r * 0.09));
  ctx.stroke();
}


function drawPageEdgesCanvas(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  coverHex: string,
  accentHex: string,
  mode: 'book-fore' | 'book-headfoot' | 'pad-edge',
) {
  const trim = Math.max(8, Math.round(Math.min(W, H) * 0.11));

  if (mode === 'book-headfoot') {
    const headbandW = Math.max(12, Math.round(W * 0.032));
    ctx.fillStyle = '#F6F1E5';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = coverHex;
    ctx.fillRect(0, 0, W, trim);
    ctx.fillRect(0, H - trim, W, trim);
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, trim, headbandW, Math.max(4, H - trim * 2));
    ctx.fillRect(0, trim - 2, W, 2.5);
    ctx.fillRect(0, H - trim, W, 2.5);
    ctx.strokeStyle = 'rgba(17,19,24,0.18)';
    ctx.lineWidth = 1.5;
    const count = 14;
    for (let i = 1; i < count; i++) {
      const ly = trim + ((H - trim * 2) * i) / count;
      ctx.beginPath();
      ctx.moveTo(headbandW, ly);
      ctx.lineTo(W, ly);
      ctx.stroke();
    }
    return;
  }

  if (mode === 'pad-edge') {
    const boardH = Math.max(8, Math.round(H * 0.16));
    const sheetH = H - boardH;
    ctx.fillStyle = '#FAF6EC';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = coverHex;
    ctx.fillRect(0, sheetH, W, boardH);
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, sheetH - 2, W, 2.5);
    ctx.strokeStyle = 'rgba(17,19,24,0.18)';
    ctx.lineWidth = 1.5;
    const count = 12;
    for (let i = 1; i < count; i++) {
      const ly = (sheetH * i) / count;
      ctx.beginPath();
      ctx.moveTo(0, ly);
      ctx.lineTo(W, ly);
      ctx.stroke();
    }
    return;
  }

  // 'book-fore': vertical sheet striations between front & back covers
  ctx.fillStyle = '#F6F1E5';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = coverHex;
  ctx.fillRect(0, 0, trim, H);
  ctx.fillRect(W - trim, 0, trim, H);
  ctx.fillStyle = accentHex;
  ctx.fillRect(trim, 0, 4, H);
  ctx.strokeStyle = '#DED7C5';
  ctx.lineWidth = 2;
  const count = 16;
  for (let i = 1; i < count; i++) {
    const lx = trim + ((W - trim * 2) * i) / count;
    ctx.beginPath();
    ctx.moveTo(lx, 0);
    ctx.lineTo(lx, H);
    ctx.stroke();
  }
}

function renderTailoredSideCanvas(
  faceId: BoxFaceId,
  img: HTMLImageElement,
  palette: ExtractedPhotoPalette,
  productId: string,
  archetype: Archetype3D,
  productName: string,
  sizeLabel: string,
  aspect: number,
  useFramedFront = false,
  artworkOrientation?: ArtworkOrientation,
  sizeId?: string,
): string {
  const safeAspect = Math.max(0.08, Math.min(10.0, aspect || 1));
  const base = 780;
  const W = safeAspect >= 1 ? base : Math.max(76, Math.round(base * safeAspect));
  const H = safeAspect >= 1 ? Math.max(76, Math.round(base / safeAspect)) : base;

  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');
  if (!ctx) return '';

  const { backgroundHex, accentHex, inkHex, isDarkBackground } = palette;
  const mutedInk = isDarkBackground
    ? 'rgba(250, 248, 244, 0.78)'
    : 'rgba(17, 19, 24, 0.72)';
  const subtleRule = isDarkBackground
    ? 'rgba(250, 248, 244, 0.22)'
    : 'rgba(17, 19, 24, 0.16)';

  ctx.fillStyle = backgroundHex;
  ctx.fillRect(0, 0, W, H);

  const unit = Math.min(W, H);
  const pad = Math.round(unit * 0.075);
  const isWide = W / H > 1.25;

  // --- 1. DESK & WALL CALENDARS (Front photo + 2026 date grid, Back 12-month 2026 planner, Wiro Top, Base Bottom) ---
  if (archetype === 'desk-calendar' || archetype === 'wall-calendar') {
    if (faceId === 'front') {
      const photoH = Math.round(H * CALENDAR_TOP_ART_RATIO);
      const isCalVertical = artworkOrientation === 'vertical';
      ctx.fillStyle = backgroundHex;
      ctx.fillRect(0, 0, W, photoH);
      const topBand = Math.max(8, Math.round(photoH * 0.095));
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, W, topBand);

      const insetY = Math.max(6, Math.round(photoH * 0.05));
      const availY = topBand + insetY;
      const availH = Math.max(24, photoH - availY - insetY);

      if (isCalVertical) {
        const insetX = Math.max(12, Math.round(W * 0.1));
        const maxW = Math.max(32, W - insetX * 2);
        const imgAspect = img.naturalWidth / Math.max(1, img.naturalHeight);
        const boxAspect = maxW / Math.max(1, availH);
        const rw = imgAspect > boxAspect ? maxW : availH * imgAspect;
        const rh = imgAspect > boxAspect ? maxW / imgAspect : availH;
        const rx = Math.round((W - rw) / 2);
        const ry = Math.round(availY + (availH - rh) / 2);
        const framePad = Math.max(4, Math.round(Math.min(W, photoH) * 0.015));

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(
          rx - framePad,
          ry - framePad,
          Math.round(rw) + framePad * 2,
          Math.round(rh) + framePad * 2,
        );
        ctx.drawImage(img, rx, ry, Math.round(rw), Math.round(rh));
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 2.5;
        ctx.strokeRect(
          rx - framePad,
          ry - framePad,
          Math.round(rw) + framePad * 2,
          Math.round(rh) + framePad * 2,
        );
      } else {
        const insetX = Math.max(8, Math.round(W * 0.03));
        const maxW = Math.max(32, W - insetX * 2);
        drawCroppedArtworkThumb(ctx, img, insetX, availY, maxW, availH, 'contain');
      }
      drawCanvasCalendar2026Month(ctx, 0, photoH, W, H - photoH, 0, accentHex, {
        footerTag: productName.toUpperCase(),
      });
      return c.toDataURL('image/png');
    }
    if (faceId === 'back') {
      ctx.fillStyle = '#FAF8F4';
      ctx.fillRect(0, 0, W, H);
      const topH = Math.round(H * 0.16);
      const thumbW = Math.round(W * 0.22);
      drawArtworkBox(ctx, img, 0, 0, thumbW, topH, backgroundHex, 'contain', 0.10);
      ctx.fillStyle = accentHex;
      ctx.fillRect(thumbW, 0, W - thumbW, topH);
      const titleCx = thumbW + (W - thumbW) / 2;
      const titleMaxW = W - thumbW - pad * 1.2;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.max(13, Math.round(topH * 0.34))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), titleCx, topH * 0.44, titleMaxW);
      ctx.font = `700 ${Math.max(11, Math.round(topH * 0.24))}px monospace`;
      ctx.fillText('2026 FULL YEAR PLANNER', titleCx, topH * 0.76, titleMaxW);

      const gridY = topH + Math.round(pad * 0.55);
      const gridH = H - gridY - Math.round(pad * 0.55);
      drawCanvasYear2026Planner(ctx, pad * 0.7, gridY, W - pad * 1.4, gridH, accentHex, isWide);
      return c.toDataURL('image/png');
    }
    if (faceId === 'left' || faceId === 'right') {
      ctx.fillStyle = '#1D212A';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, W, Math.round(H * 0.09));
      ctx.fillRect(0, Math.round(H * 0.91), W, Math.round(H * 0.09));
      const badgeW = Math.min(Math.round(W * 0.72), Math.round(H * 0.16));
      if (badgeW >= 24) {
        drawArtworkBox(
          ctx,
          img,
          Math.round((W - badgeW) / 2),
          Math.round((H - badgeW) / 2),
          badgeW,
          badgeW,
          backgroundHex,
          'contain',
          0.12,
        );
      }
      return c.toDataURL('image/png');
    }
    if (faceId === 'top') {
      ctx.fillStyle = '#1D212A';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, W, Math.round(H * 0.28));
      if (archetype === 'desk-calendar') {
        const badgeS = Math.round(H * 0.56);
        drawArtworkBox(ctx, img, pad * 0.5, Math.round(H * 0.34), badgeS, badgeS, backgroundHex, 'contain', 0.12);
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.font = `700 ${Math.max(12, Math.round(H * 0.34))}px monospace`;
        ctx.fillText('TWIN-LOOP WIRO SPINE · 350 GSM', W * 0.54, H * 0.70, W - badgeS - pad * 2);
      }
      return c.toDataURL('image/png');
    }
    if (faceId === 'bottom') {
      if (archetype === 'wall-calendar') {
        ctx.fillStyle = '#151820';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, 0, W, Math.round(H * 0.25));
        const badgeS = Math.round(H * 0.62);
        drawArtworkBox(ctx, img, pad * 0.5, Math.round(H * 0.30), badgeS, badgeS, backgroundHex, 'contain', 0.12);
        ctx.fillStyle = '#FAF8F4';
        ctx.textAlign = 'center';
        ctx.font = `700 ${Math.max(12, Math.round(H * 0.40))}px monospace`;
        ctx.fillText(`${productName.toUpperCase()} · ${sizeLabel}`, W * 0.54, H * 0.72, W - badgeS - pad * 2);
        return c.toDataURL('image/png');
      }
      ctx.fillStyle = '#151820';
      ctx.fillRect(0, 0, W, H);
      const thumbW = Math.min(Math.round(W * 0.22), Math.round(H * 1.4));
      drawArtworkBox(ctx, img, 0, 0, thumbW, H, backgroundHex, 'contain', 0.10);
      ctx.fillStyle = accentHex;
      ctx.fillRect(thumbW, 0, W - thumbW, Math.round(H * 0.16));
      const botCx = thumbW + (W - thumbW) / 2;
      const botMaxW = W - thumbW - pad * 1.6;
      ctx.fillStyle = '#FAF8F4';
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.max(14, Math.round(H * 0.28))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), botCx, H * 0.56, botMaxW);
      ctx.fillStyle = 'rgba(250,248,244,0.75)';
      ctx.font = `600 ${Math.max(10, Math.round(H * 0.18))}px monospace`;
      ctx.fillText(sizeLabel, botCx, H * 0.82, botMaxW);
      return c.toDataURL('image/png');
    }
  }

  // --- 2. GUM WRITING PAD (Letterhead photo + ruled pad, gum strip, page stack, greyboard back) ---
  if (archetype === 'gum-pad') {
    if (faceId === 'front') {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, W, H);
      const headH = Math.round(H * 0.22);
      const thumbW = Math.round(W * 0.28);
      drawArtworkBox(ctx, img, 0, 0, thumbW, headH, backgroundHex, 'contain', 0.10);
      ctx.fillStyle = accentHex;
      ctx.fillRect(thumbW, 0, W - thumbW, headH);
      const headCx = thumbW + (W - thumbW) / 2;
      const headMaxW = W - thumbW - pad * 1.2;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.max(15, Math.round(unit * 0.055))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), headCx, headH * 0.48, headMaxW);
      ctx.font = `600 ${Math.max(11, Math.round(unit * 0.036))}px monospace`;
      ctx.fillText(`${sizeLabel} · 80 GSM MAPLITHO`, headCx, headH * 0.76, headMaxW);

      ctx.strokeStyle = 'rgba(20, 42, 76, 0.16)';
      ctx.lineWidth = 2;
      const lines = 12;
      for (let i = 1; i <= lines; i++) {
        const ly = headH + ((H - headH - pad) * i) / (lines + 1);
        ctx.beginPath();
        ctx.moveTo(pad, ly);
        ctx.lineTo(W - pad, ly);
        ctx.stroke();
      }
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, H - 18, W, 18);
      return c.toDataURL('image/png');
    }
    if (faceId === 'top') {
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, W, H);
      const badgeS = Math.round(H * 0.74);
      const badgeX = Math.round(W * 0.04);
      const badgeY = Math.round((H - badgeS) / 2);
      drawArtworkBox(ctx, img, badgeX, badgeY, badgeS, badgeS, backgroundHex, 'contain', 0.10);
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.font = `700 ${Math.max(12, Math.round(H * 0.34))}px monospace`;
      ctx.fillText('GUMMED TOP BIND · 50 / 100 SHEETS', W * 0.55, H * 0.60, W - badgeS - pad * 2.5);
      return c.toDataURL('image/png');
    }
    if (faceId === 'left' || faceId === 'right' || faceId === 'bottom') {
      drawPageEdgesCanvas(ctx, W, H, '#9C7A54', accentHex, 'pad-edge');
      return c.toDataURL('image/png');
    }
    if (faceId === 'back') {
      ctx.fillStyle = '#9C7A54';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(17,19,24,0.28)';
      ctx.lineWidth = 4;
      ctx.strokeRect(24, 24, W - 48, H - 48);

      const badgeW = Math.round(unit * 0.34);
      const badgeH = Math.round(unit * 0.24);
      const badgeX = Math.round((W - badgeW) / 2);
      const badgeY = Math.round(H * 0.19);
      drawArtworkBox(ctx, img, badgeX, badgeY, badgeW, badgeH, backgroundHex, 'contain', 0.10);
      ctx.strokeStyle = accentHex;
      ctx.lineWidth = 3;
      ctx.strokeRect(badgeX, badgeY, badgeW, badgeH);

      ctx.fillStyle = '#111318';
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.max(16, Math.round(unit * 0.052))}px monospace`;
      ctx.fillText('400 GSM GREYBOARD BACK', W / 2, H * 0.54, W - 64);
      ctx.font = `600 ${Math.max(12, Math.round(unit * 0.036))}px monospace`;
      ctx.fillText(`${productName.toUpperCase()} · ${sizeLabel}`, W / 2, H * 0.64, W - 64);
      ctx.fillStyle = accentHex;
      ctx.font = `700 ${Math.max(11, Math.round(unit * 0.032))}px monospace`;
      ctx.fillText('EXCEL PRINT & PACKS', W / 2, H * 0.78, W - 64);
      return c.toDataURL('image/png');
    }
  }

  // --- 3. BOOKS / DIARIES / CATALOGUES (Cover Front, Back Hinge+ISBN, Spine Left, Paper Fore/Head/Foot Edges) ---
  if (archetype === 'booklet') {
    if (faceId === 'front') {
      if (palette.isFramedLogo || useFramedFront) {
        const spineW = Math.round(W * 0.055);
        const topH = Math.round(H * 0.06);
        const footH = Math.round(H * 0.14);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, 0, spineW, H);
        ctx.fillRect(0, 0, W, topH);
        const bodyW = W - spineW - pad * 2;
        const bodyH = H - topH - footH - pad * 1.5;
        if (artworkOrientation === 'horizontal') {
          const innerCx = spineW + (W - spineW) / 2;
          const artH = Math.round(bodyH * 0.62);
          drawArtworkBox(
            ctx,
            img,
            spineW + pad,
            topH + pad * 0.75,
            bodyW,
            artH,
            backgroundHex,
            'contain',
            0.06,
          );
          const maxTw = bodyW;
          ctx.fillStyle = inkHex;
          ctx.textAlign = 'center';
          ctx.font = `900 ${Math.max(15, Math.round(unit * 0.072))}px Arial, sans-serif`;
          ctx.fillText(productName.toUpperCase(), innerCx, topH + artH + bodyH * 0.16, maxTw);
          ctx.fillStyle = accentHex;
          ctx.font = `700 ${Math.max(11, Math.round(unit * 0.042))}px monospace`;
          ctx.fillText(sizeLabel.toUpperCase(), innerCx, topH + artH + bodyH * 0.28, maxTw);
        } else {
          drawArtworkBox(
            ctx,
            img,
            spineW + pad,
            topH + pad * 0.75,
            bodyW,
            bodyH,
            backgroundHex,
            'contain',
            0.08,
          );
        }
        ctx.fillStyle = inkHex;
        ctx.fillRect(spineW, H - footH, W - spineW, footH);
        ctx.fillStyle = backgroundHex;
        ctx.textAlign = 'center';
        ctx.font = `800 ${Math.max(15, Math.round(footH * 0.34))}px Arial, sans-serif`;
        ctx.fillText(productName.toUpperCase(), spineW + (W - spineW) / 2, H - footH * 0.52, W - spineW - pad * 2);
        ctx.fillStyle = accentHex;
        ctx.font = `700 ${Math.max(11, Math.round(footH * 0.22))}px monospace`;
        ctx.fillText(sizeLabel.toUpperCase(), spineW + (W - spineW) / 2, H - footH * 0.20, W - spineW - pad * 2);
        return c.toDataURL('image/png');
      }
      drawCroppedArtworkThumb(ctx, img, 0, 0, W, H, 'cover');
      return c.toDataURL('image/png');
    }
    if (faceId === 'back') {
      const spineW = Math.round(W * 0.055);
      const headH = Math.round(H * 0.09);
      const footH = Math.round(H * 0.11);
      const bodyW = W - spineW;
      const cx = bodyW * 0.5;
      ctx.fillStyle = accentHex;
      ctx.fillRect(W - spineW, 0, spineW, H);
      ctx.fillRect(0, 0, W, headH);
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.max(15, Math.round(headH * 0.48))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), cx, headH * 0.65, bodyW - pad * 2);

      const heroH = Math.round(H * 0.24);
      const cardW = Math.round(bodyW - pad * 2);
      drawArtworkBox(ctx, img, pad, headH + pad * 0.5, cardW, heroH, backgroundHex, 'contain', 0.08);
      ctx.strokeStyle = subtleRule;
      ctx.lineWidth = 2;
      ctx.strokeRect(pad, headH + pad * 0.5, cardW, heroH);

      ctx.fillStyle = inkHex;
      ctx.font = `800 ${Math.max(15, Math.round(unit * 0.058))}px Arial, sans-serif`;
      ctx.fillText(
        productId === 'diary' ? 'EDITION 2026 · CASEBOUND' : 'PRODUCT INDEX & SPECS',
        cx,
        headH + heroH + pad * 1.45,
        bodyW - pad * 2,
      );
      ctx.fillStyle = mutedInk;
      ctx.font = `600 ${Math.max(11, Math.round(unit * 0.040))}px monospace`;
      ctx.fillText(sizeLabel.toUpperCase(), cx, headH + heroH + pad * 2.15, bodyW - pad * 2);

      const barW = Math.round(bodyW * 0.68);
      const barH = Math.round(H * 0.14);
      drawBarcode(ctx, cx - barW / 2, H - footH - pad * 0.65 - barH, barW, barH, backgroundHex);

      ctx.fillStyle = inkHex;
      ctx.fillRect(0, H - footH, W, footH);
      ctx.fillStyle = backgroundHex;
      ctx.font = `700 ${Math.max(11, Math.round(footH * 0.42))}px monospace`;
      ctx.fillText('EXCEL PRINT & PACKS', cx, H - footH * 0.34, bodyW - pad * 2);
      return c.toDataURL('image/png');
    }
    if (faceId === 'left') {
      ctx.fillStyle = backgroundHex;
      ctx.fillRect(0, 0, W, H);
      const topH = Math.round(H * 0.09);
      const botH = Math.round(H * 0.11);
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, W, topH);
      ctx.fillStyle = inkHex;
      ctx.fillRect(0, H - botH, W, botH);

      const crestS = Math.round(W * 0.68);
      const crestX = Math.round((W - crestS) / 2);
      const crestY = Math.round(H * 0.165 - crestS / 2);
      drawArtworkBox(ctx, img, crestX, crestY, crestS, crestS, backgroundHex, 'contain', 0.10);

      ctx.save();
      ctx.translate(W / 2, H * 0.56);
      ctx.rotate(-Math.PI / 2);
      ctx.fillStyle = inkHex;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `900 ${Math.max(14, Math.round(W * 0.40))}px Arial, sans-serif`;
      ctx.fillText(
        `${productName.toUpperCase()} · ${sizeLabel}`,
        0,
        0,
        H * 0.56,
      );
      ctx.restore();
      return c.toDataURL('image/png');
    }
    if (faceId === 'right') {
      drawPageEdgesCanvas(ctx, W, H, backgroundHex, accentHex, 'book-fore');
      return c.toDataURL('image/png');
    }
    if (faceId === 'top' || faceId === 'bottom') {
      drawPageEdgesCanvas(ctx, W, H, backgroundHex, accentHex, 'book-headfoot');
      return c.toDataURL('image/png');
    }
  }

  // --- 4. BOPP TAPE ROLL (Continuous repeating radial strip + visible annular ring text) ---
  if (archetype === 'tape-roll') {
    if (faceId === 'top' || faceId === 'bottom') {
      ctx.fillStyle = backgroundHex;
      ctx.fillRect(0, 0, W, H);
      const cx = W / 2;
      const cy = H / 2;
      const maxR = Math.min(W, H) * 0.48;
      [0.98, 0.88, 0.76, 0.64].forEach((rMul, idx) => {
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * rMul, 0, Math.PI * 2);
        ctx.strokeStyle = idx % 2 === 0 ? accentHex : 'rgba(17,19,24,0.16)';
        ctx.lineWidth = idx === 0 ? 8 : 3;
        ctx.stroke();
      });
      ctx.beginPath();
      ctx.arc(cx, cy, maxR * 0.56, 0, Math.PI * 2);
      ctx.fillStyle = '#B88758';
      ctx.fill();

      // Twin medallions inside the visible film annulus at 9 o'clock and 3 o'clock
      const medR = Math.round(maxR * 0.145);
      drawCircularLogoBadge(ctx, img, cx - maxR * 0.76, cy, medR, backgroundHex, accentHex);
      drawCircularLogoBadge(ctx, img, cx + maxR * 0.76, cy, medR, backgroundHex, accentHex);

      // Place crisp labels on the upper & lower visible annular film ring (outside hollow innerR = 0.56*maxR)
      ctx.fillStyle = inkHex;
      ctx.textAlign = 'center';
      ctx.font = `900 ${Math.max(14, Math.round(unit * 0.044))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), cx, cy - maxR * 0.71, maxR * 0.88);
      ctx.fillStyle = accentHex;
      ctx.font = `700 ${Math.max(11, Math.round(unit * 0.032))}px monospace`;
      ctx.fillText(
        faceId === 'top' ? 'BOPP FILM · CORE' : 'HIGH-TACK ADHESIVE',
        cx,
        cy + maxR * 0.75,
        maxR * 0.88,
      );
      return c.toDataURL('image/png');
    }
    // Clean radial step-and-repeat band with contained logos for front / right / back / left
    ctx.fillStyle = backgroundHex;
    ctx.fillRect(0, 0, W, H);
    const edgeH = Math.max(4, Math.round(H * 0.065));
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, W, edgeH);
    ctx.fillRect(0, H - edgeH, W, edgeH);

    const innerH = H - edgeH * 2;
    const slotW = W / 3;
    const logoS = Math.round(Math.min(innerH * 0.76, slotW * 0.36));
    for (let i = 0; i < 3; i++) {
      const sx = Math.round(i * slotW);
      const slotCx = sx + slotW / 2;
      const lx = sx + Math.round(slotW * 0.06);
      const ly = edgeH + Math.round((innerH - logoS) / 2);
      drawArtworkBox(ctx, img, lx, ly, logoS, logoS, backgroundHex, 'contain', 0.08);
      const textLeft = lx + logoS + 8;
      const textMaxW = Math.max(24, sx + slotW - Math.round(slotW * 0.05) - textLeft);
      const textCx = textLeft + textMaxW / 2;
      ctx.fillStyle = inkHex;
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.max(11, Math.round(innerH * 0.26))}px Arial, sans-serif`;
      ctx.fillText(
        productName.toUpperCase(),
        textCx,
        edgeH + innerH * 0.46,
        textMaxW,
      );
      ctx.fillStyle = accentHex;
      ctx.font = `700 ${Math.max(9, Math.round(innerH * 0.19))}px monospace`;
      ctx.fillText(
        sizeLabel.toUpperCase(),
        textCx,
        edgeH + innerH * 0.74,
        textMaxW,
      );
      void slotCx;
    }
    return c.toDataURL('image/png');
  }

  // --- 5. PROMO PEN (Horizontal high-clarity barrel wrap + grip zone + stand plate) ---
  if (archetype === 'promo-pen') {
    if (faceId === 'front') {
      ctx.fillStyle = backgroundHex;
      ctx.fillRect(0, 0, W, H);
      const trimW = Math.max(12, Math.round(W * 0.035));
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, trimW, H);
      ctx.fillRect(W - trimW, 0, trimW, H);
      ctx.fillRect(trimW + 6, 0, 4, H);
      ctx.fillRect(W - trimW - 10, 0, 4, H);

      const iconBox = Math.round(H * 0.72);
      const iconX = trimW + Math.round(W * 0.045);
      const iconY = Math.round((H - iconBox) / 2);
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(iconX, iconY, iconBox, iconBox, Math.round(iconBox * 0.14));
      ctx.clip();
      drawArtworkBox(ctx, img, iconX, iconY, iconBox, iconBox, backgroundHex, 'contain', 0.08);
      ctx.restore();
      ctx.strokeStyle = accentHex;
      ctx.lineWidth = Math.max(2, Math.round(H * 0.02));
      ctx.beginPath();
      ctx.roundRect(iconX, iconY, iconBox, iconBox, Math.round(iconBox * 0.14));
      ctx.stroke();

      const txtLeft = iconX + iconBox + Math.round(W * 0.03);
      const maxTxtW = W - trimW - txtLeft - Math.round(W * 0.035);
      const txtCx = txtLeft + maxTxtW / 2;
      ctx.fillStyle = inkHex;
      ctx.textAlign = 'center';
      ctx.font = `900 ${Math.max(22, Math.round(H * 0.32))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), txtCx, H * 0.48, maxTxtW);

      ctx.fillStyle = accentHex;
      ctx.font = `700 ${Math.max(13, Math.round(H * 0.16))}px monospace`;
      ctx.fillText(`CUSTOM EDITION · ${sizeLabel.toUpperCase()}`, txtCx, H * 0.76, maxTxtW);
      return c.toDataURL('image/png');
    }
    if (faceId === 'back' || faceId === 'left') {
      ctx.fillStyle = backgroundHex;
      ctx.fillRect(0, 0, W, H);
      const trimW = Math.max(12, Math.round(W * 0.032));
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, trimW, H);
      ctx.fillRect(W - trimW, 0, trimW, H);
      if (faceId === 'back') {
        ctx.fillRect(0, H - Math.max(8, Math.round(H * 0.09)), W, Math.max(8, Math.round(H * 0.09)));
      }
      const iconBox = Math.round(H * 0.64);
      const iconX = trimW + Math.round(W * 0.04);
      const iconY = Math.round((H - iconBox) / 2);
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(iconX, iconY, iconBox, iconBox, Math.round(iconBox * 0.14));
      ctx.clip();
      drawArtworkBox(ctx, img, iconX, iconY, iconBox, iconBox, backgroundHex, 'contain', 0.08);
      ctx.restore();
      ctx.strokeStyle = accentHex;
      ctx.lineWidth = Math.max(2, Math.round(H * 0.02));
      ctx.beginPath();
      ctx.roundRect(iconX, iconY, iconBox, iconBox, Math.round(iconBox * 0.14));
      ctx.stroke();

      const txtLeft = iconX + iconBox + Math.round(W * 0.03);
      const maxTxtW = W - trimW - txtLeft - Math.round(W * 0.035);
      const txtCx = txtLeft + maxTxtW / 2;
      ctx.fillStyle = inkHex;
      ctx.textAlign = 'center';
      ctx.font = `900 ${Math.max(18, Math.round(H * 0.28))}px Arial, sans-serif`;
      const headline =
        faceId === 'back'
          ? `${productName.toUpperCase()} · ${sizeLabel.toUpperCase()}`
          : `${productName.toUpperCase()} · SIGNATURE`;
      ctx.fillText(headline, txtCx, H * (faceId === 'back' ? 0.45 : 0.58), maxTxtW);
      if (faceId === 'back') {
        ctx.fillStyle = accentHex;
        ctx.font = `700 ${Math.max(11, Math.round(H * 0.14))}px monospace`;
        ctx.fillText('CUSTOM BRANDED PEN · WWW.EXCELPRINTPACKS.COM', txtCx, H * 0.72, maxTxtW);
      }
      return c.toDataURL('image/png');
    }
    if (faceId === 'top') {
      // Shift logo & text cleanly into uncovered right barrel [0.63..0.95*W], clearing spring-steel pocket clip
      ctx.fillStyle = backgroundHex;
      ctx.fillRect(0, 0, W, H);
      const trimW = Math.max(12, Math.round(W * 0.032));
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, trimW, H);
      ctx.fillRect(W - trimW, 0, trimW, H);
      ctx.fillRect(trimW + 10, Math.round(H * 0.45), Math.round(W * 0.56), Math.max(4, Math.round(H * 0.08)));

      const badgeS = Math.round(H * 0.56);
      const badgeX = Math.round(W * 0.625);
      const badgeY = Math.round((H - badgeS) / 2);
      drawArtworkBox(ctx, img, badgeX, badgeY, badgeS, badgeS, backgroundHex, 'contain', 0.10);

      const txtLeft = badgeX + badgeS + Math.round(W * 0.015);
      const txtMaxW = Math.max(40, W - trimW - txtLeft - 10);
      ctx.fillStyle = inkHex;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `900 ${Math.max(14, Math.round(H * 0.28))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), txtLeft + txtMaxW / 2, H * 0.52, txtMaxW);
      return c.toDataURL('image/png');
    }
    if (faceId === 'right') {
      // Tactile ribbed ergonomic grip collar: keep logo & brand on smooth left zone clear of rubber rings
      ctx.fillStyle = isDarkBackground ? '#13161D' : '#232834';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      for (let i = 0; i < 3; i++) {
        ctx.fillRect(Math.round(W * (0.69 + i * 0.085)), 0, Math.max(6, Math.round(W * 0.018)), H);
      }
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, Math.max(10, Math.round(W * 0.04)), H);
      ctx.fillRect(W - Math.max(10, Math.round(W * 0.04)), 0, Math.max(10, Math.round(W * 0.04)), H);

      const badgeS = Math.round(H * 0.34);
      drawArtworkBox(
        ctx,
        img,
        Math.round(W * 0.34 - badgeS / 2),
        Math.round(H * 0.16),
        badgeS,
        badgeS,
        backgroundHex,
        'contain',
        0.10,
      );
      ctx.fillStyle = '#FAF8F4';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `700 ${Math.max(14, Math.round(H * 0.15))}px monospace`;
      ctx.fillText(productName.toUpperCase(), W * 0.34, H * 0.70, W * 0.48);
      return c.toDataURL('image/png');
    }
    if (faceId === 'bottom') {
      ctx.fillStyle = '#171A22';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, W, Math.max(8, Math.round(H * 0.06)));
      ctx.strokeStyle = accentHex;
      ctx.lineWidth = Math.max(3, Math.round(H * 0.018));
      ctx.strokeRect(10, 10, W - 20, H - 20);
      const thumbS = Math.round(H * 0.58);
      drawArtworkBox(ctx, img, 24, Math.round((H - thumbS) / 2), thumbS, thumbS, backgroundHex, 'contain', 0.08);
      const txtLeft = 36 + thumbS;
      const txtMaxW = Math.max(40, W - txtLeft - 24);
      const txtCx = txtLeft + txtMaxW / 2;
      ctx.fillStyle = '#FAF8F4';
      ctx.textAlign = 'center';
      ctx.font = `900 ${Math.max(16, Math.round(H * 0.22))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), txtCx, H * 0.46, txtMaxW);
      ctx.fillStyle = accentHex;
      ctx.font = `700 ${Math.max(11, Math.round(H * 0.13))}px monospace`;
      ctx.fillText(sizeLabel.toUpperCase(), txtCx, H * 0.72, txtMaxW);
      return c.toDataURL('image/png');
    }
  }

  // --- 5B. CYLINDRICAL CANNISTER & BOTTLE LABEL (Round Top Lid, Circular Base, Wrapped Body) ---
  if (archetype === 'cannister' || archetype === 'label-bottle') {
    const collarH = Math.round(H * 0.09);
    const footH = Math.round(H * 0.09);
    if (faceId === 'front') {
      if (palette.isFramedLogo || useFramedFront) {
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, 0, W, collarH);
        const bodyH = H - collarH - footH;
        drawArtworkBox(ctx, img, pad, collarH + pad * 0.5, W - pad * 2, bodyH - pad * 2.2, backgroundHex, 'contain', 0.08);
        ctx.fillStyle = inkHex;
        ctx.fillRect(0, H - footH, W, footH);
        ctx.fillStyle = backgroundHex;
        ctx.textAlign = 'center';
        ctx.font = `700 ${Math.max(11, Math.round(footH * 0.42))}px monospace`;
        ctx.fillText(`${productName.toUpperCase()} · ${sizeLabel.toUpperCase()}`, W / 2, H - footH * 0.34, W - pad * 2);
        return c.toDataURL('image/png');
      }
      drawCroppedArtworkThumb(ctx, img, 0, 0, W, H, 'cover');
      return c.toDataURL('image/png');
    }
    if (faceId === 'back') {
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, W, collarH);
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.max(13, Math.round(collarH * 0.48))}px Arial, sans-serif`;
      ctx.fillText('CONTENTS & DIRECTIONS', W / 2, collarH * 0.64, W - pad * 1.6);

      const heroH = Math.round(H * 0.26);
      drawArtworkBox(ctx, img, pad, collarH + pad * 0.5, W - pad * 2, heroH, backgroundHex, 'contain', 0.08);

      let ty = collarH + heroH + pad * 1.25;
      ctx.fillStyle = inkHex;
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.max(14, Math.round(unit * 0.062))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), W / 2, ty, W - pad * 2);
      ctx.fillStyle = mutedInk;
      ctx.font = `600 ${Math.max(11, Math.round(unit * 0.042))}px monospace`;
      ty += Math.round(unit * 0.075);
      ctx.fillText(`• NET SPEC: ${sizeLabel.toUpperCase()}`, W / 2, ty, W - pad * 2);
      ty += Math.round(unit * 0.068);
      ctx.fillText('• SEALED TAMPERPROOF', W / 2, ty, W - pad * 2);

      const barH = Math.round(H * 0.14);
      drawBarcode(ctx, pad, H - footH - pad * 0.65 - barH, W - pad * 2, barH, backgroundHex);

      ctx.fillStyle = inkHex;
      ctx.fillRect(0, H - footH, W, footH);
      ctx.fillStyle = backgroundHex;
      ctx.textAlign = 'center';
      ctx.font = `700 ${Math.max(10, Math.round(footH * 0.42))}px monospace`;
      ctx.fillText('EXCEL PRINT & PACKS', W / 2, H - footH * 0.34, W - pad * 2);
      return c.toDataURL('image/png');
    }
    if (faceId === 'left' || faceId === 'right') {
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, W, collarH);
      const heroH = Math.round(H * 0.40);
      drawArtworkBox(ctx, img, pad, collarH + pad * 0.6, W - pad * 2, heroH, backgroundHex, 'contain', 0.08);
      ctx.fillStyle = inkHex;
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.max(14, Math.round(unit * 0.066))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), W / 2, collarH + heroH + pad * 1.4, W - pad * 1.6);
      ctx.fillStyle = accentHex;
      ctx.font = `700 ${Math.max(11, Math.round(unit * 0.042))}px monospace`;
      ctx.fillText(sizeLabel.toUpperCase(), W / 2, collarH + heroH + pad * 2.1, W - pad * 1.6);
      ctx.fillStyle = inkHex;
      ctx.fillRect(0, H - footH, W, footH);
      ctx.fillStyle = backgroundHex;
      ctx.font = `700 ${Math.max(10, Math.round(footH * 0.42))}px monospace`;
      ctx.fillText(faceId === 'left' ? 'BATCH & LOT' : '360° WRAP', W / 2, H - footH * 0.34, W - pad * 1.6);
      return c.toDataURL('image/png');
    }
    if (faceId === 'top' || faceId === 'bottom') {
      const minSide = Math.min(W, H);
      ctx.fillStyle = faceId === 'top' ? '#181B22' : '#DDE1E7';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = accentHex;
      ctx.lineWidth = Math.max(8, Math.round(minSide * 0.024));
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, minSide * 0.42, 0, Math.PI * 2);
      ctx.stroke();

      drawCircularLogoBadge(ctx, img, W / 2, H * 0.42, minSide * 0.16, backgroundHex, accentHex);

      ctx.fillStyle = faceId === 'top' ? '#FAF8F4' : '#111318';
      ctx.textAlign = 'center';
      ctx.font = `900 ${Math.max(15, Math.round(unit * 0.062))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), W / 2, H * 0.65, minSide * 0.64);
      ctx.fillStyle = accentHex;
      ctx.font = `700 ${Math.max(11, Math.round(unit * 0.038))}px monospace`;
      ctx.fillText(
        faceId === 'top' ? 'SEALED TAMPERPROOF LID' : 'BATCH SEAL · RECYCLE',
        W / 2,
        H * 0.74,
        minSide * 0.64,
      );
      return c.toDataURL('image/png');
    }
  }

  // --- 6A. CIRCULAR CEILING DANGLER (Keep all branding & photo cleanly inside circle) ---
  if (archetype === 'dangler-drop') {
    if (faceId === 'front') {
      const minSide = Math.min(W, H);
      const safeSide = Math.round(minSide * 0.62);
      const boxX = Math.round((W - safeSide) / 2);
      const boxY = Math.round(H * 0.52 - safeSide / 2);

      ctx.strokeStyle = accentHex;
      ctx.lineWidth = Math.max(8, Math.round(minSide * 0.024));
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, minSide * 0.468, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = subtleRule;
      ctx.lineWidth = Math.max(2, Math.round(minSide * 0.005));
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, minSide * 0.435, 0, Math.PI * 2);
      ctx.stroke();

      drawCroppedArtworkThumb(ctx, img, boxX, boxY, safeSide, safeSide, 'contain');
      return c.toDataURL('image/png');
    }

    if (faceId === 'back') {
      const minSide = Math.min(W, H);
      ctx.strokeStyle = accentHex;
      ctx.lineWidth = Math.max(8, Math.round(minSide * 0.024));
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, minSide * 0.468, 0, Math.PI * 2);
      ctx.stroke();

      const pillW = Math.round(minSide * 0.46);
      const pillH = Math.round(minSide * 0.068);
      const pillX = Math.round((W - pillW) / 2);
      const pillY = Math.round(H * 0.165);
      ctx.fillStyle = accentHex;
      ctx.beginPath();
      ctx.roundRect(pillX, pillY, pillW, pillH, pillH / 2);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.max(12, Math.round(pillH * 0.48))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), W / 2, pillY + pillH * 0.66, pillW * 0.86);

      const thumbS = Math.round(minSide * 0.34);
      drawCroppedArtworkThumb(
        ctx,
        img,
        Math.round((W - thumbS) / 2),
        Math.round(H * 0.255),
        thumbS,
        thumbS,
        'contain',
      );

      ctx.fillStyle = inkHex;
      ctx.font = `700 ${Math.max(11, Math.round(minSide * 0.032))}px monospace`;
      ctx.fillText(sizeLabel.toUpperCase(), W / 2, H * 0.655, minSide * 0.60);

      const barW = Math.round(minSide * 0.44);
      const barH = Math.round(minSide * 0.11);
      drawBarcode(ctx, Math.round((W - barW) / 2), Math.round(H * 0.685), barW, barH, backgroundHex);

      const footPillW = Math.round(minSide * 0.42);
      const footPillH = Math.round(minSide * 0.064);
      ctx.fillStyle = inkHex;
      ctx.beginPath();
      ctx.roundRect(Math.round((W - footPillW) / 2), Math.round(H * 0.815), footPillW, footPillH, footPillH / 2);
      ctx.fill();
      ctx.fillStyle = backgroundHex;
      ctx.font = `700 ${Math.max(10, Math.round(footPillH * 0.46))}px monospace`;
      ctx.fillText('DOUBLE-SIDE POS', W / 2, H * 0.815 + footPillH * 0.66, footPillW * 0.84);
      return c.toDataURL('image/png');
    }

    // Rim bands (left/right/top/bottom)
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, Math.round(H * 0.25), W, Math.round(H * 0.5));
    const rimS = Math.min(Math.round(W * 0.22), Math.round(H * 0.44));
    if (rimS >= 16) {
      drawArtworkBox(ctx, img, Math.round((W - rimS) / 2), Math.round((H - rimS) / 2), rimS, rimS, backgroundHex, 'contain', 0.12);
    }
    return c.toDataURL('image/png');
  }

  // --- 6B. BOUTIQUE PAPER CARRY BAG (Real Gusset V-Creases, Turned-in Cuffs, Folded Base) ---
  if (archetype === 'carry-bag') {
    if (faceId === 'front') {
      if (palette.isFramedLogo || useFramedFront) {
        const footH = Math.round(H * 0.09);
        drawArtworkBox(
          ctx,
          img,
          pad,
          Math.round(H * 0.14),
          W - pad * 2,
          Math.round(H * 0.68),
          backgroundHex,
          'contain',
          0.08,
        );
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, H - footH, W, footH);
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.font = `800 ${Math.max(14, Math.round(footH * 0.44))}px Arial, sans-serif`;
        ctx.fillText(`${productName.toUpperCase()} · ${sizeLabel.toUpperCase()}`, W / 2, H - footH * 0.34, W - pad * 2);
      } else {
        drawCroppedArtworkThumb(ctx, img, 0, 0, W, H, 'cover');
      }
      ctx.strokeStyle = 'rgba(17, 19, 24, 0.22)';
      ctx.lineWidth = Math.max(2, Math.round(H * 0.004));
      ctx.beginPath();
      ctx.moveTo(0, H * 0.095);
      ctx.lineTo(W, H * 0.095);
      ctx.stroke();
      return c.toDataURL('image/png');
    }

    if (faceId === 'back') {
      const headH = Math.round(H * 0.095);
      const footH = Math.round(H * 0.085);
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, W, headH);
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.max(14, Math.round(headH * 0.48))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), W / 2, headH * 0.66, W - pad * 2);

      const heroH = Math.round(H * 0.38);
      drawArtworkBox(ctx, img, pad, headH + pad * 0.5, W - pad * 2, heroH, backgroundHex, 'contain', 0.08);

      ctx.fillStyle = inkHex;
      ctx.font = `800 ${Math.max(15, Math.round(unit * 0.072))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), W / 2, headH + heroH + pad * 1.4, W - pad * 2);

      ctx.fillStyle = mutedInk;
      ctx.font = `600 ${Math.max(11, Math.round(unit * 0.044))}px monospace`;
      ctx.fillText(`${sizeLabel} · REINFORCED RETAIL BAG`, W / 2, headH + heroH + pad * 2.2, W - pad * 2);

      ctx.fillStyle = inkHex;
      ctx.fillRect(0, H - footH, W, footH);
      ctx.fillStyle = backgroundHex;
      ctx.font = `700 ${Math.max(10, Math.round(footH * 0.46))}px monospace`;
      ctx.fillText('EXCEL PRINT & PACKS', W / 2, H - footH * 0.34, W - pad * 2);
      return c.toDataURL('image/png');
    }

    if (faceId === 'left' || faceId === 'right') {
      const cuffH = Math.round(H * 0.095);
      const footH = Math.round(H * 0.085);
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, W, cuffH);

      ctx.fillStyle = 'rgba(0, 0, 0, 0.045)';
      ctx.fillRect(0, cuffH, W / 2, H - cuffH - footH);

      const swatchW = Math.round(W * 0.72);
      const swatchH = Math.round(H * 0.32);
      drawArtworkBox(ctx, img, Math.round((W - swatchW) / 2), cuffH + pad * 0.6, swatchW, swatchH, backgroundHex, 'contain', 0.08);

      ctx.fillStyle = inkHex;
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.max(13, Math.round(unit * 0.068))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), W / 2, cuffH + swatchH + pad * 1.6, W - pad * 1.4);

      ctx.fillStyle = accentHex;
      ctx.font = `700 ${Math.max(10, Math.round(unit * 0.044))}px monospace`;
      ctx.fillText(
        faceId === 'left' ? 'BOUTIQUE V-GUSSET' : sizeLabel.toUpperCase(),
        W / 2,
        cuffH + swatchH + pad * 2.3,
        W - pad * 1.4,
      );

      ctx.strokeStyle = 'rgba(17, 19, 24, 0.28)';
      ctx.lineWidth = Math.max(2, Math.round(W * 0.008));
      ctx.setLineDash([10, 6]);
      ctx.beginPath();
      ctx.moveTo(W / 2, cuffH);
      ctx.lineTo(W / 2, H * 0.87);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.moveTo(0, H - footH);
      ctx.lineTo(W / 2, H * 0.87);
      ctx.lineTo(W, H - footH);
      ctx.stroke();

      ctx.fillStyle = inkHex;
      ctx.fillRect(0, H - footH, W, footH);
      return c.toDataURL('image/png');
    }

    if (faceId === 'top') {
      ctx.fillStyle = backgroundHex;
      ctx.fillRect(0, 0, W, H);
      const sealH = Math.round(H * 0.24);
      // Eyelet dots matching bag cord placement (clear of [0.33..0.67] safe crest zone)
      ctx.fillStyle = inkHex;
      [0.27, 0.73].forEach((rx) => {
        ctx.beginPath();
        ctx.arc(W * rx, H * 0.42, Math.max(5, Math.round(H * 0.05)), 0, Math.PI * 2);
        ctx.fill();
      });
      const crestS = Math.round(H * 0.44);
      const safeLeft = W * 0.34;
      const safeRight = W * 0.67;
      drawArtworkBox(ctx, img, Math.round(safeLeft), Math.round(H * 0.16), crestS, crestS, backgroundHex, 'contain', 0.10);
      const txtLeft = safeLeft + crestS + Math.round(W * 0.012);
      const txtMaxW = Math.max(24, safeRight - txtLeft);
      ctx.fillStyle = inkHex;
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.max(11, Math.round(H * 0.14))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), txtLeft + txtMaxW / 2, H * 0.44, txtMaxW);

      ctx.fillStyle = accentHex;
      ctx.fillRect(0, H - sealH, W, sealH);
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.font = `700 ${Math.max(12, Math.round(sealH * 0.45))}px monospace`;
      ctx.fillText('TURNED-IN REINFORCED CUFF', W / 2, H - sealH * 0.32, W - pad * 1.4);
      return c.toDataURL('image/png');
    }

    // Bottom insert card + glued fold creases
    ctx.strokeStyle = 'rgba(17, 19, 24, 0.22)';
    ctx.lineWidth = Math.max(2, Math.round(H * 0.01));
    ctx.strokeRect(W * 0.04, H * 0.06, W * 0.92, H * 0.88);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(W * 0.24, H * 0.5);
    ctx.lineTo(0, H);
    ctx.moveTo(W, 0);
    ctx.lineTo(W * 0.76, H * 0.5);
    ctx.lineTo(W, H);
    ctx.stroke();

    const crestW = Math.round(W * 0.28);
    const crestH = Math.round(H * 0.32);
    drawArtworkBox(ctx, img, Math.round((W - crestW) / 2), Math.round(H * 0.14), crestW, crestH, backgroundHex, 'contain', 0.10);

    ctx.fillStyle = inkHex;
    ctx.textAlign = 'center';
    ctx.font = `800 ${Math.max(13, Math.round(unit * 0.062))}px Arial, sans-serif`;
    ctx.fillText(productName.toUpperCase(), W / 2, H * 0.62, W * 0.66);
    ctx.fillStyle = accentHex;
    ctx.font = `700 ${Math.max(11, Math.round(H * 0.11))}px monospace`;
    ctx.fillText('REINFORCED BASE CARD', W / 2, H * 0.79, W * 0.66);
    return c.toDataURL('image/png');
  }

  // --- 6B-SHRINK. PRINTED SHRINK SLEEVE OR CLEAR LDPE / POF SHRINK FILM ROLLS ---
  if (archetype === 'shrink-sleeve') {
    if (isPrintedShrinkSleeveSize(sizeId)) {
      const cardBg = palette.isFramedLogo || isDarkBackground ? '#FFFFFF' : backgroundHex;
      const drawContainedCard = (
        cx: number,
        cy: number,
        cw: number,
        ch: number,
        innerPadRatio = 0.12,
      ) => {
        ctx.save();
        ctx.fillStyle = cardBg;
        ctx.beginPath();
        ctx.roundRect(cx, cy, cw, ch, Math.max(4, Math.round(Math.min(cw, ch) * 0.06)));
        ctx.fill();
        ctx.strokeStyle = isDarkBackground ? 'rgba(255,255,255,0.35)' : subtleRule;
        ctx.lineWidth = Math.max(1.5, Math.round(unit * 0.004));
        ctx.stroke();
        ctx.restore();
        const padIn = Math.round(Math.min(cw, ch) * innerPadRatio);
        drawCroppedArtworkThumb(
          ctx,
          img,
          cx + padIn,
          cy + padIn,
          Math.max(8, cw - padIn * 2),
          Math.max(8, ch - padIn * 2),
          'contain',
        );
      };

      if (faceId === 'top') {
        // Repeating perforated cap tamper-evident neck band strip
        ctx.fillStyle = backgroundHex;
        ctx.fillRect(0, 0, W, H);
        const topBand = Math.max(8, Math.round(H * 0.12));
        const botBand = Math.round(H * 0.22);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, 0, W, topBand);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, H - botBand, W, botBand);

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.lineWidth = Math.max(2, Math.round(H * 0.015));
        ctx.setLineDash([10, 7]);
        ctx.beginPath();
        ctx.moveTo(0, H - botBand - Math.max(4, Math.round(H * 0.03)));
        ctx.lineTo(W, H - botBand - Math.max(4, Math.round(H * 0.03)));
        ctx.stroke();
        ctx.setLineDash([]);

        const innerH = H - topBand - botBand;
        const slotW = W / 4;
        const cardW = Math.round(slotW * 0.78);
        const cardH = Math.round(innerH * 0.74);
        for (let i = 0; i < 4; i++) {
          const sx = i * slotW;
          const ex = sx + Math.round((slotW - cardW) / 2);
          const ey = topBand + Math.round((innerH - cardH) / 2);
          drawContainedCard(ex, ey, cardW, cardH, 0.14);
          ctx.fillStyle = '#111318';
          ctx.textAlign = 'center';
          ctx.font = `800 ${Math.max(10, Math.round(botBand * 0.52))}px monospace`;
          ctx.fillText(productName.toUpperCase(), sx + slotW / 2, H - botBand * 0.34, slotW * 0.84);
        }
        return c.toDataURL('image/png');
      }

      if (faceId === 'bottom') {
        ctx.fillStyle = '#FAF8F4';
        ctx.fillRect(0, 0, W, H);
        const minSide = Math.min(W, H);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = Math.max(6, Math.round(minSide * 0.035));
        ctx.beginPath();
        ctx.arc(W / 2, H / 2, minSide * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        const logoW = Math.round(minSide * 0.46);
        const logoH = Math.round(minSide * 0.30);
        drawContainedCard(Math.round((W - logoW) / 2), Math.round(H * 0.24), logoW, logoH, 0.12);
        ctx.fillStyle = '#111318';
        ctx.textAlign = 'center';
        ctx.font = `800 ${Math.max(12, Math.round(minSide * 0.055))}px Arial, sans-serif`;
        ctx.fillText(productName.toUpperCase(), W / 2, H * 0.72, W * 0.62);
        ctx.fillStyle = accentHex;
        ctx.font = `700 ${Math.max(10, Math.round(minSide * 0.036))}px monospace`;
        ctx.fillText('HEAT-SHRINK BASE SEAL', W / 2, H * 0.81, W * 0.62);
        return c.toDataURL('image/png');
      }

      if (faceId === 'back') {
        const headH = Math.round(H * 0.11);
        const footH = Math.round(H * 0.11);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, 0, W, headH);
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.font = `800 ${Math.max(13, Math.round(headH * 0.46))}px monospace`;
        ctx.fillText('PRODUCT SPECS & DIRECTIONS', W / 2, headH * 0.66, W - pad * 2);

        const cardH = Math.round(H * 0.42);
        const thumbS = Math.round(Math.min(W * 0.30, cardH * 0.54));
        drawContainedCard(Math.round((W - thumbS) / 2), Math.round(headH + pad * 0.55), thumbS, thumbS, 0.12);

        const maxTw = W - pad * 1.8;
        const textTop = headH + pad * 0.9 + thumbS + Math.round(unit * 0.06);
        ctx.textAlign = 'center';
        ctx.fillStyle = inkHex;
        ctx.font = `900 ${Math.max(14, Math.round(unit * 0.064))}px Arial, sans-serif`;
        ctx.fillText(productName.toUpperCase(), W / 2, textTop, maxTw);
        ctx.fillStyle = mutedInk;
        ctx.font = `700 ${Math.max(10, Math.round(unit * 0.038))}px monospace`;
        ctx.fillText(`360° PRINTED SHRINK SLEEVE`, W / 2, textTop + Math.round(unit * 0.072), maxTw);
        ctx.fillText(`50μ ROTOGRAVURE PVC FILM`, W / 2, textTop + Math.round(unit * 0.136), maxTw);
        ctx.fillText(sizeLabel.toUpperCase(), W / 2, textTop + Math.round(unit * 0.20), maxTw);

        drawBarcode(ctx, pad, Math.round(H * 0.61), W - pad * 2, Math.round(H * 0.21), backgroundHex);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, H - footH, W, footH);
        ctx.fillStyle = '#111318';
        ctx.textAlign = 'center';
        ctx.font = `800 ${Math.max(11, Math.round(footH * 0.48))}px monospace`;
        ctx.fillText('EXCEL PRINT & PACKS · ROTOGRAVURE', W / 2, H - footH * 0.34, W - pad * 2);
        return c.toDataURL('image/png');
      }

      if (faceId === 'left' || faceId === 'right') {
        const footH = Math.round(H * 0.12);
        ctx.save();
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(W * 0.34, 0);
        ctx.lineTo(W * 0.16, H - footH);
        ctx.lineTo(0, H - footH);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        const boxW = Math.round(W * 0.72);
        const boxH = Math.round(H * 0.34);
        drawContainedCard(Math.round(W * 0.16), Math.round(H * 0.14), boxW, boxH, 0.12);
        ctx.fillStyle = inkHex;
        ctx.textAlign = 'center';
        ctx.font = `900 ${Math.max(14, Math.round(unit * 0.072))}px Arial, sans-serif`;
        ctx.fillText(productName.toUpperCase(), W * 0.56, H * 0.64, W * 0.72);
        ctx.fillStyle = accentHex;
        ctx.font = `700 ${Math.max(11, Math.round(unit * 0.044))}px monospace`;
        ctx.fillText(
          faceId === 'left' ? '360° CONTOUR SLEEVE' : 'PERFORATED TAMPER SEAL',
          W * 0.56,
          H * 0.74,
          W * 0.72,
        );

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, H - footH, W, footH);
        ctx.fillStyle = '#111318';
        ctx.font = `800 ${Math.max(10, Math.round(footH * 0.44))}px monospace`;
        ctx.fillText(sizeLabel.toUpperCase(), W / 2, H - footH * 0.34, W - pad * 1.4);
        return c.toDataURL('image/png');
      }

      // Front hero sleeve wrap (diagonal accent split + contrast-safe hero brand panel)
      const bandTop = Math.round(H * 0.085);
      const footH = Math.round(H * 0.125);
      ctx.fillStyle = backgroundHex;
      ctx.fillRect(0, 0, W, H);
      ctx.save();
      ctx.fillStyle = accentHex;
      ctx.beginPath();
      ctx.moveTo(W * 0.58, 0);
      ctx.lineTo(W, 0);
      ctx.lineTo(W, H - footH);
      ctx.lineTo(W * 0.74, H - footH);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.fillRect(0, 0, W, bandTop);

      const artW = Math.round(W * 0.80);
      const artH = Math.round(H * 0.46);
      const artX = Math.round((W - artW) / 2);
      const artY = Math.round(bandTop + (H - bandTop - footH - artH) / 2 - H * 0.02);
      if (palette.isFramedLogo || useFramedFront || isDarkBackground) {
        drawContainedCard(artX, artY, artW, artH, 0.12);
      } else {
        drawCroppedArtworkThumb(ctx, img, artX, artY, artW, artH, 'contain');
      }

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, H - footH, W, footH);
      ctx.fillStyle = '#111318';
      ctx.textAlign = 'center';
      ctx.font = `900 ${Math.max(13, Math.round(footH * 0.42))}px Arial, sans-serif`;
      ctx.fillText(`${productName.toUpperCase()} · ${sizeLabel.toUpperCase()}`, W / 2, H - footH * 0.36, W - pad * 2);
      return c.toDataURL('image/png');
    }

    const filmBase = '#F4F7FA';
    if (faceId === 'top' || faceId === 'bottom') {
      const minSide = Math.min(W, H);
      ctx.fillStyle = '#F6F7F9';
      ctx.fillRect(0, 0, W, H);
      const cx = W / 2;
      const cy = H / 2;
      const outerR = minSide * 0.41;
      const grad = ctx.createRadialGradient(cx, cy, outerR * 0.12, cx, cy, outerR);
      grad.addColorStop(0, '#FFFFFF');
      grad.addColorStop(0.65, filmBase);
      grad.addColorStop(1, '#D3DCE6');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#B8C2CE';
      ctx.lineWidth = 3;
      ctx.stroke();

      for (let i = 1; i <= 6; i++) {
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.34)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, outerR * (0.42 + i * 0.085), 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = '#8C6038';
      ctx.beginPath();
      ctx.arc(cx, cy, outerR * 0.36, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#3D2612';
      ctx.beginPath();
      ctx.arc(cx, cy, outerR * 0.27, 0, Math.PI * 2);
      ctx.fill();
      return c.toDataURL('image/png');
    }

    // Pure clean wound film gradient panel matching the glossy LDPE roll body
    const g = ctx.createLinearGradient(0, 0, W, 0);
    g.addColorStop(0, '#CFD6DF');
    g.addColorStop(0.28, '#F6F9FC');
    g.addColorStop(0.55, '#FFFFFF');
    g.addColorStop(0.82, filmBase);
    g.addColorStop(1, '#C4CDD8');
    ctx.fillStyle = '#F6F7F9';
    ctx.fillRect(0, 0, W, H);

    const padX = Math.round(W * 0.14);
    const padY = Math.round(H * 0.14);
    const rollW = W - padX * 2;
    const rollH = H - padY * 2;
    const coreW = Math.round(rollW * 0.30);
    ctx.fillStyle = '#8C6038';
    ctx.fillRect(Math.round((W - coreW) / 2), padY - Math.round(H * 0.045), coreW, Math.round(H * 0.06));
    ctx.fillStyle = g;
    ctx.strokeStyle = '#BCC6D2';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(padX, padY, rollW, rollH, 16);
    ctx.fill();
    ctx.stroke();
    return c.toDataURL('image/png');
  }

  // --- 6B-TRI. CURVED TRIANGULAR BUNTING GARLAND (Fit artwork cleanly inside triangle pennant) ---
  if (archetype === 'bunting-banner') {
    if (faceId === 'front' || faceId === 'back') {
      const bandH = Math.round(H * 0.085);
      ctx.fillStyle = backgroundHex;
      ctx.fillRect(0, 0, W, H);

      // Top stitched ribbon header bar
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, W, bandH);
      if (faceId === 'back') {
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.font = `700 ${Math.max(12, Math.round(bandH * 0.44))}px monospace`;
        ctx.fillText('DOUBLE-SIDED BUNTING', W / 2, bandH * 0.64, W * 0.78);
      }

      // Subtle inner triangular border matching the die-cut flag contour
      ctx.strokeStyle = accentHex;
      ctx.globalAlpha = 0.3;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(W * 0.065, H * 0.098);
      ctx.lineTo(W * 0.935, H * 0.098);
      ctx.lineTo(W * 0.5, H * 0.905);
      ctx.closePath();
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Fit uploaded image completely inside the wide upper portion of the triangle (no corner cropping)
      const artX = Math.round(W * 0.24);
      const artY = Math.round(H * 0.115);
      const artW = Math.round(W * 0.52);
      const artH = Math.round(H * 0.365);
      drawArtworkBox(ctx, img, artX, artY, artW, artH, backgroundHex, 'contain', 0.06);

      // Narrowing-safe triangle typography below artwork
      ctx.fillStyle = inkHex;
      ctx.textAlign = 'center';
      ctx.font = `900 ${Math.max(14, Math.round(unit * 0.068))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), W / 2, H * 0.555, W * 0.37);

      ctx.fillStyle = faceId === 'front' ? accentHex : mutedInk;
      ctx.font = `700 ${Math.max(10, Math.round(unit * 0.036))}px monospace`;
      ctx.fillText(
        faceId === 'front' ? sizeLabel.toUpperCase() : 'EXCEL PRINT',
        W / 2,
        H * 0.635,
        W * 0.26,
      );

      // Small accent diamond motif inside lower triangle vertex (uniform flag body down to sharp point)
      ctx.save();
      ctx.fillStyle = accentHex;
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.moveTo(W * 0.5, H * 0.695);
      ctx.lineTo(W * 0.525, H * 0.725);
      ctx.lineTo(W * 0.5, H * 0.755);
      ctx.lineTo(W * 0.475, H * 0.725);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Subtle dashed die-line for 2D preview clarity
      ctx.save();
      ctx.strokeStyle = inkHex;
      ctx.globalAlpha = 0.18;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(W / 2, H);
      ctx.lineTo(W, 0);
      ctx.stroke();
      ctx.restore();
      return c.toDataURL('image/png');
    }

    // Cardstock side/top edges for triangle bunting flags
    ctx.fillStyle = faceId === 'top' || faceId === 'bottom' ? accentHex : backgroundHex;
    ctx.fillRect(0, 0, W, H);
    if (faceId === 'left' || faceId === 'right') {
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, W, Math.round(H * 0.085));
    }
    return c.toDataURL('image/png');
  }

  // --- 6C. STANDING DISPLAYS / STANDEES / TENTS / HANG TAGS / LEAFLETS ---
  if (
    archetype === 'tent-card' ||
    archetype === 'rollup-standee' ||
    archetype === 'hang-tag' ||
    archetype === 'folded-leaflet'
  ) {
    if (faceId === 'front') {
      if (palette.isFramedLogo || useFramedFront) {
        const topSafe = archetype === 'hang-tag' ? Math.round(H * 0.15) : Math.round(H * 0.07);
        const footH = Math.round(H * 0.13);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, 0, W, Math.round(H * 0.055));
        drawArtworkBox(
          ctx,
          img,
          pad,
          topSafe + pad * 0.4,
          W - pad * 2,
          H - topSafe - footH - pad * 0.8,
          backgroundHex,
          'contain',
          0.08,
        );
        ctx.fillStyle = inkHex;
        ctx.fillRect(0, H - footH, W, footH);
        ctx.fillStyle = backgroundHex;
        ctx.textAlign = 'center';
        ctx.font = `800 ${Math.max(14, Math.round(footH * 0.36))}px Arial, sans-serif`;
        ctx.fillText(productName.toUpperCase(), W / 2, H - footH * 0.54, W - pad * 2);
        ctx.fillStyle = accentHex;
        ctx.font = `700 ${Math.max(10, Math.round(footH * 0.24))}px monospace`;
        ctx.fillText(sizeLabel.toUpperCase(), W / 2, H - footH * 0.20, W - pad * 2);
        return c.toDataURL('image/png');
      }
      drawCroppedArtworkThumb(ctx, img, 0, 0, W, H, 'cover');
      return c.toDataURL('image/png');
    }
    if (archetype === 'folded-leaflet' && (faceId === 'left' || faceId === 'right')) {
      const bandH = Math.round(H * 0.09);
      const footH = Math.round(H * 0.10);
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, W, bandH);
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.font = `700 ${Math.max(12, Math.round(unit * 0.055))}px monospace`;
      ctx.fillText(
        faceId === 'left' ? 'OVERVIEW & STORY' : 'KEY HIGHLIGHTS',
        W / 2,
        bandH * 0.64,
        W - pad * 1.4,
      );

      const heroH = Math.round(H * 0.34);
      drawArtworkBox(ctx, img, pad, bandH + pad * 0.4, W - pad * 2, heroH, backgroundHex, 'contain', 0.08);

      ctx.fillStyle = inkHex;
      ctx.textAlign = 'center';
      ctx.font = `900 ${Math.max(14, Math.round(unit * 0.075))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), W / 2, bandH + heroH + pad * 1.4, W - pad * 2);

      ctx.fillStyle = mutedInk;
      ctx.font = `600 ${Math.max(11, Math.round(unit * 0.044))}px monospace`;
      ctx.fillText(`• ${sizeLabel.toUpperCase()}`, W / 2, bandH + heroH + pad * 2.15, W - pad * 2);
      ctx.fillText('• FULL-COLOR TRI-FOLD', W / 2, bandH + heroH + pad * 2.85, W - pad * 2);

      ctx.fillStyle = inkHex;
      ctx.fillRect(0, H - footH, W, footH);
      ctx.fillStyle = backgroundHex;
      ctx.textAlign = 'center';
      ctx.font = `700 ${Math.max(11, Math.round(footH * 0.42))}px monospace`;
      ctx.fillText('EXCEL PRINT & PACKS', W / 2, H - footH * 0.35, W - pad * 1.6);
      return c.toDataURL('image/png');
    }
    if (archetype === 'folded-leaflet' && faceId === 'back') {
      const bandH = Math.round(H * 0.09);
      const footH = Math.round(H * 0.10);
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, W, bandH);
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.max(14, Math.round(bandH * 0.46))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), W / 2, bandH * 0.64, W - pad * 1.6);

      const heroH = Math.round(H * 0.28);
      drawArtworkBox(ctx, img, pad, bandH + pad * 0.45, W - pad * 2, heroH, backgroundHex, 'contain', 0.08);

      ctx.fillStyle = inkHex;
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.max(14, Math.round(unit * 0.062))}px Arial, sans-serif`;
      ctx.fillText('TRI-FOLD BROCHURE SPECS', W / 2, bandH + heroH + pad * 1.35, W - pad * 2);
      ctx.fillStyle = mutedInk;
      ctx.font = `600 ${Math.max(11, Math.round(unit * 0.042))}px monospace`;
      ctx.fillText(`• ${sizeLabel.toUpperCase()}`, W / 2, bandH + heroH + pad * 2.05, W - pad * 2);

      const barH = Math.round(H * 0.14);
      drawBarcode(ctx, pad, H - footH - pad * 0.65 - barH, W - pad * 2, barH, backgroundHex);

      ctx.fillStyle = inkHex;
      ctx.fillRect(0, H - footH, W, footH);
      ctx.fillStyle = backgroundHex;
      ctx.textAlign = 'center';
      ctx.font = `700 ${Math.max(11, Math.round(footH * 0.42))}px monospace`;
      ctx.fillText('EXCEL PRINT & PACKS', W / 2, H - footH * 0.35, W - pad * 1.6);
      return c.toDataURL('image/png');
    }
    if (archetype === 'rollup-standee') {
      if (faceId === 'back') {
        const bandH = Math.round(H * 0.085);
        const footH = Math.round(H * 0.095);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, 0, W, bandH);
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.font = `800 ${Math.max(14, Math.round(bandH * 0.48))}px Arial, sans-serif`;
        ctx.fillText(productName.toUpperCase(), W / 2, bandH * 0.65, W - pad * 1.6);

        const heroH = Math.round(H * 0.30);
        drawArtworkBox(ctx, img, pad, bandH + pad * 0.5, W - pad * 2, heroH, backgroundHex, 'contain', 0.08);

        ctx.fillStyle = inkHex;
        ctx.textAlign = 'center';
        ctx.font = `800 ${Math.max(14, Math.round(unit * 0.068))}px Arial, sans-serif`;
        ctx.fillText(productName.toUpperCase(), W / 2, bandH + heroH + pad * 1.4, W - pad * 2);
        ctx.fillStyle = mutedInk;
        ctx.font = `600 ${Math.max(11, Math.round(unit * 0.044))}px monospace`;
        ctx.fillText(`${sizeLabel.toUpperCase()} · RETRACTABLE DISPLAY`, W / 2, bandH + heroH + pad * 2.15, W - pad * 2);

        const barH = Math.round(H * 0.14);
        drawBarcode(ctx, pad, H - footH - pad * 0.65 - barH, W - pad * 2, barH, backgroundHex);

        ctx.fillStyle = inkHex;
        ctx.fillRect(0, H - footH, W, footH);
        ctx.fillStyle = backgroundHex;
        ctx.font = `700 ${Math.max(11, Math.round(footH * 0.42))}px monospace`;
        ctx.fillText('EXCEL PRINT & PACKS', W / 2, H - footH * 0.34, W - pad * 2);
        return c.toDataURL('image/png');
      }
      if (faceId === 'left' || faceId === 'right') {
        ctx.fillStyle = '#1E222B';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, 0, W, Math.round(H * 0.16));
        ctx.fillRect(0, Math.round(H * 0.84), W, Math.round(H * 0.16));
        const badgeS = Math.round(H * 0.56);
        const badgeX = Math.round(pad * 0.5);
        drawArtworkBox(ctx, img, badgeX, Math.round((H - badgeS) / 2), badgeS, badgeS, backgroundHex, 'contain', 0.10);
        const txLeft = badgeX + badgeS + Math.round(pad * 0.5);
        const txMaxW = Math.max(40, W - txLeft - pad);
        ctx.fillStyle = '#FAF8F4';
        ctx.textAlign = 'center';
        ctx.font = `700 ${Math.max(13, Math.round(H * 0.28))}px monospace`;
        ctx.fillText(
          faceId === 'left' ? productName.toUpperCase() : sizeLabel.toUpperCase(),
          txLeft + txMaxW / 2,
          H * 0.60,
          txMaxW,
        );
        return c.toDataURL('image/png');
      }
      if (faceId === 'top') {
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, 0, W, H);
        const thumbW = Math.min(Math.round(W * 0.22), Math.round(H * 1.4));
        drawArtworkBox(ctx, img, 0, 0, thumbW, H, backgroundHex, 'contain', 0.10);
        const txLeft = thumbW + pad * 0.6;
        const txMaxW = Math.max(40, W - txLeft - pad * 0.8);
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.font = `800 ${Math.max(13, Math.round(H * 0.36))}px monospace`;
        ctx.fillText(
          `${productName.toUpperCase()} · TOP CLAMP`,
          txLeft + txMaxW / 2,
          H * 0.62,
          txMaxW,
        );
        return c.toDataURL('image/png');
      }
      if (faceId === 'bottom') {
        // Place logo + deck copy cleanly on exposed front deck (y=72%), clearing center banner sheet
        ctx.fillStyle = '#1A1E28';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, 0, W, Math.round(H * 0.14));
        ctx.fillRect(0, Math.round(H * 0.86), W, Math.round(H * 0.14));
        const badgeS = Math.round(H * 0.22);
        const badgeX = Math.round(pad * 0.9);
        const badgeY = Math.round(H * 0.59);
        drawArtworkBox(ctx, img, badgeX, badgeY, badgeS, badgeS, backgroundHex, 'contain', 0.10);
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.font = `800 ${Math.max(13, Math.round(H * 0.14))}px monospace`;
        ctx.fillText(
          `CASSETTE DECK · ${sizeLabel.toUpperCase()}`,
          W * 0.54,
          H * 0.72,
          W - badgeS - pad * 2.5,
        );
        return c.toDataURL('image/png');
      }
    }
    if (archetype === 'hang-tag' && faceId === 'back') {
      // Keep brass eyelet collar zone [0..13%] clear of text
      const topBarH = Math.round(H * 0.05);
      const bannerY = Math.round(H * 0.14);
      const bannerH = Math.round(H * 0.085);
      const footH = Math.round(H * 0.10);
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, W, topBarH);
      ctx.fillRect(0, bannerY, W, bannerH);
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.max(13, Math.round(bannerH * 0.52))}px Arial, sans-serif`;
      ctx.fillText('CARE & AUTHENTICITY', W / 2, bannerY + bannerH * 0.65, W - pad * 1.6);

      const thumbS = Math.round(unit * 0.32);
      drawArtworkBox(ctx, img, Math.round((W - thumbS) / 2), Math.round(H * 0.25), thumbS, thumbS, backgroundHex, 'contain', 0.08);

      ctx.fillStyle = inkHex;
      ctx.font = `800 ${Math.max(14, Math.round(unit * 0.068))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), W / 2, H * 0.56, W - pad * 1.6);
      ctx.fillStyle = mutedInk;
      ctx.font = `600 ${Math.max(11, Math.round(unit * 0.042))}px monospace`;
      ctx.fillText(sizeLabel.toUpperCase(), W / 2, H * 0.63, W - pad * 1.6);

      const barH = Math.round(H * 0.14);
      drawBarcode(ctx, pad, H - footH - pad * 0.65 - barH, W - pad * 2, barH, backgroundHex);

      ctx.fillStyle = inkHex;
      ctx.fillRect(0, H - footH, W, footH);
      ctx.fillStyle = backgroundHex;
      ctx.font = `700 ${Math.max(10, Math.round(footH * 0.44))}px monospace`;
      ctx.fillText('EXCEL PRINT & PACKS', W / 2, H - footH * 0.34, W - pad * 1.6);
      return c.toDataURL('image/png');
    }
    if (archetype === 'tent-card' && faceId === 'back') {
      const bandH = Math.round(H * 0.09);
      const footH = Math.round(H * 0.10);
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, W, bandH);
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.max(14, Math.round(bandH * 0.48))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), W / 2, bandH * 0.65, W - pad * 1.6);

      const heroH = Math.round(H * 0.30);
      drawArtworkBox(ctx, img, pad, bandH + pad * 0.5, W - pad * 2, heroH, backgroundHex, 'contain', 0.08);

      ctx.fillStyle = inkHex;
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.max(14, Math.round(unit * 0.068))}px Arial, sans-serif`;
      ctx.fillText('A-FRAME COUNTER DISPLAY', W / 2, bandH + heroH + pad * 1.4, W - pad * 2);
      ctx.fillStyle = mutedInk;
      ctx.font = `600 ${Math.max(11, Math.round(unit * 0.044))}px monospace`;
      ctx.fillText(sizeLabel.toUpperCase(), W / 2, bandH + heroH + pad * 2.15, W - pad * 2);

      const barH = Math.round(H * 0.14);
      drawBarcode(ctx, pad, H - footH - pad * 0.65 - barH, W - pad * 2, barH, backgroundHex);

      ctx.fillStyle = inkHex;
      ctx.fillRect(0, H - footH, W, footH);
      ctx.fillStyle = backgroundHex;
      ctx.font = `700 ${Math.max(11, Math.round(footH * 0.42))}px monospace`;
      ctx.fillText('EXCEL PRINT & PACKS', W / 2, H - footH * 0.34, W - pad * 2);
      return c.toDataURL('image/png');
    }
    if (archetype === 'tent-card' && faceId === 'bottom') {
      ctx.fillStyle = backgroundHex;
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, W, Math.round(H * 0.16));
      const badgeS = Math.round(H * 0.52);
      const badgeX = Math.round(pad * 0.9);
      drawArtworkBox(ctx, img, badgeX, Math.round(H * 0.22), badgeS, badgeS, backgroundHex, 'contain', 0.10);
      const txLeft = badgeX + badgeS + Math.round(pad * 0.6);
      const txMaxW = Math.max(40, W - txLeft - pad);
      ctx.fillStyle = inkHex;
      ctx.textAlign = 'center';
      ctx.font = `900 ${Math.max(15, Math.round(H * 0.28))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), txLeft + txMaxW / 2, H * 0.55, txMaxW);
      ctx.fillStyle = inkHex;
      ctx.fillRect(0, Math.round(H * 0.82), W, Math.round(H * 0.18));
      ctx.fillStyle = backgroundHex;
      ctx.textAlign = 'center';
      ctx.font = `700 ${Math.max(10, Math.round(H * 0.11))}px monospace`;
      ctx.fillText(sizeLabel.toUpperCase(), W / 2, H * 0.94, W * 0.86);
      return c.toDataURL('image/png');
    }
    // Thin cardstock side/top/bottom trims (hang-tag, tent-card, bunting-banner, folded-leaflet) -> clean non-distorted edge bands
    if (faceId === 'left' || faceId === 'right' || faceId === 'top' || faceId === 'bottom') {
      ctx.fillStyle = faceId === 'top' ? accentHex : backgroundHex;
      ctx.fillRect(0, 0, W, H);
      if (faceId === 'left' || faceId === 'right') {
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, 0, W, Math.round(H * 0.1));
        ctx.fillStyle = inkHex;
        ctx.fillRect(0, Math.round(H * 0.9), W, Math.round(H * 0.1));
      }
      const edgeS = Math.min(Math.round(W * 0.66), Math.round(H * 0.56));
      if (edgeS >= 18) {
        drawArtworkBox(ctx, img, Math.round((W - edgeS) / 2), Math.round((H - edgeS) / 2), edgeS, edgeS, backgroundHex, 'contain', 0.12);
      }
      return c.toDataURL('image/png');
    }
  }

  // --- 7. GENERIC TAILORED SIX-SIDE COMPOSITOR (Cartons, Rigid Boxes, Corrugated) ---
  const isRigid = archetype === 'rigid-box';
  const lidSeamY = Math.round(H * 0.32);

  if (faceId === 'front') {
    if (palette.isFramedLogo || useFramedFront || archetype === 'corrugated-box') {
      const topH = Math.round(H * (isRigid ? 0.08 : 0.065));
      const footH = Math.round(H * 0.13);
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, W, topH);
      if (isRigid) {
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, lidSeamY);
        ctx.lineTo(W, lidSeamY);
        ctx.stroke();
      }
      const safeY = isRigid ? Math.max(topH + pad * 0.4, lidSeamY + pad * 0.3) : topH + pad * 0.5;
      const bodyH = Math.max(40, H - footH - safeY - pad * 0.5);
      if (artworkOrientation === 'horizontal' && W >= H * 1.1) {
        const artH = Math.round(bodyH * 0.58);
        drawArtworkBox(ctx, img, pad, safeY, W - pad * 2, artH, backgroundHex, 'contain', 0.07);
        const maxTw = Math.max(60, W - pad * 2);
        ctx.fillStyle = inkHex;
        ctx.textAlign = 'center';
        ctx.font = `900 ${Math.max(14, Math.round(Math.min(unit * 0.088, bodyH * 0.22)))}px Arial, sans-serif`;
        ctx.fillText(productName.toUpperCase(), W / 2, safeY + artH + bodyH * 0.18, maxTw);
        ctx.fillStyle = accentHex;
        ctx.font = `700 ${Math.max(10, Math.round(Math.min(unit * 0.044, bodyH * 0.13)))}px monospace`;
        ctx.fillText(sizeLabel.toUpperCase(), W / 2, safeY + artH + bodyH * 0.34, maxTw);
      } else {
        drawArtworkBox(ctx, img, pad, safeY, W - pad * 2, bodyH, backgroundHex, 'contain', 0.08);
      }

      ctx.fillStyle = inkHex;
      ctx.fillRect(0, H - footH, W, footH);
      ctx.fillStyle = backgroundHex;
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.max(13, Math.round(footH * 0.36))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), W / 2, H - footH * 0.54, W - pad * 2);
      ctx.fillStyle = accentHex;
      ctx.font = `700 ${Math.max(10, Math.round(footH * 0.24))}px monospace`;
      ctx.fillText(sizeLabel.toUpperCase(), W / 2, H - footH * 0.20, W - pad * 2);
      return c.toDataURL('image/png');
    }
    drawCroppedArtworkThumb(ctx, img, 0, 0, W, H, 'cover');
    return c.toDataURL('image/png');
  }

  if (faceId === 'back') {
    const headerH = Math.round(H * (isRigid ? 0.12 : isWide ? 0.17 : 0.095));
    const footerH = Math.round(H * (isWide ? 0.10 : 0.055));
    const safeTop = isRigid ? lidSeamY : headerH;
    const bodyH = Math.max(40, H - safeTop - footerH);

    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, W, headerH);
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.font = `800 ${Math.max(15, Math.round(headerH * 0.46))}px Arial, sans-serif`;
    ctx.fillText(productName.toUpperCase(), W / 2, Math.round(headerH * 0.65), W - pad * 2);
    if (isRigid) {
      ctx.strokeStyle = accentHex;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, lidSeamY);
      ctx.lineTo(W, lidSeamY);
      ctx.stroke();
    }

    const specTitle =
      archetype === 'corrugated-box' ? 'TRANSIT & CARTON SPECS' : 'PRODUCT SPECIFICATION';

    const detailLines =
      archetype === 'corrugated-box'
        ? [`SIZE: ${sizeLabel}`, '5-7 PLY E-FLUTE CORRUGATED', 'THIS WAY UP · KEEP DRY']
        : [`SIZE: ${sizeLabel}`, 'CUSTOM OFFSET PRINTED', 'EXCEL PRINT & PACKS'];

    if (isWide) {
      const photoW = Math.round(W * 0.34);
      drawArtworkBox(ctx, img, pad * 0.6, safeTop + pad * 0.4, photoW - pad * 0.6, bodyH - pad * 0.8, backgroundHex, 'contain', 0.07);

      const colX = photoW + pad * 0.8;
      const colMaxW = W - colX - pad;
      const barW = Math.min(colMaxW * 0.46, Math.round(W * 0.24));
      const barH = Math.min(bodyH * 0.72, Math.round(unit * 0.28));
      const textMaxW = Math.max(60, colMaxW - barW - pad * 0.6);
      const textCx = colX + textMaxW / 2;
      ctx.fillStyle = inkHex;
      ctx.textAlign = 'center';
      ctx.font = `700 ${Math.max(13, Math.round(Math.min(unit * 0.055, bodyH * 0.17)))}px Arial, sans-serif`;
      ctx.fillText(specTitle, textCx, safeTop + bodyH * 0.26, textMaxW);

      ctx.fillStyle = mutedInk;
      ctx.font = `500 ${Math.max(10, Math.round(Math.min(unit * 0.04, bodyH * 0.13)))}px monospace`;
      detailLines.forEach((line, i) => {
        ctx.fillText(line, textCx, safeTop + bodyH * (0.48 + i * 0.18), textMaxW);
      });

      drawBarcode(ctx, W - pad - barW, safeTop + (bodyH - barH) / 2, barW, barH, backgroundHex);
    } else {
      const heroH = Math.round(bodyH * 0.28);
      drawArtworkBox(ctx, img, pad, safeTop + pad * 0.4, W - pad * 2, heroH, backgroundHex, 'contain', 0.07);

      let y = safeTop + heroH + pad * 1.25;
      const maxTextW = W - pad * 2;
      ctx.fillStyle = inkHex;
      ctx.textAlign = 'center';
      ctx.font = `700 ${Math.max(14, Math.round(unit * 0.058))}px Arial, sans-serif`;
      ctx.fillText(specTitle, W / 2, y, maxTextW);

      ctx.fillStyle = mutedInk;
      ctx.font = `500 ${Math.max(11, Math.round(unit * 0.044))}px monospace`;
      detailLines.forEach((line) => {
        y += Math.round(unit * 0.075);
        ctx.fillText(line, W / 2, y, maxTextW);
      });

      ctx.strokeStyle = subtleRule;
      ctx.beginPath();
      ctx.moveTo(pad, y + pad * 0.42);
      ctx.lineTo(W - pad, y + pad * 0.42);
      ctx.stroke();

      y += pad * 0.9;
      ctx.fillStyle = accentHex;
      ctx.font = `700 ${Math.max(12, Math.round(unit * 0.046))}px monospace`;
      ctx.fillText('EXCEL PRINT & PACKS', W / 2, y, maxTextW);

      const barH = Math.round(bodyH * 0.17);
      drawBarcode(ctx, pad, H - footerH - pad * 0.7 - barH, W - pad * 2, barH, backgroundHex);
    }

    ctx.fillStyle = inkHex;
    ctx.fillRect(0, H - footerH, W, footerH);
    ctx.fillStyle = backgroundHex;
    ctx.textAlign = 'center';
    ctx.font = `700 ${Math.max(10, Math.round(footerH * 0.46))}px monospace`;
    ctx.fillText('ISO 9001 CERTIFIED · RECYCLABLE', W / 2, H - footerH * 0.34, W - pad * 2);
  } else if (faceId === 'left') {
    const bandH = Math.round(H * (isRigid ? 0.11 : isWide ? 0.15 : 0.095));
    const botH = Math.round(H * (isWide ? 0.15 : 0.09));
    const safeTop = isRigid ? lidSeamY : bandH;
    const bodyH = Math.max(36, H - safeTop - botH);
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, W, bandH);
    ctx.fillRect(0, H - botH, W, botH);
    if (isRigid) {
      ctx.strokeStyle = accentHex;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, lidSeamY);
      ctx.lineTo(W, lidSeamY);
      ctx.stroke();
    }

    if (isWide) {
      const thumbW = Math.round(W * 0.36);
      drawArtworkBox(ctx, img, pad * 0.6, safeTop + pad * 0.3, thumbW - pad * 0.6, bodyH - pad * 0.6, backgroundHex, 'contain', 0.07);

      const tx = thumbW + pad * 0.8;
      const maxTw = Math.max(60, W - tx - pad);
      const txCx = tx + maxTw / 2;
      ctx.fillStyle = inkHex;
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.max(14, Math.round(Math.min(unit * 0.08, bodyH * 0.28)))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), txCx, safeTop + bodyH * 0.42, maxTw);
      ctx.fillStyle = accentHex;
      ctx.font = `700 ${Math.max(11, Math.round(Math.min(unit * 0.05, bodyH * 0.18)))}px monospace`;
      ctx.fillText(sizeLabel.toUpperCase(), txCx, safeTop + bodyH * 0.72, maxTw);
    } else {
      const heroH = Math.round(bodyH * 0.42);
      drawArtworkBox(ctx, img, pad, safeTop + pad * 0.4, W - pad * 2, heroH, backgroundHex, 'contain', 0.07);

      const maxTw = W - pad * 1.4;
      ctx.fillStyle = inkHex;
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.max(14, Math.round(unit * 0.072))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), W / 2, safeTop + heroH + pad * 1.35, maxTw);
      ctx.fillStyle = accentHex;
      ctx.font = `700 ${Math.max(11, Math.round(unit * 0.048))}px monospace`;
      ctx.fillText(sizeLabel.toUpperCase(), W / 2, safeTop + heroH + pad * 2.05, maxTw);
      ctx.fillStyle = mutedInk;
      ctx.font = `600 ${Math.max(10, Math.round(unit * 0.042))}px monospace`;
      ctx.fillText('CUSTOM BRANDED SIDE', W / 2, H - botH - pad * 0.7, maxTw);
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.font = `700 ${Math.max(10, Math.round(botH * 0.44))}px monospace`;
    ctx.fillText(
      archetype === 'corrugated-box'
        ? '↑ ↑ THIS WAY UP · STACK MAX 6'
        : 'HANDLE WITH CARE · KEEP DRY',
      W / 2,
      H - botH * 0.34,
      W - pad * 1.4,
    );
  } else if (faceId === 'right') {
    const bandH = Math.round(H * (isRigid ? 0.11 : isWide ? 0.16 : 0.095));
    const botH = Math.round(H * (isWide ? 0.10 : 0.06));
    const safeTop = isRigid ? lidSeamY : bandH;
    const bodyH = Math.max(36, H - safeTop - botH);
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, W, bandH);
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.font = `700 ${Math.max(12, Math.round(Math.min(unit * 0.05, bandH * 0.48)))}px monospace`;
    ctx.fillText('SPECIFICATIONS', W / 2, Math.round(bandH * 0.65), W - pad * 2);
    if (isRigid) {
      ctx.strokeStyle = accentHex;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, lidSeamY);
      ctx.lineTo(W, lidSeamY);
      ctx.stroke();
    }

    if (isWide) {
      const photoW = Math.round(W * 0.32);
      drawArtworkBox(ctx, img, pad * 0.6, safeTop + pad * 0.3, photoW - pad * 0.6, bodyH - pad * 0.6, backgroundHex, 'contain', 0.07);

      const colX = photoW + pad * 0.8;
      const barW = Math.min(Math.round(W * 0.28), W - colX - pad);
      const barH = Math.min(bodyH * 0.72, Math.round(H * 0.36));
      const maxTw = Math.max(60, W - colX - barW - pad * 1.4);
      const colCx = colX + maxTw / 2;
      ctx.fillStyle = inkHex;
      ctx.textAlign = 'center';
      ctx.font = `700 ${Math.max(13, Math.round(Math.min(unit * 0.056, bodyH * 0.18)))}px Arial, sans-serif`;
      ctx.fillText('HANDLING & CARE', colCx, safeTop + bodyH * 0.28, maxTw);
      ctx.fillStyle = mutedInk;
      ctx.font = `500 ${Math.max(10, Math.round(Math.min(unit * 0.042, bodyH * 0.14)))}px monospace`;
      ctx.fillText(`• ${sizeLabel}`, colCx, safeTop + bodyH * 0.52, maxTw);
      ctx.fillText('• Keep away from moisture', colCx, safeTop + bodyH * 0.72, maxTw);
      drawBarcode(ctx, W - pad - barW, safeTop + (bodyH - barH) / 2, barW, barH, backgroundHex);
    } else {
      const maxTw = W - pad * 1.6;
      ctx.fillStyle = inkHex;
      ctx.textAlign = 'center';
      ctx.font = `700 ${Math.max(13, Math.round(unit * 0.056))}px Arial, sans-serif`;
      ctx.fillText('HANDLING & CARE', W / 2, safeTop + pad * 0.95, maxTw);
      ctx.fillStyle = mutedInk;
      ctx.font = `500 ${Math.max(11, Math.round(unit * 0.042))}px monospace`;
      ctx.fillText('• Keep dry & cool', W / 2, safeTop + pad * 1.6, maxTw);
      ctx.fillText(`• ${sizeLabel}`, W / 2, safeTop + pad * 2.15, maxTw);

      const swatchY = safeTop + Math.round(bodyH * 0.34);
      const swatchH = Math.round(bodyH * 0.34);
      drawArtworkBox(ctx, img, pad, swatchY, W - pad * 2, swatchH, backgroundHex, 'contain', 0.07);

      const barH = Math.round(bodyH * 0.18);
      drawBarcode(ctx, pad, H - botH - pad * 0.65 - barH, W - pad * 2, barH, backgroundHex);
    }

    ctx.fillStyle = inkHex;
    ctx.fillRect(0, H - botH, W, botH);
  } else if (faceId === 'top') {
    const topBandH = Math.round(H * (isWide ? 0.14 : 0.10));
    const sealH = Math.round(H * (isWide ? 0.20 : 0.14));

    ctx.fillStyle = backgroundHex;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, W, topBandH);

    if (archetype === 'corrugated-box') {
      // Top flap area clear of center kraft packing tape seam [0.40..0.60*H]
      const flapH = Math.round(H * 0.25);
      const badgeW = Math.round(W * 0.26);
      drawArtworkBox(ctx, img, pad, topBandH + pad * 0.4, badgeW, flapH, backgroundHex, 'contain', 0.08);

      const txtLeft = pad * 1.5 + badgeW;
      const txtMaxW = Math.max(60, W - txtLeft - pad);
      const txtCx = txtLeft + txtMaxW / 2;
      ctx.fillStyle = inkHex;
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.max(13, Math.round(unit * 0.052))}px Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), txtCx, topBandH + flapH * 0.45, txtMaxW);
      ctx.fillStyle = mutedInk;
      ctx.font = `600 ${Math.max(10, Math.round(unit * 0.036))}px monospace`;
      ctx.fillText('5-7 PLY E-FLUTE CORRUGATED', txtCx, topBandH + flapH * 0.78, txtMaxW);

      // Center Kraft packing tape seam on top RSC flaps
      const tapeH = Math.round(H * 0.18);
      ctx.fillStyle = 'rgba(214, 178, 126, 0.94)';
      ctx.fillRect(0, H * 0.52 - tapeH / 2, W, tapeH);
      ctx.strokeStyle = '#6B4E2E';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, H * 0.52);
      ctx.lineTo(W, H * 0.52);
      ctx.stroke();
    } else {
      const boxH = H - topBandH - sealH - pad * 1.2;
      drawArtworkBox(ctx, img, pad, topBandH + pad * 0.6, W - pad * 2, boxH, backgroundHex, 'contain', 0.08);
    }

    ctx.fillStyle = accentHex;
    ctx.fillRect(0, H - sealH, W, sealH);
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.font = `700 ${Math.max(12, Math.round(sealH * 0.44))}px monospace`;
    ctx.fillText(
      archetype === 'corrugated-box' ? 'SEALED FLAPS · FRAGILE CARE' : 'TOP SEAL · OPEN HERE',
      W / 2,
      H - sealH * 0.33,
      W - pad * 1.4,
    );
  } else if (faceId === 'bottom') {
    const topBarH = Math.round(H * (isWide ? 0.2 : 0.14));
    const botBarH = Math.round(H * (isWide ? 0.1 : 0.065));

    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, W, topBarH);
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.font = `700 ${Math.max(12, Math.round(topBarH * 0.44))}px monospace`;
    ctx.fillText(`BASE SPEC · ${productId.toUpperCase()}`, W / 2, topBarH * 0.65, W - pad * 2);

    const badgeS = Math.min(Math.round((H - topBarH - botBarH) * 0.32), Math.round(W * 0.22));
    drawArtworkBox(
      ctx,
      img,
      W - pad - badgeS,
      topBarH + pad * 0.55,
      badgeS,
      badgeS,
      backgroundHex,
      'contain',
      0.08,
    );

    const maxTw = Math.max(60, W - pad * 3 - badgeS);
    const txtCx = pad + maxTw / 2;
    ctx.fillStyle = inkHex;
    ctx.textAlign = 'center';
    ctx.font = `700 ${Math.max(11, Math.round(unit * 0.052))}px monospace`;
    ctx.fillText('LOT : EP-2026-09A', txtCx, topBarH + Math.round((H - topBarH - botBarH) * 0.19), maxTw);
    ctx.fillStyle = mutedInk;
    ctx.font = `600 ${Math.max(11, Math.round(unit * 0.044))}px monospace`;
    ctx.fillText(`SIZE: ${sizeLabel}`, txtCx, topBarH + Math.round((H - topBarH - botBarH) * 0.34), maxTw);

    const barH = Math.round(H * (isWide ? 0.28 : 0.22));
    const barY = H - botBarH - pad * 0.65 - barH;
    drawBarcode(ctx, pad, barY, Math.round(W * 0.56), barH, backgroundHex);

    ctx.fillStyle = inkHex;
    ctx.textAlign = 'center';
    ctx.font = `700 ${Math.max(11, Math.round(unit * 0.048))}px monospace`;
    ctx.fillText('PAP 21', W * 0.8, barY + barH * 0.45, W * 0.3);
    ctx.fillStyle = accentHex;
    ctx.fillText('RECYCLE', W * 0.8, barY + barH * 0.78, W * 0.3);

    ctx.fillStyle = inkHex;
    ctx.fillRect(0, H - botBarH, W, botBarH);
  }

  return c.toDataURL('image/png');
}

/**
 * Given a single uploaded photo dataUrl (or original product image URL), loads it once,
 * extracts its natural brand color palette, and builds product-tailored artwork for
 * Front, Back, Left, Right, Top, and Bottom faces sized cleanly to that product's anatomy.
 */
export async function buildFullSixSideMockupFromPhoto(
  imageDataUrl: string,
  productId: string,
  archetype: Archetype3D,
  productName: string,
  sizeLabel: string,
  dimensions?: NormalizedBoxDimensions,
  artworkOrientation?: ArtworkOrientation,
  sizeId?: string,
): Promise<{ faceMap: FaceArtworkMap; palette: ExtractedPhotoPalette }> {
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.crossOrigin = 'anonymous';
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Failed to load uploaded image'));
    el.src = imageDataUrl;
  });

  const palette = extractPaletteFromImage(img);
  const faceAspects = getProductFaceAspects(archetype, dimensions, sizeId);

  const imgAspect = img.naturalWidth / Math.max(1, img.naturalHeight);
  const frontAspect = faceAspects.front || 1;
  const aspectRatioDiff = Math.max(imgAspect / frontAspect, frontAspect / imgAspect);
  const useFramedFront =
    palette.isFramedLogo ||
    aspectRatioDiff > (archetype === 'folded-leaflet' ? 1.15 : 1.38);

  const needsCustomFront =
    useFramedFront ||
    archetype === 'desk-calendar' ||
    archetype === 'wall-calendar' ||
    archetype === 'gum-pad' ||
    archetype === 'tape-roll' ||
    archetype === 'promo-pen' ||
    archetype === 'shrink-sleeve' ||
    archetype === 'carry-bag' ||
    archetype === 'corrugated-box' ||
    archetype === 'bunting-banner' ||
    archetype === 'dangler-drop';

  const rawFrontIsHorizontal = img.naturalWidth >= img.naturalHeight;
  const frontRotationDeg =
    !needsCustomFront &&
    artworkOrientation &&
    ((artworkOrientation === 'horizontal' && !rawFrontIsHorizontal) ||
      (artworkOrientation === 'vertical' && rawFrontIsHorizontal))
      ? 90
      : 0;

  const makeFace = (faceId: BoxFaceId) => ({
    imageDataUrl:
      faceId === 'front' && !needsCustomFront
        ? imageDataUrl
        : renderTailoredSideCanvas(
            faceId,
            img,
            palette,
            productId,
            archetype,
            productName,
            sizeLabel,
            faceAspects[faceId] || 1,
            useFramedFront,
            artworkOrientation,
            sizeId,
          ),
    fit: 'cover' as const,
    scale: 1,
    offsetX: 0,
    offsetY: 0,
    rotationDeg: faceId === 'front' ? frontRotationDeg : 0,
    backgroundColor: palette.backgroundHex,
  });

  const faceMap: FaceArtworkMap = {
    front: makeFace('front'),
    back: makeFace('back'),
    left: makeFace('left'),
    right: makeFace('right'),
    top: makeFace('top'),
    bottom: makeFace('bottom'),
  };

  return { faceMap, palette };
}
