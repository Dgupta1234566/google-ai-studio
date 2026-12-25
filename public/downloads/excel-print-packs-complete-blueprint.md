# Excel Print and Packs Pvt. Ltd. — Complete Exact Website Blueprint (100% Source + Spec + Prompts)

This single file contains **everything required to recreate the exact Excel Print and Packs Pvt. Ltd. website 100% identically**:
1. Project overview, stack, routes, and exact setup commands
2. Complete Design System (CMYK palette, typography, dark mode, halftone & marquee styles)
3. Single Master Prompt & 8 Step-by-Step Modular Rebuild Prompts
4. Full Directory Tree & Asset Manifest (all images, client SVG/PNG logos, uploaded assets)
5. **Complete verbatim source code** of every single config, backend (`server.ts`), HTML, CSS, data, utility, component, page, and unit test file in the project.

> **Companion runnable ZIP (includes all binary JPG/PNG/SVG assets):**
> `excel-print-packs-exact-website.zip` — unzip, run `npm install`, copy `.env.example` to `.env`, and run `npm run dev`.

---

## 1. Setup & Run Commands

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables (optional SMTP / Resend secrets for /api/contact)
cp .env.example .env

# 3. Start full-stack dev server (Express + Vite middleware on port 3000)
npm run dev

# 4. Run type-check (lint)
npm run lint

# 5. Run unit tests (21 products, 6 services, 8 clients, 2D/3D mockups, 2026 calendar grids, contact API)
npx tsx --test src/data/catalog.test.ts

# 6. Production build & run
npm run build
npm start
```

## 2. Architecture & Routes

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4 (`@import "tailwindcss";` + `@custom-variant dark`), `lucide-react`, `three` (WebGL 3D Mockup Studio).
- **Backend**: Express (`server.ts`) mounting Vite middleware in dev and serving `dist/` in production on port `3000`. Exposes `POST /api/contact` with 32 KB limit, per-IP rate limiting (10 req / 10 min), input sanitization, header-break stripping, HTML escaping, server-side validation, and SMTP / Resend / FormSubmit fallback delivery.
- **Client-Side Routes** (`history.pushState` + `popstate`):
  - `/` — Home Page (Halftone split hero with custom packaging showcase, KPI strip, 5 Lakh Monocarton Boxes/Day bar, 4 Featured Products, 6 Services index, 8 Clients logo grid, CTA banner)
  - `/products` — All 21 Products across 3 Categories (`9 Packaging`, `7 Marketing & Display`, `5 Corporate & Stationery`) with filter bar & lightbox modal
  - `/mockups` — Interactive 3D Mockup Studio (Three.js WebGL, 21 structural models, 4 tailored sample mockups each, custom photo upload, Auto 6-Side Wrap, Single Face Edit, materials/swatches, 6-side proof sheet export, Pre-Press & Production Planner tabs) + 2D SVG Dielines & Standard Sizes mode
  - `/services` — All 6 numbered Services (`01`–`06`) with alternating magenta offset-framed 4:3 photography
  - `/clients` — All 8 Clients across 3 Sectors with filter bar, white logo stages, deliverables, and Quality Standards strip
  - `/contact` — Quote & Enquiry Form card with hard `#D8006C` offset shadow, validation, and `POST /api/contact` delivery
- **Persistent UI State**: Light/Dark theme saved in `localStorage` under `epp-theme`.

---

## 3. Directory Tree

```text
package.json  (1,021 bytes)
tsconfig.json  (561 bytes)
vite.config.ts  (1,476 bytes)
index.html  (1,313 bytes)
metadata.json  (294 bytes)
.env.example  (774 bytes)
.gitignore  (73 bytes)
server.ts  (13,896 bytes)
src/App.tsx  (3,710 bytes)
src/index.css  (1,641 bytes)
src/main.tsx  (159 bytes)
src/components/BrandMark.tsx  (1,666 bytes)
src/components/ClientLogos.tsx  (1,118 bytes)
src/components/ClientMarquee.tsx  (2,847 bytes)
src/components/CtaBanner.tsx  (1,200 bytes)
src/components/Footer.tsx  (4,687 bytes)
src/components/Mockup3DStudio.tsx  (103,109 bytes)
src/components/Mockup3DViewport.tsx  (176,562 bytes)
src/components/MockupStudioInsights.tsx  (49,905 bytes)
src/components/MockupVisual.tsx  (27,527 bytes)
src/components/Navbar.tsx  (7,392 bytes)
src/components/ProductVisual.tsx  (5,091 bytes)
src/data/catalog.test.ts  (11,947 bytes)
src/data/catalog.ts  (16,673 bytes)
src/data/mockup3d.ts  (197,630 bytes)
src/data/mockups.ts  (34,240 bytes)
src/pages/ClientsPage.tsx  (9,134 bytes)
src/pages/ContactPage.tsx  (16,416 bytes)
src/pages/HomePage.tsx  (15,079 bytes)
src/pages/MockupsPage.tsx  (35,880 bytes)
src/pages/ProductsPage.tsx  (13,209 bytes)
src/pages/ServicesPage.tsx  (4,767 bytes)
src/utils/calendar2026.ts  (13,908 bytes)
src/utils/mockupAutoWrap.ts  (97,305 bytes)
src/assets/images/bottle_label_product_1795676826094.jpg  (328,888 bytes)
src/assets/images/bottle_label_studio_v2_1795680092051.jpg  (1,013,095 bytes)
src/assets/images/bunting_clear_v2_1795680112364.jpg  (684,433 bytes)
src/assets/images/corrugated_boxes_studio_1796817306388.jpg  (646,513 bytes)
src/assets/images/hero_packaging_showcase_1797668491122.jpg  (731,334 bytes)
src/assets/images/metpet_printing_studio_1796817306926.jpg  (742,920 bytes)
src/assets/images/printed_bopp_tapes_1796111166477.jpg  (667,801 bytes)
src/assets/images/product_brochure_1795674917402.jpg  (761,593 bytes)
src/assets/images/product_brochure_clear.jpg  (368,095 bytes)
src/assets/images/product_bunting_clear.jpg  (130,937 bytes)
src/assets/images/product_bunting_ref.jpg  (48,648 bytes)
src/assets/images/product_canister_bag_1795674265406.jpg  (624,995 bytes)
src/assets/images/product_cannister_1795674916537.jpg  (862,893 bytes)
src/assets/images/product_cannister_clear.jpg  (465,533 bytes)
src/assets/images/product_carry_bag_1795674934292.jpg  (662,693 bytes)
src/assets/images/product_carry_bag_clear.jpg  (291,055 bytes)
src/assets/images/product_catalogue_clear.jpg  (140,048 bytes)
src/assets/images/product_catalogue_ref.jpg  (30,180 bytes)
src/assets/images/product_corporate_stationery_1795674265718.jpg  (790,661 bytes)
src/assets/images/product_corrugated_1795674265051.jpg  (907,165 bytes)
src/assets/images/product_corrugated_clear.jpg  (437,335 bytes)
src/assets/images/product_dangler_clear.jpg  (149,910 bytes)
src/assets/images/product_dangler_ref.jpg  (51,231 bytes)
src/assets/images/product_diary_clear.jpg  (167,847 bytes)
src/assets/images/product_diary_ref.jpg  (33,775 bytes)
src/assets/images/product_gum_writing_pad_clear.jpg  (100,378 bytes)
src/assets/images/product_gum_writing_pad_ref.jpg  (18,800 bytes)
src/assets/images/product_hang_tags_1796115379447.jpg  (971,082 bytes)
src/assets/images/product_label_clear.jpg  (196,447 bytes)
src/assets/images/product_label_ref.jpg  (35,699 bytes)
src/assets/images/product_monocarton_1795674263891.jpg  (753,956 bytes)
src/assets/images/product_monocarton_clear.jpg  (387,206 bytes)
src/assets/images/product_pen_clear.jpg  (276,439 bytes)
src/assets/images/product_pen_ref.jpg  (74,061 bytes)
src/assets/images/product_rigid_box_1795674263945.jpg  (837,098 bytes)
src/assets/images/product_rigid_box_clear.jpg  (444,771 bytes)
src/assets/images/product_standee_clear.jpg  (128,885 bytes)
src/assets/images/product_standee_ref.jpg  (40,532 bytes)
src/assets/images/product_table_calendar_1795675195636.jpg  (640,768 bytes)
src/assets/images/product_table_calendar_clear.jpg  (271,163 bytes)
src/assets/images/product_tabletop_standee_clear.jpg  (117,858 bytes)
src/assets/images/product_tabletop_standee_ref.jpg  (35,852 bytes)
src/assets/images/product_tapes_clear.jpg  (138,282 bytes)
src/assets/images/product_tapes_ref.jpg  (28,621 bytes)
src/assets/images/product_tent_card_clear.jpg  (140,133 bytes)
src/assets/images/product_tent_card_ref.jpg  (35,992 bytes)
src/assets/images/product_wall_calendar_clear_1795678991277.jpg  (733,169 bytes)
src/assets/images/product_wall_calendar_ref.jpg  (32,611 bytes)
src/assets/images/service_digital_proofs_1795674263575.jpg  (952,408 bytes)
src/assets/images/service_dummy_making_1795674262784.jpg  (829,672 bytes)
src/assets/images/service_metpet_printing_1796112640496.jpg  (771,967 bytes)
src/assets/images/service_offset_print_sheets_1797668493756.jpg  (776,620 bytes)
src/assets/images/shrink_film_packaging_1796111574866.jpg  (665,001 bytes)
src/assets/images/standee_clear_v2_1795680114350.jpg  (648,890 bytes)
src/assets/images/tabletop_rollup_standee_1796112431394.jpg  (558,535 bytes)
src/assets/images/tent_card_clear_v2_1795680112256.jpg  (718,669 bytes)
public/assets/aistudio/BUNTINGS_a4a6d1c4.jpg  (16,567 bytes)
public/assets/aistudio/EXCEL_PRINT_AND_PACKS_PVT._LTD._LOGO_9f77a6cf.jpeg  (61,842 bytes)
public/assets/aistudio/LDPE-shrink-Films-Prompr-1_96c5eb5f.png  (322,773 bytes)
public/assets/aistudio/PRINTED_SHRINK_SLEEVE_007e71d5.jpg  (13,632 bytes)
public/assets/aistudio/Screenshot_20261207_140631_Samsung_Browser_41e903d0.jpg  (81,596 bytes)
public/assets/aistudio/Screenshot_20261217_153115_Samsung_Browser_9036a6b2.jpg  (39,912 bytes)
public/assets/aistudio/Table-Top-Standee_2f407516.jpg  (226,412 bytes)
public/assets/clients/air-india.svg  (3,958 bytes)
public/assets/clients/apollo-pharmacy.svg  (21,641 bytes)
public/assets/clients/bellavita.png  (3,261 bytes)
public/assets/clients/dr-morepen.png  (33,907 bytes)
public/assets/clients/gsk.svg  (1,566,433 bytes)
public/assets/clients/ozone-pharmaceutical.png  (60,914 bytes)
public/assets/clients/sbl.png  (20,238 bytes)
public/assets/clients/thrive-co.png  (14,532 bytes)
```

---

## 5. Binary & Static Asset Manifest

These binary/logo files are bundled inside `excel-print-packs-exact-website.zip` at the exact paths below:

| File Path | Size (bytes) |
| --- | ---: |
| `src/assets/images/bottle_label_product_1795676826094.jpg` | 328,888 |
| `src/assets/images/bottle_label_studio_v2_1795680092051.jpg` | 1,013,095 |
| `src/assets/images/bunting_clear_v2_1795680112364.jpg` | 684,433 |
| `src/assets/images/corrugated_boxes_studio_1796817306388.jpg` | 646,513 |
| `src/assets/images/hero_packaging_showcase_1797668491122.jpg` | 731,334 |
| `src/assets/images/metpet_printing_studio_1796817306926.jpg` | 742,920 |
| `src/assets/images/printed_bopp_tapes_1796111166477.jpg` | 667,801 |
| `src/assets/images/product_brochure_1795674917402.jpg` | 761,593 |
| `src/assets/images/product_brochure_clear.jpg` | 368,095 |
| `src/assets/images/product_bunting_clear.jpg` | 130,937 |
| `src/assets/images/product_bunting_ref.jpg` | 48,648 |
| `src/assets/images/product_canister_bag_1795674265406.jpg` | 624,995 |
| `src/assets/images/product_cannister_1795674916537.jpg` | 862,893 |
| `src/assets/images/product_cannister_clear.jpg` | 465,533 |
| `src/assets/images/product_carry_bag_1795674934292.jpg` | 662,693 |
| `src/assets/images/product_carry_bag_clear.jpg` | 291,055 |
| `src/assets/images/product_catalogue_clear.jpg` | 140,048 |
| `src/assets/images/product_catalogue_ref.jpg` | 30,180 |
| `src/assets/images/product_corporate_stationery_1795674265718.jpg` | 790,661 |
| `src/assets/images/product_corrugated_1795674265051.jpg` | 907,165 |
| `src/assets/images/product_corrugated_clear.jpg` | 437,335 |
| `src/assets/images/product_dangler_clear.jpg` | 149,910 |
| `src/assets/images/product_dangler_ref.jpg` | 51,231 |
| `src/assets/images/product_diary_clear.jpg` | 167,847 |
| `src/assets/images/product_diary_ref.jpg` | 33,775 |
| `src/assets/images/product_gum_writing_pad_clear.jpg` | 100,378 |
| `src/assets/images/product_gum_writing_pad_ref.jpg` | 18,800 |
| `src/assets/images/product_hang_tags_1796115379447.jpg` | 971,082 |
| `src/assets/images/product_label_clear.jpg` | 196,447 |
| `src/assets/images/product_label_ref.jpg` | 35,699 |
| `src/assets/images/product_monocarton_1795674263891.jpg` | 753,956 |
| `src/assets/images/product_monocarton_clear.jpg` | 387,206 |
| `src/assets/images/product_pen_clear.jpg` | 276,439 |
| `src/assets/images/product_pen_ref.jpg` | 74,061 |
| `src/assets/images/product_rigid_box_1795674263945.jpg` | 837,098 |
| `src/assets/images/product_rigid_box_clear.jpg` | 444,771 |
| `src/assets/images/product_standee_clear.jpg` | 128,885 |
| `src/assets/images/product_standee_ref.jpg` | 40,532 |
| `src/assets/images/product_table_calendar_1795675195636.jpg` | 640,768 |
| `src/assets/images/product_table_calendar_clear.jpg` | 271,163 |
| `src/assets/images/product_tabletop_standee_clear.jpg` | 117,858 |
| `src/assets/images/product_tabletop_standee_ref.jpg` | 35,852 |
| `src/assets/images/product_tapes_clear.jpg` | 138,282 |
| `src/assets/images/product_tapes_ref.jpg` | 28,621 |
| `src/assets/images/product_tent_card_clear.jpg` | 140,133 |
| `src/assets/images/product_tent_card_ref.jpg` | 35,992 |
| `src/assets/images/product_wall_calendar_clear_1795678991277.jpg` | 733,169 |
| `src/assets/images/product_wall_calendar_ref.jpg` | 32,611 |
| `src/assets/images/service_digital_proofs_1795674263575.jpg` | 952,408 |
| `src/assets/images/service_dummy_making_1795674262784.jpg` | 829,672 |
| `src/assets/images/service_metpet_printing_1796112640496.jpg` | 771,967 |
| `src/assets/images/service_offset_print_sheets_1797668493756.jpg` | 776,620 |
| `src/assets/images/shrink_film_packaging_1796111574866.jpg` | 665,001 |
| `src/assets/images/standee_clear_v2_1795680114350.jpg` | 648,890 |
| `src/assets/images/tabletop_rollup_standee_1796112431394.jpg` | 558,535 |
| `src/assets/images/tent_card_clear_v2_1795680112256.jpg` | 718,669 |
| `public/assets/aistudio/BUNTINGS_a4a6d1c4.jpg` | 16,567 |
| `public/assets/aistudio/EXCEL_PRINT_AND_PACKS_PVT._LTD._LOGO_9f77a6cf.jpeg` | 61,842 |
| `public/assets/aistudio/LDPE-shrink-Films-Prompr-1_96c5eb5f.png` | 322,773 |
| `public/assets/aistudio/PRINTED_SHRINK_SLEEVE_007e71d5.jpg` | 13,632 |
| `public/assets/aistudio/Screenshot_20261207_140631_Samsung_Browser_41e903d0.jpg` | 81,596 |
| `public/assets/aistudio/Screenshot_20261217_153115_Samsung_Browser_9036a6b2.jpg` | 39,912 |
| `public/assets/aistudio/Table-Top-Standee_2f407516.jpg` | 226,412 |
| `public/assets/clients/air-india.svg` | 3,958 |
| `public/assets/clients/apollo-pharmacy.svg` | 21,641 |
| `public/assets/clients/bellavita.png` | 3,261 |
| `public/assets/clients/dr-morepen.png` | 33,907 |
| `public/assets/clients/gsk.svg` | 1,566,433 |
| `public/assets/clients/ozone-pharmaceutical.png` | 60,914 |
| `public/assets/clients/sbl.png` | 20,238 |
| `public/assets/clients/thrive-co.png` | 14,532 |

---

## 6. Complete Verbatim Source Code (Every File)

### File: `package.json`

```json
{
  "name": "react-example",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "tsx server.ts",
    "build": "vite build",
    "start": "node server.ts",
    "preview": "vite preview",
    "clean": "rm -rf dist server.js",
    "lint": "tsc --noEmit"
  },
  "dependencies": {
    "@google/genai": "^2.4.0",
    "@tailwindcss/vite": "^4.3.3",
    "@types/nodemailer": "^8.0.2",
    "@types/three": "^0.187.0",
    "@vitejs/plugin-react": "^6.1.1",
    "dotenv": "^17.2.3",
    "express": "^4.21.2",
    "lucide-react": "^0.546.0",
    "motion": "^12.23.24",
    "nodemailer": "^10.6.1",
    "react": "^19.0.1",
    "react-dom": "^19.0.1",
    "three": "^0.187.0",
    "vite": "^8.3.0"
  },
  "devDependencies": {
    "@types/node": "^22.14.0",
    "@types/react": "^19.3.0",
    "@types/react-dom": "^19.3.0",
    "autoprefixer": "^10.4.21",
    "esbuild": "^0.25.0",
    "tailwindcss": "^4.3.3",
    "tsx": "^4.21.0",
    "typescript": "^7.0.2",
    "@types/express": "^4.17.21"
  }
}
```

### File: `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "experimentalDecorators": true,
    "useDefineForClassFields": false,
    "module": "ESNext",
    "types": ["vite/client"],
    "lib": [
      "ES2022",
      "DOM",
      "DOM.Iterable"
    ],
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "isolatedModules": true,
    "moduleDetection": "force",
    "allowJs": true,
    "jsx": "react-jsx",
    "paths": {
      "@/*": [
        "./*"
      ]
    },
    "allowImportingTsExtensions": true,
    "noEmit": true
  },
  "exclude": ["dist"]
}
```

### File: `vite.config.ts`

```ts
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
```

### File: `index.html`

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Excel Print and Packs Pvt. Ltd. | Printing, Packaging &amp; Promotion</title>
    <meta
      name="description"
      content="Excel Print and Packs Pvt. Ltd. delivers sharp offset printing, monocartons, rigid boxes, corrugated packaging, promotional displays, and corporate stationery."
    />
    <meta property="og:title" content="Excel Print and Packs Pvt. Ltd." />
    <meta
      property="og:description"
      content="Offset printing, monocartons, rigid boxes, corrugated packaging and promotional print — made to impress, built to last."
    />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800;900&family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### File: `metadata.json`

```json
{
  "name": "Excel Print and Packs Pvt. Ltd.",
  "description": "Offset printing, monocartons, rigid boxes, corrugated packaging, promotional print, and trusted client partnerships.",
  "requestFramePermissions": [],
  "majorCapabilities": [
    "MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API"
  ]
}
```

### File: `.env.example`

```text
# GEMINI_API_KEY: Required for Gemini AI API calls.
# AI Studio automatically injects this at runtime from user secrets.
# Users configure this via the Secrets panel in the AI Studio UI.
GEMINI_API_KEY="MY_GEMINI_API_KEY"

# APP_URL: The URL where this applet is hosted.
# AI Studio automatically injects this at runtime with the Cloud Run service URL.
# Used for self-referential links, OAuth callbacks, and API endpoints.
APP_URL="MY_APP_URL"

# Contact Inquiry Email Delivery (Server-side only — set in Settings -> Secrets)
# Option 1: Gmail / SMTP (for Gmail, create a Google App Password and set SMTP_USER + SMTP_PASS)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=
SMTP_PASS=
SMTP_FROM=

# Option 2: Resend API (alternative to SMTP)
RESEND_API_KEY=
RESEND_FROM=

```

### File: `.gitignore`

```text
node_modules/
build/
dist/
coverage/
.DS_Store
*.log
.env*
!.env.example
```

### File: `server.ts`

```ts
import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import nodemailer from 'nodemailer';
import {
  type ContactFormValues,
  validateContactForm,
} from './src/data/catalog.ts';

export const INQUIRY_RECIPIENTS = [
  'dhruvgupta212001@gmail.com',
  'aarushmangla2003@gmail.com',
  'atulgupta.excel@gmail.com',
] as const;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  for (const [key, entry] of rateBuckets.entries()) {
    if (entry.resetAt <= now) {
      rateBuckets.delete(key);
    }
  }
  const existing = rateBuckets.get(ip);
  if (!existing) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (existing.count >= RATE_MAX_REQUESTS) {
    return true;
  }
  existing.count += 1;
  return false;
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeContactPayload(body: unknown): {
  values?: ContactFormValues;
  validationError?: string;
} {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { validationError: 'Invalid request payload.' };
  }
  const raw = body as Record<string, unknown>;
  const asString = (key: keyof ContactFormValues, maxLen: number): string => {
    const val = raw[key];
    return typeof val === 'string' ? val.trim().slice(0, maxLen) : '';
  };

  const values: ContactFormValues = {
    name: stripHeaderBreaks(asString('name', 120)),
    company: stripHeaderBreaks(asString('company', 160)),
    email: stripHeaderBreaks(asString('email', 254)),
    phone: stripHeaderBreaks(asString('phone', 40)),
    reason: stripHeaderBreaks(asString('reason', 80)),
    message: asString('message', 4000),
  };

  const validation = validateContactForm(values);
  if (!validation.valid) {
    const firstError =
      Object.values(validation.errors).find(Boolean) ||
      'Please check all required contact form fields.';
    return { validationError: firstError };
  }

  return { values };
}

function formatInquiryEmail(values: ContactFormValues): {
  subject: string;
  text: string;
  html: string;
} {
  const subject = `[Excel Print & Packs] ${values.reason} — ${values.company}`;
  const text = [
    'New Contact Inquiry — Excel Print and Packs Pvt. Ltd.',
    '--------------------------------------------------------',
    `Name:    ${values.name}`,
    `Company: ${values.company}`,
    `Email:   ${values.email}`,
    `Phone:   ${values.phone}`,
    `Reason:  ${values.reason}`,
    '',
    'Message:',
    values.message || '(No additional message provided)',
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; border: 2px solid #111318; background: #FAF8F4; color: #111318;">
      <div style="display: flex; height: 4px;">
        <div style="flex: 1; background: #00A8E8;"></div>
        <div style="flex: 1; background: #D8006C;"></div>
        <div style="flex: 1; background: #F7D117;"></div>
        <div style="flex: 1; background: #111318;"></div>
      </div>
      <div style="padding: 24px 28px;">
        <p style="margin: 0 0 8px; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #D8006C; font-weight: 700;">
          Website Contact Inquiry
        </p>
        <h2 style="margin: 0 0 20px; font-size: 22px; text-transform: uppercase; letter-spacing: -0.01em;">
          ${escapeHtml(values.reason)}
        </h2>
        <table style="width: 100%; border-collapse: collapse; background: #ffffff; border: 1px solid #d1d5db;">
          <tr>
            <td style="padding: 10px 14px; font-size: 12px; font-weight: 700; text-transform: uppercase; color: #4B5563; width: 130px; border-bottom: 1px solid #e5e7eb;">Name</td>
            <td style="padding: 10px 14px; font-size: 14px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(values.name)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; font-size: 12px; font-weight: 700; text-transform: uppercase; color: #4B5563; border-bottom: 1px solid #e5e7eb;">Company</td>
            <td style="padding: 10px 14px; font-size: 14px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(values.company)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; font-size: 12px; font-weight: 700; text-transform: uppercase; color: #4B5563; border-bottom: 1px solid #e5e7eb;">Email</td>
            <td style="padding: 10px 14px; font-size: 14px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(values.email)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; font-size: 12px; font-weight: 700; text-transform: uppercase; color: #4B5563; border-bottom: 1px solid #e5e7eb;">Phone</td>
            <td style="padding: 10px 14px; font-size: 14px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(values.phone)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; font-size: 12px; font-weight: 700; text-transform: uppercase; color: #4B5563;">Reason</td>
            <td style="padding: 10px 14px; font-size: 14px;">${escapeHtml(values.reason)}</td>
          </tr>
        </table>
        <div style="margin-top: 18px; padding: 14px 16px; background: #ffffff; border: 1px solid #d1d5db;">
          <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.12em; color: #4B5563; margin-bottom: 6px;">Message</div>
          <div style="font-size: 14px; line-height: 1.55; white-space: pre-wrap;">${escapeHtml(values.message || '(No additional message provided)')}</div>
        </div>
      </div>
    </div>
  `;

  return { subject, text, html };
}

function getAppOrigin(): string {
  const raw = process.env.APP_URL?.trim();
  if (raw) {
    try {
      const parsed = new URL(raw);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.origin;
      }
    } catch {
      // ignore invalid URL and fall back
    }
  }
  return 'http://localhost:3000';
}

export async function deliverInquiryEmail(values: ContactFormValues): Promise<{
  ok: boolean;
  status: number;
  code?: string;
  error?: string;
}> {
  const { subject, text, html } = formatInquiryEmail(values);
  const recipients = [...INQUIRY_RECIPIENTS];

  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const resendApiKey = process.env.RESEND_API_KEY?.trim();

  if (smtpUser && smtpPass) {
    const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
    const smtpPort = Number(process.env.SMTP_PORT || '465');
    const smtpFrom =
      process.env.SMTP_FROM?.trim() ||
      `"Excel Print & Packs Website" <${smtpUser}>`;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    try {
      await transporter.sendMail({
        from: smtpFrom,
        to: recipients.join(', '),
        replyTo: values.email,
        subject,
        text,
        html,
      });
      return { ok: true, status: 200 };
    } catch (err) {
      console.error(
        'SMTP delivery failed:',
        err instanceof Error ? err.message : 'Unknown error',
      );
      return {
        ok: false,
        status: 502,
        code: 'DELIVERY_FAILED',
        error: 'Unable to send your enquiry right now. Please try again shortly.',
      };
    }
  }

  if (resendApiKey) {
    const resendFrom =
      process.env.RESEND_FROM?.trim() ||
      'Excel Print & Packs <onboarding@resend.dev>';

    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: resendFrom,
          to: recipients,
          reply_to: values.email,
          subject,
          text,
          html,
        }),
      });

      if (!response.ok) {
        console.error('Resend API delivery failed with status:', response.status);
        return {
          ok: false,
          status: 502,
          code: 'DELIVERY_FAILED',
          error: 'Unable to send your enquiry right now. Please try again shortly.',
        };
      }

      return { ok: true, status: 200 };
    } catch (err) {
      console.error(
        'Resend request failed:',
        err instanceof Error ? err.message : 'Unknown error',
      );
      return {
        ok: false,
        status: 502,
        code: 'DELIVERY_FAILED',
        error: 'Unable to reach the mail service right now. Please try again shortly.',
      };
    }
  }

  // Direct web submission relay (active without requiring SMTP/Resend secrets)
  const appOrigin = getAppOrigin();
  const primaryRecipient = recipients[0];
  const ccRecipients = recipients.slice(1).join(',');
  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(primaryRecipient)}`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: appOrigin,
        Referer: `${appOrigin}/contact`,
        'User-Agent': 'Mozilla/5.0',
      },
      body: JSON.stringify({
        name: values.name,
        company: values.company,
        email: values.email,
        phone: values.phone,
        reason: values.reason,
        message: values.message || '(No additional message provided)',
        _cc: ccRecipients,
        _replyto: values.email,
        _subject: subject,
        _template: 'table',
        _captcha: 'false',
      }),
    });

    const data = (await response.json().catch(() => null)) as {
      success?: boolean | string;
      message?: string;
    } | null;

    if (data && (data.success === true || data.success === 'true')) {
      return { ok: true, status: 200 };
    }

    if (
      data &&
      typeof data.message === 'string' &&
      /activat/i.test(data.message)
    ) {
      return {
        ok: false,
        status: 200,
        code: 'ACTIVATION_REQUIRED',
        error:
          'A one-time activation email has been sent to the primary recipient inbox. Please click Activate in that email once, then submit again.',
      };
    }

    console.error(
      'FormSubmit delivery declined:',
      response.status,
      data?.message || 'Unknown response',
    );
    return {
      ok: false,
      status: 502,
      code: 'DELIVERY_FAILED',
      error: 'Unable to send your enquiry right now. Please try again shortly.',
    };
  } catch (err) {
    console.error(
      'FormSubmit request failed:',
      err instanceof Error ? err.message : 'Unknown error',
    );
    return {
      ok: false,
      status: 502,
      code: 'DELIVERY_FAILED',
      error: 'Unable to reach the mail service right now. Please try again shortly.',
    };
  }
}

export async function createServerApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        error: 'Too many enquiries submitted. Please wait a few minutes and try again.',
      });
      return;
    }

    const { values, validationError } = sanitizeContactPayload(req.body);
    if (!values || validationError) {
      res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        error: validationError || 'Invalid enquiry details.',
      });
      return;
    }

    const result = await deliverInquiryEmail(values);
    if (!result.ok) {
      res.status(result.status).json({
        ok: false,
        code: result.code,
        error: result.error,
      });
      return;
    }

    res.status(200).json({
      ok: true,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
        watch: process.env.DISABLE_HMR === 'true' ? null : {},
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexPath = path.join(distDir, 'index.html');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Not found');
      }
    });
  }

  return app;
}

const isMainEntry =
  Boolean(process.argv[1]) &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isMainEntry) {
  const port = Number(process.env.PORT || '3000');
  createServerApp()
    .then((app) => {
      app.listen(port, '0.0.0.0', () => {
        console.log(`Server listening on http://0.0.0.0:${port}`);
      });
    })
    .catch((err) => {
      console.error('Failed to start server:', err);
      process.exit(1);
    });
}
```

### File: `src/App.tsx`

```tsx
import React, { useEffect, useState } from 'react';
import { AppRoute, Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { MockupsPage } from './pages/MockupsPage';
import { ServicesPage } from './pages/ServicesPage';
import { ClientsPage } from './pages/ClientsPage';
import { ContactPage } from './pages/ContactPage';
import { ClientMarquee } from './components/ClientMarquee';

const ROUTE_TITLES: Record<AppRoute, string> = {
  '/': 'Excel Print and Packs Pvt. Ltd. | Printing, Packaging & Promotion',
  '/products': 'Products | Excel Print and Packs Pvt. Ltd.',
  '/mockups': 'Mockups & Standard Sizes | Excel Print and Packs Pvt. Ltd.',
  '/services': 'Services | Excel Print and Packs Pvt. Ltd.',
  '/clients': 'Clients | Excel Print and Packs Pvt. Ltd.',
  '/contact': 'Contact Us | Excel Print and Packs Pvt. Ltd.',
};

function normalizePath(pathname: string): AppRoute {
  if (pathname === '/products') return '/products';
  if (pathname === '/mockups') return '/mockups';
  if (pathname === '/services') return '/services';
  if (pathname === '/clients') return '/clients';
  if (pathname === '/contact') return '/contact';
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<AppRoute>(() =>
    normalizePath(window.location.pathname),
  );
  const [prefillMessage, setPrefillMessage] = useState<string>('');
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('epp-theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('epp-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    document.title = ROUTE_TITLES[currentPath];
  }, [currentPath]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: AppRoute, nextPrefill?: string) => {
    if (nextPrefill !== undefined) {
      setPrefillMessage(nextPrefill);
    } else if (path !== '/contact') {
      setPrefillMessage('');
    }

    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-[#FAF8F4] dark:bg-[#111318] text-[#111318] dark:text-[#FAF8F4] transition-colors duration-150">
      <Navbar
        currentPath={currentPath}
        onNavigate={(path) => navigate(path)}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="flex-1">
        {currentPath === '/' && <HomePage onNavigate={navigate} />}
        {currentPath === '/products' && <ProductsPage onNavigate={navigate} />}
        {currentPath === '/mockups' && <MockupsPage onNavigate={navigate} />}
        {currentPath === '/services' && <ServicesPage onNavigate={navigate} />}
        {currentPath === '/clients' && <ClientsPage onNavigate={navigate} />}
        {currentPath === '/contact' && (
          <ContactPage prefillMessage={prefillMessage} />
        )}
      </main>

      <ClientMarquee onNavigate={(path) => navigate(path)} />
      <Footer onNavigate={(path) => navigate(path)} />
    </div>
  );
}
```

### File: `src/index.css`

```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

@layer base {
  :root {
    --font-display: "Archivo", ui-sans-serif, system-ui, sans-serif;
    --font-sans: "Instrument Sans", ui-sans-serif, system-ui, sans-serif;
    --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
    --cmyk-cyan: #00a8e8;
    --cmyk-magenta: #d8006c;
    --cmyk-yellow: #f7d117;
    --cmyk-black: #111318;
    --paper-bg: #faf8f4;
    --paper-surface: #ffffff;
  }

  html {
    font-family: var(--font-sans);
    scroll-behavior: smooth;
  }

  body {
    background-color: #faf8f4;
    color: #111318;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  html.dark body {
    background-color: #111318;
    color: #faf8f4;
  }

  h1,
  h2,
  h3,
  .font-display {
    font-family: var(--font-display);
  }

  .font-mono-tech {
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
  }
}

.bg-halftone-dots {
  background-image: radial-gradient(rgba(17, 19, 24, 0.14) 1px, transparent 1px);
  background-size: 20px 20px;
}

html.dark .bg-halftone-dots {
  background-image: radial-gradient(rgba(250, 248, 244, 0.12) 1px, transparent 1px);
  background-size: 20px 20px;
}

@keyframes client-marquee {
  0% {
    transform: translate3d(0, 0, 0);
  }
  100% {
    transform: translate3d(-50%, 0, 0);
  }
}

.animate-client-marquee {
  display: flex;
  width: max-content;
  will-change: transform;
  animation: client-marquee 28s linear infinite;
}

@media (hover: hover) and (pointer: fine) {
  .animate-client-marquee:hover {
    animation-play-state: paused;
  }
}
```

### File: `src/main.tsx`

```tsx
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
```

### File: `src/components/BrandMark.tsx`

```tsx
import React from 'react';

export function CmykStrip() {
  return (
    <div className="grid grid-cols-4 w-full h-1" aria-hidden="true">
      <div className="bg-[#00A8E8]" />
      <div className="bg-[#D8006C]" />
      <div className="bg-[#F7D117]" />
      <div className="bg-[#111318] dark:bg-[#FAF8F4]" />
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
```

### File: `src/components/ClientLogos.tsx`

```tsx
import React from 'react';
import { CLIENTS } from '../data/catalog';

interface ClientLogoProps {
  clientId: string;
  size?: 'md' | 'lg' | 'xl';
}

export function ClientLogo({ clientId, size = 'lg' }: ClientLogoProps) {
  const client = CLIENTS.find((c) => c.id === clientId);
  if (!client) {
    return null;
  }

  const isPortraitOrSquare =
    clientId === 'sbl' || clientId === 'apollo-pharmacy' || clientId === 'thrive-co';

  const sizeClass =
    size === 'xl'
      ? isPortraitOrSquare
        ? 'w-full h-full max-h-32 max-w-[210px] object-contain'
        : 'w-full h-full max-h-24 max-w-[275px] object-contain'
      : size === 'lg'
        ? isPortraitOrSquare
          ? 'w-full h-full max-h-24 max-w-[165px] object-contain'
          : 'w-full h-full max-h-16 max-w-[205px] object-contain'
        : isPortraitOrSquare
          ? 'w-full h-full max-h-16 max-w-[125px] object-contain'
          : 'w-full h-full max-h-12 max-w-[160px] object-contain';

  return (
    <img
      src={client.logo}
      alt={`${client.name} logo`}
      className={sizeClass}
      decoding="async"
    />
  );
}
```

### File: `src/components/ClientMarquee.tsx`

```tsx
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
```

### File: `src/components/CtaBanner.tsx`

```tsx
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
```

### File: `src/components/Footer.tsx`

```tsx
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
```

### File: `src/components/Mockup3DStudio.tsx`

```tsx
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Layers,
  Maximize,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Sparkles,
  Trash2,
  Upload,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  ProductCategory,
  filterProductsByCategory,
  getCategoryCounts,
} from '../data/catalog';
import { SizeUnit, formatMockupDimensions, getMockupByProductId } from '../data/mockups';
import {
  ALL_SIX_FACES,
  ArtworkOrientation,
  BOX_COLOR_SWATCHES,
  BoxFaceId,
  FaceArtworkConfig,
  FaceArtworkMap,
  MATERIAL_FINISHES,
  MaterialFinish,
  ProductSampleMockup,
  StudioBackdrop,
  createInitialFaceMap,
  formatOrderSummaryFor3D,
  getMockup3DProfile,
  getSampleMockupsForProduct,
  isPrintedShrinkSleeveSize,
  parseDimensionsMm,
} from '../data/mockup3d';
import { buildFullSixSideMockupFromPhoto } from '../utils/mockupAutoWrap';
import { CALENDAR_2026_MONTHS } from '../utils/calendar2026';
import { AppRoute } from './Navbar';
import {
  CameraPreset,
  Mockup3DViewport,
  Mockup3DViewportHandle,
} from './Mockup3DViewport';
import { MockupStudioInsights } from './MockupStudioInsights';

interface Mockup3DStudioProps {
  selectedProductId: string;
  selectedSizeId: string;
  unit: SizeUnit;
  onSelectProduct: (productId: string, defaultSizeId: string) => void;
  onSelectSize: (productId: string, sizeId: string) => void;
  onChangeUnit: (unit: SizeUnit) => void;
  onNavigate: (path: AppRoute, prefill?: string) => void;
}

interface UploadedPhotoItem {
  id: string;
  name: string;
  dataUrl: string;
}

function buildFaceMapFromSample(sample: ProductSampleMockup): FaceArtworkMap {
  const map = createInitialFaceMap(sample.boxColor);
  for (const faceId of ALL_SIX_FACES) {
    map[faceId] = {
      ...map[faceId],
      imageDataUrl: sample.faces[faceId],
      backgroundColor: sample.boxColor,
      fit: 'cover',
      scale: 1,
      offsetX: 0,
      offsetY: 0,
      rotationDeg: 0,
    };
  }
  return map;
}

export function Mockup3DStudio({
  selectedProductId,
  selectedSizeId,
  unit,
  onSelectProduct,
  onSelectSize,
  onChangeUnit,
  onNavigate,
}: Mockup3DStudioProps) {
  const viewportRef = useRef<Mockup3DViewportHandle | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const calendarMultiFileInputRef = useRef<HTMLInputElement | null>(null);
  const calendarMonthFileInputRef = useRef<HTMLInputElement | null>(null);
  const pendingCalendarMonthRef = useRef<number>(0);

  const product =
    PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0];
  const spec = getMockupByProductId(product.id)!;
  const activeSize =
    spec.standardSizes.find((s) => s.id === selectedSizeId) ??
    spec.standardSizes[0];
  const profile = getMockup3DProfile(product.id);
  const dimensions = useMemo(
    () => parseDimensionsMm(activeSize.mm, profile.archetype, activeSize.id),
    [activeSize.mm, profile.archetype, activeSize.id],
  );
  const [artworkOrientation, setArtworkOrientation] = useState<ArtworkOrientation>(
    () => (dimensions.width >= dimensions.height ? 'horizontal' : 'vertical'),
  );
  const productSamples = useMemo(
    () =>
      getSampleMockupsForProduct(
        product.id,
        dimensions,
        artworkOrientation,
        activeSize.id,
      ),
    [product.id, dimensions, artworkOrientation, activeSize.id],
  );

  const initialDefaultSample =
    product.id === 'shrink-film' && isPrintedShrinkSleeveSize(activeSize.id)
      ? productSamples.find(
          (s) =>
            s.id ===
            (activeSize.id === 'neck-band'
              ? 'shr-printed-neck'
              : 'shr-printed-tub'),
        ) ?? productSamples[0]
      : productSamples[0];

  const [targetFace, setTargetFace] = useState<'all' | BoxFaceId>('all');
  const [autoBuildSixSides, setAutoBuildSixSides] = useState<boolean>(true);
  const [activeSampleId, setActiveSampleId] = useState<string | null>(
    () => initialDefaultSample?.id ?? null,
  );
  const [sourcePhotoUrl, setSourcePhotoUrl] = useState<string | null>(null);
  const [isComposingWrap, setIsComposingWrap] = useState<boolean>(false);

  const [faceArtworks, setFaceArtworks] = useState<FaceArtworkMap>(() =>
    initialDefaultSample
      ? buildFaceMapFromSample(initialDefaultSample)
      : createInitialFaceMap(profile.defaultBoxColor),
  );
  const [finish, setFinish] = useState<MaterialFinish>(
    () => initialDefaultSample?.finish ?? profile.recommendedFinish,
  );
  const [backdrop, setBackdrop] = useState<StudioBackdrop>('studio-paper');
  const [openAmount, setOpenAmount] = useState<number>(0);
  const [isFlippingAllPages, setIsFlippingAllPages] = useState<boolean>(false);
  const [calendarAccentColor, setCalendarAccentColor] = useState<string>(
    () => initialDefaultSample?.accentColor ?? '#D8006C',
  );
  const [calendarMonthPhotos, setCalendarMonthPhotos] = useState<(string | null)[]>(
    () => Array(12).fill(null),
  );
  const [autoRotate, setAutoRotate] = useState<boolean>(false);
  const [isDraggingFile, setIsDraggingFile] = useState<boolean>(false);
  const [activeCameraPreset, setActiveCameraPreset] =
    useState<CameraPreset>('hero');
  const [cameraPresetSignal, setCameraPresetSignal] = useState<{
    preset: CameraPreset;
    seq: number;
  } | null>(null);
  const [uploadedPhotos, setUploadedPhotos] = useState<UploadedPhotoItem[]>([]);
  const [webglError, setWebglError] = useState<string | null>(null);
  const [isFullZoom, setIsFullZoom] = useState<boolean>(false);
  const isNativeFsRef = useRef<boolean>(false);
  const prevFullZoomRef = useRef<boolean>(false);
  const [browserCategory, setBrowserCategory] = useState<ProductCategory | 'All'>('All');
  const categoryCounts = useMemo(() => getCategoryCounts(PRODUCTS), []);
  const visibleBrowserProducts = useMemo(
    () => filterProductsByCategory(PRODUCTS, browserCategory),
    [browserCategory],
  );

  const toggleFullScreen = () => {
    setIsFullZoom((prev) => {
      const next = !prev;
      if (next) {
        const el = stageRef.current;
        if (el && typeof el.requestFullscreen === 'function' && !document.fullscreenElement) {
          el.requestFullscreen()
            .then(() => {
              isNativeFsRef.current = true;
            })
            .catch(() => {
              isNativeFsRef.current = false;
            });
        }
      } else if (document.fullscreenElement && typeof document.exitFullscreen === 'function') {
        isNativeFsRef.current = false;
        document.exitFullscreen().catch(() => {});
      }
      return next;
    });
  };

  useEffect(() => {
    const handleFsChange = () => {
      if (document.fullscreenElement) {
        isNativeFsRef.current = true;
      } else if (isNativeFsRef.current) {
        isNativeFsRef.current = false;
        setIsFullZoom(false);
      }
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const transitioned = prevFullZoomRef.current !== isFullZoom;
    prevFullZoomRef.current = isFullZoom;

    if (isFullZoom) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    }

    let rafA = 0;
    let rafB = 0;
    if (transitioned) {
      rafA = window.requestAnimationFrame(() => {
        rafB = window.requestAnimationFrame(() => {
          viewportRef.current?.setCameraPreset(activeCameraPreset);
        });
      });
    }

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullZoom) {
        if (document.fullscreenElement && typeof document.exitFullscreen === 'function') {
          document.exitFullscreen().catch(() => {});
        }
        setIsFullZoom(false);
      }
    };
    if (isFullZoom) {
      window.addEventListener('keydown', handleEsc);
    }

    return () => {
      window.cancelAnimationFrame(rafA);
      window.cancelAnimationFrame(rafB);
      if (isFullZoom) {
        window.removeEventListener('keydown', handleEsc);
        document.documentElement.style.overflow = prevHtmlOverflow;
        document.body.style.overflow = prevBodyOverflow;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFullZoom]);

  const validFaceIds = profile.editableFaces.map((f) => f.id);
  const effectiveTargetFace: 'all' | BoxFaceId =
    targetFace === 'all' || validFaceIds.includes(targetFace)
      ? targetFace
      : 'all';

  const activeConfig: FaceArtworkConfig =
    effectiveTargetFace === 'all'
      ? faceArtworks[validFaceIds[0] ?? 'front']
      : faceArtworks[effectiveTargetFace];

  const customMonthPhotosCount = calendarMonthPhotos.filter(Boolean).length;
  const hasAnyCustomPhoto =
    ALL_SIX_FACES.some((faceId) => faceArtworks[faceId].imageDataUrl !== null) ||
    customMonthPhotosCount > 0;

  const isCalendarProduct =
    profile.archetype === 'desk-calendar' || profile.archetype === 'wall-calendar';
  const activeCalendarMonthIndex = Math.min(
    11,
    Math.max(0, Math.round(openAmount * 11)),
  );
  const activeCalendarMonth = CALENDAR_2026_MONTHS[activeCalendarMonthIndex];

  useEffect(() => {
    if (!isCalendarProduct && isFlippingAllPages) {
      setIsFlippingAllPages(false);
    }
  }, [isCalendarProduct, isFlippingAllPages]);

  useEffect(() => {
    if (!isFlippingAllPages || !isCalendarProduct) return;
    let rafId = 0;
    let lastNow = performance.now();

    const stepFlip = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.004, (now - lastNow) / 1000));
      lastNow = now;
      setOpenAmount((prev) => {
        const next = prev + dt / 10.5;
        return next >= 1 ? 0 : next;
      });
      rafId = window.requestAnimationFrame(stepFlip);
    };

    rafId = window.requestAnimationFrame(stepFlip);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isFlippingAllPages, isCalendarProduct]);

  const applySampleMockup = (
    sample: ProductSampleMockup,
    syncRecommendedSize = true,
  ) => {
    setActiveSampleId(sample.id);
    setSourcePhotoUrl(null);
    setCalendarAccentColor(sample.accentColor);
    setFinish(sample.finish);
    const recommendedSize =
      syncRecommendedSize && sample.recommendedSizeId
        ? spec.standardSizes.find((s) => s.id === sample.recommendedSizeId)
        : undefined;
    if (recommendedSize) {
      const recDims = parseDimensionsMm(
        recommendedSize.mm,
        profile.archetype,
        recommendedSize.id,
      );
      const matched =
        getSampleMockupsForProduct(
          product.id,
          recDims,
          artworkOrientation,
          recommendedSize.id,
        ).find((s) => s.id === sample.id) ?? sample;
      setFaceArtworks(buildFaceMapFromSample(matched));
      onSelectSize(product.id, recommendedSize.id);
    } else {
      setFaceArtworks(buildFaceMapFromSample(sample));
    }
  };

  const composeSixSidesFromOnePhoto = async (
    dataUrl: string,
    targetProductId: string,
    targetArchetype: ReturnType<typeof getMockup3DProfile>['archetype'],
    targetProductName: string,
    targetSizeLabel: string,
    targetDimensions: ReturnType<typeof parseDimensionsMm>,
    targetOrientation: ArtworkOrientation = artworkOrientation,
    targetSizeId: string = activeSize.id,
  ) => {
    setIsComposingWrap(true);
    try {
      const { faceMap, palette } = await buildFullSixSideMockupFromPhoto(
        dataUrl,
        targetProductId,
        targetArchetype,
        targetProductName,
        targetSizeLabel,
        targetDimensions,
        targetOrientation,
        targetSizeId,
      );
      setFaceArtworks(faceMap);
      setCalendarAccentColor(palette.accentHex);
      setActiveSampleId(null);
      setSourcePhotoUrl(dataUrl);
    } finally {
      setIsComposingWrap(false);
    }
  };

  const handleOrientationChange = (nextOrientation: ArtworkOrientation) => {
    setArtworkOrientation(nextOrientation);
    if (sourcePhotoUrl) {
      void composeSixSidesFromOnePhoto(
        sourcePhotoUrl,
        product.id,
        profile.archetype,
        product.name,
        formatMockupDimensions(activeSize, unit),
        dimensions,
        nextOrientation,
        activeSize.id,
      );
      return;
    }

    if (activeSampleId) {
      const updatedSample = getSampleMockupsForProduct(
        product.id,
        dimensions,
        nextOrientation,
        activeSize.id,
      ).find((s) => s.id === activeSampleId);
      if (updatedSample) {
        setFaceArtworks(buildFaceMapFromSample(updatedSample));
      }
      return;
    }

    const targets: BoxFaceId[] =
      effectiveTargetFace === 'all' ? ALL_SIX_FACES : [effectiveTargetFace];
    targets.forEach((faceId) => {
      const url = faceArtworks[faceId]?.imageDataUrl;
      if (!url) return;
      const probe = new Image();
      probe.onload = () => {
        const naturalIsHoriz = probe.naturalWidth > probe.naturalHeight * 1.04;
        const naturalIsVert = probe.naturalHeight > probe.naturalWidth * 1.04;
        const targetRot = naturalIsHoriz
          ? nextOrientation === 'horizontal'
            ? 0
            : 90
          : naturalIsVert
            ? nextOrientation === 'vertical'
              ? 0
              : 90
            : nextOrientation === 'vertical'
              ? 90
              : 0;
        setFaceArtworks((prev) => ({
          ...prev,
          [faceId]: { ...prev[faceId], rotationDeg: targetRot },
        }));
      };
      probe.src = url;
    });
  };

  const handleProductChange = (nextProductId: string) => {
    const nextProduct =
      PRODUCTS.find((p) => p.id === nextProductId) ?? PRODUCTS[0];
    const nextSpec = getMockupByProductId(nextProductId);
    const nextProfile = getMockup3DProfile(nextProductId);
    const firstSize =
      nextProductId === 'shrink-film'
        ? nextSpec?.standardSizes.find((s) => s.id === 'pof-12in') ??
          nextSpec?.standardSizes[0]
        : nextSpec?.standardSizes[0];
    const firstSizeId = firstSize?.id ?? '';
    onSelectProduct(nextProductId, firstSizeId);
    setOpenAmount(0);
    setIsFlippingAllPages(false);
    setTargetFace('all');

    const nextIsCalendar =
      nextProfile.archetype === 'desk-calendar' ||
      nextProfile.archetype === 'wall-calendar';
    if (!isCalendarProduct || !nextIsCalendar) {
      setCalendarMonthPhotos(Array(12).fill(null));
    }

    const nextDims = firstSize
      ? parseDimensionsMm(firstSize.mm, nextProfile.archetype, firstSizeId)
      : dimensions;
    const nextOrientation: ArtworkOrientation =
      nextDims.width >= nextDims.height ? 'horizontal' : 'vertical';
    setArtworkOrientation(nextOrientation);

    if (sourcePhotoUrl) {
      const sizeStr = firstSize
        ? formatMockupDimensions(firstSize, unit)
        : '';
      void composeSixSidesFromOnePhoto(
        sourcePhotoUrl,
        nextProduct.id,
        nextProfile.archetype,
        nextProduct.name,
        sizeStr,
        nextDims,
        nextOrientation,
        firstSizeId,
      );
      setFinish(nextProfile.recommendedFinish);
      return;
    }

    const nextSamples = getSampleMockupsForProduct(
      nextProductId,
      nextDims,
      nextOrientation,
      firstSizeId,
    );
    if (nextSamples[0]) {
      setActiveSampleId(nextSamples[0].id);
      setCalendarAccentColor(nextSamples[0].accentColor);
      setFinish(nextSamples[0].finish);
      setFaceArtworks(buildFaceMapFromSample(nextSamples[0]));
      return;
    }

    setActiveSampleId(null);
    setCalendarAccentColor('#D8006C');
    setFinish(nextProfile.recommendedFinish);
    setFaceArtworks(createInitialFaceMap(nextProfile.defaultBoxColor));
  };

  const handleSizeSelect = (sizeId: string) => {
    onSelectSize(product.id, sizeId);
    const chosenSize = spec.standardSizes.find((s) => s.id === sizeId);
    if (!chosenSize) return;
    const nextDims = parseDimensionsMm(chosenSize.mm, profile.archetype, sizeId);

    if (sourcePhotoUrl) {
      void composeSixSidesFromOnePhoto(
        sourcePhotoUrl,
        product.id,
        profile.archetype,
        product.name,
        formatMockupDimensions(chosenSize, unit),
        nextDims,
        artworkOrientation,
        sizeId,
      );
      return;
    }

    const updatedSamples = getSampleMockupsForProduct(
      product.id,
      nextDims,
      artworkOrientation,
      sizeId,
    );

    if (product.id === 'shrink-film') {
      const wantPrinted = isPrintedShrinkSleeveSize(sizeId);
      const targetSampleId = wantPrinted
        ? activeSampleId?.startsWith('shr-printed')
          ? activeSampleId
          : sizeId === 'neck-band'
            ? 'shr-printed-neck'
            : 'shr-printed-tub'
        : activeSampleId && !activeSampleId.startsWith('shr-printed')
          ? activeSampleId
          : sizeId === 'pof-16in'
            ? 'shr-multipack'
            : 'shr-energy';
      const chosenSample =
        updatedSamples.find((s) => s.id === targetSampleId) ?? updatedSamples[0];
      if (chosenSample) {
        setActiveSampleId(chosenSample.id);
        setFinish(chosenSample.finish);
        setCalendarAccentColor(chosenSample.accentColor);
        setFaceArtworks(buildFaceMapFromSample(chosenSample));
      }
      return;
    }

    if (activeSampleId) {
      const updatedSample = updatedSamples.find((s) => s.id === activeSampleId);
      if (updatedSample) {
        setFaceArtworks(buildFaceMapFromSample(updatedSample));
      }
    }
  };

  const updateFaces = (
    updater: (prev: FaceArtworkConfig) => FaceArtworkConfig,
  ) => {
    setFaceArtworks((prev) => {
      const next = { ...prev };
      const targets: BoxFaceId[] =
        effectiveTargetFace === 'all' ? ALL_SIX_FACES : [effectiveTargetFace];
      for (const faceId of targets) {
        next[faceId] = updater(next[faceId]);
      }
      return next;
    });
  };

  const applyPhotoDataUrl = (dataUrl: string) => {
    if (autoBuildSixSides && effectiveTargetFace === 'all') {
      let targetSizeObj = activeSize;
      let targetDims = dimensions;
      if (
        product.id === 'shrink-film' &&
        !isPrintedShrinkSleeveSize(activeSize.id)
      ) {
        const printedSize =
          spec.standardSizes.find((s) => s.id === 'full-sleeve') ?? activeSize;
        onSelectSize(product.id, printedSize.id);
        targetSizeObj = printedSize;
        targetDims = parseDimensionsMm(
          printedSize.mm,
          profile.archetype,
          printedSize.id,
        );
      }
      void composeSixSidesFromOnePhoto(
        dataUrl,
        product.id,
        profile.archetype,
        product.name,
        formatMockupDimensions(targetSizeObj, unit),
        targetDims,
        artworkOrientation,
        targetSizeObj.id,
      );
      return;
    }

    setActiveSampleId(null);
    updateFaces((cfg) => ({
      ...cfg,
      imageDataUrl: dataUrl,
      fit: isCalendarProduct ? 'contain' : 'cover',
      scale: 1,
      offsetX: 0,
      offsetY: 0,
    }));
  };

  const handleApplyOriginalProductPhoto = () => {
    if (!product.image) return;
    setAutoBuildSixSides(true);
    setTargetFace('all');
    void composeSixSidesFromOnePhoto(
      product.image,
      product.id,
      profile.archetype,
      product.name,
      formatMockupDimensions(activeSize, unit),
      dimensions,
      artworkOrientation,
      activeSize.id,
    );
  };

  const readFilesAndApply = (files: FileList | File[]) => {
    const fileArray = Array.from(files).filter((f) =>
      f.type.startsWith('image/'),
    );
    if (fileArray.length === 0) return;

    const assignCalendarMulti = isCalendarProduct && fileArray.length > 1;
    fileArray.slice(0, 12).forEach((file, index) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result !== 'string') return;
        const dataUrl = reader.result;
        const item: UploadedPhotoItem = {
          id: `${Date.now()}-${index}-${file.name}`,
          name: file.name,
          dataUrl,
        };
        setUploadedPhotos((prev) => [item, ...prev.slice(0, 11)]);
        if (assignCalendarMulti) {
          setCalendarMonthPhotos((prev) => {
            const next = [...prev];
            next[index] = dataUrl;
            return next;
          });
        }
        if (index === 0) {
          applyPhotoDataUrl(dataUrl);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const readCalendarMultiFiles = (files: FileList | File[]) => {
    const fileArray = Array.from(files)
      .filter((f) => f.type.startsWith('image/'))
      .slice(0, 12);
    if (fileArray.length === 0) return;

    fileArray.forEach((file, index) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result !== 'string') return;
        const dataUrl = reader.result;
        setCalendarMonthPhotos((prev) => {
          const next = [...prev];
          next[index] = dataUrl;
          return next;
        });
        setUploadedPhotos((prev) => [
          {
            id: `${Date.now()}-cal-${index}-${file.name}`,
            name: file.name,
            dataUrl,
          },
          ...prev.slice(0, 11),
        ]);
        if (index === 0) {
          setIsFlippingAllPages(false);
          setOpenAmount(0);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const readSingleCalendarMonthFile = (
    files: FileList | File[],
    monthIdx: number,
  ) => {
    const file = Array.from(files).find((f) => f.type.startsWith('image/'));
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const dataUrl = reader.result;
      setCalendarMonthPhotos((prev) => {
        const next = [...prev];
        next[monthIdx] = dataUrl;
        return next;
      });
      setUploadedPhotos((prev) => [
        {
          id: `${Date.now()}-cal-m${monthIdx}-${file.name}`,
          name: file.name,
          dataUrl,
        },
        ...prev.slice(0, 11),
      ]);
      setIsFlippingAllPages(false);
      setOpenAmount(monthIdx / 11);
    };
    reader.readAsDataURL(file);
  };

  const triggerCalendarMonthUpload = (monthIdx: number) => {
    pendingCalendarMonthRef.current = monthIdx;
    calendarMonthFileInputRef.current?.click();
  };

  const triggerPreset = (preset: CameraPreset) => {
    setActiveCameraPreset(preset);
    setCameraPresetSignal((prev) => ({
      preset,
      seq: (prev?.seq ?? 0) + 1,
    }));
  };

  const handleDownloadSnapshot = () => {
    const dataUrl = viewportRef.current?.capturePngDataUrl();
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `${product.id}-${activeSize.id}-3d-mockup.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleResetBlank = () => {
    setActiveSampleId(null);
    setSourcePhotoUrl(null);
    setCalendarAccentColor('#D8006C');
    setCalendarMonthPhotos(Array(12).fill(null));
    setTargetFace('all');
    setFaceArtworks(createInitialFaceMap(profile.defaultBoxColor));
    setFinish(profile.recommendedFinish);
    setOpenAmount(0);
    setIsFlippingAllPages(false);
    setAutoRotate(false);
    triggerPreset('hero');
  };

  const cameraButtons: { id: CameraPreset; label: string }[] = [
    { id: 'hero', label: '3/4' },
    { id: 'front', label: 'Front' },
    { id: 'back', label: 'Back' },
    { id: 'left', label: 'Left' },
    { id: 'right', label: 'Right' },
    { id: 'top', label: 'Top' },
    { id: 'bottom', label: 'Bottom' },
  ];

  return (
    <div data-testid="mockup-3d-studio" className="space-y-5">
      {/* Top 21-Product Visual Switcher inside 3D Studio */}
      <div
        data-testid="studio-all-products-bar"
        className="bg-white dark:bg-[#181B22] border border-[#111318]/14 dark:border-[#FAF8F4]/14 p-3 sm:p-4 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D8006C]">
              All {PRODUCTS.length} Products · Switch 3D Model
            </span>
            <span className="hidden sm:inline font-mono-tech text-[10px] text-[#525866] dark:text-[#9CA3AF]">
              Click any product to load its 3D structure &amp; 4 sample mockups
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setBrowserCategory('All')}
              className={`px-2.5 py-1 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] cursor-pointer transition-colors ${
                browserCategory === 'All'
                  ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                  : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
              }`}
            >
              All ({PRODUCTS.length})
            </button>
            {PRODUCT_CATEGORIES.map((category) => {
              const active = browserCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setBrowserCategory(category)}
                  className={`px-2.5 py-1 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                      : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
                  }`}
                >
                  {category} ({categoryCounts[category]})
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex overflow-x-auto pb-1.5 sm:pb-0 sm:grid sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-1.5">
          {visibleBrowserProducts.map((item) => {
            const isSelected = item.id === product.id;
            return (
              <button
                key={item.id}
                type="button"
                data-testid={`studio-product-chip-${item.id}`}
                onClick={() => handleProductChange(item.id)}
                className={`shrink-0 w-[180px] sm:w-auto flex items-center gap-2.5 p-1.5 border text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#111318] text-white border-[#D8006C] ring-1 ring-[#D8006C] dark:bg-[#FAF8F4] dark:text-[#111318]'
                    : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/14 dark:border-[#FAF8F4]/14 hover:border-[#D8006C]'
                }`}
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-11 h-11 object-cover contrast-[1.05] saturate-[1.06] shrink-0 border border-[#111318]/12 bg-white"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <div
                    className={`font-mono-tech text-[9px] font-semibold tabular-nums leading-none ${
                      isSelected
                        ? 'text-[#FF4D9D] dark:text-[#D8006C]'
                        : 'text-[#525866] dark:text-[#9CA3AF]'
                    }`}
                  >
                    {item.number}
                  </div>
                  <div className="font-semibold text-[11px] leading-tight truncate mt-0.5">
                    {item.name}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Column: 3D Stage + Technical Workbench below Side Artwork Preview */}
      <div className={isFullZoom ? 'contents' : 'lg:col-span-7 xl:col-span-8 space-y-5'}>
      {/* Left 3D Stage (supports full-screen viewport mode across laptop, tablet & mobile) */}
      <div
        ref={stageRef}
        data-testid="mockup-3d-stage"
        className={
          isFullZoom
            ? 'fixed inset-0 w-screen h-[100dvh] z-[9999] bg-[#EFECE4] dark:bg-[#151820] flex flex-col overflow-hidden'
            : 'bg-white dark:bg-[#181B22] border border-[#111318]/14 dark:border-[#FAF8F4]/14 flex flex-col'
        }
      >
        {/* Top Stage Metadata Bar (inline mode only; full-screen uses floating compact HUD) */}
        {!isFullZoom && (
          <div className="px-4 py-3 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="bg-[#111318] text-white font-mono-tech text-xs font-semibold px-2.5 py-1 tabular-nums shrink-0">
                {product.number}
              </span>
              <div className="min-w-0">
                <div className="font-display font-black text-base sm:text-lg uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4] truncate">
                  {product.name} · 3D Live Preview
                </div>
                <div className="font-mono-tech text-[11px] text-[#525866] dark:text-[#9CA3AF] truncate">
                  {activeSize.label} ({formatMockupDimensions(activeSize, unit)}) ·{' '}
                  {MATERIAL_FINISHES.find((f) => f.id === finish)?.label}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] hidden sm:inline">
                Backdrop
              </span>
              {(
                [
                  { id: 'studio-paper', label: 'Warm Studio', swatch: '#EFECE4' },
                  { id: 'pure-white', label: 'Clean White', swatch: '#FFFFFF' },
                  { id: 'charcoal', label: 'Dark Studio', swatch: '#151820' },
                ] as { id: StudioBackdrop; label: string; swatch: string }[]
              ).map((bg) => (
                <button
                  key={bg.id}
                  type="button"
                  title={bg.label}
                  aria-label={`Set 3D backdrop to ${bg.label}`}
                  onClick={() => setBackdrop(bg.id)}
                  className={`w-6 h-6 border transition-transform cursor-pointer ${
                    backdrop === bg.id
                      ? 'border-[#D8006C] ring-2 ring-[#D8006C]/35 scale-110'
                      : 'border-[#111318]/25 dark:border-[#FAF8F4]/30'
                  }`}
                  style={{ backgroundColor: bg.swatch }}
                />
              ))}
              <button
                type="button"
                onClick={() => triggerPreset('hero')}
                aria-label="Reset 3D camera"
                title="Reset camera angle"
                className="ml-1 inline-flex items-center gap-1 px-2.5 py-1 border border-[#111318]/20 dark:border-[#FAF8F4]/20 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C] cursor-pointer whitespace-nowrap shrink-0"
              >
                <Maximize className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        )}

        {/* Unobstructed WebGL 3D Canvas (fills 100% of screen in full-screen mode) */}
        <div
          className={`relative w-full bg-[#EFECE4] dark:bg-[#151820] overflow-hidden ${
            isFullZoom ? 'w-full h-full flex-1 min-h-0' : 'h-[410px] sm:h-[520px] lg:h-[600px]'
          }`}
        >
          {webglError ? (
            <div className="w-full h-full flex items-center justify-center p-6 text-center">
              <p className="font-mono-tech text-xs text-[#D8006C] max-w-sm">
                {webglError}
              </p>
            </div>
          ) : (
            <Mockup3DViewport
              ref={viewportRef}
              archetype={profile.archetype}
              dimensions={dimensions}
              productName={product.name}
              sizeLabel={formatMockupDimensions(activeSize, unit)}
              faceArtworks={faceArtworks}
              finish={finish}
              backdrop={backdrop}
              openAmount={openAmount}
              autoRotate={autoRotate}
              cameraPresetSignal={cameraPresetSignal}
              calendarAccentColor={calendarAccentColor}
              isPrecomposedCalendarFront={Boolean(activeSampleId || sourcePhotoUrl)}
              calendarMonthPhotos={isCalendarProduct ? calendarMonthPhotos : undefined}
              artworkOrientation={artworkOrientation}
              sizeId={activeSize.id}
              onWebGLError={setWebglError}
            />
          )}

          {/* Full-Screen Floating Top Bar HUD (mobile / tablet / laptop responsive) */}
          {isFullZoom && (
            <div
              data-testid="fullscreen-top-hud"
              className="pointer-events-none fixed top-0 inset-x-0 z-30 flex items-center justify-between gap-2 px-3 sm:px-5 pt-[max(0.75rem,env(safe-area-inset-top))]"
            >
              <div className="pointer-events-auto flex items-center gap-2 bg-white/88 dark:bg-[#181B22]/88 backdrop-blur-md border border-[#111318]/14 dark:border-[#FAF8F4]/18 px-2.5 sm:px-3.5 py-2 shadow-sm min-w-0 max-w-[54vw] sm:max-w-md">
                <span className="bg-[#111318] text-white font-mono-tech text-[10px] sm:text-xs font-semibold px-2 py-0.5 tabular-nums shrink-0">
                  {product.number}
                </span>
                <span className="font-display font-black text-xs sm:text-sm uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4] truncate">
                  {product.name}
                </span>
                <span className="hidden md:inline font-mono-tech text-[10px] text-[#525866] dark:text-[#9CA3AF] truncate shrink-0">
                  · {formatMockupDimensions(activeSize, unit)}
                </span>
              </div>

              <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 bg-white/88 dark:bg-[#181B22]/88 backdrop-blur-md border border-[#111318]/14 dark:border-[#FAF8F4]/18 px-2 sm:px-2.5 py-1.5 shadow-sm shrink-0">
                {(
                  [
                    { id: 'studio-paper', label: 'Warm Studio', swatch: '#EFECE4' },
                    { id: 'pure-white', label: 'Clean White', swatch: '#FFFFFF' },
                    { id: 'charcoal', label: 'Dark Studio', swatch: '#151820' },
                  ] as { id: StudioBackdrop; label: string; swatch: string }[]
                ).map((bg) => (
                  <button
                    key={bg.id}
                    type="button"
                    title={bg.label}
                    aria-label={`Set 3D backdrop to ${bg.label}`}
                    onClick={() => setBackdrop(bg.id)}
                    className={`w-6 h-6 border transition-transform cursor-pointer shrink-0 ${
                      backdrop === bg.id
                        ? 'border-[#D8006C] ring-2 ring-[#D8006C]/35 scale-105'
                        : 'border-[#111318]/25 dark:border-[#FAF8F4]/30'
                    }`}
                    style={{ backgroundColor: bg.swatch }}
                  />
                ))}
                <button
                  type="button"
                  onClick={() => triggerPreset('hero')}
                  aria-label="Reset 3D camera"
                  title="Reset camera angle"
                  className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#111318]/20 dark:border-[#FAF8F4]/20 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Maximize className="w-3 h-3" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  data-testid="fullscreen-exit-btn"
                  onClick={toggleFullScreen}
                  aria-label="Exit full screen"
                  className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 bg-[#D8006C] hover:bg-[#B8005B] text-white font-mono-tech text-[10px] font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[34px]"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Exit</span>
                </button>
              </div>
            </div>
          )}

          {/* Side-docked Full Screen + Zoom In/Out controls for all 21 products */}
          <div
            data-testid="mockup-side-zoom-dock"
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 flex flex-col bg-white/95 dark:bg-[#181B22]/95 border border-[#111318]/18 dark:border-[#FAF8F4]/20 shadow-sm"
          >
            <button
              type="button"
              data-testid="zoom-to-full-btn"
              onClick={toggleFullScreen}
              title={isFullZoom ? 'Exit full screen (Esc)' : 'Full screen 3D view'}
              aria-label={isFullZoom ? 'Exit full screen' : 'Full screen 3D view'}
              className={`min-w-[44px] min-h-[44px] px-2.5 py-2 flex flex-col items-center justify-center gap-0.5 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12 font-mono-tech text-[9px] font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isFullZoom
                  ? 'bg-[#D8006C] text-white'
                  : 'text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C]'
              }`}
            >
              {isFullZoom ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
              <span>{isFullZoom ? 'Exit' : 'Full'}</span>
            </button>
            <button
              type="button"
              data-testid="zoom-in-btn"
              onClick={() => viewportRef.current?.zoomBy(0.8)}
              title="Zoom in"
              aria-label="Zoom in 3D model"
              className="min-w-[44px] min-h-[42px] px-2.5 py-2 flex items-center justify-center border-b border-[#111318]/12 dark:border-[#FAF8F4]/12 text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C] transition-colors cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              data-testid="zoom-out-btn"
              onClick={() => viewportRef.current?.zoomBy(1.25)}
              title="Zoom out"
              aria-label="Zoom out 3D model"
              className="min-w-[44px] min-h-[42px] px-2.5 py-2 flex items-center justify-center text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C] transition-colors cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
          </div>

          {/* Full-Screen Floating Bottom Control HUD (scrolls horizontally cleanly on mobile, tablet & laptop) */}
          {isFullZoom ? (
            <div
              data-testid="fullscreen-bottom-hud"
              className="pointer-events-none fixed bottom-0 inset-x-0 z-30 flex justify-center px-2 sm:px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
            >
              <div className="pointer-events-auto max-w-full overflow-x-auto bg-white/90 dark:bg-[#181B22]/90 backdrop-blur-md border border-[#111318]/15 dark:border-[#FAF8F4]/18 px-2 sm:px-3 py-1.5 shadow-lg flex items-center gap-1.5 sm:gap-2">
                <div className="flex items-center gap-1 shrink-0">
                  {cameraButtons.map((cam) => {
                    const isCurrent = activeCameraPreset === cam.id;
                    return (
                      <button
                        key={cam.id}
                        type="button"
                        data-testid={`fs-camera-preset-${cam.id}`}
                        onClick={() => triggerPreset(cam.id)}
                        className={`px-2 sm:px-2.5 py-1.5 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.05em] whitespace-nowrap shrink-0 min-h-[34px] transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                            : 'bg-white dark:bg-[#181B22] border-[#111318]/18 dark:border-[#FAF8F4]/20 text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C]'
                        }`}
                      >
                        {cam.label}
                      </button>
                    );
                  })}
                </div>

                {profile.supportsOpen && (
                  <div className="flex items-center gap-1 pl-1.5 border-l border-[#111318]/15 dark:border-[#FAF8F4]/18 shrink-0">
                    {isCalendarProduct && (
                      <button
                        type="button"
                        aria-label="Previous 2026 month"
                        onClick={() => {
                          setIsFlippingAllPages(false);
                          const prevM = (activeCalendarMonthIndex + 11) % 12;
                          setOpenAmount(prevM / 11);
                        }}
                        className="p-1.5 border border-[#111318]/18 dark:border-[#FAF8F4]/20 text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <input
                      aria-label={profile.openLabel}
                      type="range"
                      min={0}
                      max={1}
                      step={0.01}
                      value={openAmount}
                      onChange={(e) => {
                        setIsFlippingAllPages(false);
                        setOpenAmount(Number.parseFloat(e.target.value));
                      }}
                      className="w-16 sm:w-20 accent-[#D8006C] cursor-pointer"
                    />
                    {isCalendarProduct && (
                      <button
                        type="button"
                        aria-label="Next 2026 month"
                        onClick={() => {
                          setIsFlippingAllPages(false);
                          const nextM = (activeCalendarMonthIndex + 1) % 12;
                          setOpenAmount(nextM / 11);
                        }}
                        className="p-1.5 border border-[#111318]/18 dark:border-[#FAF8F4]/20 text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] cursor-pointer"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <span className="font-mono-tech text-[10px] tabular-nums text-[#525866] dark:text-[#9CA3AF] w-10 text-right whitespace-nowrap">
                      {isCalendarProduct
                        ? `${activeCalendarMonth.shortName} 26`
                        : `${Math.round(openAmount * 100)}%`}
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-1.5 pl-2 border-l border-[#111318]/15 dark:border-[#FAF8F4]/18 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const next = !autoRotate;
                      setAutoRotate(next);
                      if (!next) triggerPreset('front');
                    }}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 min-h-[34px] transition-colors cursor-pointer ${
                      autoRotate
                        ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                        : 'bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/20 dark:border-[#FAF8F4]/20 hover:border-[#D8006C]'
                    }`}
                  >
                    {autoRotate ? (
                      <Pause className="w-3 h-3" />
                    ) : (
                      <Play className="w-3 h-3" />
                    )}
                    <span>{autoRotate ? 'Spin On' : 'Spin'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadSnapshot}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#D8006C] hover:bg-[#B8005B] text-white font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 min-h-[34px] transition-colors cursor-pointer"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>Save PNG</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Subtle non-blur bottom-left hint in inline mode */
            <div className="pointer-events-none absolute bottom-3 left-3 px-2 py-1 bg-[#111318]/75 text-white font-mono-tech text-[10px] uppercase tracking-[0.12em]">
              Drag to rotate all 6 sides · Scroll to zoom
            </div>
          )}
        </div>

        {/* Bottom Studio Control Dock (inline mode only) */}
        {!isFullZoom && (
          <div className="px-4 py-3 border-t border-[#111318]/12 dark:border-[#FAF8F4]/12 flex flex-wrap items-center justify-between gap-3 bg-[#FAF8F4]/70 dark:bg-[#14171E]">
            {/* 6-Side Camera Angle Presets */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] mr-1">
                View
              </span>
              {cameraButtons.map((cam) => {
                const isCurrent = activeCameraPreset === cam.id;
                return (
                  <button
                    key={cam.id}
                    type="button"
                    data-testid={`camera-preset-${cam.id}`}
                    onClick={() => triggerPreset(cam.id)}
                    className={`px-2.5 py-1.5 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isCurrent
                        ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                        : 'bg-white dark:bg-[#181B22] border-[#111318]/18 dark:border-[#FAF8F4]/20 text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C]'
                    }`}
                  >
                    {cam.label}
                  </button>
                );
              })}
            </div>

            {/* Open / Explode Slider */}
            {profile.supportsOpen && (
              <div className="flex items-center gap-2 min-w-[180px]">
                <label
                  htmlFor="open-lid-slider"
                  className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#111318] dark:text-[#FAF8F4] whitespace-nowrap"
                >
                  {profile.openLabel}
                </label>
                <input
                  id="open-lid-slider"
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={openAmount}
                  onChange={(e) => {
                    setIsFlippingAllPages(false);
                    setOpenAmount(Number.parseFloat(e.target.value));
                  }}
                  className="w-24 sm:w-28 accent-[#D8006C] cursor-pointer"
                />
                <span className="font-mono-tech text-[10px] tabular-nums text-[#525866] dark:text-[#9CA3AF] w-14 text-right whitespace-nowrap">
                  {isCalendarProduct
                    ? `${activeCalendarMonth.shortName} 26`
                    : `${Math.round(openAmount * 100)}%`}
                </span>
              </div>
            )}

            {/* Spin + PNG Snapshot */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                data-testid="toggle-spin-btn"
                onClick={() => {
                  const next = !autoRotate;
                  setAutoRotate(next);
                  if (!next) {
                    triggerPreset('front');
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  autoRotate
                    ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                    : 'bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/20 dark:border-[#FAF8F4]/20 hover:border-[#D8006C]'
                }`}
              >
                {autoRotate ? (
                  <Pause className="w-3 h-3" />
                ) : (
                  <Play className="w-3 h-3" />
                )}
                <span>{autoRotate ? 'Spin On' : 'Spin'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadSnapshot}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#D8006C] hover:bg-[#B8005B] text-white font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Save PNG</span>
              </button>
            </div>
          </div>
        )}

        {/* Dedicated 2026 12-Month Flip Bar for Table & Wall Calendars (inline mode only) */}
        {!isFullZoom && isCalendarProduct && (
          <div
            data-testid="calendar-2026-flip-bar"
            className="px-4 py-3 border-t border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-[#FAF8F4] dark:bg-[#151820] space-y-2.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-[#D8006C] text-white font-mono-tech text-[10px] font-bold uppercase tracking-[0.1em]">
                  2026 Edition
                </span>
                <span
                  data-testid="calendar-active-month-label"
                  className="font-display font-bold text-sm uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4]"
                >
                  {activeCalendarMonth.label} ({String(activeCalendarMonthIndex + 1).padStart(2, '0')} / 12)
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  data-testid="calendar-prev-month-btn"
                  aria-label="Previous 2026 month"
                  onClick={() => {
                    setIsFlippingAllPages(false);
                    const prevM = (activeCalendarMonthIndex + 11) % 12;
                    setOpenAmount(prevM / 11);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#111318]/18 dark:border-[#FAF8F4]/20 bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C] font-mono-tech text-[10px] font-semibold uppercase cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>

                <button
                  type="button"
                  data-testid="calendar-next-month-btn"
                  aria-label="Next 2026 month"
                  onClick={() => {
                    setIsFlippingAllPages(false);
                    const nextM = (activeCalendarMonthIndex + 1) % 12;
                    setOpenAmount(nextM / 11);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#111318]/18 dark:border-[#FAF8F4]/20 bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C] font-mono-tech text-[10px] font-semibold uppercase cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  data-testid="calendar-active-month-upload-btn"
                  onClick={() => triggerCalendarMonthUpload(activeCalendarMonthIndex)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#111318]/18 dark:border-[#FAF8F4]/20 bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C] font-mono-tech text-[10px] font-semibold uppercase cursor-pointer"
                >
                  <ImagePlus className="w-3.5 h-3.5 text-[#D8006C]" />
                  <span>
                    {calendarMonthPhotos[activeCalendarMonthIndex]
                      ? `Change ${activeCalendarMonth.shortName}`
                      : `Set ${activeCalendarMonth.shortName} Photo`}
                  </span>
                </button>

                <button
                  type="button"
                  data-testid="calendar-flip-all-btn"
                  onClick={() => setIsFlippingAllPages((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                    isFlippingAllPages
                      ? 'bg-[#D8006C] text-white border-[#D8006C]'
                      : 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4] hover:bg-[#D8006C] hover:border-[#D8006C]'
                  }`}
                >
                  {isFlippingAllPages ? (
                    <Pause className="w-3 h-3" />
                  ) : (
                    <Play className="w-3 h-3" />
                  )}
                  <span>{isFlippingAllPages ? 'Stop Flip' : 'Flip All 12 Pages'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-6 sm:grid-cols-12 gap-1">
              {CALENDAR_2026_MONTHS.map((m) => {
                const isActive = m.index === activeCalendarMonthIndex;
                const hasMonthPhoto = Boolean(calendarMonthPhotos[m.index]);
                return (
                  <button
                    key={m.shortName}
                    type="button"
                    data-testid={`calendar-month-${m.index}`}
                    onClick={() => {
                      setIsFlippingAllPages(false);
                      setOpenAmount(m.index / 11);
                    }}
                    className={`relative py-1.5 border font-mono-tech text-[10px] font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#D8006C] text-white border-[#D8006C]'
                        : 'bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/18 hover:border-[#D8006C] hover:text-[#D8006C]'
                    }`}
                  >
                    {m.shortName}
                    {hasMonthPhoto && (
                      <span
                        className={`block w-1.5 h-1.5 mx-auto mt-0.5 rounded-full ${
                          isActive ? 'bg-white' : 'bg-[#00A8E8]'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Live All-Sides Panel Strip for instant clarity (inline mode only) */}
        {!isFullZoom && (
          <div
            data-testid="studio-live-face-strip"
            className="px-4 py-3 border-t border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-white dark:bg-[#181B22]"
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF]">
                Side Artwork Preview · Click any panel to focus 3D view
              </span>
              <span className="font-mono-tech text-[10px] text-[#D8006C] font-semibold uppercase">
                {profile.editableFaces.length}{' '}
                {profile.editableFaces.length === 1 ? 'Surface' : 'Sides'}
              </span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {profile.editableFaces.map((face) => {
                const cfg = faceArtworks[face.id];
                const isFocused =
                  activeCameraPreset === face.id ||
                  effectiveTargetFace === face.id;
                return (
                  <button
                    key={face.id}
                    type="button"
                    data-testid={`live-face-tile-${face.id}`}
                    onClick={() => {
                      if (!autoBuildSixSides) {
                        setTargetFace(face.id);
                      }
                      triggerPreset(face.id);
                    }}
                    className={`group flex flex-col border text-left transition-colors cursor-pointer overflow-hidden ${
                      isFocused
                        ? 'border-[#D8006C] ring-1 ring-[#D8006C]'
                        : 'border-[#111318]/15 dark:border-[#FAF8F4]/18 hover:border-[#D8006C]'
                    }`}
                  >
                    <div
                      className="w-full h-16 sm:h-20 flex items-center justify-center overflow-hidden border-b border-[#111318]/10 dark:border-[#FAF8F4]/10 p-1"
                      style={{ backgroundColor: cfg.backgroundColor }}
                    >
                      {cfg.imageDataUrl ? (
                        <img
                          src={cfg.imageDataUrl}
                          alt={`${face.label} artwork preview`}
                          className="w-full h-full object-contain contrast-[1.05] saturate-[1.06]"
                        />
                      ) : (
                        <span className="font-mono-tech text-[9px] uppercase tracking-[0.1em] text-[#525866]">
                          Base Colour
                        </span>
                      )}
                    </div>
                    <div className="px-2 py-1 bg-[#FAF8F4] dark:bg-[#14171E] flex items-center justify-between gap-1">
                      <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.06em] text-[#111318] dark:text-[#FAF8F4] truncate">
                        {face.shortLabel}
                      </span>
                      {cfg.imageDataUrl && (
                        <span
                          className="w-1.5 h-1.5 bg-[#D8006C] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

        {!isFullZoom && (
          <MockupStudioInsights
            product={product}
            spec={spec}
            activeSize={activeSize}
            profile={profile}
            unit={unit}
            finish={finish}
            faceArtworks={faceArtworks}
            hasAnyCustomPhoto={hasAnyCustomPhoto}
            onSelectSize={handleSizeSelect}
            onSelectProduct={handleProductChange}
            onFocusFace={(faceId) => {
              if (!autoBuildSixSides) {
                setTargetFace(faceId);
              }
              triggerPreset(faceId);
            }}
            onDownloadSnapshot={handleDownloadSnapshot}
            onNavigate={onNavigate}
          />
        )}
      </div>

      {/* Right Artwork & Spec Customizer */}
      <div className="lg:col-span-5 xl:col-span-4 space-y-4">
        {/* 01. Product & Standard Size */}
        <div className="bg-white dark:bg-[#181B22] border border-[#111318]/14 dark:border-[#FAF8F4]/14 p-4 sm:p-5 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D8006C]">
              01 · Box Model &amp; Size
            </span>
            <div className="inline-flex border border-[#111318]/18 dark:border-[#FAF8F4]/20">
              {(['mm', 'in'] as SizeUnit[]).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => onChangeUnit(u)}
                  className={`px-2 py-0.5 font-mono-tech text-[10px] font-semibold uppercase cursor-pointer ${
                    unit === u
                      ? 'bg-[#111318] text-white dark:bg-[#FAF8F4] dark:text-[#111318]'
                      : 'text-[#525866] dark:text-[#9CA3AF]'
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="studio-product-select"
              className="block font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] mb-1"
            >
              Product Type (21 Available)
            </label>
            <select
              id="studio-product-select"
              value={product.id}
              onChange={(e) => handleProductChange(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#FAF8F4] dark:bg-[#14171E] border border-[#111318]/20 dark:border-[#FAF8F4]/20 font-medium text-sm text-[#111318] dark:text-[#FAF8F4] focus:outline-none focus:border-[#D8006C]"
            >
              {PRODUCT_CATEGORIES.map((category) => (
                <optgroup key={category} label={category}>
                  {PRODUCTS.filter((p) => p.category === category).map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.number} · {item.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          {product.id === 'shrink-film' && (
            <div data-testid="shrink-variant-toggle">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] mb-1.5">
                Shrink Format
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  data-testid="shrink-variant-rolls"
                  onClick={() => handleSizeSelect('pof-12in')}
                  className={`px-2.5 py-2 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                    !isPrintedShrinkSleeveSize(activeSize.id)
                      ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                      : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
                  }`}
                >
                  Clear Film Rolls
                </button>
                <button
                  type="button"
                  data-testid="shrink-variant-printed-sleeve"
                  onClick={() => handleSizeSelect('full-sleeve')}
                  className={`px-2.5 py-2 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                    isPrintedShrinkSleeveSize(activeSize.id)
                      ? 'bg-[#D8006C] text-white border-[#D8006C]'
                      : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
                  }`}
                >
                  Printed Shrink Sleeve
                </button>
              </div>
            </div>
          )}

          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] mb-1.5">
              Standard Dimensions
            </div>
            <div className="grid grid-cols-2 gap-2">
              {spec.standardSizes.map((size) => {
                const isSelected = size.id === activeSize.id;
                return (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => handleSizeSelect(size.id)}
                    className={`text-left px-2.5 py-2 border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                        : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
                    }`}
                  >
                    <div className="font-mono-tech text-[10px] opacity-80 truncate">
                      {size.label}
                    </div>
                    <div className="font-mono-tech text-[11px] font-bold tabular-nums truncate">
                      {formatMockupDimensions(size, unit)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 02. Sample 3D Mockups for This Product */}
        <div
          data-testid="sample-3d-mockups-panel"
          className="bg-white dark:bg-[#181B22] border border-[#111318]/14 dark:border-[#FAF8F4]/14 p-4 sm:p-5 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D8006C]">
              02 · Sample 3D Mockups ({productSamples.length})
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#525866] dark:text-[#9CA3AF]">
              All 6 Sides Tailored
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {productSamples.map((sample, idx) => {
              const isSelected = activeSampleId === sample.id;
              return (
                <button
                  key={sample.id}
                  type="button"
                  data-testid={`sample-3d-card-${idx}`}
                  onClick={() => applySampleMockup(sample)}
                  className={`text-left border transition-colors cursor-pointer bg-[#FAF8F4] dark:bg-[#14171E] p-2 flex flex-col gap-2 ${
                    isSelected
                      ? 'border-[#D8006C] ring-2 ring-[#D8006C]/30'
                      : 'border-[#111318]/16 dark:border-[#FAF8F4]/16 hover:border-[#D8006C]'
                  }`}
                >
                  <div
                    className="relative w-full aspect-[4/3] overflow-hidden border border-[#111318]/10"
                    style={{ backgroundColor: sample.boxColor }}
                  >
                    <img
                      src={sample.faces.front}
                      alt={`${sample.title} 3D sample front`}
                      className="w-full h-full object-contain"
                    />
                    <span className="absolute top-1.5 left-1.5 bg-[#111318]/85 text-white font-mono-tech text-[9px] font-semibold uppercase px-1.5 py-0.5">
                      {sample.badge}
                    </span>
                    {isSelected && (
                      <span className="absolute top-1.5 right-1.5 bg-[#D8006C] text-white p-0.5">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-xs text-[#111318] dark:text-[#FAF8F4] truncate">
                      {sample.title}
                    </div>
                    <div className="font-mono-tech text-[10px] text-[#525866] dark:text-[#9CA3AF] truncate">
                      {sample.brand}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 03. Upload Your Photo -> Auto-Build 6-Side Mockup OR Per-Face Edit */}
        <div className="bg-white dark:bg-[#181B22] border border-[#111318]/14 dark:border-[#FAF8F4]/14 p-4 sm:p-5 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D8006C]">
              03 · Add Your Photo (1-Click Full Box)
            </span>
            {hasAnyCustomPhoto && (
              <button
                type="button"
                onClick={handleResetBlank}
                className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#525866] dark:text-[#9CA3AF] hover:text-[#D8006C] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Clear</span>
              </button>
            )}
          </div>

          {/* Auto 6-Side Composer Mode Toggle */}
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              data-testid="auto-6-side-mode-btn"
              onClick={() => {
                setAutoBuildSixSides(true);
                setTargetFace('all');
                if (sourcePhotoUrl) {
                  void composeSixSidesFromOnePhoto(
                    sourcePhotoUrl,
                    product.id,
                    profile.archetype,
                    product.name,
                    formatMockupDimensions(activeSize, unit),
                    dimensions,
                    artworkOrientation,
                  );
                }
              }}
              className={`px-2.5 py-2 border text-left transition-colors cursor-pointer ${
                autoBuildSixSides && effectiveTargetFace === 'all'
                  ? 'bg-[#D8006C] text-white border-[#D8006C]'
                  : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
              }`}
            >
              <div className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em]">
                <Sparkles className="w-3 h-3" />
                <span>Auto 6-Side Wrap</span>
              </div>
              <div className="text-[10px] opacity-85 leading-tight mt-0.5">
                1 photo builds Front, Back, Sides, Top &amp; Base
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setAutoBuildSixSides(false);
                if (effectiveTargetFace === 'all') {
                  setTargetFace(validFaceIds[0] ?? 'front');
                }
              }}
              className={`px-2.5 py-2 border text-left transition-colors cursor-pointer ${
                !autoBuildSixSides || effectiveTargetFace !== 'all'
                  ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                  : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
              }`}
            >
              <div className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em]">
                Single Face Edit
              </div>
              <div className="text-[10px] opacity-85 leading-tight mt-0.5">
                Customize Front, Back, Left, Right, Top or Base
              </div>
            </button>
          </div>

          {/* Artwork Orientation Switch (Horizontal / Vertical) */}
          <div data-testid="artwork-orientation-control">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF]">
                Artwork Orientation
              </span>
              <span className="font-mono-tech text-[10px] font-semibold uppercase text-[#D8006C]">
                {artworkOrientation === 'horizontal' ? 'Landscape' : 'Portrait'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                data-testid="artwork-orientation-horizontal"
                aria-pressed={artworkOrientation === 'horizontal'}
                onClick={() => handleOrientationChange('horizontal')}
                className={`inline-flex items-center justify-center gap-2 px-3 py-2 border font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                  artworkOrientation === 'horizontal'
                    ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                    : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
                }`}
              >
                <svg
                  className="w-4 h-3.5 shrink-0"
                  viewBox="0 0 18 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="1"
                    y="2"
                    width="16"
                    height="10"
                    rx="1"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </svg>
                <span>Horizontal</span>
              </button>

              <button
                type="button"
                data-testid="artwork-orientation-vertical"
                aria-pressed={artworkOrientation === 'vertical'}
                onClick={() => handleOrientationChange('vertical')}
                className={`inline-flex items-center justify-center gap-2 px-3 py-2 border font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                  artworkOrientation === 'vertical'
                    ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                    : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
                }`}
              >
                <svg
                  className="w-3.5 h-4 shrink-0"
                  viewBox="0 0 14 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="2"
                    y="1"
                    width="10"
                    height="16"
                    rx="1"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </svg>
                <span>Vertical</span>
              </button>
            </div>
          </div>

          {/* 6-Side Face Pills */}
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] mb-1.5">
              Target Panel ({validFaceIds.length} Faces)
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setTargetFace('all');
                  setAutoBuildSixSides(true);
                }}
                className={`px-2.5 py-1.5 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] cursor-pointer transition-colors ${
                  effectiveTargetFace === 'all'
                    ? 'bg-[#D8006C] text-white border-[#D8006C]'
                    : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
                }`}
              >
                All 6 Sides (Auto)
              </button>
              {profile.editableFaces.map((face) => {
                const active = effectiveTargetFace === face.id;
                const hasPhoto = Boolean(faceArtworks[face.id].imageDataUrl);
                return (
                  <button
                    key={face.id}
                    type="button"
                    data-testid={`face-pill-${face.id}`}
                    onClick={() => {
                      setAutoBuildSixSides(false);
                      setTargetFace(face.id);
                    }}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                        : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
                    }`}
                  >
                    {hasPhoto && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#00A8E8]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{face.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Drag & Drop Photo Upload Zone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDraggingFile(true);
            }}
            onDragLeave={() => setIsDraggingFile(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDraggingFile(false);
              if (e.dataTransfer.files?.length) {
                readFilesAndApply(e.dataTransfer.files);
              }
            }}
            className={`border-2 border-dashed p-4 text-center transition-colors ${
              isDraggingFile
                ? 'border-[#D8006C] bg-[#D8006C]/10'
                : 'border-[#111318]/25 dark:border-[#FAF8F4]/25 bg-[#FAF8F4]/80 dark:bg-[#14171E]'
            }`}
          >
            <input
              ref={fileInputRef}
              id="mockup-3d-photo-upload"
              data-testid="mockup-3d-photo-upload"
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={(e) => {
                if (e.target.files?.length) {
                  readFilesAndApply(e.target.files);
                  e.target.value = '';
                }
              }}
            />
            <Upload className="w-5 h-5 mx-auto text-[#D8006C]" aria-hidden="true" />
            <p className="mt-1.5 text-xs font-semibold text-[#111318] dark:text-[#FAF8F4]">
              {isComposingWrap
                ? 'Adjusting photo to Front, Back, Sides, Top & Bottom…'
                : isCalendarProduct
                  ? 'Upload 1 photo for cover, or drop up to 12 for Jan–Dec'
                  : 'Upload 1 photo — builds all 6 box sides automatically'}
            </p>
            <p className="mt-0.5 font-mono-tech text-[10px] text-[#525866] dark:text-[#9CA3AF]">
              {autoBuildSixSides && effectiveTargetFace === 'all'
                ? 'Auto-matches brand colors, Back specs, Barcode, Sides, Top & Bottom'
                : `Applying directly to: ${
                    profile.editableFaces.find((f) => f.id === effectiveTargetFace)
                      ?.label ?? 'Front'
                  }`}
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#D8006C] hover:bg-[#B8005B] text-white font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
              >
                <ImagePlus className="w-3.5 h-3.5" />
                <span>Choose Photo</span>
              </button>
              {product.image && (
                <button
                  type="button"
                  data-testid="apply-original-photo-btn"
                  onClick={handleApplyOriginalProductPhoto}
                  className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#111318]/25 dark:border-[#FAF8F4]/25 bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C] font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#D8006C]" />
                  <span>Use Original Photo</span>
                </button>
              )}
              {activeConfig.imageDataUrl && effectiveTargetFace !== 'all' && (
                <button
                  type="button"
                  onClick={() =>
                    updateFaces((cfg) => ({ ...cfg, imageDataUrl: null }))
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-2 border border-[#111318]/20 dark:border-[#FAF8F4]/20 text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C] font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear Face</span>
                </button>
              )}
            </div>
          </div>

          {/* 12 Monthly Photos Picker for Table & Wall Calendars */}
          {isCalendarProduct && (
            <div
              data-testid="calendar-12-photos-panel"
              className="pt-3 border-t border-[#111318]/12 dark:border-[#FAF8F4]/12 space-y-2.5"
            >
              <input
                ref={calendarMultiFileInputRef}
                data-testid="calendar-12-photos-multi-input"
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                onChange={(e) => {
                  if (e.target.files?.length) {
                    readCalendarMultiFiles(e.target.files);
                    e.target.value = '';
                  }
                }}
              />
              <input
                ref={calendarMonthFileInputRef}
                data-testid="calendar-month-single-input"
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  if (e.target.files?.length) {
                    readSingleCalendarMonthFile(
                      e.target.files,
                      pendingCalendarMonthRef.current,
                    );
                    e.target.value = '';
                  }
                }}
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[#111318] dark:text-[#FAF8F4]">
                    12 Monthly Photos (Jan – Dec 2026)
                  </div>
                  <div className="font-mono-tech text-[10px] text-[#525866] dark:text-[#9CA3AF]">
                    {customMonthPhotosCount} / 12 months custom · Click any month to add a unique photo
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    data-testid="calendar-upload-all-12-btn"
                    onClick={() => calendarMultiFileInputRef.current?.click()}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#111318] hover:bg-[#D8006C] text-white dark:bg-[#FAF8F4] dark:text-[#111318] dark:hover:bg-[#D8006C] dark:hover:text-white font-mono-tech text-[10px] font-semibold uppercase tracking-[0.06em] transition-colors cursor-pointer"
                  >
                    <Upload className="w-3 h-3" />
                    <span>Upload 1–12</span>
                  </button>
                  {customMonthPhotosCount > 0 && (
                    <button
                      type="button"
                      data-testid="calendar-clear-all-12-btn"
                      onClick={() => setCalendarMonthPhotos(Array(12).fill(null))}
                      className="inline-flex items-center gap-1 px-2 py-1.5 border border-[#111318]/18 dark:border-[#FAF8F4]/20 text-[#525866] dark:text-[#9CA3AF] hover:border-[#D8006C] hover:text-[#D8006C] font-mono-tech text-[10px] font-semibold uppercase cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Reset 12</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {CALENDAR_2026_MONTHS.map((m) => {
                  const monthUrl = calendarMonthPhotos[m.index];
                  const isActiveMonth = m.index === activeCalendarMonthIndex;
                  const monthNum = String(m.index + 1).padStart(2, '0');
                  return (
                    <div
                      key={m.shortName}
                      data-testid={`calendar-month-slot-${m.index}`}
                      className={`border flex flex-col overflow-hidden transition-colors ${
                        isActiveMonth
                          ? 'border-[#D8006C] ring-1 ring-[#D8006C]'
                          : 'border-[#111318]/16 dark:border-[#FAF8F4]/18 hover:border-[#D8006C]'
                      } bg-[#FAF8F4] dark:bg-[#14171E]`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setIsFlippingAllPages(false);
                          setOpenAmount(m.index / 11);
                          if (!monthUrl) {
                            triggerCalendarMonthUpload(m.index);
                          }
                        }}
                        className="relative w-full aspect-[4/3] flex flex-col items-center justify-center overflow-hidden bg-white dark:bg-[#181B22] cursor-pointer"
                        title={
                          monthUrl
                            ? `Jump to ${m.label} on 3D preview`
                            : `Upload photo for ${m.label}`
                        }
                      >
                        {monthUrl ? (
                          <img
                            src={monthUrl}
                            alt={`${m.label} custom calendar photo`}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="inline-flex flex-col items-center gap-0.5 text-[#525866] dark:text-[#9CA3AF]">
                            <ImagePlus className="w-4 h-4 text-[#D8006C]" />
                            <span className="font-mono-tech text-[9px] uppercase">
                              Add
                            </span>
                          </span>
                        )}
                      </button>

                      <div className="px-1.5 py-1 flex items-center justify-between gap-1 border-t border-[#111318]/10 dark:border-[#FAF8F4]/10">
                        <button
                          type="button"
                          data-testid={`calendar-month-pick-${m.index}`}
                          onClick={() => triggerCalendarMonthUpload(m.index)}
                          className="font-mono-tech text-[9px] font-bold uppercase text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C] truncate cursor-pointer text-left"
                          title={`Choose photo for ${m.label}`}
                        >
                          {monthNum}·{m.shortName}
                        </button>
                        {monthUrl ? (
                          <button
                            type="button"
                            data-testid={`calendar-month-clear-${m.index}`}
                            aria-label={`Remove photo for ${m.label}`}
                            onClick={() =>
                              setCalendarMonthPhotos((prev) => {
                                const next = [...prev];
                                next[m.index] = null;
                                return next;
                              })
                            }
                            className="text-[#525866] hover:text-[#D8006C] cursor-pointer p-0.5 shrink-0"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            aria-label={`Upload photo for ${m.label}`}
                            onClick={() => triggerCalendarMonthUpload(m.index)}
                            className="text-[#D8006C] cursor-pointer p-0.5 shrink-0"
                          >
                            <Upload className="w-2.5 h-2.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 6-Side Generated Faces Preview Strip (shown after custom upload or anytime user wants to inspect each panel) */}
          {uploadedPhotos.length > 0 && (
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] mb-1.5">
                Your Uploaded Photos
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {uploadedPhotos.map((item) => {
                  const isActive =
                    sourcePhotoUrl === item.dataUrl ||
                    activeConfig.imageDataUrl === item.dataUrl;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      title={`Apply ${item.name}`}
                      onClick={() => applyPhotoDataUrl(item.dataUrl)}
                      className={`relative aspect-square overflow-hidden border bg-[#F4F2EC] dark:bg-[#14171E] cursor-pointer ${
                        isActive
                          ? 'border-[#D8006C] ring-2 ring-[#D8006C]/35'
                          : 'border-[#111318]/18 dark:border-[#FAF8F4]/20 hover:border-[#D8006C]'
                      }`}
                    >
                      <img
                        src={item.dataUrl}
                        alt={item.name}
                        className="w-full h-full object-contain p-1 contrast-[1.05] saturate-[1.06]"
                      />
                      {isActive && (
                        <span className="absolute top-1 right-1 bg-[#D8006C] text-white p-0.5">
                          <Check className="w-2.5 h-2.5" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Photo Fit, Scale & Offset Controls */}
          {activeConfig.imageDataUrl && (
            <div className="pt-2 border-t border-[#111318]/10 dark:border-[#FAF8F4]/10 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex border border-[#111318]/18 dark:border-[#FAF8F4]/20">
                  {(['cover', 'contain'] as const).map((fitMode) => (
                    <button
                      key={fitMode}
                      type="button"
                      onClick={() =>
                        updateFaces((cfg) => ({ ...cfg, fit: fitMode }))
                      }
                      className={`px-2.5 py-1 font-mono-tech text-[10px] font-semibold uppercase cursor-pointer ${
                        activeConfig.fit === fitMode
                          ? 'bg-[#111318] text-white dark:bg-[#FAF8F4] dark:text-[#111318]'
                          : 'text-[#525866] dark:text-[#9CA3AF]'
                      }`}
                    >
                      {fitMode === 'cover' ? 'Fill' : 'Fit'}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    updateFaces((cfg) => ({
                      ...cfg,
                      rotationDeg: (cfg.rotationDeg + 90) % 360,
                    }))
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#111318]/18 dark:border-[#FAF8F4]/20 font-mono-tech text-[10px] font-semibold uppercase text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] cursor-pointer"
                >
                  <RotateCw className="w-3 h-3" />
                  <span>Rotate 90°</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 text-[10px] font-mono-tech">
                <label className="space-y-1">
                  <span className="block text-[#525866] dark:text-[#9CA3AF]">
                    Zoom ({activeConfig.scale.toFixed(1)}×)
                  </span>
                  <input
                    type="range"
                    min={0.4}
                    max={2.4}
                    step={0.05}
                    value={activeConfig.scale}
                    onChange={(e) => {
                      const val = Number.parseFloat(e.target.value);
                      updateFaces((cfg) => ({ ...cfg, scale: val }));
                    }}
                    className="w-full accent-[#D8006C] cursor-pointer"
                  />
                </label>

                <label className="space-y-1">
                  <span className="block text-[#525866] dark:text-[#9CA3AF]">
                    Pos X
                  </span>
                  <input
                    type="range"
                    min={-0.8}
                    max={0.8}
                    step={0.05}
                    value={activeConfig.offsetX}
                    onChange={(e) => {
                      const val = Number.parseFloat(e.target.value);
                      updateFaces((cfg) => ({ ...cfg, offsetX: val }));
                    }}
                    className="w-full accent-[#D8006C] cursor-pointer"
                  />
                </label>

                <label className="space-y-1">
                  <span className="block text-[#525866] dark:text-[#9CA3AF]">
                    Pos Y
                  </span>
                  <input
                    type="range"
                    min={-0.8}
                    max={0.8}
                    step={0.05}
                    value={activeConfig.offsetY}
                    onChange={(e) => {
                      const val = Number.parseFloat(e.target.value);
                      updateFaces((cfg) => ({ ...cfg, offsetY: val }));
                    }}
                    className="w-full accent-[#D8006C] cursor-pointer"
                  />
                </label>
              </div>
            </div>
          )}
        </div>

        {/* 04. Box Base Color & Lamination Finish */}
        <div className="bg-white dark:bg-[#181B22] border border-[#111318]/14 dark:border-[#FAF8F4]/14 p-4 sm:p-5 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D8006C]">
              04 · Material &amp; Finish
            </span>
            <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-[#525866] dark:text-[#9CA3AF]">
              <Layers className="w-3 h-3" />
              <span>{activeSize.material}</span>
            </span>
          </div>

          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] mb-1.5">
              Base Box Colour
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {BOX_COLOR_SWATCHES.map((swatch) => {
                const isSelected =
                  activeConfig.backgroundColor.toLowerCase() ===
                  swatch.hex.toLowerCase();
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    title={swatch.name}
                    aria-label={`Set box colour to ${swatch.name}`}
                    onClick={() =>
                      updateFaces((cfg) => ({
                        ...cfg,
                        backgroundColor: swatch.hex,
                      }))
                    }
                    className={`w-7 h-7 border cursor-pointer transition-transform ${
                      isSelected
                        ? 'border-[#D8006C] ring-2 ring-[#D8006C]/35 scale-110'
                        : 'border-[#111318]/25 dark:border-[#FAF8F4]/25'
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                );
              })}

              <label
                title="Custom colour"
                className="w-7 h-7 border border-[#111318]/25 dark:border-[#FAF8F4]/25 overflow-hidden cursor-pointer flex items-center justify-center bg-[#FAF8F4]"
              >
                <input
                  type="color"
                  aria-label="Pick custom box colour"
                  value={activeConfig.backgroundColor}
                  onChange={(e) => {
                    const hex = e.target.value;
                    updateFaces((cfg) => ({ ...cfg, backgroundColor: hex }));
                  }}
                  className="w-10 h-10 -m-1 cursor-pointer border-0 p-0"
                />
              </label>
            </div>
          </div>

          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] mb-1.5">
              Print Lamination / Surface
            </div>
            <div className="grid grid-cols-2 gap-2">
              {MATERIAL_FINISHES.map((mat) => {
                const active = finish === mat.id;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setFinish(mat.id)}
                    className={`text-left px-2.5 py-2 border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                        : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
                    }`}
                  >
                    <div className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em]">
                      {mat.label}
                    </div>
                    <div className="text-[10px] opacity-75 truncate">
                      {mat.spec}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onNavigate(
                '/contact',
                formatOrderSummaryFor3D(
                  product.id,
                  activeSize.id,
                  unit,
                  finish,
                  hasAnyCustomPhoto,
                ),
              )
            }
            className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 bg-[#D8006C] hover:bg-[#B8005B] text-white font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
          >
            <span>Order Physical Sample / Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      </div>
    </div>
  );
}
```

### File: `src/components/Mockup3DViewport.tsx`

```tsx
import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ALL_SIX_FACES,
  Archetype3D,
  ArtworkOrientation,
  BoxFaceId,
  FaceArtworkConfig,
  FaceArtworkMap,
  MaterialFinish,
  NormalizedBoxDimensions,
  StudioBackdrop,
  getProductFaceAspects,
  isPrintedShrinkSleeveSize,
} from '../data/mockup3d';
import {
  CALENDAR_2026_MONTHS,
  CALENDAR_TOP_ART_RATIO,
  drawCanvasCalendar2026Month,
} from '../utils/calendar2026';

export type CameraPreset =
  | 'hero'
  | 'front'
  | 'back'
  | 'left'
  | 'right'
  | 'top'
  | 'bottom';

export interface Mockup3DViewportHandle {
  capturePngDataUrl: () => string | null;
  setCameraPreset: (preset: CameraPreset) => void;
  resetCamera: () => void;
  zoomBy: (factor: number) => void;
}

interface Mockup3DViewportProps {
  archetype: Archetype3D;
  dimensions: NormalizedBoxDimensions;
  productName: string;
  sizeLabel: string;
  faceArtworks: FaceArtworkMap;
  finish: MaterialFinish;
  backdrop: StudioBackdrop;
  openAmount: number; // 0 to 1
  autoRotate: boolean;
  cameraPresetSignal?: { preset: CameraPreset; seq: number } | null;
  calendarAccentColor?: string;
  isPrecomposedCalendarFront?: boolean;
  calendarMonthPhotos?: (string | null)[];
  artworkOrientation?: ArtworkOrientation;
  sizeId?: string;
  onWebGLError?: (message: string) => void;
}

function detectSoftwareGl(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl =
      probe.getContext('webgl2') ||
      probe.getContext('webgl') ||
      probe.getContext('experimental-webgl');
    if (!gl || !('getParameter' in gl)) {
      return true;
    }
    const webgl = gl as WebGLRenderingContext;
    const debugExt = webgl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = String(
      debugExt
        ? webgl.getParameter(debugExt.UNMASKED_RENDERER_WEBGL)
        : webgl.getParameter(webgl.RENDERER) || '',
    );
    const isSoft = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
      rendererStr,
    );
    webgl.getExtension('WEBGL_lose_context')?.loseContext();
    return isSoft;
  } catch {
    return true;
  }
}

function getBackdropHex(backdrop: StudioBackdrop): string {
  if (backdrop === 'pure-white') return '#FFFFFF';
  if (backdrop === 'charcoal') return '#151820';
  return '#EFECE4';
}

function createRadialShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.08,
      size / 2,
      size / 2,
      size * 0.5,
    );
    grad.addColorStop(0, 'rgba(17, 19, 24, 0.34)');
    grad.addColorStop(0.55, 'rgba(17, 19, 24, 0.14)');
    grad.addColorStop(1, 'rgba(17, 19, 24, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createShrinkFilmSideTextures(tintHex: string): {
  colorTex: THREE.CanvasTexture;
  bumpTex: THREE.CanvasTexture;
} {
  const size = 1024;
  const cColor = document.createElement('canvas');
  cColor.width = size;
  cColor.height = size;
  const ctx = cColor.getContext('2d');

  const cBump = document.createElement('canvas');
  cBump.width = size;
  cBump.height = size;
  const bctx = cBump.getContext('2d');

  const baseTint = new THREE.Color('#F8FAFD');
  if (tintHex && /^#[0-9a-fA-F]{6}$/.test(tintHex)) {
    const userCol = new THREE.Color(tintHex);
    baseTint.lerp(userCol, 0.12);
  }
  const hiCol = baseTint.clone().lerp(new THREE.Color('#FFFFFF'), 0.80);
  const shCol = baseTint.clone().lerp(new THREE.Color('#DCE3EC'), 0.45);

  if (ctx) {
    // Soft vertical specular & ambient cylindrical film shading
    const hGrad = ctx.createLinearGradient(0, 0, size, 0);
    hGrad.addColorStop(0, `#${shCol.getHexString()}`);
    hGrad.addColorStop(0.18, `#${baseTint.getHexString()}`);
    hGrad.addColorStop(0.36, `#${hiCol.getHexString()}`);
    hGrad.addColorStop(0.55, `#${baseTint.getHexString()}`);
    hGrad.addColorStop(0.76, `#${hiCol.getHexString()}`);
    hGrad.addColorStop(1, `#${shCol.getHexString()}`);
    ctx.fillStyle = hGrad;
    ctx.fillRect(0, 0, size, size);

    // Subtle horizontal wound film ply sheen striations
    for (let y = 0; y < size; y += 3) {
      const wave = Math.sin(y * 0.045) * 0.5 + 0.5;
      ctx.fillStyle =
        y % 6 === 0
          ? `rgba(255, 255, 255, ${(0.10 + wave * 0.14).toFixed(3)})`
          : `rgba(182, 194, 208, ${(0.03 + (1 - wave) * 0.045).toFixed(3)})`;
      ctx.fillRect(0, y, size, 1.5);
    }

    // Crisp glossy vertical studio softbox sheen ribbons
    for (const [rx, rw, alpha] of [
      [0.29, 0.085, 0.30],
      [0.44, 0.035, 0.22],
      [0.74, 0.075, 0.28],
    ]) {
      const g = ctx.createLinearGradient(size * (rx - rw), 0, size * (rx + rw), 0);
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(0.5, `rgba(255,255,255,${alpha})`);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(size * (rx - rw), 0, size * rw * 2, size);
    }
  }

  if (bctx) {
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, size, size);
    // Subtle tension ripple waves characteristic of wound LDPE film rolls
    for (let y = 0; y < size; y += 2) {
      const v = Math.round(
        128 + Math.sin(y * 0.032) * 16 + Math.sin(y * 0.115) * 10 + Math.cos(y * 0.27) * 6,
      );
      bctx.fillStyle = `rgb(${v},${v},${v})`;
      bctx.fillRect(0, y, size, 2);
    }
    bctx.strokeStyle = 'rgba(210, 210, 210, 0.22)';
    bctx.lineWidth = 5;
    for (let i = -2; i < 8; i++) {
      bctx.beginPath();
      bctx.moveTo(0, i * 140);
      bctx.bezierCurveTo(size * 0.35, i * 140 + 28, size * 0.65, i * 140 - 24, size, i * 140 + 18);
      bctx.stroke();
    }
  }

  const colorTex = new THREE.CanvasTexture(cColor);
  colorTex.colorSpace = THREE.SRGBColorSpace;
  colorTex.wrapS = THREE.RepeatWrapping;
  colorTex.wrapT = THREE.ClampToEdgeWrapping;

  const bumpTex = new THREE.CanvasTexture(cBump);
  bumpTex.wrapS = THREE.RepeatWrapping;
  bumpTex.wrapT = THREE.ClampToEdgeWrapping;

  return { colorTex, bumpTex };
}

function createShrinkFilmEndCapTexture(coreOuterRatio: number, tintHex: string): THREE.CanvasTexture {
  const size = 1024;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;
  const outerR = size * 0.495;
  const innerR = outerR * coreOuterRatio;

  const baseCol = new THREE.Color('#EBF0F5');
  if (tintHex && /^#[0-9a-fA-F]{6}$/.test(tintHex)) {
    baseCol.lerp(new THREE.Color(tintHex), 0.10);
  }

  if (ctx) {
    const rad = ctx.createRadialGradient(cx, cy, innerR, cx, cy, outerR);
    rad.addColorStop(0, '#D4DCE6');
    rad.addColorStop(0.18, `#${baseCol.getHexString()}`);
    rad.addColorStop(0.58, '#F6F8FB');
    rad.addColorStop(0.92, '#E2E8F0');
    rad.addColorStop(1, '#C5CFD9');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, size, size);

    // Anisotropic coil sheen wedges across wound film layers
    for (const [ang, spread, col] of [
      [Math.PI * 0.25, 0.55, 'rgba(255,255,255,0.28)'],
      [Math.PI * 1.25, 0.55, 'rgba(255,255,255,0.28)'],
      [Math.PI * 0.75, 0.48, 'rgba(155,168,184,0.16)'],
      [Math.PI * 1.75, 0.48, 'rgba(155,168,184,0.16)'],
    ] as [number, number, string][]) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, outerR, ang - spread, ang + spread);
      ctx.closePath();
      ctx.fillStyle = col;
      ctx.fill();
      ctx.restore();
    }

    // 145 fine concentric wound polymer film ply lines
    const ringCount = 145;
    for (let i = 0; i <= ringCount; i++) {
      const f = i / ringCount;
      const r = THREE.MathUtils.lerp(innerR + 2, outerR - 1, f);
      const isMajor = i % 19 === 0;
      const isLight = i % 3 === 0;
      ctx.strokeStyle = isMajor
        ? 'rgba(120, 134, 152, 0.34)'
        : isLight
          ? 'rgba(255, 255, 255, 0.38)'
          : 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = isMajor ? 2.2 : 1.1;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createKraftCoreTextures(): {
  outerTex: THREE.CanvasTexture;
  innerTex: THREE.CanvasTexture;
  rimTex: THREE.CanvasTexture;
} {
  const mkWall = (darkInner: boolean) => {
    const s = 512;
    const c = document.createElement('canvas');
    c.width = s;
    c.height = s;
    const ctx = c.getContext('2d');
    if (ctx) {
      if (darkInner) {
        const g = ctx.createLinearGradient(0, 0, 0, s);
        g.addColorStop(0, '#6B4828');
        g.addColorStop(0.5, '#34200E');
        g.addColorStop(1, '#6B4828');
        ctx.fillStyle = g;
      } else {
        ctx.fillStyle = '#8E6239';
      }
      ctx.fillRect(0, 0, s, s);

      // Fibrous kraft paper grain
      for (let i = 0; i < 650; i++) {
        const x = (i * 73) % s;
        const y = (i * 139) % s;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(54,32,14,0.22)' : 'rgba(182,136,88,0.16)';
        ctx.fillRect(x, y, 10 + (i % 14), 1.5);
      }

      // Helical spiral-wound core ply seams
      ctx.strokeStyle = darkInner ? 'rgba(24, 14, 6, 0.55)' : 'rgba(84, 52, 24, 0.48)';
      ctx.lineWidth = 3;
      for (let k = -2; k < 6; k++) {
        ctx.beginPath();
        ctx.moveTo(0, k * 115);
        ctx.lineTo(s, k * 115 + 180);
        ctx.stroke();
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    return tex;
  };

  const rc = document.createElement('canvas');
  rc.width = 512;
  rc.height = 512;
  const rctx = rc.getContext('2d');
  if (rctx) {
    rctx.fillStyle = '#976B41';
    rctx.fillRect(0, 0, 512, 512);
    for (let r = 130; r <= 252; r += 8) {
      rctx.strokeStyle = r % 24 === 0 ? 'rgba(72,44,19,0.45)' : 'rgba(185,140,92,0.32)';
      rctx.lineWidth = 2;
      rctx.beginPath();
      rctx.arc(256, 256, r, 0, Math.PI * 2);
      rctx.stroke();
    }
  }
  const rimTex = new THREE.CanvasTexture(rc);
  rimTex.colorSpace = THREE.SRGBColorSpace;

  return {
    outerTex: mkWall(false),
    innerTex: mkWall(true),
    rimTex,
  };
}

function drawFaceCanvas(
  canvas: HTMLCanvasElement,
  faceId: BoxFaceId,
  config: FaceArtworkConfig,
  finish: MaterialFinish,
  loadedImage: HTMLImageElement | null,
  productName: string,
  sizeLabel: string,
  faceAspect = 1,
  isTrianglePennant = false,
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  const clampedAspect = Math.max(0.08, Math.min(10.0, faceAspect || 1));

  // High-quality image resampling for crisp typography and photos
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // Base fill
  ctx.fillStyle = config.backgroundColor || '#FAF6EE';
  ctx.fillRect(0, 0, w, h);

  // Subtle substrate finish texture
  if (finish === 'kraft') {
    ctx.fillStyle = 'rgba(138, 96, 52, 0.08)';
    for (let i = 0; i < w; i += 8) {
      ctx.fillRect(i, 0, 1, h);
    }
    ctx.fillStyle = 'rgba(92, 60, 28, 0.07)';
    for (let y = 0; y < h; y += 16) {
      for (let x = (y % 32) / 2; x < w; x += 28) {
        ctx.fillRect(x, y, 3, 1.5);
      }
    }
  } else if (finish === 'metpet') {
    const sheen = ctx.createLinearGradient(0, 0, w, h);
    sheen.addColorStop(0, 'rgba(255, 255, 255, 0.10)');
    sheen.addColorStop(0.45, 'rgba(180, 192, 210, 0.03)');
    sheen.addColorStop(0.75, 'rgba(255, 255, 255, 0.12)');
    sheen.addColorStop(1, 'rgba(120, 130, 150, 0.05)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);
  }

  if (loadedImage && loadedImage.naturalWidth > 0 && loadedImage.naturalHeight > 0) {
    ctx.save();
    ctx.translate(
      w / 2 + config.offsetX * (w * 0.45),
      h / 2 + config.offsetY * (h * 0.45),
    );
    ctx.rotate((config.rotationDeg * Math.PI) / 180);

    const rotMod = ((Math.round(config.rotationDeg) % 360) + 360) % 360;
    const isQuarterTurn = rotMod === 90 || rotMod === 270;
    const rawImgAspect = loadedImage.naturalWidth / loadedImage.naturalHeight;
    const visualAspect = isQuarterTurn ? 1 / rawImgAspect : rawImgAspect;
    // Compensate for the 3D panel's physical W/H ratio so photos never stretch
    const effectiveAspect = visualAspect / clampedAspect;
    let screenNormW = 1;
    let screenNormH = 1;

    if (config.fit === 'cover') {
      if (effectiveAspect > 1) {
        screenNormH = 1;
        screenNormW = effectiveAspect;
      } else {
        screenNormW = 1;
        screenNormH = 1 / effectiveAspect;
      }
    } else {
      if (effectiveAspect > 1) {
        screenNormW = 1;
        screenNormH = 1 / effectiveAspect;
      } else {
        screenNormH = 1;
        screenNormW = effectiveAspect;
      }
    }

    screenNormW *= config.scale;
    screenNormH *= config.scale;

    const drawW = isQuarterTurn ? screenNormH * h : screenNormW * w;
    const drawH = isQuarterTurn ? screenNormW * w : screenNormH * h;

    ctx.drawImage(loadedImage, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();
  } else {
    // Clean structural mockup guide on empty faces so packaging looks crisp
    const isDarkBg = isHexDark(config.backgroundColor || '#FAF6EE');
    const ink = isDarkBg ? 'rgba(250, 248, 244, 0.34)' : 'rgba(17, 19, 24, 0.24)';
    const strongInk = isDarkBg
      ? 'rgba(250, 248, 244, 0.84)'
      : 'rgba(17, 19, 24, 0.78)';

    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(2, w * 0.005);
    const pad = w * 0.04;
    if (isTrianglePennant && (faceId === 'front' || faceId === 'back')) {
      ctx.beginPath();
      ctx.moveTo(pad, pad);
      ctx.lineTo(w - pad, pad);
      ctx.lineTo(w / 2, h - pad);
      ctx.closePath();
      ctx.stroke();
    } else {
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
    }

    ctx.save();
    ctx.translate(w / 2, isTrianglePennant ? h * 0.28 : h / 2);
    // Keep crisp un-stretched badge typography regardless of panel aspect
    const textScaleX = clampedAspect < 1 ? 1 : 1 / Math.sqrt(clampedAspect);
    const textScaleY = clampedAspect < 1 ? Math.sqrt(clampedAspect) : 1;
    ctx.scale(textScaleX, textScaleY);

    if (faceId === 'front') {
      ctx.fillStyle = strongInk;
      ctx.textAlign = 'center';
      ctx.font = `700 ${Math.round(w * (isTrianglePennant ? 0.042 : 0.058))}px Inter, Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), 0, -h * 0.05, isTrianglePennant ? w * 0.48 : undefined);

      ctx.fillStyle = '#D8006C';
      ctx.font = `600 ${Math.round(w * (isTrianglePennant ? 0.024 : 0.032))}px monospace`;
      ctx.fillText(sizeLabel.toUpperCase(), 0, h * 0.04, isTrianglePennant ? w * 0.44 : undefined);

      ctx.fillStyle = ink;
      ctx.font = `600 ${Math.round(w * (isTrianglePennant ? 0.021 : 0.026))}px monospace`;
      ctx.fillText('ADD PHOTO TO PREVIEW', 0, h * 0.13, isTrianglePennant ? w * 0.38 : undefined);
    } else {
      ctx.fillStyle = ink;
      ctx.textAlign = 'center';
      ctx.font = `600 ${Math.round(w * (isTrianglePennant ? 0.024 : 0.03))}px monospace`;
      ctx.fillText(faceId.toUpperCase(), 0, h * 0.01);
    }
    ctx.restore();
  }
}

function isHexDark(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = Number.parseInt(clean.slice(0, 2), 16);
  const g = Number.parseInt(clean.slice(2, 4), 16);
  const b = Number.parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.45;
}

function createMaterialForFace(
  texture: THREE.Texture,
  finish: MaterialFinish,
  doubleSide = false,
): THREE.Material {
  const side = doubleSide ? THREE.DoubleSide : THREE.FrontSide;
  if (finish === 'gloss') {
    return new THREE.MeshPhysicalMaterial({
      map: texture,
      roughness: 0.30,
      metalness: 0.02,
      clearcoat: 0.42,
      clearcoatRoughness: 0.18,
      envMapIntensity: 0.34,
      side,
    });
  }
  if (finish === 'kraft') {
    return new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.9,
      metalness: 0.0,
      envMapIntensity: 0.16,
      side,
    });
  }
  if (finish === 'metpet') {
    return new THREE.MeshPhysicalMaterial({
      map: texture,
      roughness: 0.26,
      metalness: 0.62,
      clearcoat: 0.5,
      clearcoatRoughness: 0.16,
      envMapIntensity: 1.15,
      side,
    });
  }
  return new THREE.MeshPhysicalMaterial({
    map: texture,
    roughness: 0.78,
    metalness: 0.0,
    clearcoat: 0.0,
    envMapIntensity: 0.22,
    side,
  });
}

interface AnimatedModelRefs {
  root: THREE.Group;
  applyOpenAmount: (open: number) => void;
}

function enableShadowsRecursive(obj: THREE.Object3D, cast = true, receive = true) {
  obj.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = cast;
      child.receiveShadow = receive;
    }
  });
}

function createBoardCoreMaterial(baseColor: string, finish: MaterialFinish): THREE.MeshStandardMaterial {
  if (finish === 'kraft') {
    return new THREE.MeshStandardMaterial({
      color: '#AE8052',
      roughness: 0.9,
      metalness: 0,
    });
  }
  const color = new THREE.Color(baseColor || '#FAF6EE');
  color.multiplyScalar(0.92);
  return new THREE.MeshStandardMaterial({
    color,
    roughness: finish === 'gloss' ? 0.3 : 0.72,
    metalness: finish === 'metpet' ? 0.45 : 0.02,
  });
}

function createTexturedQuad(
  w: number,
  h: number,
  mat: THREE.Material,
): THREE.Mesh {
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
}

type Vec3Tuple = [number, number, number];

function setQuadCorners(
  geom: THREE.BufferGeometry,
  bl: Vec3Tuple,
  br: Vec3Tuple,
  tl: Vec3Tuple,
  tr: Vec3Tuple,
) {
  const posAttr = geom.getAttribute('position') as THREE.BufferAttribute;
  posAttr.setXYZ(0, bl[0], bl[1], bl[2]);
  posAttr.setXYZ(1, br[0], br[1], br[2]);
  posAttr.setXYZ(2, tl[0], tl[1], tl[2]);
  posAttr.setXYZ(3, tr[0], tr[1], tr[2]);
  posAttr.needsUpdate = true;
  geom.computeVertexNormals();
  geom.computeBoundingSphere();
}

function createQuadFromCorners(
  bl: Vec3Tuple,
  br: Vec3Tuple,
  tl: Vec3Tuple,
  tr: Vec3Tuple,
  mat: THREE.Material,
  u0 = 0,
  u1 = 1,
  flipDiag = false,
): THREE.Mesh {
  const geom = new THREE.BufferGeometry();
  const positions = new Float32Array([
    bl[0], bl[1], bl[2],
    br[0], br[1], br[2],
    tl[0], tl[1], tl[2],
    tr[0], tr[1], tr[2],
  ]);
  const uvs = new Float32Array([
    u0, 0,
    u1, 0,
    u0, 1,
    u1, 1,
  ]);
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.setIndex(flipDiag ? [0, 1, 2, 1, 3, 2] : [0, 1, 3, 0, 3, 2]);
  geom.computeVertexNormals();
  return new THREE.Mesh(geom, mat);
}

const DESK_WIRO_U = Array.from({ length: 11 }, (_, i) => -0.43 + (i / 10) * 0.86);
const WALL_WIRO_U = [
  -0.445, -0.39, -0.335, -0.28, -0.225, -0.17, -0.115,
  0.115, 0.17, 0.225, 0.28, 0.335, 0.39, 0.445,
];

function drawCalendarWiroPunchOverlay(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  isWallCalendar: boolean,
) {
  ctx.save();
  if (isWallCalendar) {
    // Authentic compact half-moon center thumb-cut recess beneath the fine wire hanger hook
    const notchR = Math.max(9, Math.round(w * 0.024));
    ctx.beginPath();
    ctx.arc(w / 2, 0, notchR, 0, Math.PI);
    ctx.closePath();
    ctx.fillStyle = '#181C24';
    ctx.fill();
    ctx.lineWidth = Math.max(1.2, Math.round(w * 0.0018));
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
    ctx.stroke();
  }

  const stations = isWallCalendar ? WALL_WIRO_U : DESK_WIRO_U;
  const widthFactor = isWallCalendar ? 0.992 : 0.96;
  const holeY = Math.max(8, Math.round(h * (isWallCalendar ? 0.017 : 0.023)));
  const holeR = Math.max(2.2, Math.round(w * (isWallCalendar ? 0.0045 : 0.0072)));
  const pairOffset = Math.max(3.8, Math.round(w * (isWallCalendar ? 0.0072 : 0.0115)));

  for (const u of stations) {
    const cx = w * (0.5 + u / widthFactor);
    for (const dx of [-pairOffset, pairOffset]) {
      // Subtle paper punch bevel
      ctx.beginPath();
      ctx.arc(cx + dx, holeY + 0.5, holeR + 0.9, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
      ctx.fill();

      // Deep punched perforation aperture
      ctx.beginPath();
      ctx.arc(cx + dx, holeY, holeR, 0, Math.PI * 2);
      ctx.fillStyle = '#13161D';
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawReverseCalendarNotesCanvas(
  canvas: HTMLCanvasElement,
  accentHex: string,
  finish: MaterialFinish,
  isWallCalendar = false,
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.fillStyle = finish === 'kraft' ? '#DEC19C' : '#FAF8F4';
  ctx.fillRect(0, 0, w, h);

  const headH = Math.round(h * 0.12);
  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 0, w, headH);
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `800 ${Math.max(12, Math.round(headH * 0.44))}px monospace`;
  ctx.fillText('2026 MONTHLY NOTES & PLANNER', w / 2, headH * 0.60);

  const padX = Math.round(w * 0.08);
  const startY = headH + Math.round(h * 0.08);
  const endY = h - Math.round(h * 0.08);
  const lines = 11;
  const step = (endY - startY) / lines;
  ctx.strokeStyle = 'rgba(17, 19, 24, 0.16)';
  ctx.lineWidth = Math.max(1, Math.round(w * 0.002));
  for (let i = 0; i <= lines; i++) {
    const ly = startY + i * step;
    ctx.beginPath();
    ctx.moveTo(padX, ly);
    ctx.lineTo(w - padX, ly);
    ctx.stroke();
  }

  drawCalendarWiroPunchOverlay(ctx, w, h, isWallCalendar);
}

function renderCalendarMonthToCanvas(
  targetCanvas: HTMLCanvasElement,
  frontCanvas: HTMLCanvasElement,
  monthIndex: number,
  accentHex: string,
  finish: MaterialFinish,
  rawFrontImage: HTMLImageElement | null,
  isPrecomposedFront: boolean,
  productName: string,
  isWallCalendar = false,
  calAspect = 1,
  artworkOrientation?: ArtworkOrientation,
) {
  const ctx = targetCanvas.getContext('2d');
  if (!ctx) return;
  const w = targetCanvas.width;
  const h = targetCanvas.height;
  const topH = Math.round(h * CALENDAR_TOP_ART_RATIO);

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.fillStyle = finish === 'kraft' ? '#D6B892' : '#FFFFFF';
  ctx.fillRect(0, 0, w, h);

  if (!isPrecomposedFront && rawFrontImage && rawFrontImage.naturalWidth > 0) {
    const slotPhysicalAspect = Math.max(0.25, calAspect) / CALENDAR_TOP_ART_RATIO;
    const imgAspect = rawFrontImage.naturalWidth / rawFrontImage.naturalHeight;

    ctx.fillStyle = finish === 'kraft' ? '#E4CCAB' : '#FAF8F4';
    ctx.fillRect(0, 0, w, topH);
    const topStrip = Math.max(8, Math.round(topH * 0.095));
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, w, topStrip);

    const padY = Math.max(8, Math.round(topH * 0.055));
    const availTop = topStrip + padY;
    const availH = Math.max(24, topH - availTop - padY);
    const isVerticalLayout = artworkOrientation === 'vertical';
    const padXNorm = isVerticalLayout ? 0.1 : 0.03;
    const availWNorm = 1 - padXNorm * 2;
    const availHNorm = availH / topH;
    const availPhysAspect = (availWNorm / availHNorm) * slotPhysicalAspect;
    const rel = imgAspect / availPhysAspect;

    // Fit full uploaded photo inside available artwork box without cropping any side
    const fitWNorm = rel > 1 ? availWNorm : availWNorm * rel;
    const fitHNorm = rel > 1 ? availHNorm / rel : availHNorm;
    const drawW = Math.max(12, Math.round(fitWNorm * w));
    const drawH = Math.max(12, Math.round(fitHNorm * topH));
    const drawX = Math.round((w - drawW) / 2);
    const drawY = Math.round(availTop + (availH - drawH) / 2);

    if (isVerticalLayout) {
      const matPadY = Math.max(5, Math.round(topH * 0.022));
      const matPadX = Math.max(
        3,
        Math.round((matPadY / Math.max(0.25, slotPhysicalAspect)) * (w / topH)),
      );
      const frameX = Math.max(2, drawX - matPadX);
      const frameY = Math.max(topStrip + 2, drawY - matPadY);
      const frameW = Math.min(w - frameX - 2, drawW + matPadX * 2);
      const frameH = Math.min(topH - frameY - 2, drawH + matPadY * 2);

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(frameX, frameY, frameW, frameH);
      ctx.drawImage(rawFrontImage, drawX, drawY, drawW, drawH);
      ctx.strokeStyle = accentHex;
      ctx.lineWidth = Math.max(2, Math.round(w * 0.0028));
      ctx.strokeRect(frameX, frameY, frameW, frameH);
    } else {
      ctx.drawImage(rawFrontImage, drawX, drawY, drawW, drawH);
    }
  } else {
    // Sample/auto-wrapped front already reserves [0..48%] cleanly for hero artwork
    const srcTopH = Math.round(frontCanvas.height * CALENDAR_TOP_ART_RATIO);
    ctx.drawImage(
      frontCanvas,
      0,
      0,
      frontCanvas.width,
      srcTopH,
      0,
      0,
      w,
      topH,
    );
  }

  drawCanvasCalendar2026Month(ctx, 0, topH, w, h - topH, monthIndex, accentHex, {
    sheetBg: finish === 'kraft' ? '#EFE0C9' : '#FFFFFF',
    footerTag: productName.toUpperCase(),
  });

  drawCalendarWiroPunchOverlay(ctx, w, h, isWallCalendar);
}

interface CalendarDeckAssets {
  canvases: HTMLCanvasElement[];
  textures: THREE.CanvasTexture[];
  materials: THREE.Material[];
  reverseCanvas: HTMLCanvasElement;
  reverseTexture: THREE.CanvasTexture;
  reverseMaterial: THREE.Material;
}

function buildPackagingModel(
  archetype: Archetype3D,
  dim: NormalizedBoxDimensions,
  faceMaterials: Record<BoxFaceId, THREE.Material>,
  baseColor: string,
  finish: MaterialFinish,
  calendarDeck?: CalendarDeckAssets | null,
  sizeId?: string,
): AnimatedModelRefs {
  const root = new THREE.Group();
  const coreMat = createBoardCoreMaterial(baseColor, finish);
  const darkEdgeMat = new THREE.MeshStandardMaterial({
    color: '#252932',
    roughness: 0.75,
    metalness: 0.06,
  });
  const innerCreamMat = new THREE.MeshStandardMaterial({
    color: finish === 'kraft' ? '#BA8B5B' : '#EAE4D8',
    roughness: 0.85,
    side: THREE.DoubleSide,
  });
  const metallicMat = new THREE.MeshStandardMaterial({
    color: '#D5D8DE',
    roughness: 0.24,
    metalness: 0.88,
  });
  const wiroMat = new THREE.MeshPhysicalMaterial({
    color: '#B2BAC8',
    roughness: 0.16,
    metalness: 0.90,
    clearcoat: 0.65,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.5,
  });
  const punchMat = new THREE.MeshStandardMaterial({
    color: '#14171E',
    roughness: 0.88,
    metalness: 0.05,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: '#D4AF37',
    roughness: 0.26,
    metalness: 0.86,
  });

  const buildWiroCoilSection = (
    stationUs: number[],
    spanW: number,
    centerY: number,
    centerZ: number,
    ringR: number,
    wireTube: number,
  ) => {
    const group = new THREE.Group();
    const pairGap = wireTube * 1.48;
    const loopGeo = new THREE.TorusGeometry(ringR, wireTube, 14, 32);
    const collarGeo = new THREE.CylinderGeometry(
      wireTube * 1.15,
      wireTube * 1.15,
      pairGap * 1.9,
      10,
    );

    for (let i = 0; i < stationUs.length; i++) {
      const rx = stationUs[i] * spanW;
      for (const dx of [-pairGap, pairGap]) {
        const ring = new THREE.Mesh(loopGeo, wiroMat);
        ring.rotation.y = Math.PI / 2;
        ring.position.set(rx + dx, centerY, centerZ);
        group.add(ring);
      }
      // Subtle rear-spine bridge joining each twin pair inside the binding channel
      const pairCap = new THREE.Mesh(collarGeo, wiroMat);
      pairCap.rotation.z = Math.PI / 2;
      pairCap.position.set(rx, centerY + ringR * 0.16, centerZ - ringR * 0.86);
      group.add(pairCap);

      if (i < stationUs.length - 1) {
        const nextRx = stationUs[i + 1] * spanW;
        const startX = rx + pairGap;
        const endX = nextRx - pairGap;
        const bridgeLen = Math.max(0.005, endX - startX);
        const bridge = new THREE.Mesh(
          new THREE.CylinderGeometry(
            wireTube * 0.86,
            wireTube * 0.86,
            bridgeLen,
            10,
          ),
          wiroMat,
        );
        bridge.rotation.z = Math.PI / 2;
        bridge.position.set(
          (startX + endX) / 2,
          centerY + ringR * 0.14,
          centerZ - ringR * 0.86,
        );
        group.add(bridge);
      }
    }
    return group;
  };

  const W = dim.width;
  const H = dim.height;
  const D = dim.depth;

  let applyOpenAmount: (open: number) => void = () => {};

  if (archetype === 'monocarton') {
    const wall = Math.min(W, D) * 0.035;
    // Inner structural carton walls (front, back, left, right, bottom)
    const bottomPlate = new THREE.Mesh(new THREE.BoxGeometry(W, wall, D), coreMat);
    bottomPlate.position.y = wall / 2;
    root.add(bottomPlate);

    const fWall = new THREE.Mesh(new THREE.BoxGeometry(W, H, wall), innerCreamMat);
    fWall.position.set(0, H / 2, D / 2 - wall / 2);
    const bWall = new THREE.Mesh(new THREE.BoxGeometry(W, H, wall), innerCreamMat);
    bWall.position.set(0, H / 2, -D / 2 + wall / 2);
    const lWall = new THREE.Mesh(
      new THREE.BoxGeometry(wall, H, Math.max(0.01, D - wall * 2)),
      innerCreamMat,
    );
    lWall.position.set(-W / 2 + wall / 2, H / 2, 0);
    const rWall = new THREE.Mesh(
      new THREE.BoxGeometry(wall, H, Math.max(0.01, D - wall * 2)),
      innerCreamMat,
    );
    rWall.position.set(W / 2 - wall / 2, H / 2, 0);
    root.add(fWall, bWall, lWall, rWall);

    // Outer printed faces meeting flush edge-to-edge across all 12 seams
    const eps = 0.0015;
    const frontQuad = createTexturedQuad(W + eps * 2, H + eps, faceMaterials.front);
    frontQuad.position.set(0, H / 2, D / 2 + eps);

    const backQuad = createTexturedQuad(W + eps * 2, H + eps, faceMaterials.back);
    backQuad.rotation.y = Math.PI;
    backQuad.position.set(0, H / 2, -D / 2 - eps);

    const leftQuad = createTexturedQuad(D + eps * 2, H + eps, faceMaterials.left);
    leftQuad.rotation.y = -Math.PI / 2;
    leftQuad.position.set(-W / 2 - eps, H / 2, 0);

    const rightQuad = createTexturedQuad(D + eps * 2, H + eps, faceMaterials.right);
    rightQuad.rotation.y = Math.PI / 2;
    rightQuad.position.set(W / 2 + eps, H / 2, 0);

    const bottomQuad = createTexturedQuad(W + eps * 2, D + eps * 2, faceMaterials.bottom);
    bottomQuad.rotation.x = Math.PI / 2;
    bottomQuad.position.set(0, -eps, 0);

    root.add(frontQuad, backQuad, leftQuad, rightQuad, bottomQuad);

    // Inner dust flaps (left + right at y = H)
    const dustSize = Math.min(D * 0.48, W * 0.42);
    const dustLeftPivot = new THREE.Group();
    dustLeftPivot.position.set(-W / 2 + wall * 0.5, H - wall * 0.35, 0);
    const dustLeftMesh = new THREE.Mesh(
      new THREE.BoxGeometry(dustSize, wall * 0.65, D * 0.88),
      innerCreamMat,
    );
    dustLeftMesh.position.set(dustSize / 2, 0, 0);
    dustLeftPivot.add(dustLeftMesh);

    const dustRightPivot = new THREE.Group();
    dustRightPivot.position.set(W / 2 - wall * 0.5, H - wall * 0.35, 0);
    const dustRightMesh = new THREE.Mesh(
      new THREE.BoxGeometry(dustSize, wall * 0.65, D * 0.88),
      innerCreamMat,
    );
    dustRightMesh.position.set(-dustSize / 2, 0, 0);
    dustRightPivot.add(dustRightMesh);
    root.add(dustLeftPivot, dustRightPivot);

    // Hinged top tuck lid recessed cleanly so top printed quad sits flush at y = H + eps
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, H, -D / 2);

    const lidPanel = new THREE.Mesh(new THREE.BoxGeometry(W * 0.99, wall * 0.6, D * 0.99), coreMat);
    lidPanel.position.set(0, -wall * 0.3, D / 2);
    lidPivot.add(lidPanel);

    const topPrintQuad = createTexturedQuad(W + eps * 2, D + eps * 2, faceMaterials.top);
    topPrintQuad.rotation.x = -Math.PI / 2;
    topPrintQuad.position.set(0, eps, D / 2);
    lidPivot.add(topPrintQuad);

    const tuckTabH = Math.min(D * 0.28, H * 0.14);
    const tuckTab = new THREE.Mesh(
      new THREE.BoxGeometry(W * 0.92, tuckTabH, wall * 0.6),
      innerCreamMat,
    );
    tuckTab.position.set(0, -tuckTabH / 2 - wall * 0.3, D - wall * 0.45);
    lidPivot.add(tuckTab);

    root.add(lidPivot);

    applyOpenAmount = (open) => {
      const clamped = THREE.MathUtils.clamp(open, 0, 1);
      lidPivot.rotation.x = -clamped * 1.82;
      dustLeftPivot.rotation.z = clamped * 1.12;
      dustRightPivot.rotation.z = -clamped * 1.12;
    };
  } else if (archetype === 'rigid-box') {
    const kappa = Math.min(W, D) * 0.045;
    const baseH = H * 0.88;
    const neckH = H * 0.96;

    // Thick rigid base floor + 4 walls + inner shoulder collar
    const baseFloor = new THREE.Mesh(new THREE.BoxGeometry(W, kappa, D), coreMat);
    baseFloor.position.y = kappa / 2;
    root.add(baseFloor);

    const innerCavityMat = new THREE.MeshStandardMaterial({
      color: '#20242D',
      roughness: 0.9,
      side: THREE.DoubleSide,
    });
    const innerTray = new THREE.Mesh(
      new THREE.BoxGeometry(W - kappa * 2.2, baseH * 0.32, D - kappa * 2.2),
      innerCavityMat,
    );
    innerTray.position.y = kappa + baseH * 0.16;
    root.add(innerTray);

    // Shoulder / neck collar visible when lid lifts
    const neckFrame = new THREE.Group();
    const nFront = new THREE.Mesh(
      new THREE.BoxGeometry(W - kappa * 1.4, neckH, kappa * 0.65),
      brassMat,
    );
    nFront.position.set(0, neckH / 2, D / 2 - kappa * 0.9);
    const nBack = nFront.clone();
    nBack.position.z = -D / 2 + kappa * 0.9;
    const nLeft = new THREE.Mesh(
      new THREE.BoxGeometry(kappa * 0.65, neckH, D - kappa * 1.4),
      brassMat,
    );
    nLeft.position.set(-W / 2 + kappa * 0.9, neckH / 2, 0);
    const nRight = nLeft.clone();
    nRight.position.x = W / 2 - kappa * 0.9;
    neckFrame.add(nFront, nBack, nLeft, nRight);
    root.add(neckFrame);

    // Outer base body walls
    const baseCore = new THREE.Mesh(new THREE.BoxGeometry(W, baseH, D), coreMat);
    baseCore.position.y = baseH / 2;
    root.add(baseCore);

    const eps = 0.002;
    const makeBaseWallGeo = (bw: number, bh: number) => {
      const geo = new THREE.PlaneGeometry(bw, bh);
      const uv = geo.attributes.uv;
      const vTop = THREE.MathUtils.clamp(baseH / Math.max(0.1, H), 0.5, 1);
      for (let i = 0; i < uv.count; i++) {
        if (uv.getY(i) > 0.5) uv.setY(i, vTop);
      }
      uv.needsUpdate = true;
      return geo;
    };
    const fQuad = new THREE.Mesh(makeBaseWallGeo(W + eps * 2, baseH + eps), faceMaterials.front);
    fQuad.position.set(0, baseH / 2, D / 2 + eps);
    const bQuad = new THREE.Mesh(makeBaseWallGeo(W + eps * 2, baseH + eps), faceMaterials.back);
    bQuad.rotation.y = Math.PI;
    bQuad.position.set(0, baseH / 2, -D / 2 - eps);
    const lQuad = new THREE.Mesh(makeBaseWallGeo(D + eps * 2, baseH + eps), faceMaterials.left);
    lQuad.rotation.y = -Math.PI / 2;
    lQuad.position.set(-W / 2 - eps, baseH / 2, 0);
    const rQuad = new THREE.Mesh(makeBaseWallGeo(D + eps * 2, baseH + eps), faceMaterials.right);
    rQuad.rotation.y = Math.PI / 2;
    rQuad.position.set(W / 2 + eps, baseH / 2, 0);
    const botQuad = createTexturedQuad(W + eps * 2, D + eps * 2, faceMaterials.bottom);
    botQuad.rotation.x = Math.PI / 2;
    botQuad.position.set(0, -eps * 0.5, 0);
    root.add(fQuad, bQuad, lQuad, rQuad, botQuad);

    // Telescoping Rigid Lid Group wrapped edge-to-edge with top & skirt artwork
    const lidW = W + kappa * 0.45;
    const lidD = D + kappa * 0.45;
    const lidH = Math.max(H * 0.32, 0.12);
    const lidGroup = new THREE.Group();
    const lidClosedY = H;

    const lidCap = new THREE.Mesh(
      new THREE.BoxGeometry(lidW, kappa, lidD),
      coreMat,
    );
    lidCap.position.y = -kappa / 2;
    lidGroup.add(lidCap);

    const lidTopQuad = createTexturedQuad(lidW + eps * 2, lidD + eps * 2, faceMaterials.top);
    lidTopQuad.rotation.x = -Math.PI / 2;
    lidTopQuad.position.y = eps;
    lidGroup.add(lidTopQuad);

    const skirtF = new THREE.Mesh(
      new THREE.BoxGeometry(lidW, lidH, kappa * 0.5),
      coreMat,
    );
    skirtF.position.set(0, -lidH / 2, lidD / 2 - kappa * 0.25);
    const skirtB = skirtF.clone();
    skirtB.position.z = -lidD / 2 + kappa * 0.25;
    const skirtL = new THREE.Mesh(
      new THREE.BoxGeometry(kappa * 0.5, lidH, lidD),
      coreMat,
    );
    skirtL.position.set(-lidW / 2 + kappa * 0.25, -lidH / 2, 0);
    const skirtR = skirtL.clone();
    skirtR.position.x = lidW / 2 - kappa * 0.25;

    // Continuous outer printed skirt panels cropping the upper slice cleanly
    const makeSkirtGeo = (sw: number, sh: number) => {
      const geo = new THREE.PlaneGeometry(sw, sh);
      const uv = geo.attributes.uv;
      const vStart = Math.max(0.55, 1 - lidH / Math.max(0.1, H));
      for (let i = 0; i < uv.count; i++) {
        if (uv.getY(i) < 0.5) uv.setY(i, vStart);
      }
      uv.needsUpdate = true;
      return geo;
    };

    const skirtQuadF = new THREE.Mesh(makeSkirtGeo(lidW + eps * 2, lidH + eps), faceMaterials.front);
    skirtQuadF.position.set(0, -lidH / 2, lidD / 2 + eps);
    const skirtQuadB = new THREE.Mesh(makeSkirtGeo(lidW + eps * 2, lidH + eps), faceMaterials.back);
    skirtQuadB.rotation.y = Math.PI;
    skirtQuadB.position.set(0, -lidH / 2, -lidD / 2 - eps);
    const skirtQuadL = new THREE.Mesh(makeSkirtGeo(lidD + eps * 2, lidH + eps), faceMaterials.left);
    skirtQuadL.rotation.y = -Math.PI / 2;
    skirtQuadL.position.set(-lidW / 2 - eps, -lidH / 2, 0);
    const skirtQuadR = new THREE.Mesh(makeSkirtGeo(lidD + eps * 2, lidH + eps), faceMaterials.right);
    skirtQuadR.rotation.y = Math.PI / 2;
    skirtQuadR.position.set(lidW / 2 + eps, -lidH / 2, 0);

    lidGroup.add(
      skirtF,
      skirtB,
      skirtL,
      skirtR,
      skirtQuadF,
      skirtQuadB,
      skirtQuadL,
      skirtQuadR,
    );

    lidGroup.position.y = lidClosedY;
    root.add(lidGroup);

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      lidGroup.position.y = lidClosedY + t * (H * 0.72 + 0.18);
      lidGroup.rotation.x = -t * 0.16;
      lidGroup.rotation.z = t * 0.06;
    };
  } else if (archetype === 'corrugated-box') {
    const fluteThick = Math.min(W, D) * 0.04;
    const kraftInner = new THREE.MeshStandardMaterial({
      color: '#B58453',
      roughness: 0.92,
      side: THREE.DoubleSide,
    });
    const floor = new THREE.Mesh(new THREE.BoxGeometry(W, fluteThick, D), kraftInner);
    floor.position.y = fluteThick / 2;
    root.add(floor);

    // 4 double-wall corrugated sides
    const wF = new THREE.Mesh(new THREE.BoxGeometry(W, H, fluteThick), kraftInner);
    wF.position.set(0, H / 2, D / 2 - fluteThick / 2);
    const wB = wF.clone();
    wB.position.z = -D / 2 + fluteThick / 2;
    const wL = new THREE.Mesh(
      new THREE.BoxGeometry(fluteThick, H, D - fluteThick * 2),
      kraftInner,
    );
    wL.position.set(-W / 2 + fluteThick / 2, H / 2, 0);
    const wR = wL.clone();
    wR.position.x = W / 2 - fluteThick / 2;
    root.add(wF, wB, wL, wR);

    const eps = 0.002;
    const fQuad = createTexturedQuad(W + eps * 2, H + eps, faceMaterials.front);
    fQuad.position.set(0, H / 2, D / 2 + eps);
    const bQuad = createTexturedQuad(W + eps * 2, H + eps, faceMaterials.back);
    bQuad.rotation.y = Math.PI;
    bQuad.position.set(0, H / 2, -D / 2 - eps);
    const lQuad = createTexturedQuad(D + eps * 2, H + eps, faceMaterials.left);
    lQuad.rotation.y = -Math.PI / 2;
    lQuad.position.set(-W / 2 - eps, H / 2, 0);
    const rQuad = createTexturedQuad(D + eps * 2, H + eps, faceMaterials.right);
    rQuad.rotation.y = Math.PI / 2;
    rQuad.position.set(W / 2 + eps, H / 2, 0);
    const botQuad = createTexturedQuad(W + eps * 2, D + eps * 2, faceMaterials.bottom);
    botQuad.rotation.x = Math.PI / 2;
    botQuad.position.set(0, -eps * 0.5, 0);
    root.add(fQuad, bQuad, lQuad, rQuad, botQuad);

    // Animated RSC flaps (2 minor, 2 major) with flush closed height & split top UVs
    const minorFlapW = Math.min(D * 0.48, W * 0.45);
    const leftFlapPivot = new THREE.Group();
    leftFlapPivot.position.set(-W / 2, H - fluteThick * 0.72, 0);
    const leftFlapMesh = new THREE.Mesh(
      new THREE.BoxGeometry(minorFlapW, fluteThick * 0.65, D * 0.96),
      kraftInner,
    );
    leftFlapMesh.position.set(minorFlapW / 2, 0, 0);
    leftFlapPivot.add(leftFlapMesh);

    const rightFlapPivot = new THREE.Group();
    rightFlapPivot.position.set(W / 2, H - fluteThick * 0.72, 0);
    const rightFlapMesh = new THREE.Mesh(
      new THREE.BoxGeometry(minorFlapW, fluteThick * 0.65, D * 0.96),
      kraftInner,
    );
    rightFlapMesh.position.set(-minorFlapW / 2, 0, 0);
    rightFlapPivot.add(rightFlapMesh);

    const makeHalfTopGeo = (tw: number, td: number, isFrontHalf: boolean) => {
      const geo = new THREE.PlaneGeometry(tw, td);
      const uv = geo.attributes.uv;
      for (let i = 0; i < uv.count; i++) {
        const v = uv.getY(i);
        // Bottom-left / top-right mapping after x-rotation(-PI/2): back is v=1, front is v=0
        uv.setY(i, isFrontHalf ? v * 0.5 : 0.5 + v * 0.5);
      }
      uv.needsUpdate = true;
      return geo;
    };

    const majorFlapD = D / 2;
    const flapPivotY = H - fluteThick * 0.35;
    const frontFlapPivot = new THREE.Group();
    frontFlapPivot.position.set(0, flapPivotY, D / 2);
    const frontFlapMesh = new THREE.Mesh(
      new THREE.BoxGeometry(W, fluteThick * 0.7, majorFlapD),
      coreMat,
    );
    frontFlapMesh.position.set(0, 0, -majorFlapD / 2);
    const topStripF = new THREE.Mesh(
      makeHalfTopGeo(W + eps * 2, majorFlapD + eps, true),
      faceMaterials.top,
    );
    topStripF.rotation.x = -Math.PI / 2;
    topStripF.position.set(0, fluteThick * 0.35 + eps, -majorFlapD / 2);
    frontFlapPivot.add(frontFlapMesh, topStripF);

    const backFlapPivot = new THREE.Group();
    backFlapPivot.position.set(0, flapPivotY, -D / 2);
    const backFlapMesh = new THREE.Mesh(
      new THREE.BoxGeometry(W, fluteThick * 0.7, majorFlapD),
      coreMat,
    );
    backFlapMesh.position.set(0, 0, majorFlapD / 2);
    const topStripB = new THREE.Mesh(
      makeHalfTopGeo(W + eps * 2, majorFlapD + eps, false),
      faceMaterials.top,
    );
    topStripB.rotation.x = -Math.PI / 2;
    topStripB.position.set(0, fluteThick * 0.35 + eps, majorFlapD / 2);
    backFlapPivot.add(backFlapMesh, topStripB);

    root.add(leftFlapPivot, rightFlapPivot, frontFlapPivot, backFlapPivot);

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      frontFlapPivot.rotation.x = t * 2.05;
      backFlapPivot.rotation.x = -t * 2.05;
      leftFlapPivot.rotation.z = t * 1.9;
      rightFlapPivot.rotation.z = -t * 1.9;
    };
  } else if (archetype === 'carry-bag') {
    const bagWall = Math.min(W, D) * 0.014;
    const cuffH = H * 0.085;
    const botW = W;
    const botD = D;
    const baseThick = bagWall * 1.45;
    const closedTopWScale = 0.51;
    const openTopWScale = 0.55;
    const closedTopDScale = 0.50;
    const openTopDScale = 0.62;
    const closedCreaseInset = Math.min(W * 0.045, D * 0.16);
    const openCreaseInset = Math.min(W * 0.015, D * 0.05);

    // Exterior bottom board facing -Y (offset cleanly below botBoardCore at y=0.001 to eliminate Z-fighting) + interior insert
    const botOuter = createQuadFromCorners(
      [-botW / 2, -0.0015, -botD / 2],
      [botW / 2, -0.0015, -botD / 2],
      [-botW / 2, -0.0015, botD / 2],
      [botW / 2, -0.0015, botD / 2],
      faceMaterials.bottom,
    );
    const botBoardCore = new THREE.Mesh(
      new THREE.BoxGeometry(botW - bagWall, baseThick, botD - bagWall),
      coreMat,
    );
    botBoardCore.position.y = baseThick * 0.5 + 0.001;
    const botInnerCard = createQuadFromCorners(
      [-botW / 2 + bagWall, baseThick + 0.002, botD / 2 - bagWall],
      [botW / 2 - bagWall, baseThick + 0.002, botD / 2 - bagWall],
      [-botW / 2 + bagWall, baseThick + 0.002, -botD / 2 + bagWall],
      [botW / 2 - bagWall, baseThick + 0.002, -botD / 2 + bagWall],
      faceMaterials.bottom,
    );
    root.add(botOuter, botBoardCore, botInnerCard);

    const outerWallSlopeScale = 1 - cuffH / H;
    const initTopHalfW = W * closedTopWScale;
    const initTopHalfD = D * closedTopDScale;
    const initCreaseX = initTopHalfW - closedCreaseInset;
    const initCuffHalfW = THREE.MathUtils.lerp(botW / 2, initTopHalfW, outerWallSlopeScale);
    const initCuffHalfD = THREE.MathUtils.lerp(botD / 2, initTopHalfD, outerWallSlopeScale);
    const initCuffCreaseX = THREE.MathUtils.lerp(botW / 2, initCreaseX, outerWallSlopeScale);

    // Standing rectangular Front & Back faces (gently tapered inward at top so the bag stays neatly closed like a normal retail carrier)
    const fOuter = createQuadFromCorners(
      [-botW / 2, 0, botD / 2],
      [botW / 2, 0, botD / 2],
      [-initTopHalfW, H, initTopHalfD],
      [initTopHalfW, H, initTopHalfD],
      faceMaterials.front,
    );
    const bOuter = createQuadFromCorners(
      [botW / 2, 0, -botD / 2],
      [-botW / 2, 0, -botD / 2],
      [initTopHalfW, H, -initTopHalfD],
      [-initTopHalfW, H, -initTopHalfD],
      faceMaterials.back,
    );

    // Welded continuous-UV V-gusset Left/Right walls tapering neatly from bottom depth D to closed top seam
    const lBackOuter = createQuadFromCorners(
      [-botW / 2, 0, -botD / 2],
      [-botW / 2, 0, 0],
      [-initTopHalfW, H, -initTopHalfD],
      [-initCreaseX, H, 0],
      faceMaterials.left,
      0,
      0.5,
      false,
    );
    const lFrontOuter = createQuadFromCorners(
      [-botW / 2, 0, 0],
      [-botW / 2, 0, botD / 2],
      [-initCreaseX, H, 0],
      [-initTopHalfW, H, initTopHalfD],
      faceMaterials.left,
      0.5,
      1,
      true,
    );

    const rFrontOuter = createQuadFromCorners(
      [botW / 2, 0, botD / 2],
      [botW / 2, 0, 0],
      [initTopHalfW, H, initTopHalfD],
      [initCreaseX, H, 0],
      faceMaterials.right,
      0,
      0.5,
      false,
    );
    const rBackOuter = createQuadFromCorners(
      [botW / 2, 0, 0],
      [botW / 2, 0, -botD / 2],
      [initCreaseX, H, 0],
      [initTopHalfW, H, -initTopHalfD],
      faceMaterials.right,
      0.5,
      1,
      true,
    );

    const inX = Math.min(bagWall * 1.4, closedCreaseInset * 0.35);
    const inZ = Math.min(bagWall * 0.48, initTopHalfD * 0.24);

    // Interior walls (cream/kraft paper liner) strictly inset inside outer wall slope
    const fInner = createQuadFromCorners(
      [botW / 2 - inX, 0, botD / 2 - inZ],
      [-botW / 2 + inX, 0, botD / 2 - inZ],
      [initCuffHalfW - inX, H - cuffH, initCuffHalfD - inZ],
      [-initCuffHalfW + inX, H - cuffH, initCuffHalfD - inZ],
      innerCreamMat,
    );
    const bInner = createQuadFromCorners(
      [-botW / 2 + inX, 0, -botD / 2 + inZ],
      [botW / 2 - inX, 0, -botD / 2 + inZ],
      [-initCuffHalfW + inX, H - cuffH, -initCuffHalfD + inZ],
      [initCuffHalfW - inX, H - cuffH, -initCuffHalfD + inZ],
      innerCreamMat,
    );
    const lInnerBack = createQuadFromCorners(
      [-botW / 2 + inX, 0, 0],
      [-botW / 2 + inX, 0, -botD / 2 + inZ],
      [-initCuffCreaseX + inX, H - cuffH, 0],
      [-initCuffHalfW + inX, H - cuffH, -initCuffHalfD + inZ],
      innerCreamMat,
      0,
      1,
      true,
    );
    const lInnerFront = createQuadFromCorners(
      [-botW / 2 + inX, 0, botD / 2 - inZ],
      [-botW / 2 + inX, 0, 0],
      [-initCuffHalfW + inX, H - cuffH, initCuffHalfD - inZ],
      [-initCuffCreaseX + inX, H - cuffH, 0],
      innerCreamMat,
      0,
      1,
      false,
    );
    const rInnerFront = createQuadFromCorners(
      [botW / 2 - inX, 0, 0],
      [botW / 2 - inX, 0, botD / 2 - inZ],
      [initCuffCreaseX - inX, H - cuffH, 0],
      [initCuffHalfW - inX, H - cuffH, initCuffHalfD - inZ],
      innerCreamMat,
      0,
      1,
      true,
    );
    const rInnerBack = createQuadFromCorners(
      [botW / 2 - inX, 0, -botD / 2 + inZ],
      [botW / 2 - inX, 0, 0],
      [initCuffHalfW - inX, H - cuffH, -initCuffHalfD + inZ],
      [initCuffCreaseX - inX, H - cuffH, 0],
      innerCreamMat,
      0,
      1,
      false,
    );

    // 4-sided reinforced Turned-In Top Cuffs (faceMaterials.top) + clean folded paper top lip (coreMat)
    const cuffF = createQuadFromCorners(
      [initCuffHalfW - inX, H - cuffH, initCuffHalfD - inZ],
      [-initCuffHalfW + inX, H - cuffH, initCuffHalfD - inZ],
      [initTopHalfW - inX, H, initTopHalfD - inZ],
      [-initTopHalfW + inX, H, initTopHalfD - inZ],
      faceMaterials.top,
    );
    const cuffB = createQuadFromCorners(
      [-initCuffHalfW + inX, H - cuffH, -initCuffHalfD + inZ],
      [initCuffHalfW - inX, H - cuffH, -initCuffHalfD + inZ],
      [-initTopHalfW + inX, H, -initTopHalfD + inZ],
      [initTopHalfW - inX, H, -initTopHalfD + inZ],
      faceMaterials.top,
    );
    const cuffLB = createQuadFromCorners(
      [-initCuffCreaseX + inX, H - cuffH, 0],
      [-initCuffHalfW + inX, H - cuffH, -initCuffHalfD + inZ],
      [-initCreaseX + inX, H, 0],
      [-initTopHalfW + inX, H, -initTopHalfD + inZ],
      faceMaterials.top,
      0,
      0.5,
      true,
    );
    const cuffLF = createQuadFromCorners(
      [-initCuffHalfW + inX, H - cuffH, initCuffHalfD - inZ],
      [-initCuffCreaseX + inX, H - cuffH, 0],
      [-initTopHalfW + inX, H, initTopHalfD - inZ],
      [-initCreaseX + inX, H, 0],
      faceMaterials.top,
      0.5,
      1,
      false,
    );
    const cuffRF = createQuadFromCorners(
      [initCuffCreaseX - inX, H - cuffH, 0],
      [initCuffHalfW - inX, H - cuffH, initCuffHalfD - inZ],
      [initCreaseX - inX, H, 0],
      [initTopHalfW - inX, H, initTopHalfD - inZ],
      faceMaterials.top,
      0,
      0.5,
      true,
    );
    const cuffRB = createQuadFromCorners(
      [initCuffHalfW - inX, H - cuffH, -initCuffHalfD + inZ],
      [initCuffCreaseX - inX, H - cuffH, 0],
      [initTopHalfW - inX, H, -initTopHalfD + inZ],
      [initCreaseX - inX, H, 0],
      faceMaterials.top,
      0.5,
      1,
      false,
    );

    // Top folded cardstock rim lips (facing +Y at y = H)
    const lipF = createQuadFromCorners(
      [-initTopHalfW + inX, H, initTopHalfD - inZ],
      [initTopHalfW - inX, H, initTopHalfD - inZ],
      [-initTopHalfW, H, initTopHalfD],
      [initTopHalfW, H, initTopHalfD],
      coreMat,
    );
    const lipB = createQuadFromCorners(
      [initTopHalfW - inX, H, -initTopHalfD + inZ],
      [-initTopHalfW + inX, H, -initTopHalfD + inZ],
      [initTopHalfW, H, -initTopHalfD],
      [-initTopHalfW, H, -initTopHalfD],
      coreMat,
    );
    const lipLB = createQuadFromCorners(
      [-initTopHalfW + inX, H, -initTopHalfD + inZ],
      [-initCreaseX + inX, H, 0],
      [-initTopHalfW, H, -initTopHalfD],
      [-initCreaseX, H, 0],
      coreMat,
    );
    const lipLF = createQuadFromCorners(
      [-initCreaseX + inX, H, 0],
      [-initTopHalfW + inX, H, initTopHalfD - inZ],
      [-initCreaseX, H, 0],
      [-initTopHalfW, H, initTopHalfD],
      coreMat,
    );
    const lipRF = createQuadFromCorners(
      [initTopHalfW - inX, H, initTopHalfD - inZ],
      [initCreaseX - inX, H, 0],
      [initTopHalfW, H, initTopHalfD],
      [initCreaseX, H, 0],
      coreMat,
    );
    const lipRB = createQuadFromCorners(
      [initCreaseX - inX, H, 0],
      [initTopHalfW - inX, H, -initTopHalfD + inZ],
      [initCreaseX, H, 0],
      [initTopHalfW, H, -initTopHalfD],
      coreMat,
    );

    root.add(
      fOuter, bOuter, lBackOuter, lFrontOuter, rFrontOuter, rBackOuter,
      fInner, bInner, lInnerBack, lInnerFront, rInnerFront, rInnerBack,
      cuffF, cuffB, cuffLB, cuffLF, cuffRF, cuffRB,
      lipF, lipB, lipLB, lipLF, lipRF, lipRB,
    );

    // Prevent paper-thin inner liners from casting shadow rectangles through outer panels
    fOuter.userData.noSelfShadow = true;
    bOuter.userData.noSelfShadow = true;
    lBackOuter.userData.noSelfShadow = true;
    lFrontOuter.userData.noSelfShadow = true;
    rFrontOuter.userData.noSelfShadow = true;
    rBackOuter.userData.noSelfShadow = true;
    for (const innerM of [
      fInner, bInner, lInnerBack, lInnerFront, rInnerFront, rInnerBack,
      cuffF, cuffB, cuffLB, cuffLF, cuffRF, cuffRB,
    ]) {
      innerM.userData.noCastShadow = true;
    }

    // Brass eyelet grommets + upright arched braided cord handles + interior cuff knots
    const cordColor = isHexDark(baseColor) ? '#E8E2D5' : '#262930';
    const handleMat = new THREE.MeshStandardMaterial({
      color: cordColor,
      roughness: 0.78,
      metalness: 0.05,
    });
    const eyeletMat = new THREE.MeshStandardMaterial({
      color: '#C79C52',
      roughness: 0.34,
      metalness: 0.76,
    });

    const handleSpanX = W * 0.21;
    const holeY = H - cuffH * 0.52;
    const holeYFrac = holeY / H;
    const cordRadius = Math.max(0.011, Math.min(0.022, W * 0.016));
    const holeWallZ = (topHalfDVal: number) =>
      THREE.MathUtils.lerp(botD / 2, topHalfDVal, holeYFrac);

    const buildCordHandleGeom = (sideSign: number, topHalfDVal: number) => {
      const zHole = holeWallZ(topHalfDVal);
      const peakY = H + Math.min(W * 0.36, H * 0.29);
      const midY = H + Math.min(W * 0.24, H * 0.19);
      const leanZ = sideSign * Math.min(0.022, D * 0.06);
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-handleSpanX, holeY, sideSign * (zHole - cordRadius * 0.6)),
        new THREE.Vector3(-handleSpanX, H + 0.02, sideSign * (topHalfDVal + 0.004)),
        new THREE.Vector3(-handleSpanX * 0.76, midY, sideSign * (topHalfDVal + 0.010) + leanZ),
        new THREE.Vector3(0, peakY, sideSign * (topHalfDVal + 0.012) + leanZ * 1.2),
        new THREE.Vector3(handleSpanX * 0.76, midY, sideSign * (topHalfDVal + 0.010) + leanZ),
        new THREE.Vector3(handleSpanX, H + 0.02, sideSign * (topHalfDVal + 0.004)),
        new THREE.Vector3(handleSpanX, holeY, sideSign * (zHole - cordRadius * 0.6)),
      ]);
      return new THREE.TubeGeometry(curve, 44, cordRadius, 10, false);
    };

    const eyeletRingGeo = new THREE.TorusGeometry(cordRadius * 1.38, cordRadius * 0.42, 10, 22);
    const knotGeo = new THREE.SphereGeometry(cordRadius * 1.45, 10, 10);

    const cordMeshes: { sideSign: number; mesh: THREE.Mesh }[] = [];
    const eyeletPairs: { sideSign: number; xSign: number; ring: THREE.Mesh; knot: THREE.Mesh }[] = [];

    for (const sideSign of [-1, 1]) {
      const cord = new THREE.Mesh(
        buildCordHandleGeom(sideSign, initTopHalfD),
        handleMat,
      );
      root.add(cord);
      cordMeshes.push({ sideSign, mesh: cord });

      const zHole = holeWallZ(initTopHalfD);
      for (const xSign of [-1, 1]) {
        const ring = new THREE.Mesh(eyeletRingGeo, eyeletMat);
        ring.position.set(xSign * handleSpanX, holeY, sideSign * (zHole + 0.002));
        const knot = new THREE.Mesh(knotGeo, handleMat);
        knot.position.set(xSign * handleSpanX, holeY, sideSign * (zHole - cordRadius * 1.65));
        root.add(ring, knot);
        eyeletPairs.push({ sideSign, xSign, ring, knot });
      }
    }

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      const topHalfW = W * THREE.MathUtils.lerp(closedTopWScale, openTopWScale, t);
      const topHalfD = D * THREE.MathUtils.lerp(closedTopDScale, openTopDScale, t);
      const creaseX = topHalfW - THREE.MathUtils.lerp(closedCreaseInset, openCreaseInset, t);
      const cuffHalfW = THREE.MathUtils.lerp(botW / 2, topHalfW, outerWallSlopeScale);
      const cuffHalfD = THREE.MathUtils.lerp(botD / 2, topHalfD, outerWallSlopeScale);
      const cuffCreaseX = THREE.MathUtils.lerp(botW / 2, creaseX, outerWallSlopeScale);
      const curInZ = Math.min(bagWall * 0.48, topHalfD * 0.24);

      setQuadCorners(fOuter.geometry, [-botW / 2, 0, botD / 2], [botW / 2, 0, botD / 2], [-topHalfW, H, topHalfD], [topHalfW, H, topHalfD]);
      setQuadCorners(bOuter.geometry, [botW / 2, 0, -botD / 2], [-botW / 2, 0, -botD / 2], [topHalfW, H, -topHalfD], [-topHalfW, H, -topHalfD]);
      setQuadCorners(lBackOuter.geometry, [-botW / 2, 0, -botD / 2], [-botW / 2, 0, 0], [-topHalfW, H, -topHalfD], [-creaseX, H, 0]);
      setQuadCorners(lFrontOuter.geometry, [-botW / 2, 0, 0], [-botW / 2, 0, botD / 2], [-creaseX, H, 0], [-topHalfW, H, topHalfD]);
      setQuadCorners(rFrontOuter.geometry, [botW / 2, 0, botD / 2], [botW / 2, 0, 0], [topHalfW, H, topHalfD], [creaseX, H, 0]);
      setQuadCorners(rBackOuter.geometry, [botW / 2, 0, 0], [botW / 2, 0, -botD / 2], [creaseX, H, 0], [topHalfW, H, -topHalfD]);

      setQuadCorners(fInner.geometry, [botW / 2 - inX, 0, botD / 2 - curInZ], [-botW / 2 + inX, 0, botD / 2 - curInZ], [cuffHalfW - inX, H - cuffH, cuffHalfD - curInZ], [-cuffHalfW + inX, H - cuffH, cuffHalfD - curInZ]);
      setQuadCorners(bInner.geometry, [-botW / 2 + inX, 0, -botD / 2 + curInZ], [botW / 2 - inX, 0, -botD / 2 + curInZ], [-cuffHalfW + inX, H - cuffH, -cuffHalfD + curInZ], [cuffHalfW - inX, H - cuffH, -cuffHalfD + curInZ]);
      setQuadCorners(lInnerBack.geometry, [-botW / 2 + inX, 0, 0], [-botW / 2 + inX, 0, -botD / 2 + curInZ], [-cuffCreaseX + inX, H - cuffH, 0], [-cuffHalfW + inX, H - cuffH, -cuffHalfD + curInZ]);
      setQuadCorners(lInnerFront.geometry, [-botW / 2 + inX, 0, botD / 2 - curInZ], [-botW / 2 + inX, 0, 0], [-cuffHalfW + inX, H - cuffH, cuffHalfD - curInZ], [-cuffCreaseX + inX, H - cuffH, 0]);
      setQuadCorners(rInnerFront.geometry, [botW / 2 - inX, 0, 0], [botW / 2 - inX, 0, botD / 2 - curInZ], [cuffCreaseX - inX, H - cuffH, 0], [cuffHalfW - inX, H - cuffH, cuffHalfD - curInZ]);
      setQuadCorners(rInnerBack.geometry, [botW / 2 - inX, 0, -botD / 2 + curInZ], [botW / 2 - inX, 0, 0], [cuffHalfW - inX, H - cuffH, -cuffHalfD + curInZ], [cuffCreaseX - inX, H - cuffH, 0]);

      setQuadCorners(cuffF.geometry, [cuffHalfW - inX, H - cuffH, cuffHalfD - curInZ], [-cuffHalfW + inX, H - cuffH, cuffHalfD - curInZ], [topHalfW - inX, H, topHalfD - curInZ], [-topHalfW + inX, H, topHalfD - curInZ]);
      setQuadCorners(cuffB.geometry, [-cuffHalfW + inX, H - cuffH, -cuffHalfD + curInZ], [cuffHalfW - inX, H - cuffH, -cuffHalfD + curInZ], [-topHalfW + inX, H, -topHalfD + curInZ], [topHalfW - inX, H, -topHalfD + curInZ]);
      setQuadCorners(cuffLB.geometry, [-cuffCreaseX + inX, H - cuffH, 0], [-cuffHalfW + inX, H - cuffH, -cuffHalfD + curInZ], [-creaseX + inX, H, 0], [-topHalfW + inX, H, -topHalfD + curInZ]);
      setQuadCorners(cuffLF.geometry, [-cuffHalfW + inX, H - cuffH, cuffHalfD - curInZ], [-cuffCreaseX + inX, H - cuffH, 0], [-topHalfW + inX, H, topHalfD - curInZ], [-creaseX + inX, H, 0]);
      setQuadCorners(cuffRF.geometry, [cuffCreaseX - inX, H - cuffH, 0], [cuffHalfW - inX, H - cuffH, cuffHalfD - curInZ], [creaseX - inX, H, 0], [topHalfW - inX, H, topHalfD - curInZ]);
      setQuadCorners(cuffRB.geometry, [cuffHalfW - inX, H - cuffH, -cuffHalfD + curInZ], [cuffCreaseX - inX, H - cuffH, 0], [topHalfW - inX, H, -topHalfD + curInZ], [creaseX - inX, H, 0]);

      setQuadCorners(lipF.geometry, [-topHalfW + inX, H, topHalfD - curInZ], [topHalfW - inX, H, topHalfD - curInZ], [-topHalfW, H, topHalfD], [topHalfW, H, topHalfD]);
      setQuadCorners(lipB.geometry, [topHalfW - inX, H, -topHalfD + curInZ], [-topHalfW + inX, H, -topHalfD + curInZ], [topHalfW, H, -topHalfD], [-topHalfW, H, -topHalfD]);
      setQuadCorners(lipLB.geometry, [-topHalfW + inX, H, -topHalfD + curInZ], [-creaseX + inX, H, 0], [-topHalfW, H, -topHalfD], [-creaseX, H, 0]);
      setQuadCorners(lipLF.geometry, [-creaseX + inX, H, 0], [-topHalfW + inX, H, topHalfD - curInZ], [-creaseX, H, 0], [-topHalfW, H, topHalfD]);
      setQuadCorners(lipRF.geometry, [topHalfW - inX, H, topHalfD - curInZ], [creaseX - inX, H, 0], [topHalfW, H, topHalfD], [creaseX, H, 0]);
      setQuadCorners(lipRB.geometry, [creaseX - inX, H, 0], [topHalfW - inX, H, -topHalfD + curInZ], [creaseX, H, 0], [topHalfW, H, -topHalfD]);

      const curZHole = holeWallZ(topHalfD);
      for (const pair of eyeletPairs) {
        pair.ring.position.set(pair.xSign * handleSpanX, holeY, pair.sideSign * (curZHole + 0.002));
        pair.knot.position.set(pair.xSign * handleSpanX, holeY, pair.sideSign * (curZHole - cordRadius * 1.65));
      }
      for (const cItem of cordMeshes) {
        cItem.mesh.geometry.dispose();
        cItem.mesh.geometry = buildCordHandleGeom(cItem.sideSign, topHalfD);
      }
    };
  } else if (archetype === 'cannister') {
    const radius = W / 2;
    const bodyH = H * 0.88;
    const lidH = H * 0.18;

    // Inner spiral kraft tube wall
    const tubeWall = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.95, radius * 0.95, H * 0.94, 48, 1, false),
      innerCreamMat,
    );
    tubeWall.position.y = (H * 0.94) / 2;
    root.add(tubeWall);

    // Outer 360° printed cylinder wrap split into 4 seamless 90° radial face panels
    const sleeveY = bodyH / 2 + 0.012;
    const cylinderArcs: { face: BoxFaceId; start: number }[] = [
      { face: 'front', start: -Math.PI / 4 },
      { face: 'right', start: Math.PI / 4 },
      { face: 'back', start: Math.PI * 0.75 },
      { face: 'left', start: -Math.PI * 0.75 },
    ];
    for (const arc of cylinderArcs) {
      const seg = new THREE.Mesh(
        new THREE.CylinderGeometry(
          radius,
          radius,
          bodyH,
          24,
          1,
          true,
          arc.start,
          Math.PI / 2,
        ),
        faceMaterials[arc.face],
      );
      seg.position.y = sleeveY;
      root.add(seg);
    }

    // Rolled metallic base rim
    const baseRim = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 0.99, 0.016, 14, 48),
      metallicMat,
    );
    baseRim.rotation.x = Math.PI / 2;
    baseRim.position.y = 0.016;
    const baseFace = new THREE.Mesh(
      new THREE.CircleGeometry(radius * 0.99, 48),
      faceMaterials.bottom,
    );
    baseFace.rotation.x = Math.PI / 2;
    baseFace.position.y = -0.001;
    root.add(baseRim, baseFace);

    // Top Lid Group (removable)
    const lidGroup = new THREE.Group();
    const lidBody = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 1.025, radius * 1.025, lidH, 52),
      metallicMat,
    );
    lidBody.position.y = -lidH / 2;
    const lidCapFace = new THREE.Mesh(
      new THREE.CircleGeometry(radius * 1.01, 48),
      faceMaterials.top,
    );
    lidCapFace.rotation.x = -Math.PI / 2;
    lidCapFace.position.y = 0.002;

    const lidBead = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 1.015, 0.014, 12, 48),
      metallicMat,
    );
    lidBead.rotation.x = Math.PI / 2;
    lidGroup.add(lidBody, lidCapFace, lidBead);
    lidGroup.position.y = H;
    root.add(lidGroup);

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      lidGroup.position.y = H + t * (H * 0.45 + 0.14);
      lidGroup.rotation.z = t * 0.14;
    };
  } else if (archetype === 'tape-roll') {
    const outerR = W * 0.48;
    const innerR = outerR * 0.56;
    const tapeH = H;

    // Inner kraft cardboard core
    const coreRing = new THREE.Mesh(
      new THREE.CylinderGeometry(innerR, innerR, tapeH * 0.99, 44, 1, true),
      new THREE.MeshStandardMaterial({
        color: '#B88758',
        roughness: 0.9,
        side: THREE.DoubleSide,
      }),
    );
    coreRing.position.y = tapeH / 2;
    root.add(coreRing);

    // Textured concentric top & bottom roll edge rings (explicit planar UVs)
    const makePlanarRingGeo = (rIn: number, rOut: number) => {
      const geo = new THREE.RingGeometry(rIn, rOut, 56);
      const pos = geo.attributes.position;
      const uv = geo.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        uv.setXY(
          i,
          0.5 + pos.getX(i) / (rOut * 2),
          0.5 + pos.getY(i) / (rOut * 2),
        );
      }
      uv.needsUpdate = true;
      return geo;
    };
    const topRing = new THREE.Mesh(
      makePlanarRingGeo(innerR, outerR),
      faceMaterials.top,
    );
    topRing.rotation.x = -Math.PI / 2;
    topRing.position.y = tapeH + 0.001;
    const botRing = new THREE.Mesh(
      makePlanarRingGeo(innerR, outerR),
      faceMaterials.bottom,
    );
    botRing.rotation.x = Math.PI / 2;
    botRing.position.y = -0.001;
    root.add(topRing, botRing);

    // Outer continuous printed wrap split across all 4 radial sides
    const tapeArcs: { face: BoxFaceId; start: number }[] = [
      { face: 'front', start: -Math.PI / 4 },
      { face: 'right', start: Math.PI / 4 },
      { face: 'back', start: Math.PI * 0.75 },
      { face: 'left', start: -Math.PI * 0.75 },
    ];
    for (const arc of tapeArcs) {
      const band = new THREE.Mesh(
        new THREE.CylinderGeometry(
          outerR,
          outerR,
          tapeH,
          24,
          1,
          true,
          arc.start,
          Math.PI / 2,
        ),
        faceMaterials[arc.face],
      );
      band.position.y = tapeH / 2;
      root.add(band);
    }

    // Peeled tape tail tab (front + back quads so orbiting behind tail stays solid)
    const peelGroup = new THREE.Group();
    peelGroup.position.set(outerR, tapeH / 2, 0);
    const peelTab = new THREE.Mesh(
      new THREE.PlaneGeometry(outerR * 0.95, tapeH * 0.98),
      faceMaterials.front,
    );
    peelTab.position.set(outerR * 0.45, 0, 0.001);
    const peelTabBack = new THREE.Mesh(
      new THREE.PlaneGeometry(outerR * 0.95, tapeH * 0.98),
      faceMaterials.front,
    );
    peelTabBack.rotation.y = Math.PI;
    peelTabBack.position.set(outerR * 0.45, 0, -0.001);
    peelGroup.add(peelTab, peelTabBack);
    root.add(peelGroup);

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      peelGroup.visible = t > 0.04;
      peelGroup.rotation.y = -0.35 - t * 0.85;
      const sx = 0.25 + t * 0.9;
      peelTab.scale.x = sx;
      peelTabBack.scale.x = sx;
    };
  } else if (archetype === 'shrink-sleeve') {
    if (isPrintedShrinkSleeveSize(sizeId)) {
      const wScale = THREE.MathUtils.clamp(W / 1.65, 0.85, 1.06);
      const hScale = THREE.MathUtils.clamp(H / 1.38, 0.82, 1.08);
      const isMatteSleeve = finish === 'matte';

      const hdpeBodyMat = new THREE.MeshPhysicalMaterial({
        color: '#F2F4F7',
        roughness: 0.30,
        metalness: 0.02,
        clearcoat: 0.42,
        clearcoatRoughness: 0.18,
      });
      const sleeveGlazeMat = new THREE.MeshPhysicalMaterial({
        color: '#FFFFFF',
        transparent: true,
        opacity: isMatteSleeve ? 0.04 : 0.14,
        roughness: isMatteSleeve ? 0.28 : 0.025,
        clearcoat: isMatteSleeve ? 0.25 : 1.0,
        clearcoatRoughness: isMatteSleeve ? 0.24 : 0.03,
        envMapIntensity: 1.15,
        depthWrite: false,
      });
      const bottleShellMat = new THREE.MeshPhysicalMaterial({
        color: '#2A2F3A',
        roughness: 0.12,
        metalness: 0.06,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        envMapIntensity: 1.1,
      });
      const bulbRubberMat = new THREE.MeshPhysicalMaterial({
        color: '#191C23',
        roughness: 0.46,
        metalness: 0.02,
        clearcoat: 0.16,
      });

      // ── 1. Hero Wide Cylindrical Tub (Left) with 360° Printed Sleeve & Tamper Neck Band ──
      const tubGroup = new THREE.Group();
      const tubR = 0.45 * wScale;
      const tubH = 1.06 * hScale;
      const lidBottomY = tubH * 0.765;

      const tubProfile: THREE.Vector2[] = [
        new THREE.Vector2(0, 0),
        new THREE.Vector2(tubR * 0.90, 0),
        new THREE.Vector2(tubR * 0.96, tubH * 0.03),
        new THREE.Vector2(tubR, tubH * 0.07),
        new THREE.Vector2(tubR, tubH * 0.73),
        new THREE.Vector2(tubR * 0.97, tubH * 0.76),
        new THREE.Vector2(tubR * 0.94, tubH * 0.775),
        new THREE.Vector2(tubR * 0.94, tubH * 0.985),
        new THREE.Vector2(0, tubH * 0.985),
      ];
      const tubShell = new THREE.Mesh(
        new THREE.LatheGeometry(tubProfile, 56),
        hdpeBodyMat,
      );
      tubGroup.add(tubShell);

      // Molded screw-top lid cap top rim & disc
      const tubLidTopRim = new THREE.Mesh(
        new THREE.TorusGeometry(tubR * 0.94, 0.012, 12, 56),
        hdpeBodyMat,
      );
      tubLidTopRim.rotation.x = Math.PI / 2;
      tubLidTopRim.position.y = tubH * 0.985;
      tubGroup.add(tubLidTopRim);

      // 4-panel 360° printed full-body shrink sleeve wrapping hero tub barrel
      const tubSleeveBot = tubH * 0.068;
      const tubSleeveH = tubH * 0.672;
      const tubSleeveY = tubSleeveBot + tubSleeveH / 2;
      const fourArcs: { face: BoxFaceId; start: number }[] = [
        { face: 'front', start: -Math.PI / 4 },
        { face: 'right', start: Math.PI / 4 },
        { face: 'back', start: Math.PI * 0.75 },
        { face: 'left', start: -Math.PI * 0.75 },
      ];
      for (const arc of fourArcs) {
        const panel = new THREE.Mesh(
          new THREE.CylinderGeometry(
            tubR + 0.005,
            tubR + 0.005,
            tubSleeveH,
            24,
            1,
            true,
            arc.start,
            Math.PI / 2,
          ),
          faceMaterials[arc.face],
        );
        panel.position.y = tubSleeveY;
        tubGroup.add(panel);
      }

      // Outer high-gloss shrunk film sheen around hero tub sleeve
      const tubGlaze = new THREE.Mesh(
        new THREE.CylinderGeometry(
          tubR + 0.0085,
          tubR + 0.0085,
          tubSleeveH * 0.99,
          56,
          1,
          true,
        ),
        sleeveGlazeMat,
      );
      tubGlaze.position.y = tubSleeveY;
      tubGlaze.userData.noCastShadow = true;
      tubGroup.add(tubGlaze);

      // Printed Perforated Neck / Cap Tamper-Evident Shrink Band (removable via slider)
      const neckBandGroup = new THREE.Group();
      const neckH = tubH * 0.21;
      const neckY = lidBottomY + neckH / 2 + 0.004;
      const neckBandMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(
          tubR * 0.962,
          tubR * 0.962,
          neckH,
          56,
          1,
          true,
        ),
        faceMaterials.top,
      );
      neckBandMesh.rotation.y = -Math.PI / 2;
      neckBandMesh.position.y = neckY;

      const neckGlaze = new THREE.Mesh(
        new THREE.CylinderGeometry(
          tubR * 0.966,
          tubR * 0.966,
          neckH * 0.98,
          56,
          1,
          true,
        ),
        sleeveGlazeMat,
      );
      neckGlaze.position.y = neckY;
      neckGlaze.userData.noCastShadow = true;

      // Subtle contoured top lip where shrink film wraps over cap rim
      const neckLip = new THREE.Mesh(
        new THREE.CylinderGeometry(
          tubR * 0.89,
          tubR * 0.962,
          tubH * 0.018,
          56,
          1,
          true,
        ),
        faceMaterials.top,
      );
      neckLip.rotation.y = -Math.PI / 2;
      neckLip.position.y = lidBottomY + neckH + tubH * 0.012;

      // Vertical tear perforation seam accent along front-right of tamper band
      const perfSeamMat = new THREE.MeshStandardMaterial({
        color: '#FFFFFF',
        roughness: 0.45,
      });
      for (let i = 0; i < 6; i++) {
        const bead = new THREE.Mesh(
          new THREE.BoxGeometry(0.005, neckH * 0.09, 0.006),
          perfSeamMat,
        );
        const angle = Math.PI * 0.14;
        bead.position.set(
          Math.sin(angle) * tubR * 0.966,
          lidBottomY + neckH * (0.14 + i * 0.14),
          Math.cos(angle) * tubR * 0.966,
        );
        bead.rotation.y = angle;
        neckBandGroup.add(bead);
      }

      neckBandGroup.add(neckBandMesh, neckGlaze, neckLip);
      tubGroup.add(neckBandGroup);

      // Tub base seal disc
      const tubBaseDisc = new THREE.Mesh(
        new THREE.CircleGeometry(tubR * 0.90, 48),
        faceMaterials.bottom,
      );
      tubBaseDisc.rotation.x = Math.PI / 2;
      tubBaseDisc.position.y = -0.001;
      tubGroup.add(tubBaseDisc);

      const tubX = -0.20 * wScale;
      const tubZ = -0.08 * wScale;
      tubGroup.position.set(tubX, 0, tubZ);
      root.add(tubGroup);

      // ── 2. Companion Slim Dropper Bottle (Front-Right) with Printed Full Sleeve ──
      const bottleGroup = new THREE.Group();
      const bR = 0.165 * wScale;
      const bH = 0.78 * hScale;

      const bottleProfile: THREE.Vector2[] = [
        new THREE.Vector2(0, 0),
        new THREE.Vector2(bR * 0.90, 0),
        new THREE.Vector2(bR, bH * 0.03),
        new THREE.Vector2(bR, bH * 0.54),
        new THREE.Vector2(bR * 0.88, bH * 0.62),
        new THREE.Vector2(bR * 0.58, bH * 0.69),
        new THREE.Vector2(bR * 0.58, bH * 0.72),
        new THREE.Vector2(0, bH * 0.72),
      ];
      const bottleBody = new THREE.Mesh(
        new THREE.LatheGeometry(bottleProfile, 40),
        bottleShellMat,
      );
      bottleGroup.add(bottleBody);

      // 4-panel full-body printed shrink sleeve on companion dropper bottle
      const bSleeveBot = bH * 0.025;
      const bSleeveH = bH * 0.525;
      const bSleeveY = bSleeveBot + bSleeveH / 2;
      for (const arc of fourArcs) {
        const panel = new THREE.Mesh(
          new THREE.CylinderGeometry(
            bR + 0.004,
            bR + 0.004,
            bSleeveH,
            20,
            1,
            true,
            arc.start,
            Math.PI / 2,
          ),
          faceMaterials[arc.face],
        );
        panel.position.y = bSleeveY;
        bottleGroup.add(panel);
      }

      // Contoured heat-shrunk shoulder skirt above bottle sleeve
      const bShoulderSleeve = new THREE.Mesh(
        new THREE.CylinderGeometry(
          bR * 0.86,
          bR + 0.004,
          bH * 0.075,
          40,
          1,
          true,
        ),
        faceMaterials.front,
      );
      bShoulderSleeve.rotation.y = -Math.PI / 2;
      bShoulderSleeve.position.y = bSleeveBot + bSleeveH + bH * 0.0375;

      const bottleGlaze = new THREE.Mesh(
        new THREE.CylinderGeometry(
          bR + 0.007,
          bR + 0.007,
          bSleeveH * 0.99,
          40,
          1,
          true,
        ),
        sleeveGlazeMat,
      );
      bottleGlaze.position.y = bSleeveY;
      bottleGlaze.userData.noCastShadow = true;
      bottleGroup.add(bShoulderSleeve, bottleGlaze);

      // Dropper collar (wrapped with neck-band material) + sleek dark rubber pipette bulb
      const collarH = bH * 0.16;
      const collarY = bH * 0.72 + collarH / 2;
      const dropperCollar = new THREE.Mesh(
        new THREE.CylinderGeometry(bR * 0.78, bR * 0.78, collarH, 36),
        faceMaterials.top,
      );
      dropperCollar.rotation.y = -Math.PI / 2;
      dropperCollar.position.y = collarY;

      const bulbStartY = bH * 0.88;
      const bulbH = bH * 0.21;
      const bulbPts: THREE.Vector2[] = [
        new THREE.Vector2(bR * 0.42, 0),
        new THREE.Vector2(bR * 0.40, bulbH * 0.42),
        new THREE.Vector2(bR * 0.35, bulbH * 0.74),
        new THREE.Vector2(bR * 0.22, bulbH * 0.92),
        new THREE.Vector2(0, bulbH),
      ];
      const dropperBulb = new THREE.Mesh(
        new THREE.LatheGeometry(bulbPts, 32),
        bulbRubberMat,
      );
      dropperBulb.position.y = bulbStartY;

      const bottleBaseDisc = new THREE.Mesh(
        new THREE.CircleGeometry(bR * 0.88, 36),
        faceMaterials.bottom,
      );
      bottleBaseDisc.rotation.x = Math.PI / 2;
      bottleBaseDisc.position.y = -0.001;

      bottleGroup.add(dropperCollar, dropperBulb, bottleBaseDisc);
      const botBaseX = 0.44 * wScale;
      const botBaseZ = 0.28 * wScale;
      bottleGroup.position.set(botBaseX, 0, botBaseZ);
      root.add(bottleGroup);

      applyOpenAmount = (open) => {
        const t = THREE.MathUtils.clamp(open, 0, 1);
        neckBandGroup.position.y = t * 0.22 * hScale;
        bottleGroup.position.set(
          botBaseX + t * 0.14 * wScale,
          0,
          botBaseZ + t * 0.08 * wScale,
        );
        bottleGroup.rotation.y = t * 0.45;
      };
    } else {
      // Cluster of 5 glossy translucent LDPE shrink film rolls on spiral-wound kraft cores
      const { colorTex: filmSideTex, bumpTex: filmBumpTex } =
        createShrinkFilmSideTextures(baseColor);
      const coreOuterRatio = 0.36;
      const coreInnerRatio = 0.27;
      const filmEndTex = createShrinkFilmEndCapTexture(coreOuterRatio, baseColor);
      const {
        outerTex: kraftOuterTex,
        innerTex: kraftInnerTex,
        rimTex: kraftRimTex,
      } = createKraftCoreTextures();

      const isMatteRoll = finish === 'matte';
      const filmBodyMat = new THREE.MeshPhysicalMaterial({
        color: '#FFFFFF',
        map: filmSideTex,
        bumpMap: filmBumpTex,
        bumpScale: 0.0042,
        roughness: isMatteRoll ? 0.38 : 0.11,
        metalness: 0.03,
        clearcoat: isMatteRoll ? 0.32 : 1.0,
        clearcoatRoughness: isMatteRoll ? 0.22 : 0.05,
        ior: 1.5,
        reflectivity: 0.94,
        sheen: 0.32,
        sheenRoughness: 0.26,
        sheenColor: new THREE.Color('#FFFFFF'),
        envMapIntensity: isMatteRoll ? 0.42 : 0.88,
      });

      const filmGlazeMat = new THREE.MeshPhysicalMaterial({
        color: '#FFFFFF',
        transparent: true,
        opacity: isMatteRoll ? 0.05 : 0.14,
        roughness: isMatteRoll ? 0.25 : 0.025,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        envMapIntensity: 1.22,
        depthWrite: false,
      });

      const filmEndMat = new THREE.MeshPhysicalMaterial({
        color: '#FFFFFF',
        map: filmEndTex,
        roughness: isMatteRoll ? 0.44 : 0.24,
        metalness: 0.02,
        clearcoat: isMatteRoll ? 0.22 : 0.68,
        clearcoatRoughness: 0.14,
        envMapIntensity: 0.56,
      });

      const kraftOuterMat = new THREE.MeshStandardMaterial({
        map: kraftOuterTex,
        roughness: 0.88,
        metalness: 0.0,
      });
      const kraftInnerMat = new THREE.MeshStandardMaterial({
        map: kraftInnerTex,
        roughness: 0.94,
        metalness: 0.0,
        side: THREE.BackSide,
      });
      const kraftRimMat = new THREE.MeshStandardMaterial({
        map: kraftRimTex,
        roughness: 0.88,
        metalness: 0.0,
      });

      const makePlanarAnnulus = (rIn: number, rOut: number) => {
        const geo = new THREE.RingGeometry(rIn, rOut, 56);
        const pos = geo.attributes.position;
        const uv = geo.attributes.uv;
        for (let i = 0; i < pos.count; i++) {
          uv.setXY(
            i,
            0.5 + pos.getX(i) / (rOut * 2),
            0.5 + pos.getY(i) / (rOut * 2),
          );
        }
        uv.needsUpdate = true;
        return geo;
      };

      const buildFilmRoll = (
        outerR: number,
        rollLen: number,
        protrudeBottom: boolean,
      ) => {
        const rollGroup = new THREE.Group();
        const coreOutR = outerR * coreOuterRatio;
        const coreInR = outerR * coreInnerRatio;
        const chamfer = Math.min(0.015, outerR * 0.062);
        const topProtrude = Math.max(0.018, outerR * 0.088);
        const botProtrude = protrudeBottom ? topProtrude : 0.001;

        // Lathe profile for rounded film roll shoulders + smooth cylindrical wrap
        const pts: THREE.Vector2[] = [
          new THREE.Vector2(coreOutR, 0),
          new THREE.Vector2(outerR - chamfer, 0),
          new THREE.Vector2(outerR - chamfer * 0.28, chamfer * 0.28),
          new THREE.Vector2(outerR, chamfer),
          new THREE.Vector2(outerR, rollLen - chamfer),
          new THREE.Vector2(outerR - chamfer * 0.28, rollLen - chamfer * 0.28),
          new THREE.Vector2(outerR - chamfer, rollLen),
          new THREE.Vector2(coreOutR, rollLen),
        ];
        const latheGeo = new THREE.LatheGeometry(pts, 56);
        const filmBody = new THREE.Mesh(latheGeo, filmBodyMat);
        rollGroup.add(filmBody);

        // Ultra-clear outer high-gloss LDPE specular glaze sleeve
        const glazeMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(
            outerR + 0.0008,
            outerR + 0.0008,
            Math.max(0.05, rollLen - chamfer * 1.9),
            56,
            1,
            true,
          ),
          filmGlazeMat,
        );
        glazeMesh.position.y = rollLen / 2;
        glazeMesh.userData.noCastShadow = true;
        rollGroup.add(glazeMesh);

        // Concentric tightly-wound film layer annular end-caps
        const endGeo = makePlanarAnnulus(coreOutR, outerR - chamfer * 0.35);
        const topEnd = new THREE.Mesh(endGeo, filmEndMat);
        topEnd.rotation.x = -Math.PI / 2;
        topEnd.position.y = rollLen + 0.0008;
        const botEnd = new THREE.Mesh(endGeo, filmEndMat);
        botEnd.rotation.x = Math.PI / 2;
        botEnd.position.y = -0.0008;
        rollGroup.add(topEnd, botEnd);

        // Thick spiral-wound brown kraft cardboard core (protruding cleanly past film rim)
        const totalCoreLen = rollLen + topProtrude + botProtrude;
        const coreCenterY = (rollLen + topProtrude - botProtrude) / 2;

        const coreOuterWall = new THREE.Mesh(
          new THREE.CylinderGeometry(coreOutR, coreOutR, totalCoreLen, 40, 1, true),
          kraftOuterMat,
        );
        coreOuterWall.position.y = coreCenterY;

        const coreInnerBore = new THREE.Mesh(
          new THREE.CylinderGeometry(coreInR, coreInR, totalCoreLen, 40, 1, true),
          kraftInnerMat,
        );
        coreInnerBore.position.y = coreCenterY;

        const coreRimGeo = makePlanarAnnulus(coreInR, coreOutR);
        const topCoreRim = new THREE.Mesh(coreRimGeo, kraftRimMat);
        topCoreRim.rotation.x = -Math.PI / 2;
        topCoreRim.position.y = rollLen + topProtrude;
        const botCoreRim = new THREE.Mesh(coreRimGeo, kraftRimMat);
        botCoreRim.rotation.x = Math.PI / 2;
        botCoreRim.position.y = -botProtrude;

        rollGroup.add(coreOuterWall, coreInnerBore, topCoreRim, botCoreRim);
        return rollGroup;
      };

      const wScale = THREE.MathUtils.clamp(W / 1.65, 0.86, 1.05);
      const hScale = THREE.MathUtils.clamp(H / 1.20, 0.80, 1.08);

      const standingSpecs = [
        // Back Center Tallest Roll
        { r: 0.255 * wScale, h: 1.18 * hScale, x: 0.14 * wScale, z: -0.47 * wScale },
        // Front Right Tall Roll
        { r: 0.255 * wScale, h: 0.94 * hScale, x: 0.56 * wScale, z: 0.02 * wScale },
        // Mid Left Medium Roll
        { r: 0.245 * wScale, h: 0.67 * hScale, x: -0.40 * wScale, z: -0.32 * wScale },
        // Front Center Compact Roll
        { r: 0.265 * wScale, h: 0.49 * hScale, x: 0.02 * wScale, z: 0.04 * wScale },
      ];

      const standingMeshes = standingSpecs.map((spec) => {
        const mesh = buildFilmRoll(spec.r, spec.h, false);
        mesh.position.set(spec.x, 0, spec.z);
        root.add(mesh);
        return { mesh, spec };
      });

      // Front Left Lying Roll centered along local Y, tilted toward front-right camera
      const lyingR = 0.225 * wScale;
      const lyingLen = 0.66 * wScale;
      const lyingRoll = buildFilmRoll(lyingR, lyingLen, true);
      lyingRoll.children.forEach((ch) => {
        ch.position.y -= lyingLen / 2;
      });
      const lyingPivot = new THREE.Group();
      lyingPivot.add(lyingRoll);
      lyingPivot.rotation.order = 'YXZ';
      lyingPivot.rotation.z = -Math.PI / 2;
      lyingPivot.rotation.y = -0.52;
      const lyingBaseX = -0.48 * wScale;
      const lyingBaseZ = 0.44 * wScale;
      lyingPivot.position.set(lyingBaseX, lyingR, lyingBaseZ);
      root.add(lyingPivot);

      applyOpenAmount = (open) => {
        const t = THREE.MathUtils.clamp(open, 0, 1);
        standingMeshes.forEach(({ mesh, spec }) => {
          mesh.position.set(
            spec.x * (1 + t * 0.22),
            0,
            spec.z * (1 + t * 0.22),
          );
        });
        lyingPivot.position.set(
          lyingBaseX * (1 + t * 0.20),
          lyingR,
          lyingBaseZ * (1 + t * 0.24),
        );
        lyingPivot.rotation.y = -0.52 - t * 0.36;
      };
    }
  } else if (archetype === 'label-bottle') {
    const radius = W * 0.46;
    const bottleH = H;

    // Lathe contour bottle profile
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(radius * 0.92, 0),
      new THREE.Vector2(radius, bottleH * 0.05),
      new THREE.Vector2(radius, bottleH * 0.68),
      new THREE.Vector2(radius * 0.82, bottleH * 0.78),
      new THREE.Vector2(radius * 0.42, bottleH * 0.86),
      new THREE.Vector2(radius * 0.42, bottleH * 0.94),
      new THREE.Vector2(0, bottleH * 0.94),
    ];
    const bottleGeo = new THREE.LatheGeometry(pts, 48);
    const bottleMat = new THREE.MeshPhysicalMaterial({
      color: '#5C3016',
      roughness: 0.14,
      metalness: 0.05,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
    });
    const bottleMesh = new THREE.Mesh(bottleGeo, bottleMat);
    root.add(bottleMesh);

    // Ribbed cap + collar + textured cap crest + base seal disc
    const capMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.47, radius * 0.47, bottleH * 0.14, 36),
      darkEdgeMat,
    );
    capMesh.position.y = bottleH * 0.93;
    const capTopDisc = new THREE.Mesh(
      new THREE.CircleGeometry(radius * 0.46, 36),
      faceMaterials.top,
    );
    capTopDisc.rotation.x = -Math.PI / 2;
    capTopDisc.position.y = bottleH + 0.002;

    const bottleBaseDisc = new THREE.Mesh(
      new THREE.CircleGeometry(radius * 0.9, 40),
      faceMaterials.bottom,
    );
    bottleBaseDisc.rotation.x = Math.PI / 2;
    bottleBaseDisc.position.y = -0.001;

    const capRing = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 0.47, 0.015, 10, 36),
      metallicMat,
    );
    capRing.rotation.x = Math.PI / 2;
    capRing.position.y = bottleH * 0.865;
    root.add(capMesh, capTopDisc, bottleBaseDisc, capRing);

    // 4-sided radial label wrap
    const sleeveBottom = bottleH * 0.14;
    const sleeveH = bottleH * 0.5;
    const bottleArcs: { face: BoxFaceId; start: number; len: number }[] = [
      { face: 'front', start: -Math.PI * 0.25, len: Math.PI * 0.5 },
      { face: 'right', start: Math.PI * 0.25, len: Math.PI * 0.48 },
      { face: 'left', start: -Math.PI * 0.73, len: Math.PI * 0.48 },
      { face: 'back', start: Math.PI * 0.8, len: Math.PI * 0.4 },
    ];
    for (const arc of bottleArcs) {
      const seg = new THREE.Mesh(
        new THREE.CylinderGeometry(
          radius + 0.006,
          radius + 0.006,
          sleeveH,
          24,
          1,
          true,
          arc.start,
          arc.len,
        ),
        faceMaterials[arc.face],
      );
      seg.position.y = sleeveBottom + sleeveH / 2;
      root.add(seg);
    }
  } else if (archetype === 'hang-tag') {
    const tagThick = Math.max(0.036, D * 0.8);
    const standGroup = new THREE.Group();
    const cardMidY = H / 2 + 0.14;

    // Rigid 450 GSM die-cut card core + all 6 printed surfaces/edges
    const cardBody = new THREE.Mesh(
      new THREE.BoxGeometry(W, H, tagThick),
      coreMat,
    );
    cardBody.position.y = cardMidY;
    standGroup.add(cardBody);

    const eps = 0.002;
    const fPanel = createTexturedQuad(W, H, faceMaterials.front);
    fPanel.position.set(0, cardMidY, tagThick / 2 + eps);
    const bPanel = createTexturedQuad(W, H, faceMaterials.back);
    bPanel.rotation.y = Math.PI;
    bPanel.position.set(0, cardMidY, -tagThick / 2 - eps);
    const lEdge = createTexturedQuad(tagThick, H, faceMaterials.left);
    lEdge.rotation.y = -Math.PI / 2;
    lEdge.position.set(-W / 2 - eps, cardMidY, 0);
    const rEdge = createTexturedQuad(tagThick, H, faceMaterials.right);
    rEdge.rotation.y = Math.PI / 2;
    rEdge.position.set(W / 2 + eps, cardMidY, 0);
    const tEdge = createTexturedQuad(W, tagThick, faceMaterials.top);
    tEdge.rotation.x = -Math.PI / 2;
    tEdge.position.set(0, H + 0.14 + eps, 0);
    const bEdge = createTexturedQuad(W, tagThick, faceMaterials.bottom);
    bEdge.rotation.x = Math.PI / 2;
    bEdge.position.set(0, 0.14 - eps, 0);
    standGroup.add(fPanel, bPanel, lEdge, rEdge, tEdge, bEdge);

    // Brass eyelet grommet & hang cord loop
    const eyeletY = H + 0.14 - Math.min(W, H) * 0.14;
    const eyelet = new THREE.Mesh(
      new THREE.TorusGeometry(0.042, 0.014, 14, 28),
      brassMat,
    );
    eyelet.position.set(0, eyeletY, 0);
    standGroup.add(eyelet);

    const cordCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, eyeletY + 0.02, 0),
      new THREE.Vector3(-0.07, eyeletY + 0.18, 0.02),
      new THREE.Vector3(0, eyeletY + 0.34, 0),
      new THREE.Vector3(0.07, eyeletY + 0.18, -0.02),
      new THREE.Vector3(0, eyeletY + 0.02, 0),
    ]);
    const cordMesh = new THREE.Mesh(
      new THREE.TubeGeometry(cordCurve, 28, 0.009, 8, true),
      darkEdgeMat,
    );
    standGroup.add(cordMesh);

    // Subtle tabletop acrylic stand base
    const standBase = new THREE.Mesh(
      new THREE.CylinderGeometry(W * 0.42, W * 0.48, 0.04, 32),
      darkEdgeMat,
    );
    standBase.position.y = 0.02;
    const standStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, 0.15, 16),
      metallicMat,
    );
    standStem.position.y = 0.085;
    root.add(standBase, standStem, standGroup);

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      standGroup.rotation.y = t * 0.55;
      standGroup.rotation.z = -t * 0.12;
    };
  } else if (archetype === 'booklet') {
    const coverThick = 0.024;
    const spineThick = Math.max(0.14, D * 0.95);
    const pageMat = new THREE.MeshStandardMaterial({
      color: '#F5F0E4',
      roughness: 0.88,
    });

    // Back Cover
    const backCover = new THREE.Mesh(
      new THREE.BoxGeometry(W, H, coverThick),
      coreMat,
    );
    backCover.position.set(0, H / 2, -spineThick / 2 + coverThick / 2);
    const backQuad = createTexturedQuad(W, H, faceMaterials.back);
    backQuad.rotation.y = Math.PI;
    backQuad.position.set(0, H / 2, -spineThick / 2 - 0.002);
    root.add(backCover, backQuad);

    // Cream Paper Block + Fore-Edge (Right), Head-Edge (Top), Foot-Edge (Bottom) textures
    const pbW = W - coverThick * 1.4;
    const pbH = H - coverThick * 1.5;
    const pbD = Math.max(0.04, spineThick - coverThick * 2);
    const pbCenterX = coverThick * 0.35;
    const paperBlock = new THREE.Mesh(
      new THREE.BoxGeometry(pbW, pbH, pbD),
      pageMat,
    );
    paperBlock.position.set(pbCenterX, H / 2, 0);

    const foreEdgeQuad = createTexturedQuad(pbD, pbH, faceMaterials.right);
    foreEdgeQuad.rotation.y = Math.PI / 2;
    foreEdgeQuad.position.set(pbCenterX + pbW / 2 + 0.002, H / 2, 0);

    const headEdgeQuad = createTexturedQuad(pbW, pbD, faceMaterials.top);
    headEdgeQuad.rotation.x = -Math.PI / 2;
    headEdgeQuad.position.set(pbCenterX, H / 2 + pbH / 2 + 0.002, 0);

    const footEdgeQuad = createTexturedQuad(pbW, pbD, faceMaterials.bottom);
    footEdgeQuad.rotation.x = Math.PI / 2;
    footEdgeQuad.position.set(pbCenterX, H / 2 - pbH / 2 - 0.002, 0);

    // Ruled interior cream page texture for realistic open-cover reveal
    const ruledCanvas = document.createElement('canvas');
    ruledCanvas.width = 512;
    ruledCanvas.height = 720;
    const rCtx = ruledCanvas.getContext('2d');
    if (rCtx) {
      rCtx.fillStyle = '#FAF6EC';
      rCtx.fillRect(0, 0, 512, 720);
      rCtx.fillStyle = '#E6DFD0';
      rCtx.fillRect(0, 0, 16, 720);
      rCtx.strokeStyle = 'rgba(180, 96, 112, 0.22)';
      rCtx.lineWidth = 1.5;
      rCtx.beginPath();
      rCtx.moveTo(64, 0);
      rCtx.lineTo(64, 720);
      rCtx.stroke();
      rCtx.strokeStyle = 'rgba(120, 130, 148, 0.26)';
      rCtx.lineWidth = 1.2;
      for (let y = 78; y < 680; y += 26) {
        rCtx.beginPath();
        rCtx.moveTo(28, y);
        rCtx.lineTo(486, y);
        rCtx.stroke();
      }
      rCtx.fillStyle = 'rgba(120, 130, 148, 0.35)';
      rCtx.fillRect(28, 48, 120, 4);
    }
    const ruledTex = new THREE.CanvasTexture(ruledCanvas);
    ruledTex.colorSpace = THREE.SRGBColorSpace;
    const ruledSheetMat = new THREE.MeshStandardMaterial({
      map: ruledTex,
      roughness: 0.84,
      metalness: 0.02,
    });
    const ruledFrontQuad = createTexturedQuad(pbW, pbH, ruledSheetMat);
    ruledFrontQuad.position.set(pbCenterX, H / 2, pbD / 2 + 0.0015);

    root.add(paperBlock, ruledFrontQuad, foreEdgeQuad, headEdgeQuad, footEdgeQuad);

    // Spine strip
    const spineMesh = new THREE.Mesh(
      new THREE.BoxGeometry(coverThick, H, spineThick),
      coreMat,
    );
    spineMesh.position.set(-W / 2, H / 2, 0);
    const spineQuad = createTexturedQuad(spineThick, H, faceMaterials.left);
    spineQuad.rotation.y = -Math.PI / 2;
    spineQuad.position.set(-W / 2 - coverThick / 2 - 0.002, H / 2, 0);
    root.add(spineMesh, spineQuad);

    // Bookmark satin ribbon at bottom
    const ribbon = new THREE.Mesh(
      new THREE.BoxGeometry(0.032, 0.18, 0.006),
      new THREE.MeshStandardMaterial({ color: '#9E2A3B', roughness: 0.55 }),
    );
    ribbon.position.set(W * 0.15, 0.06, spineThick * 0.15);
    ribbon.rotation.z = 0.18;
    root.add(ribbon);

    // Hinged Front Cover pivoting on spine (outer artwork + inner cream endpaper)
    const frontPivot = new THREE.Group();
    frontPivot.position.set(-W / 2, 0, spineThick / 2 - coverThick / 2);
    const frontBoard = new THREE.Mesh(
      new THREE.BoxGeometry(W, H, coverThick),
      coreMat,
    );
    frontBoard.position.set(W / 2, H / 2, 0);
    const frontQuad = createTexturedQuad(W, H, faceMaterials.front);
    frontQuad.position.set(W / 2, H / 2, coverThick / 2 + 0.002);
    const innerEndpaper = createTexturedQuad(W * 0.985, H * 0.985, innerCreamMat);
    innerEndpaper.rotation.y = Math.PI;
    innerEndpaper.position.set(W / 2, H / 2, -coverThick / 2 - 0.0015);
    frontPivot.add(frontBoard, frontQuad, innerEndpaper);
    root.add(frontPivot);

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      frontPivot.rotation.y = -t * 1.9;
    };
  } else if (archetype === 'folded-leaflet') {
    const panelThick = 0.022;
    const panelW = W * 0.72;

    // Center standing panel + Top/Bottom edge trims
    const centerPanel = new THREE.Mesh(
      new THREE.BoxGeometry(panelW, H, panelThick),
      coreMat,
    );
    centerPanel.position.set(0, H / 2, 0);
    const centerFront = createTexturedQuad(panelW, H, faceMaterials.front);
    centerFront.position.set(0, H / 2, panelThick / 2 + 0.002);
    const centerBack = createTexturedQuad(panelW, H, faceMaterials.back);
    centerBack.rotation.y = Math.PI;
    centerBack.position.set(0, H / 2, -panelThick / 2 - 0.002);
    const centerTopEdge = createTexturedQuad(panelW, panelThick, faceMaterials.top);
    centerTopEdge.rotation.x = -Math.PI / 2;
    centerTopEdge.position.set(0, H + 0.002, 0);
    const centerBotEdge = createTexturedQuad(panelW, panelThick, faceMaterials.bottom);
    centerBotEdge.rotation.x = Math.PI / 2;
    centerBotEdge.position.set(0, -0.002, 0);
    root.add(centerPanel, centerFront, centerBack, centerTopEdge, centerBotEdge);

    // Left winged flap (outer front + reverse back + top/bottom edge trim)
    const leftPivot = new THREE.Group();
    leftPivot.position.set(-panelW / 2, H / 2, 0);
    const leftBoard = new THREE.Mesh(
      new THREE.BoxGeometry(panelW, H, panelThick),
      coreMat,
    );
    leftBoard.position.set(-panelW / 2, 0, 0);
    const leftQuad = createTexturedQuad(panelW, H, faceMaterials.left);
    leftQuad.position.set(-panelW / 2, 0, panelThick / 2 + 0.002);
    const leftBackQuad = createTexturedQuad(panelW, H, faceMaterials.left);
    leftBackQuad.rotation.y = Math.PI;
    leftBackQuad.position.set(-panelW / 2, 0, -panelThick / 2 - 0.002);
    const leftTopEdge = createTexturedQuad(panelW, panelThick, faceMaterials.top);
    leftTopEdge.rotation.x = -Math.PI / 2;
    leftTopEdge.position.set(-panelW / 2, H / 2 + 0.002, 0);
    const leftBotEdge = createTexturedQuad(panelW, panelThick, faceMaterials.bottom);
    leftBotEdge.rotation.x = Math.PI / 2;
    leftBotEdge.position.set(-panelW / 2, -H / 2 - 0.002, 0);
    leftPivot.add(leftBoard, leftQuad, leftBackQuad, leftTopEdge, leftBotEdge);

    // Right winged flap (correctly mapped to faceMaterials.right)
    const rightPivot = new THREE.Group();
    rightPivot.position.set(panelW / 2, H / 2, 0);
    const rightBoard = new THREE.Mesh(
      new THREE.BoxGeometry(panelW, H, panelThick),
      coreMat,
    );
    rightBoard.position.set(panelW / 2, 0, 0);
    const rightQuad = createTexturedQuad(panelW, H, faceMaterials.right);
    rightQuad.position.set(panelW / 2, 0, panelThick / 2 + 0.002);
    const rightBackQuad = createTexturedQuad(panelW, H, faceMaterials.right);
    rightBackQuad.rotation.y = Math.PI;
    rightBackQuad.position.set(panelW / 2, 0, -panelThick / 2 - 0.002);
    const rightTopEdge = createTexturedQuad(panelW, panelThick, faceMaterials.top);
    rightTopEdge.rotation.x = -Math.PI / 2;
    rightTopEdge.position.set(panelW / 2, H / 2 + 0.002, 0);
    const rightBotEdge = createTexturedQuad(panelW, panelThick, faceMaterials.bottom);
    rightBotEdge.rotation.x = Math.PI / 2;
    rightBotEdge.position.set(panelW / 2, -H / 2 - 0.002, 0);
    rightPivot.add(rightBoard, rightQuad, rightBackQuad, rightTopEdge, rightBotEdge);

    root.add(leftPivot, rightPivot);

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      // 0 = standing tri-fold Z/zig-zag display, 1 = flat spread open
      leftPivot.rotation.y = (1 - t) * 0.62;
      rightPivot.rotation.y = -(1 - t) * 0.62;
    };
  } else if (archetype === 'tent-card') {
    const cardThick = 0.022;
    const tiltAngle = 0.24;
    const legH = H;
    const halfSpread = Math.sin(tiltAngle) * legH;

    // A-frame front + back panels + interlocking bottom base gusset + top apex ridge + left/right side edges
    const frontLeg = new THREE.Group();
    frontLeg.position.set(0, legH * Math.cos(tiltAngle), 0);
    frontLeg.rotation.x = -tiltAngle;
    const fBoard = new THREE.Mesh(
      new THREE.BoxGeometry(W, legH, cardThick),
      coreMat,
    );
    fBoard.position.y = -legH / 2;
    const fQuad = createTexturedQuad(W, legH, faceMaterials.front);
    fQuad.position.set(0, -legH / 2, cardThick / 2 + 0.002);
    const fLeftEdge = createTexturedQuad(cardThick, legH, faceMaterials.left);
    fLeftEdge.rotation.y = -Math.PI / 2;
    fLeftEdge.position.set(-W / 2 - 0.002, -legH / 2, 0);
    const fRightEdge = createTexturedQuad(cardThick, legH, faceMaterials.right);
    fRightEdge.rotation.y = Math.PI / 2;
    fRightEdge.position.set(W / 2 + 0.002, -legH / 2, 0);
    frontLeg.add(fBoard, fQuad, fLeftEdge, fRightEdge);

    const backLeg = new THREE.Group();
    backLeg.position.set(0, legH * Math.cos(tiltAngle), 0);
    backLeg.rotation.x = tiltAngle;
    const bBoard = new THREE.Mesh(
      new THREE.BoxGeometry(W, legH, cardThick),
      coreMat,
    );
    bBoard.position.y = -legH / 2;
    const bQuad = createTexturedQuad(W, legH, faceMaterials.back);
    bQuad.rotation.y = Math.PI;
    bQuad.position.set(0, -legH / 2, -cardThick / 2 - 0.002);
    const bLeftEdge = createTexturedQuad(cardThick, legH, faceMaterials.left);
    bLeftEdge.rotation.y = -Math.PI / 2;
    bLeftEdge.position.set(-W / 2 - 0.002, -legH / 2, 0);
    const bRightEdge = createTexturedQuad(cardThick, legH, faceMaterials.right);
    bRightEdge.rotation.y = Math.PI / 2;
    bRightEdge.position.set(W / 2 + 0.002, -legH / 2, 0);
    backLeg.add(bBoard, bQuad, bLeftEdge, bRightEdge);

    const topApexStrip = createTexturedQuad(W, cardThick * 1.4, faceMaterials.top);
    topApexStrip.rotation.x = -Math.PI / 2;
    topApexStrip.position.set(0, legH * Math.cos(tiltAngle) + cardThick * 0.6, 0);

    const baseBridge = new THREE.Mesh(
      new THREE.BoxGeometry(W * 0.99, cardThick, halfSpread * 2),
      innerCreamMat,
    );
    baseBridge.position.y = cardThick / 2;
    const baseTopQuad = createTexturedQuad(
      W * 0.98,
      halfSpread * 1.9,
      faceMaterials.bottom,
    );
    baseTopQuad.rotation.x = -Math.PI / 2;
    baseTopQuad.position.y = cardThick + 0.002;
    const baseBottomQuad = createTexturedQuad(
      W * 0.98,
      halfSpread * 1.9,
      faceMaterials.bottom,
    );
    baseBottomQuad.rotation.x = Math.PI / 2;
    baseBottomQuad.position.y = -0.001;

    root.add(frontLeg, backLeg, topApexStrip, baseBridge, baseTopQuad, baseBottomQuad);

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      const a = 0.24 + t * 0.14;
      frontLeg.rotation.x = -a;
      backLeg.rotation.x = a;
      frontLeg.position.y = legH * Math.cos(a);
      backLeg.position.y = legH * Math.cos(a);
      topApexStrip.position.y = legH * Math.cos(a) + cardThick * 0.6;
    };
  } else if (archetype === 'rollup-standee') {
    const cassetteH = Math.max(0.08, H * 0.085);
    const cassetteD = Math.max(0.24, W * 0.36);

    // Anodized aluminium cassette housing + two swiveling feet + branded endcaps & base plate
    const cassetteW = W * 1.06;
    const cassette = new THREE.Mesh(
      new THREE.BoxGeometry(cassetteW, cassetteH, cassetteD),
      metallicMat,
    );
    cassette.position.y = cassetteH / 2;
    const casLeftCap = createTexturedQuad(cassetteD * 0.94, cassetteH * 0.9, faceMaterials.left);
    casLeftCap.rotation.y = -Math.PI / 2;
    casLeftCap.position.set(-cassetteW / 2 - 0.002, cassetteH / 2, 0);
    const casRightCap = createTexturedQuad(cassetteD * 0.94, cassetteH * 0.9, faceMaterials.right);
    casRightCap.rotation.y = Math.PI / 2;
    casRightCap.position.set(cassetteW / 2 + 0.002, cassetteH / 2, 0);
    const casTopQuad = createTexturedQuad(cassetteW * 0.96, cassetteD * 0.9, faceMaterials.bottom);
    casTopQuad.rotation.x = -Math.PI / 2;
    casTopQuad.position.set(0, cassetteH + 0.002, 0);
    const casBotQuad = createTexturedQuad(cassetteW * 0.96, cassetteD * 0.9, faceMaterials.bottom);
    casBotQuad.rotation.x = Math.PI / 2;
    casBotQuad.position.set(0, -0.001, 0);
    root.add(cassette, casLeftCap, casRightCap, casTopQuad, casBotQuad);

    for (const fx of [-W * 0.36, W * 0.36]) {
      const foot = new THREE.Mesh(
        new THREE.BoxGeometry(0.07, 0.018, cassetteD * 1.5),
        darkEdgeMat,
      );
      foot.position.set(fx, 0.009, 0);
      root.add(foot);
    }

    // Rear telescopic aluminium pole + top clamp rail
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.022, H + cassetteH, 16),
      metallicMat,
    );
    pole.position.set(0, (H + cassetteH) / 2, -0.05);
    root.add(pole);

    const bannerGroup = new THREE.Group();
    const bannerMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(W, H),
      faceMaterials.front,
    );
    bannerMesh.position.set(0, H / 2 + cassetteH, 0.005);
    const bannerBackMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(W, H),
      faceMaterials.back,
    );
    bannerBackMesh.rotation.y = Math.PI;
    bannerBackMesh.position.set(0, H / 2 + cassetteH, 0.001);

    const clampH = 0.052;
    const clampD = 0.050;
    const topClamp = new THREE.Mesh(
      new THREE.BoxGeometry(W * 1.03, clampH, clampD),
      metallicMat,
    );
    topClamp.position.set(0, H + cassetteH + 0.015, 0);
    const clampFrontQuad = createTexturedQuad(W * 1.01, clampH * 0.9, faceMaterials.top);
    clampFrontQuad.position.set(0, H + cassetteH + 0.015, clampD / 2 + 0.002);
    const clampTopQuad = createTexturedQuad(W * 1.01, clampD * 0.9, faceMaterials.top);
    clampTopQuad.rotation.x = -Math.PI / 2;
    clampTopQuad.position.set(0, H + cassetteH + 0.015 + clampH / 2 + 0.002, 0);

    bannerGroup.add(
      bannerMesh,
      bannerBackMesh,
      topClamp,
      clampFrontQuad,
      clampTopQuad,
    );
    root.add(bannerGroup);

    applyOpenAmount = (open) => {
      const scaleY = 1 - THREE.MathUtils.clamp(open, 0, 0.85);
      bannerMesh.scale.y = scaleY;
      bannerBackMesh.scale.y = scaleY;
      bannerMesh.position.y = (H * scaleY) / 2 + cassetteH;
      bannerBackMesh.position.y = (H * scaleY) / 2 + cassetteH;
      const topY = H * scaleY + cassetteH + 0.015;
      topClamp.position.y = topY;
      clampFrontQuad.position.y = topY;
      clampTopQuad.position.y = topY + clampH / 2 + 0.002;
    };
  } else if (archetype === 'desk-calendar') {
    const baseThick = 0.024;
    const standD = Math.max(0.55, H * 0.56);
    const baseStripH = H * 0.16;
    const legH = H + baseStripH;

    // Dark Kappa tent stand A-frame stopping cleanly inside the wiro spine channel
    const tentMat = darkEdgeMat;
    const standFront = new THREE.Mesh(
      new THREE.BoxGeometry(W, legH * 0.96, baseThick),
      tentMat,
    );
    standFront.position.set(0, legH * 0.465, standD * 0.2);
    standFront.rotation.x = -0.22;

    const standBack = new THREE.Mesh(
      new THREE.BoxGeometry(W, legH * 0.96, baseThick),
      tentMat,
    );
    standBack.position.set(0, legH * 0.465, -standD * 0.2);
    standBack.rotation.x = 0.22;

    const standBottom = new THREE.Mesh(
      new THREE.BoxGeometry(W, baseThick, standD * 0.92),
      tentMat,
    );
    standBottom.position.y = baseThick / 2;
    const standBottomQuad = createTexturedQuad(
      W * 0.96,
      standD * 0.86,
      faceMaterials.bottom,
    );
    standBottomQuad.rotation.x = Math.PI / 2;
    standBottomQuad.position.set(0, -0.001, 0);
    root.add(standFront, standBack, standBottom, standBottomQuad);

    // Slanted side edge strips showing stacked calendar leaves / Kappa board
    const sideL = createTexturedQuad(baseThick * 1.4, legH * 0.94, faceMaterials.left);
    sideL.rotation.y = -Math.PI / 2;
    sideL.rotation.x = -0.22;
    sideL.position.set(-W / 2 - 0.002, legH * 0.465, standD * 0.2);
    const sideR = createTexturedQuad(baseThick * 1.4, legH * 0.94, faceMaterials.right);
    sideR.rotation.y = Math.PI / 2;
    sideR.rotation.x = -0.22;
    sideR.position.set(W / 2 + 0.002, legH * 0.465, standD * 0.2);
    root.add(sideL, sideR);

    // Base branding strip mounted flush on front tent bottom (maps to faceMaterials.bottom)
    const baseStripQuad = createTexturedQuad(
      W * 0.96,
      baseStripH * 0.90,
      faceMaterials.bottom,
    );
    baseStripQuad.position.set(
      0,
      -(legH * 0.96) / 2 + baseStripH * 0.48,
      baseThick / 2 + 0.0025,
    );
    standFront.add(baseStripQuad);

    // Authentic 11-station Twin-Loop Chrome Wire-O Binding across the top spine
    const leafW = W * 0.96;
    const leafH = H * 0.87;
    const wiroY = legH * 0.945;
    const ringR = Math.max(0.046, Math.min(0.062, H * 0.058));
    const wireTube = Math.max(0.010, ringR * 0.225);
    const ringCenterY = wiroY + ringR * 0.34;

    // Slim recessed top spine cap sitting inside the wire core so coils wrap completely proud
    const spineCoreQuad = createTexturedQuad(W * 0.94, baseThick * 1.35, faceMaterials.top);
    spineCoreQuad.rotation.x = -Math.PI / 2;
    spineCoreQuad.position.set(0, wiroY + 0.002, 0);
    root.add(spineCoreQuad);

    const wiroAssembly = buildWiroCoilSection(
      DESK_WIRO_U,
      W,
      ringCenterY,
      0,
      ringR,
      wireTube,
    );
    root.add(wiroAssembly);

    const leafBackQuad = createTexturedQuad(
      W * 0.96,
      legH * 0.88,
      faceMaterials.back,
    );
    leafBackQuad.rotation.y = Math.PI;
    leafBackQuad.position.set(0, 0.015, -baseThick / 2 - 0.004);
    standBack.add(leafBackQuad);

    const sheetMats =
      calendarDeck && calendarDeck.materials.length === 12
        ? calendarDeck.materials
        : CALENDAR_2026_MONTHS.map(() => faceMaterials.front);
    const reverseMat = calendarDeck?.reverseMaterial ?? faceMaterials.back;

    const sheetCount = 12;
    const stackStep = 0.0026;
    const frontBaseZ = baseThick / 2 + 0.012;
    const backBaseZ = baseThick / 2 + 0.012;
    const hingeY = ringCenterY - ringR * 0.12;
    const frontTilt = -0.22;
    const backTilt = -(Math.PI * 2 - 0.22);

    const pageEntries: {
      pivot: THREE.Group;
      sheetHolder: THREE.Group;
      startZ: number;
      endZ: number;
    }[] = [];

    for (let m = 0; m < sheetCount; m++) {
      const pivot = new THREE.Group();
      pivot.position.set(0, hingeY, 0);

      const sheetHolder = new THREE.Group();
      const startZ = frontBaseZ + (sheetCount - 1 - m) * stackStep;
      const endZ = -(backBaseZ + m * stackStep);
      sheetHolder.position.set(0, -ringR * 0.46 - leafH / 2, startZ);

      const frontQ = createTexturedQuad(leafW, leafH, sheetMats[m]);
      frontQ.position.z = 0.0012;

      const backQ = createTexturedQuad(leafW, leafH, reverseMat);
      backQ.rotation.y = Math.PI;
      backQ.position.z = -0.0012;

      sheetHolder.add(frontQ, backQ);
      pivot.add(sheetHolder);
      pivot.rotation.x = frontTilt;
      root.add(pivot);

      pageEntries.push({ pivot, sheetHolder, startZ, endZ });
    }

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      const progress = t * (sheetCount - 1);
      for (let m = 0; m < sheetCount; m++) {
        const entry = pageEntries[m];
        const rawU = m < sheetCount - 1 ? THREE.MathUtils.clamp(progress - m, 0, 1) : 0;
        const eased = rawU * rawU * (3 - 2 * rawU);
        entry.pivot.rotation.x = THREE.MathUtils.lerp(frontTilt, backTilt, eased);
        // Smooth radial stack transition + gentle arc lift at top of wiro spine
        entry.sheetHolder.position.z =
          THREE.MathUtils.lerp(entry.startZ, entry.endZ, eased) +
          Math.sin(eased * Math.PI) * 0.025;
      }
    };
  } else if (archetype === 'wall-calendar') {
    const sheetThick = 0.011;
    const standStemH = 0.06;
    const midY = H / 2 + standStemH;
    const easelFrame = new THREE.Mesh(
      new THREE.BoxGeometry(W, H, sheetThick),
      coreMat,
    );
    easelFrame.position.set(0, midY, 0);

    const posterBackQuad = createTexturedQuad(W, H, faceMaterials.back);
    posterBackQuad.rotation.y = Math.PI;
    posterBackQuad.position.set(0, midY, -sheetThick / 2 - 0.0015);

    const sideLeftQuad = createTexturedQuad(sheetThick, H, faceMaterials.left);
    sideLeftQuad.rotation.y = -Math.PI / 2;
    sideLeftQuad.position.set(-W / 2 - 0.0015, midY, 0);
    const sideRightQuad = createTexturedQuad(sheetThick, H, faceMaterials.right);
    sideRightQuad.rotation.y = Math.PI / 2;
    sideRightQuad.position.set(W / 2 + 0.0015, midY, 0);

    // Real Fine 14-Loop Twin-Loop Chrome Wire-O Binding + Low-Profile Wire Hanger Hook
    const wiroY = H + standStemH;
    const ringR = Math.max(0.021, Math.min(0.028, W * 0.026));
    const wireTube = Math.max(0.0040, ringR * 0.165);
    const ringCenterY = wiroY + ringR * 0.18;

    const topSpineCap = createTexturedQuad(W * 0.992, sheetThick, faceMaterials.top);
    topSpineCap.rotation.x = -Math.PI / 2;
    topSpineCap.position.set(0, wiroY + 0.0015, 0);

    // Compact semicircular thumb-cut recess at top center of backing board
    const thumbCutDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(
        W * 0.024,
        W * 0.024,
        sheetThick * 1.05,
        24,
        1,
        false,
        -Math.PI * 0.5,
        Math.PI,
      ),
      punchMat,
    );
    thumbCutDisc.rotation.x = Math.PI / 2;
    thumbCutDisc.position.set(0, wiroY - 0.001, 0);

    // Left 7 twin-loop coils & Right 7 twin-loop coils (slim realistic wall-calendar Wire-O)
    const leftWiro = buildWiroCoilSection(
      WALL_WIRO_U.slice(0, 7),
      W,
      ringCenterY,
      0,
      ringR,
      wireTube,
    );
    const rightWiro = buildWiroCoilSection(
      WALL_WIRO_U.slice(7),
      W,
      ringCenterY,
      0,
      ringR,
      wireTube,
    );

    // Delicate chrome center wall hanger wire connecting the left & right Wire-O banks
    const hangerHalfW = W * 0.088;
    const hangerPeakY = ringCenterY + ringR * 1.48;
    const hangerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-hangerHalfW, ringCenterY + ringR * 0.12, -ringR * 0.78),
      new THREE.Vector3(-W * 0.068, ringCenterY + ringR * 0.36, -0.002),
      new THREE.Vector3(-W * 0.038, ringCenterY + ringR * 0.98, 0.002),
      new THREE.Vector3(0, hangerPeakY, 0.003),
      new THREE.Vector3(W * 0.038, ringCenterY + ringR * 0.98, 0.002),
      new THREE.Vector3(W * 0.068, ringCenterY + ringR * 0.36, -0.002),
      new THREE.Vector3(hangerHalfW, ringCenterY + ringR * 0.12, -ringR * 0.78),
    ]);
    const hangHookMesh = new THREE.Mesh(
      new THREE.TubeGeometry(hangerCurve, 36, wireTube * 1.0, 10, false),
      wiroMat,
    );

    // Neat anchor ferrules where hanger meets the Wire-O banks
    const anchorGeo = new THREE.CylinderGeometry(
      wireTube * 1.3,
      wireTube * 1.3,
      wireTube * 2.2,
      10,
    );
    const leftAnchor = new THREE.Mesh(anchorGeo, wiroMat);
    leftAnchor.rotation.z = Math.PI / 2;
    leftAnchor.position.set(-hangerHalfW, ringCenterY + ringR * 0.12, -ringR * 0.78);
    const rightAnchor = leftAnchor.clone();
    rightAnchor.position.x = hangerHalfW;

    const botTrimQuad = createTexturedQuad(W, sheetThick, faceMaterials.bottom);
    botTrimQuad.rotation.x = Math.PI / 2;
    botTrimQuad.position.set(0, standStemH - 0.0015, 0);

    root.add(
      easelFrame,
      posterBackQuad,
      sideLeftQuad,
      sideRightQuad,
      topSpineCap,
      thumbCutDisc,
      leftWiro,
      rightWiro,
      hangHookMesh,
      leftAnchor,
      rightAnchor,
      botTrimQuad,
    );

    // 12 Stacked Monthly Pages hinged directly through the slim twin-loop Wire-O rings (JAN..DEC 2026)
    const sheetMats =
      calendarDeck && calendarDeck.materials.length === 12
        ? calendarDeck.materials
        : CALENDAR_2026_MONTHS.map(() => faceMaterials.front);
    const reverseMat = calendarDeck?.reverseMaterial ?? faceMaterials.back;

    const sheetCount = 12;
    const stackStep = 0.0016;
    const frontStartOffset = sheetThick / 2 + 0.0025;
    const backEndOffset = sheetThick / 2 + 0.0035;
    const hingeY = ringCenterY - ringR * 0.08;
    const pageH = H * 0.982;
    const pageW = W * 0.992;

    const pageEntries: {
      pivot: THREE.Group;
      sheetHolder: THREE.Group;
      startZ: number;
      endZ: number;
    }[] = [];

    for (let m = 0; m < sheetCount; m++) {
      const pivot = new THREE.Group();
      pivot.position.set(0, hingeY, 0);

      const sheetHolder = new THREE.Group();
      const startZ = frontStartOffset + (sheetCount - 1 - m) * stackStep;
      const endZ = -(backEndOffset + m * stackStep);
      sheetHolder.position.set(0, -ringR * 0.34 - pageH / 2, startZ);

      const frontQ = createTexturedQuad(pageW, pageH, sheetMats[m]);
      frontQ.position.z = 0.001;

      const backQ = createTexturedQuad(pageW, pageH, reverseMat);
      backQ.rotation.y = Math.PI;
      backQ.position.z = -0.001;

      sheetHolder.add(frontQ, backQ);
      pivot.add(sheetHolder);
      root.add(pivot);

      pageEntries.push({ pivot, sheetHolder, startZ, endZ });
    }

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      const progress = t * (sheetCount - 1);
      for (let m = 0; m < sheetCount; m++) {
        const entry = pageEntries[m];
        const rawU = m < sheetCount - 1 ? THREE.MathUtils.clamp(progress - m, 0, 1) : 0;
        const eased = rawU * rawU * (3 - 2 * rawU);
        entry.pivot.rotation.x = -eased * (Math.PI * 2 - 0.06);
        entry.sheetHolder.position.z =
          THREE.MathUtils.lerp(entry.startZ, entry.endZ, eased) +
          Math.sin(eased * Math.PI) * 0.022;
      }
    };
  } else if (archetype === 'gum-pad') {
    const padThick = Math.max(0.15, D * 0.95);
    const tiltAngle = 0.55;
    const padGroup = new THREE.Group();

    const backingBoard = new THREE.Mesh(
      new THREE.BoxGeometry(W, 0.025, H),
      new THREE.MeshStandardMaterial({ color: '#9C7A54', roughness: 0.9 }),
    );
    backingBoard.position.y = 0.0125;

    const backBoardUnderQuad = createTexturedQuad(
      W * 0.98,
      H * 0.98,
      faceMaterials.back,
    );
    backBoardUnderQuad.rotation.set(Math.PI / 2, 0, Math.PI);
    backBoardUnderQuad.position.y = -0.002;

    const sheetStack = new THREE.Mesh(
      new THREE.BoxGeometry(W * 0.99, padThick, H * 0.99),
      new THREE.MeshStandardMaterial({ color: '#FBF9F4', roughness: 0.85 }),
    );
    sheetStack.position.y = 0.025 + padThick / 2;

    // Ruled sheet-stack Left & Right faces + bottom stack face
    const stackLeftQuad = createTexturedQuad(H * 0.99, padThick, faceMaterials.left);
    stackLeftQuad.rotation.y = -Math.PI / 2;
    stackLeftQuad.position.set(-W * 0.495 - 0.002, 0.025 + padThick / 2, 0);

    const stackRightQuad = createTexturedQuad(H * 0.99, padThick, faceMaterials.right);
    stackRightQuad.rotation.y = Math.PI / 2;
    stackRightQuad.position.set(W * 0.495 + 0.002, 0.025 + padThick / 2, 0);

    const stackBottomQuad = createTexturedQuad(
      W * 0.99,
      padThick + 0.02,
      faceMaterials.bottom,
    );
    stackBottomQuad.position.set(0, 0.015 + padThick / 2, H * 0.495 + 0.002);

    // Top gummed binding strip + textured top bind face
    const gumD = H * 0.075;
    const gumHeader = new THREE.Mesh(
      new THREE.BoxGeometry(W * 0.99, padThick + 0.015, gumD),
      new THREE.MeshStandardMaterial({ color: '#D8006C', roughness: 0.4 }),
    );
    gumHeader.position.set(0, 0.025 + padThick / 2, -H / 2 + gumD / 2);

    const gumTopQuad = createTexturedQuad(W * 0.99, gumD, faceMaterials.top);
    gumTopQuad.rotation.x = -Math.PI / 2;
    gumTopQuad.position.set(0, 0.034 + padThick, -H / 2 + gumD / 2);

    const gumRearQuad = createTexturedQuad(W * 0.99, padThick + 0.015, faceMaterials.top);
    gumRearQuad.rotation.y = Math.PI;
    gumRearQuad.position.set(0, 0.025 + padThick / 2, -H / 2 - 0.002);

    const topSheet = createTexturedQuad(W * 0.99, H * 0.99, faceMaterials.front);
    topSheet.rotation.x = -Math.PI / 2;
    topSheet.position.y = 0.026 + padThick + 0.002;

    padGroup.add(
      backingBoard,
      backBoardUnderQuad,
      sheetStack,
      stackLeftQuad,
      stackRightQuad,
      stackBottomQuad,
      gumHeader,
      gumTopQuad,
      gumRearQuad,
      topSheet,
    );
    padGroup.rotation.x = tiltAngle;
    padGroup.position.set(0, Math.sin(tiltAngle) * (H / 2) + 0.02, 0);
    root.add(padGroup);

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      topSheet.position.y = 0.026 + padThick + 0.002 + t * 0.04;
      topSheet.rotation.x = -Math.PI / 2 - t * 0.25;
    };
  } else if (archetype === 'dangler-drop') {
    // Authentic Overhead Suspended Ceiling/Aisle Circular Die-Cut Retail Dangler
    const discR = Math.min(W, H) * 0.45;
    const thick = 0.022;
    const discMidY = discR + 0.16;
    const grommetY = discMidY + discR * 0.87;
    const ceilingY = discMidY + discR + 0.34;
    const pivotY = ceilingY - 0.018;

    // Stationary brushed aluminum / PVC ceiling clip rail & suspension eyelet
    const ceilingClipBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.024, 0.048),
      metallicMat,
    );
    ceilingClipBar.position.set(0, ceilingY, 0);
    const ceilingClipHook = new THREE.Mesh(
      new THREE.TorusGeometry(0.013, 0.0035, 8, 16),
      metallicMat,
    );
    ceilingClipHook.position.set(0, pivotY, 0);
    root.add(ceilingClipBar, ceilingClipHook);

    // Suspended hanging card group pivoting directly from the ceiling clip hook
    const wobblerGroup = new THREE.Group();
    wobblerGroup.position.set(0, pivotY, 0);
    const relDiscMidY = discMidY - pivotY;
    const relGrommetY = grommetY - pivotY;

    const discBody = new THREE.Mesh(
      new THREE.CylinderGeometry(discR, discR, thick, 64),
      coreMat,
    );
    discBody.rotation.x = Math.PI / 2;
    discBody.position.y = relDiscMidY;

    // Die-cut rim edge mapped to top/right/bottom/left
    const rimArcs: { face: BoxFaceId; start: number }[] = [
      { face: 'top', start: -Math.PI / 4 },
      { face: 'right', start: Math.PI / 4 },
      { face: 'bottom', start: Math.PI * 0.75 },
      { face: 'left', start: -Math.PI * 0.75 },
    ];
    for (const arc of rimArcs) {
      const rim = new THREE.Mesh(
        new THREE.CylinderGeometry(
          discR + 0.0015,
          discR + 0.0015,
          thick,
          20,
          1,
          true,
          arc.start,
          Math.PI / 2,
        ),
        faceMaterials[arc.face],
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.y = relDiscMidY;
      wobblerGroup.add(rim);
    }

    const frontFace = new THREE.Mesh(
      new THREE.CircleGeometry(discR * 0.992, 64),
      faceMaterials.front,
    );
    frontFace.position.set(0, relDiscMidY, thick / 2 + 0.0015);

    const backFace = new THREE.Mesh(
      new THREE.CircleGeometry(discR * 0.992, 64),
      faceMaterials.back,
    );
    backFace.rotation.y = Math.PI;
    backFace.position.set(0, relDiscMidY, -thick / 2 - 0.0015);

    // Real punched hanging eyelet hole + chrome grommet ring at top of disc
    const grommetHole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.014, thick + 0.006, 18),
      punchMat,
    );
    grommetHole.rotation.x = Math.PI / 2;
    grommetHole.position.set(0, relGrommetY, 0);

    const grommetRingF = new THREE.Mesh(
      new THREE.TorusGeometry(0.016, 0.004, 10, 22),
      metallicMat,
    );
    grommetRingF.position.set(0, relGrommetY, thick / 2 + 0.002);
    const grommetRingB = grommetRingF.clone();
    grommetRingB.position.z = -thick / 2 - 0.002;

    // Fine clear nylon filament thread suspending the dangler from the ceiling clip
    const cordLen = Math.max(0.12, pivotY - grommetY);
    const cordMat = new THREE.MeshPhysicalMaterial({
      color: '#E5F2FF',
      roughness: 0.14,
      transmission: 0.55,
      transparent: true,
      opacity: 0.78,
    });
    const hangingCord = new THREE.Mesh(
      new THREE.CylinderGeometry(0.004, 0.004, cordLen, 10),
      cordMat,
    );
    hangingCord.position.set(0, -cordLen / 2, 0);

    wobblerGroup.add(
      discBody,
      frontFace,
      backFace,
      grommetHole,
      grommetRingF,
      grommetRingB,
      hangingCord,
    );
    root.add(wobblerGroup);

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      wobblerGroup.rotation.z = Math.sin(t * Math.PI) * 0.14;
      wobblerGroup.rotation.y = Math.sin(t * Math.PI * 2) * 0.22;
    };
  } else if (archetype === 'bunting-banner') {
    // Curved sagging garland cord with 12 die-cut triangular pennants fanned perpendicularly along the arc (no poles)
    const span = 2.38;
    const halfSpan = span * 0.5;
    const tailExt = 0.15;
    const topY = 1.06;
    const sagY = 0.54;
    const garlandPoint = (x: number) => {
      const xn = x / halfSpan;
      return new THREE.Vector3(
        x,
        topY - sagY * (1 - xn * xn),
        0.025 * Math.max(0, 1 - xn * xn),
      );
    };

    const fullPts: THREE.Vector3[] = [];
    for (let k = 0; k <= 36; k++) {
      const x = -(halfSpan + tailExt) + ((span + tailExt * 2) * k) / 36;
      fullPts.push(garlandPoint(x));
    }
    const stringCurve = new THREE.CatmullRomCurve3(fullPts);
    const stringMesh = new THREE.Mesh(
      new THREE.TubeGeometry(stringCurve, 72, 0.006, 8, false),
      darkEdgeMat,
    );
    root.add(stringMesh);

    const innerPts: THREE.Vector3[] = [];
    for (let k = 0; k <= 36; k++) {
      const x = -halfSpan + (span * k) / 36;
      innerPts.push(garlandPoint(x));
    }
    const innerCurve = new THREE.CatmullRomCurve3(innerPts);

    const flagCount = 12;
    const flagRatio = THREE.MathUtils.clamp(H / Math.max(0.1, W), 1.24, 1.56);
    const flagThick = 0.0085;
    const ht = flagThick * 0.5;

    for (let idx = 0; idx < flagCount; idx++) {
      const u0 = idx / flagCount + 0.0018;
      const u1 = (idx + 1) / flagCount - 0.0018;
      const pL = innerCurve.getPointAt(u0);
      const pR = innerCurve.getPointAt(u1);
      const chord = new THREE.Vector3().subVectors(pR, pL);
      const chordW = chord.length();
      // Downward perpendicular normal in XY plane fans flags radially around the sagging garland curve
      const downDir = new THREE.Vector3(chord.y, -chord.x, 0).normalize();
      const midTop = new THREE.Vector3().addVectors(pL, pR).multiplyScalar(0.5);
      const swayZ = (idx % 2 === 0 ? 1 : -1) * 0.0035;
      const pTip = midTop
        .clone()
        .addScaledVector(downDir, chordW * flagRatio)
        .add(new THREE.Vector3(0, 0, swayZ));

      const eLeft = new THREE.Vector3().subVectors(pTip, pL);
      const frontN = new THREE.Vector3().crossVectors(eLeft, chord).normalize();

      const fL = pL.clone().addScaledVector(frontN, ht);
      const fR = pR.clone().addScaledVector(frontN, ht);
      const fT = pTip.clone().addScaledVector(frontN, ht);
      const bL = pL.clone().addScaledVector(frontN, -ht);
      const bR = pR.clone().addScaledVector(frontN, -ht);
      const bT = pTip.clone().addScaledVector(frontN, -ht);

      const frontGeo = new THREE.BufferGeometry();
      frontGeo.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(
          [fL.x, fL.y, fL.z, fT.x, fT.y, fT.z, fR.x, fR.y, fR.z],
          3,
        ),
      );
      frontGeo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 1, 0.5, 0, 1, 1], 2));
      frontGeo.setIndex([0, 1, 2]);
      frontGeo.computeVertexNormals();
      const frontTri = new THREE.Mesh(frontGeo, faceMaterials.front);

      const backGeo = new THREE.BufferGeometry();
      backGeo.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(
          [bR.x, bR.y, bR.z, bT.x, bT.y, bT.z, bL.x, bL.y, bL.z],
          3,
        ),
      );
      backGeo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 1, 0.5, 0, 1, 1], 2));
      backGeo.setIndex([0, 1, 2]);
      backGeo.computeVertexNormals();
      const backTri = new THREE.Mesh(backGeo, faceMaterials.back);

      const leftEdge = createQuadFromCorners(
        [bT.x, bT.y, bT.z],
        [fT.x, fT.y, fT.z],
        [bL.x, bL.y, bL.z],
        [fL.x, fL.y, fL.z],
        faceMaterials.left,
      );
      const rightEdge = createQuadFromCorners(
        [fT.x, fT.y, fT.z],
        [bT.x, bT.y, bT.z],
        [fR.x, fR.y, fR.z],
        [bR.x, bR.y, bR.z],
        faceMaterials.right,
      );
      const topEdge = createQuadFromCorners(
        [fL.x, fL.y, fL.z],
        [fR.x, fR.y, fR.z],
        [bL.x, bL.y, bL.z],
        [bR.x, bR.y, bR.z],
        faceMaterials.top,
      );

      root.add(frontTri, backTri, leftEdge, rightEdge, topEdge);
    }
  } else if (archetype === 'promo-pen') {
    const barrelR = 0.068;
    const penCenterY = 0.165;

    const createHorizontalBarrelSegment = (
      rTop: number,
      rBot: number,
      segH: number,
      thetaStart: number,
      thetaLength: number,
      mat: THREE.Material,
      backRead: boolean,
    ) => {
      const segGeo = new THREE.CylinderGeometry(
        rTop,
        rBot,
        segH,
        28,
        1,
        true,
        thetaStart,
        thetaLength,
      );
      const uvAttr = segGeo.attributes.uv as THREE.BufferAttribute;
      for (let i = 0; i < uvAttr.count; i++) {
        const gu = uvAttr.getX(i);
        const gv = uvAttr.getY(i);
        if (backRead) {
          uvAttr.setXY(i, gv, 1 - gu);
        } else {
          uvAttr.setXY(i, 1 - gv, gu);
        }
      }
      uvAttr.needsUpdate = true;
      return new THREE.Mesh(segGeo, mat);
    };

    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: '#E4E7ED',
      roughness: 0.14,
      metalness: 0.94,
      clearcoat: 0.55,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.45,
    });
    const rubberGripMat = new THREE.MeshStandardMaterial({
      color: '#171A22',
      roughness: 0.88,
      metalness: 0.05,
    });
    const slateStandMat = new THREE.MeshStandardMaterial({
      color: '#1B1F29',
      roughness: 0.72,
      metalness: 0.18,
    });

    // ── Sculpted Architectural Pen Cradle Stand ──
    const standBaseShape = new THREE.Shape();
    const bw = 0.58;
    const bd = 0.19;
    const br = 0.022;
    standBaseShape.moveTo(-bw + br, -bd);
    standBaseShape.lineTo(bw - br, -bd);
    standBaseShape.quadraticCurveTo(bw, -bd, bw, -bd + br);
    standBaseShape.lineTo(bw, bd - br);
    standBaseShape.quadraticCurveTo(bw, bd, bw - br, bd);
    standBaseShape.lineTo(-bw + br, bd);
    standBaseShape.quadraticCurveTo(-bw, bd, -bw, bd - br);
    standBaseShape.lineTo(-bw, -bd + br);
    standBaseShape.quadraticCurveTo(-bw, -bd, -bw + br, -bd);

    const basePlinthGeo = new THREE.ExtrudeGeometry(standBaseShape, {
      depth: 0.036,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
    });
    basePlinthGeo.rotateX(Math.PI / 2);
    const basePlinth = new THREE.Mesh(basePlinthGeo, slateStandMat);
    basePlinth.position.set(0, 0.044, 0);
    root.add(basePlinth);

    // Two grooved U-saddles physically cradling the pen barrel cleanly
    const buildCradleSaddle = (xPos: number, cradleR: number) => {
      const sShape = new THREE.Shape();
      const hw = cradleR + 0.024;
      const topH = penCenterY - 0.038;
      const cupBottom = penCenterY - cradleR - 0.002;
      sShape.moveTo(-hw, 0.038);
      sShape.lineTo(hw, 0.038);
      sShape.lineTo(hw * 0.84, topH + 0.032);
      sShape.lineTo(cradleR * 0.92, topH + 0.032);
      sShape.absarc(0, penCenterY, cradleR + 0.002, -0.18, Math.PI + 0.18, true);
      sShape.lineTo(-hw * 0.84, topH + 0.032);
      sShape.closePath();
      const sGeo = new THREE.ExtrudeGeometry(sShape, {
        depth: 0.036,
        bevelEnabled: true,
        bevelThickness: 0.003,
        bevelSize: 0.003,
        bevelSegments: 2,
      });
      sGeo.translate(0, 0, -0.018);
      sGeo.rotateY(Math.PI / 2);
      const mesh = new THREE.Mesh(sGeo, chromeMat);
      mesh.position.set(xPos, 0, -0.005);
      // Avoid clipping if saddle cup is too shallow by lifting gently
      if (cupBottom < 0.04) mesh.position.y = 0.04 - cupBottom;
      return mesh;
    };
    root.add(buildCradleSaddle(-0.34, barrelR * 1.0));
    root.add(buildCradleSaddle(0.24, barrelR * 0.95));

    // Tilted Front Display Nameplate + Bottom Under-Base Spec Plate
    const plaqueGroup = new THREE.Group();
    plaqueGroup.position.set(0, 0.094, 0.166);
    plaqueGroup.rotation.x = -0.52;
    const plaqueBacking = new THREE.Mesh(
      new THREE.BoxGeometry(0.64, 0.165, 0.012),
      chromeMat,
    );
    const plaqueFace = createTexturedQuad(0.62, 0.155, faceMaterials.bottom);
    plaqueFace.position.z = 0.007;
    plaqueGroup.add(plaqueBacking, plaqueFace);
    const underBasePlate = createTexturedQuad(0.76, 0.24, faceMaterials.bottom);
    underBasePlate.rotation.x = Math.PI / 2;
    underBasePlate.position.set(0, -0.001, 0);
    root.add(plaqueGroup, underBasePlate);

    // ── Executive Ballpoint Click Pen Assembly (aligned horizontally along World X) ──
    const penGroup = new THREE.Group();
    penGroup.position.set(0.02, penCenterY, 0);
    penGroup.rotation.z = Math.PI / 2;
    penGroup.rotation.x = 0;

    // 1. Main Imprintable Barrel Sleeve (4 horizontal UV-mapped panels covering 360°)
    const mainBarrelLen = 0.68;
    const mainBarrelCenterY = 0.065; // spans y = +0.405 (left/plunger) to y = -0.275 (right/mid)
    const barrelArcs: { face: BoxFaceId; start: number; len: number; backRead: boolean }[] = [
      { face: 'front', start: -Math.PI * (60 / 180), len: Math.PI * (120 / 180), backRead: false },
      { face: 'top', start: Math.PI * (60 / 180), len: Math.PI * (60 / 180), backRead: false },
      { face: 'back', start: Math.PI * (120 / 180), len: Math.PI * (120 / 180), backRead: true },
      { face: 'left', start: -Math.PI * (120 / 180), len: Math.PI * (60 / 180), backRead: false },
    ];
    for (const arc of barrelArcs) {
      const seg = createHorizontalBarrelSegment(
        barrelR,
        barrelR * 0.96,
        mainBarrelLen,
        arc.start,
        arc.len,
        faceMaterials[arc.face],
        arc.backRead,
      );
      seg.position.y = mainBarrelCenterY;
      penGroup.add(seg);
    }

    // 2. Plunger Collar, Twin Chrome Rings & Stepped Click Mechanism (left end: y = +0.405 .. +0.72)
    const clipCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(barrelR * 1.02, barrelR * 1.01, 0.062, 32),
      chromeMat,
    );
    clipCollar.position.y = 0.436;
    const collarRingTop = new THREE.Mesh(
      new THREE.TorusGeometry(barrelR * 1.025, 0.0045, 10, 32),
      chromeMat,
    );
    collarRingTop.rotation.x = Math.PI / 2;
    collarRingTop.position.y = 0.466;
    const collarRingBot = new THREE.Mesh(
      new THREE.TorusGeometry(barrelR * 1.015, 0.0045, 10, 32),
      chromeMat,
    );
    collarRingBot.rotation.x = Math.PI / 2;
    collarRingBot.position.y = 0.406;

    const plungerNeck = new THREE.Mesh(
      new THREE.CylinderGeometry(barrelR * 0.72, barrelR * 0.94, 0.06, 32),
      chromeMat,
    );
    plungerNeck.position.y = 0.495;
    const plungerBtn = new THREE.Mesh(
      new THREE.CylinderGeometry(barrelR * 0.56, barrelR * 0.66, 0.14, 32),
      chromeMat,
    );
    plungerBtn.position.y = 0.59;
    const plungerDome = new THREE.Mesh(
      new THREE.SphereGeometry(barrelR * 0.56, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.5),
      chromeMat,
    );
    plungerDome.scale.y = 0.38;
    plungerDome.position.y = 0.66;
    penGroup.add(clipCollar, collarRingTop, collarRingBot, plungerNeck, plungerBtn, plungerDome);

    // 3. Sculpted Bent Spring-Steel Pocket Clip mounted cleanly along TOP (+X_local = World +Y)
    const clipShape = new THREE.Shape();
    clipShape.moveTo(barrelR * 0.92, 0.448);
    clipShape.lineTo(barrelR * 1.46, 0.448);
    clipShape.quadraticCurveTo(barrelR * 1.58, 0.448, barrelR * 1.56, 0.37);
    clipShape.lineTo(barrelR * 1.44, 0.06);
    clipShape.quadraticCurveTo(barrelR * 1.38, -0.015, barrelR * 1.12, -0.01);
    clipShape.quadraticCurveTo(barrelR * 1.04, -0.005, barrelR * 1.08, 0.045);
    clipShape.lineTo(barrelR * 1.24, 0.065);
    clipShape.lineTo(barrelR * 1.32, 0.365);
    clipShape.quadraticCurveTo(barrelR * 1.32, 0.408, barrelR * 0.92, 0.412);
    clipShape.closePath();

    const clipGeo = new THREE.ExtrudeGeometry(clipShape, {
      depth: 0.028,
      bevelEnabled: true,
      bevelThickness: 0.003,
      bevelSize: 0.0025,
      bevelSegments: 3,
    });
    clipGeo.translate(0, 0, -0.014);
    const clipMesh = new THREE.Mesh(clipGeo, chromeMat);
    penGroup.add(clipMesh);

    // 4. Mid-Barrel Chrome Divider Ring (y = -0.275)
    const midBand = new THREE.Mesh(
      new THREE.CylinderGeometry(barrelR * 0.975, barrelR * 0.965, 0.022, 32),
      chromeMat,
    );
    midBand.position.y = -0.285;
    penGroup.add(midBand);

    // 5. Contoured Ergonomic Grip Sleeve (y = -0.296 .. -0.506) with Tactile Rubber Rings
    const gripLen = 0.21;
    const gripCenterY = -0.401;
    const gripFront = createHorizontalBarrelSegment(
      barrelR * 0.96,
      barrelR * 0.87,
      gripLen,
      -Math.PI / 2,
      Math.PI,
      faceMaterials.right,
      false,
    );
    gripFront.position.y = gripCenterY;
    const gripBack = createHorizontalBarrelSegment(
      barrelR * 0.96,
      barrelR * 0.87,
      gripLen,
      Math.PI / 2,
      Math.PI,
      faceMaterials.right,
      true,
    );
    gripBack.position.y = gripCenterY;
    penGroup.add(gripFront, gripBack);

    for (const [idx, ry] of [-0.445, -0.468, -0.491].entries()) {
      const rRadius = barrelR * (0.902 - idx * 0.014);
      const gripRing = new THREE.Mesh(
        new THREE.TorusGeometry(rRadius, 0.0036, 10, 32),
        rubberGripMat,
      );
      gripRing.rotation.x = Math.PI / 2;
      gripRing.position.y = ry;
      penGroup.add(gripRing);
    }

    // 6. Chrome Front Ferrule, Curved Ogive Nose Cone, Fine Nib & Carbide Ink Ball
    const noseFerrule = new THREE.Mesh(
      new THREE.CylinderGeometry(barrelR * 0.88, barrelR * 0.85, 0.022, 32),
      chromeMat,
    );
    noseFerrule.position.y = -0.516;

    const ogivePts: THREE.Vector2[] = [];
    for (let i = 16; i >= 0; i--) {
      const t = i / 16;
      const py = -0.526 - t * 0.21;
      // Smooth curved executive bullet-ogive taper (bottom-to-top for outward Lathe normals)
      const pr = barrelR * 0.84 * Math.pow(1 - t * 0.78, 0.78);
      ogivePts.push(new THREE.Vector2(pr, py));
    }
    const ogiveCone = new THREE.Mesh(new THREE.LatheGeometry(ogivePts, 32), chromeMat);

    const writingNib = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0085, 0.0135, 0.044, 20),
      chromeMat,
    );
    writingNib.position.y = -0.756;

    const inkBall = new THREE.Mesh(
      new THREE.SphereGeometry(0.0085, 16, 12),
      rubberGripMat,
    );
    inkBall.position.y = -0.78;

    penGroup.add(noseFerrule, ogiveCone, writingNib, inkBall);
    root.add(penGroup);
  }

  enableShadowsRecursive(root, true, true);
  root.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      if (child.userData?.noSelfShadow) child.receiveShadow = false;
      if (child.userData?.noCastShadow) child.castShadow = false;
    }
  });
  return { root, applyOpenAmount };
}

export const Mockup3DViewport = forwardRef<
  Mockup3DViewportHandle,
  Mockup3DViewportProps
>(function Mockup3DViewport(
  {
    archetype,
    dimensions,
    productName,
    sizeLabel,
    faceArtworks,
    finish,
    backdrop,
    openAmount,
    autoRotate,
    cameraPresetSignal,
    calendarAccentColor = '#D8006C',
    isPrecomposedCalendarFront = true,
    calendarMonthPhotos,
    artworkOrientation,
    sizeId,
    onWebGLError,
  },
  ref,
) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const modelHolderRef = useRef<THREE.Group | null>(null);
  const shadowDiscRef = useRef<THREE.Mesh | null>(null);
  const animRefsRef = useRef<AnimatedModelRefs | null>(null);

  const isSoftwareGlRef = useRef<boolean>(false);
  const dimensionsRef = useRef<NormalizedBoxDimensions>(dimensions);
  dimensionsRef.current = dimensions;
  const openTargetRef = useRef<number>(openAmount);
  const currentOpenRef = useRef<number>(openAmount);
  const autoRotateRef = useRef<boolean>(autoRotate);
  const prevAutoRotateRef = useRef<boolean>(autoRotate);
  const resetSpinToZeroRef = useRef<boolean>(false);
  const cameraTargetPosRef = useRef<THREE.Vector3 | null>(null);
  const cameraTargetLookRef = useRef<THREE.Vector3 | null>(null);

  const imageCacheRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const faceCanvasesRef = useRef<Record<BoxFaceId, HTMLCanvasElement> | null>(
    null,
  );
  const faceTexturesRef = useRef<Record<BoxFaceId, THREE.CanvasTexture> | null>(
    null,
  );
  const faceMaterialsRef = useRef<Record<BoxFaceId, THREE.Material> | null>(
    null,
  );
  const calendarDeckRef = useRef<CalendarDeckAssets | null>(null);
  const latestCalendarMonthPhotosRef = useRef<(string | null)[] | undefined>(
    calendarMonthPhotos,
  );
  latestCalendarMonthPhotosRef.current = calendarMonthPhotos;

  const requestRenderRef = useRef<() => void>(() => {});

  const getPresetVectors = (preset: CameraPreset) => {
    const dim = dimensionsRef.current;
    const isCal = archetype === 'desk-calendar' || archetype === 'wall-calendar';
    const isDangler = archetype === 'dangler-drop';
    const isCarryBag = archetype === 'carry-bag';
    const isPromoPen = archetype === 'promo-pen';
    const isBunting = archetype === 'bunting-banner';
    const calPadY = isCal ? 0.32 : isDangler ? 0.44 : isCarryBag ? 0.34 : 0.14;
    const targetY = isPromoPen
      ? 0.14
      : isBunting
        ? 0.72
        : Math.max(0.24, dim.height * 0.5 + (isCal || isCarryBag ? 0.08 : isDangler ? 0.10 : 0));
    const aspect = Math.max(0.38, cameraRef.current?.aspect || 1.35);
    const halfTan = Math.tan((18 * Math.PI) / 180);

    const hFill = aspect < 0.85 ? 0.64 : 0.76;
    const fitFaceDist = (fw: number, fh: number, fd: number) => {
      const distV = fh / (2 * halfTan * 0.72);
      const distH = fw / (2 * halfTan * aspect * hFill);
      return fd * 0.5 + Math.max(distV, distH, 1.25);
    };

    const isGumPad = archetype === 'gum-pad';
    const isSlimVertical = archetype === 'booklet' || archetype === 'wall-calendar';
    const isShrinkFilm = archetype === 'shrink-sleeve';

    if (preset === 'front') {
      const d = isPromoPen
        ? fitFaceDist(1.66, 0.42, 0.42)
        : isBunting
          ? fitFaceDist(2.92, 1.38, 0.30)
          : fitFaceDist(dim.width, dim.height + calPadY, dim.depth);
      if (isShrinkFilm) {
        return {
          pos: new THREE.Vector3(d * 0.06, targetY + d * 0.30, d * 0.96),
          look: new THREE.Vector3(0, targetY * 0.88, 0),
        };
      }
      if (isGumPad) {
        return {
          pos: new THREE.Vector3(0, targetY + d * 0.44, d * 0.88),
          look: new THREE.Vector3(0, targetY * 0.92, 0),
        };
      }
      return {
        pos: new THREE.Vector3(0, targetY + (isPromoPen ? 0.12 : 0.04), d),
        look: new THREE.Vector3(0, targetY, 0),
      };
    }
    if (preset === 'back') {
      const d = isPromoPen
        ? fitFaceDist(1.66, 0.42, 0.42)
        : isBunting
          ? fitFaceDist(2.92, 1.38, 0.30)
          : fitFaceDist(dim.width, dim.height + calPadY, dim.depth);
      if (isShrinkFilm) {
        return {
          pos: new THREE.Vector3(-d * 0.04, targetY + d * 0.28, -d * 0.96),
          look: new THREE.Vector3(0, targetY * 0.88, 0),
        };
      }
      if (isGumPad) {
        return {
          pos: new THREE.Vector3(0, Math.max(0.12, targetY * 0.34), -d * 0.94),
          look: new THREE.Vector3(0, targetY * 0.92, 0),
        };
      }
      return {
        pos: new THREE.Vector3(0, targetY + (isPromoPen ? 0.12 : 0.04), -d),
        look: new THREE.Vector3(0, targetY, 0),
      };
    }
    if (preset === 'left') {
      if (isPromoPen) {
        return {
          pos: new THREE.Vector3(-1.32, targetY + 0.34, 0.98),
          look: new THREE.Vector3(-0.08, targetY + 0.02, 0),
        };
      }
      if (isBunting) {
        const d = fitFaceDist(0.65, 1.15, 2.55);
        return {
          pos: new THREE.Vector3(-d, targetY + 0.06, 0.22),
          look: new THREE.Vector3(0, targetY, 0),
        };
      }
      const d = fitFaceDist(dim.depth, dim.height + calPadY, dim.width);
      return {
        pos: new THREE.Vector3(-d, targetY + (isShrinkFilm ? d * 0.24 : 0.05), 0.06),
        look: new THREE.Vector3(0, targetY * (isShrinkFilm ? 0.9 : 1), 0),
      };
    }
    if (preset === 'right') {
      if (isPromoPen) {
        return {
          pos: new THREE.Vector3(1.32, targetY + 0.28, 0.98),
          look: new THREE.Vector3(0.08, targetY + 0.02, 0),
        };
      }
      if (isBunting) {
        const d = fitFaceDist(0.65, 1.15, 2.55);
        return {
          pos: new THREE.Vector3(d, targetY + 0.06, 0.22),
          look: new THREE.Vector3(0, targetY, 0),
        };
      }
      const d = fitFaceDist(dim.depth, dim.height + calPadY, dim.width);
      return {
        pos: new THREE.Vector3(d, targetY + (isShrinkFilm ? d * 0.24 : 0.05), 0.06),
        look: new THREE.Vector3(0, targetY * (isShrinkFilm ? 0.9 : 1), 0),
      };
    }
    if (preset === 'top') {
      if (isBunting) {
        const dTop = fitFaceDist(2.68, 0.72, 1.12) + 0.25;
        return {
          pos: new THREE.Vector3(0.01, targetY + dTop * 0.92, dTop * 0.28),
          look: new THREE.Vector3(0, targetY, 0),
        };
      }
      if (isCarryBag) {
        // Elevated top-down view frames all 4 sides, inner cuffs, handles & reinforced bottom card cleanly
        const topDist = Math.max(
          fitFaceDist(dim.width * 1.25, dim.depth * 1.35 + dim.height * 0.65, dim.height),
          fitFaceDist(dim.width * 1.25, dim.height * 1.35, dim.depth) * 1.05,
          2.25,
        );
        return {
          pos: new THREE.Vector3(topDist * 0.24, targetY + topDist * 0.96, topDist * 0.34),
          look: new THREE.Vector3(0, targetY * 0.78, 0),
        };
      }
      if (isPromoPen) {
        const d = fitFaceDist(1.66, 0.44, 0.35);
        return {
          pos: new THREE.Vector3(0.02, targetY + d * 0.92, d * 0.28),
          look: new THREE.Vector3(0, targetY * 0.85, 0),
        };
      }
      if (isSlimVertical) {
        const topLookY = dim.height * 0.88;
        const dTop = fitFaceDist(dim.width, Math.max(0.28, dim.depth), 0.28);
        return {
          pos: new THREE.Vector3(0.01, topLookY + dTop * 0.96, dTop * 0.14),
          look: new THREE.Vector3(0, topLookY, 0),
        };
      }
      if (isShrinkFilm) {
        const dTop = fitFaceDist(dim.width * 1.15, dim.depth * 1.25, dim.height) + targetY * 0.65;
        return {
          pos: new THREE.Vector3(0.01, dTop + targetY * 0.5, 0.14),
          look: new THREE.Vector3(0, targetY * 0.72, -0.06),
        };
      }
      const d = fitFaceDist(dim.width, dim.depth, dim.height) + targetY * 0.45;
      return {
        pos: new THREE.Vector3(0.01, d + targetY * 0.5, 0.14),
        look: new THREE.Vector3(0, targetY * 0.76, 0),
      };
    }
    if (preset === 'bottom') {
      if (isBunting) {
        const dBot = fitFaceDist(2.68, 0.72, 1.12);
        return {
          pos: new THREE.Vector3(0.01, targetY - dBot * 0.90, dBot * 0.28),
          look: new THREE.Vector3(0, targetY, 0),
        };
      }
      if (isGumPad) {
        const dPad = fitFaceDist(dim.width * 1.18, dim.height * 1.18, dim.depth);
        return {
          pos: new THREE.Vector3(0.01, -dPad * 0.88, -dPad * 0.42),
          look: new THREE.Vector3(0, targetY * 0.72, 0),
        };
      }
      if (isSlimVertical) {
        const dBot = fitFaceDist(dim.width, Math.max(0.28, dim.depth), 0.28);
        return {
          pos: new THREE.Vector3(0.01, -dBot * 0.98, dBot * 0.06),
          look: new THREE.Vector3(0, 0.02, 0),
        };
      }
      if (isShrinkFilm) {
        const dBot = fitFaceDist(dim.width * 1.15, dim.depth * 1.22, dim.height);
        return {
          pos: new THREE.Vector3(0.01, -dBot * 0.96, dBot * 0.16),
          look: new THREE.Vector3(0, 0.02, -0.06),
        };
      }
      const d = isPromoPen
        ? fitFaceDist(1.35, 0.45, 0.35)
        : fitFaceDist(dim.width, dim.depth, dim.height);
      return {
        pos: new THREE.Vector3(0.01, -d * 0.96, d * 0.20),
        look: new THREE.Vector3(0, 0.02, 0),
      };
    }

    if (isPromoPen) {
      const d = fitFaceDist(1.68, 0.46, 0.45);
      return {
        pos: new THREE.Vector3(d * 0.46, targetY + d * 0.30, d * 0.82),
        look: new THREE.Vector3(0, targetY + 0.01, 0),
      };
    }

    if (isBunting) {
      const vertExtent = 1.46;
      const horizExtent = 2.86;
      const heroDist = Math.max(
        vertExtent / (2 * halfTan * 0.72),
        horizExtent / (2 * halfTan * aspect * (aspect < 0.85 ? 0.62 : 0.76)),
        2.6,
      );
      return {
        pos: new THREE.Vector3(
          heroDist * 0.22,
          targetY + heroDist * 0.11,
          heroDist * 0.96,
        ),
        look: new THREE.Vector3(0, targetY, 0),
      };
    }

    if (isShrinkFilm) {
      const vertExtent = dim.height * 1.05 + dim.depth * 0.42;
      const horizExtent = dim.width * 1.14;
      const heroDist = Math.max(
        vertExtent / (2 * halfTan * 0.76),
        horizExtent / (2 * halfTan * aspect * (aspect < 0.85 ? 0.66 : 0.80)),
        2.1,
      );
      return {
        pos: new THREE.Vector3(
          heroDist * 0.16,
          targetY + heroDist * 0.33,
          heroDist * 0.94,
        ),
        look: new THREE.Vector3(0, targetY * 0.88, 0),
      };
    }

    const vertExtent =
      dim.height * 0.96 +
      Math.max(dim.width, dim.depth) * 0.42 +
      (isCal ? 0.28 : isDangler ? 0.36 : isCarryBag ? 0.32 : 0.16);
    const horizExtent = Math.hypot(dim.width, dim.depth) * 1.02;
    const heroDist = Math.max(
      vertExtent / (2 * halfTan * 0.74),
      horizExtent / (2 * halfTan * aspect * (aspect < 0.85 ? 0.64 : 0.78)),
      1.85,
    );
    return {
      pos: new THREE.Vector3(
        heroDist * 0.62,
        targetY + heroDist * 0.36,
        heroDist * 0.76,
      ),
      look: new THREE.Vector3(0, targetY, 0),
    };
  };

  useImperativeHandle(ref, () => ({
    capturePngDataUrl: () => {
      const renderer = rendererRef.current;
      const scene = sceneRef.current;
      const camera = cameraRef.current;
      if (!renderer || !scene || !camera) return null;
      renderer.render(scene, camera);
      return renderer.domElement.toDataURL('image/png');
    },
    setCameraPreset: (preset: CameraPreset) => {
      const { pos, look } = getPresetVectors(preset);
      if (isSoftwareGlRef.current && cameraRef.current && controlsRef.current) {
        cameraRef.current.position.copy(pos);
        controlsRef.current.target.copy(look);
        controlsRef.current.update();
        requestRenderRef.current();
      } else {
        cameraTargetPosRef.current = pos;
        cameraTargetLookRef.current = look;
        requestRenderRef.current();
      }
    },
    resetCamera: () => {
      const { pos, look } = getPresetVectors('hero');
      if (isSoftwareGlRef.current && cameraRef.current && controlsRef.current) {
        cameraRef.current.position.copy(pos);
        controlsRef.current.target.copy(look);
        controlsRef.current.update();
        requestRenderRef.current();
      } else {
        cameraTargetPosRef.current = pos;
        cameraTargetLookRef.current = look;
        requestRenderRef.current();
      }
    },
    zoomBy: (factor: number) => {
      const camera = cameraRef.current;
      const controls = controlsRef.current;
      if (!camera || !controls) return;
      const offset = camera.position.clone().sub(controls.target);
      const nextDist = THREE.MathUtils.clamp(
        offset.length() * factor,
        controls.minDistance,
        controls.maxDistance,
      );
      offset.setLength(nextDist);
      cameraTargetPosRef.current = null;
      cameraTargetLookRef.current = null;
      camera.position.copy(controls.target).add(offset);
      controls.update();
      requestRenderRef.current();
    },
  }));

  // Initialize Three.js WebGL stage once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    isSoftwareGlRef.current = isSoftwareGl;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      onWebGLError?.('WebGL 3D acceleration is unavailable in this browser.');
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);
    renderer.setSize(width, height, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.dataset.testid = 'mockup-3d-canvas';

    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(getBackdropHex(backdrop));
    sceneRef.current = scene;

    // PMREM studio IBL environment scaled cleanly so artwork ink stays rich & contrasty
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.30;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.08, 40);
    const initVecs = getPresetVectors('hero');
    camera.position.copy(initVecs.pos);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(initVecs.look);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 0.65;
    controls.maxDistance = 8.5;
    controls.maxPolarAngle = Math.PI * 0.992;
    controls.minPolarAngle = 0.02;
    controls.update();
    controlsRef.current = controls;

    // Balanced High-Clarity Studio Lighting Rig (prevents washed-out glare on front & shadows on back/bottom)
    const keyLight = new THREE.DirectionalLight('#FFF8EE', 1.04);
    keyLight.position.set(2.4, 3.8, 4.1);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(2048, 2048);
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 14;
      keyLight.shadow.camera.left = -2.6;
      keyLight.shadow.camera.right = 2.6;
      keyLight.shadow.camera.top = 2.6;
      keyLight.shadow.camera.bottom = -2.6;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight('#EEF4FF', '#B5ACA0', 0.56);
    scene.add(hemiLight);

    const rimLight = new THREE.DirectionalLight('#E6F0FF', 0.86);
    rimLight.position.set(-2.9, 2.3, -3.7);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight('#FFFFFF', 0.32);
    fillLight.position.set(-2.6, 1.4, 3.4);
    scene.add(fillLight);

    const rearFillLight = new THREE.DirectionalLight('#FFFFFF', 0.36);
    rearFillLight.position.set(2.4, 1.0, -3.6);
    scene.add(rearFillLight);

    // Underside bounce lights so bottom panel & tilted greyboard back read brightly
    const bottomBounceLight = new THREE.DirectionalLight('#FFFDF9', 0.62);
    bottomBounceLight.position.set(0.2, -3.6, 1.0);
    scene.add(bottomBounceLight);

    const backBottomBounceLight = new THREE.DirectionalLight('#FFFDF9', 0.68);
    backBottomBounceLight.position.set(-0.2, -3.0, -2.8);
    scene.add(backBottomBounceLight);

    // Ground contact shadow + shadow-catcher plane (FrontSide only so underside bottom panel stays clear)
    const contactShadowTex = createRadialShadowTexture();
    const shadowDisc = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 2.6),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.78,
        side: THREE.FrontSide,
      }),
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = -0.004;
    scene.add(shadowDisc);
    shadowDiscRef.current = shadowDisc;

    if (!isSoftwareGl) {
      const floorCatcher = new THREE.Mesh(
        new THREE.PlaneGeometry(14, 14),
        new THREE.ShadowMaterial({ opacity: 0.16, side: THREE.FrontSide }),
      );
      floorCatcher.rotation.x = -Math.PI / 2;
      floorCatcher.position.y = -0.005;
      floorCatcher.receiveShadow = true;
      scene.add(floorCatcher);
    }

    const holder = new THREE.Group();
    scene.add(holder);
    modelHolderRef.current = holder;

    // Create 6 high-resolution offscreen canvases & CanvasTextures for razor-sharp graphics
    const texSize = isSoftwareGl ? 1024 : 2048;
    const maxAniso = isSoftwareGl
      ? 4
      : Math.min(renderer.capabilities.getMaxAnisotropy(), 16);
    const faces: BoxFaceId[] = ALL_SIX_FACES;
    const canvases = {} as Record<BoxFaceId, HTMLCanvasElement>;
    const textures = {} as Record<BoxFaceId, THREE.CanvasTexture>;
    const materials = {} as Record<BoxFaceId, THREE.Material>;

    for (const faceId of faces) {
      const c = document.createElement('canvas');
      c.width = texSize;
      c.height = texSize;
      canvases[faceId] = c;

      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = maxAniso;
      t.minFilter = THREE.LinearMipmapLinearFilter;
      t.magFilter = THREE.LinearFilter;
      textures[faceId] = t;
      materials[faceId] = createMaterialForFace(t, finish);
    }

    faceCanvasesRef.current = canvases;
    faceTexturesRef.current = textures;
    faceMaterialsRef.current = materials;

    // 12-month 2026 Calendar Deck Canvases + Textures + Materials (lazy draw, always clean dispose)
    const calSize = isSoftwareGl ? 512 : 1024;
    const calCanvases: HTMLCanvasElement[] = [];
    const calTextures: THREE.CanvasTexture[] = [];
    const calMaterials: THREE.Material[] = [];
    for (let m = 0; m < 12; m++) {
      const cc = document.createElement('canvas');
      cc.width = calSize;
      cc.height = calSize;
      calCanvases.push(cc);
      const ct = new THREE.CanvasTexture(cc);
      ct.colorSpace = THREE.SRGBColorSpace;
      ct.anisotropy = maxAniso;
      ct.minFilter = THREE.LinearMipmapLinearFilter;
      ct.magFilter = THREE.LinearFilter;
      calTextures.push(ct);
      calMaterials.push(createMaterialForFace(ct, finish));
    }
    const revC = document.createElement('canvas');
    revC.width = calSize;
    revC.height = calSize;
    drawReverseCalendarNotesCanvas(
      revC,
      '#D8006C',
      finish,
      archetype === 'wall-calendar',
    );
    const revT = new THREE.CanvasTexture(revC);
    revT.colorSpace = THREE.SRGBColorSpace;
    revT.anisotropy = maxAniso;
    revT.minFilter = THREE.LinearMipmapLinearFilter;
    revT.magFilter = THREE.LinearFilter;
    const revM = createMaterialForFace(revT, finish);

    calendarDeckRef.current = {
      canvases: calCanvases,
      textures: calTextures,
      materials: calMaterials,
      reverseCanvas: revC,
      reverseTexture: revT,
      reverseMaterial: revM,
    };

    // Animation & render scheduling (with clean software WebGL pacing)
    let rafId = 0;
    let disposed = false;
    let lastTime = performance.now();

    const drawFrame = (now: number) => {
      rafId = 0;
      if (disposed) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      let needsMoreFrames = false;

      if (autoRotateRef.current && !isSoftwareGl && modelHolderRef.current) {
        modelHolderRef.current.rotation.y += dt * 0.42;
        needsMoreFrames = true;
      } else if (resetSpinToZeroRef.current && modelHolderRef.current) {
        if (isSoftwareGl) {
          modelHolderRef.current.rotation.y = 0;
          resetSpinToZeroRef.current = false;
        } else {
          modelHolderRef.current.rotation.y = THREE.MathUtils.damp(
            modelHolderRef.current.rotation.y,
            0,
            10,
            dt,
          );
          if (Math.abs(modelHolderRef.current.rotation.y) < 0.002) {
            modelHolderRef.current.rotation.y = 0;
            resetSpinToZeroRef.current = false;
          } else {
            needsMoreFrames = true;
          }
        }
      }

      if (
        animRefsRef.current &&
        Math.abs(currentOpenRef.current - openTargetRef.current) > 0.002
      ) {
        if (isSoftwareGl) {
          currentOpenRef.current = openTargetRef.current;
        } else {
          currentOpenRef.current = THREE.MathUtils.damp(
            currentOpenRef.current,
            openTargetRef.current,
            9,
            dt,
          );
          needsMoreFrames = true;
        }
        animRefsRef.current.applyOpenAmount(currentOpenRef.current);
      }

      if (cameraTargetPosRef.current && cameraTargetLookRef.current) {
        if (isSoftwareGl) {
          camera.position.copy(cameraTargetPosRef.current);
          controls.target.copy(cameraTargetLookRef.current);
          cameraTargetPosRef.current = null;
          cameraTargetLookRef.current = null;
        } else {
          camera.position.lerp(cameraTargetPosRef.current, 1 - Math.exp(-8 * dt));
          controls.target.lerp(
            cameraTargetLookRef.current,
            1 - Math.exp(-8 * dt),
          );
          if (
            camera.position.distanceTo(cameraTargetPosRef.current) < 0.015 &&
            controls.target.distanceTo(cameraTargetLookRef.current) < 0.015
          ) {
            camera.position.copy(cameraTargetPosRef.current);
            controls.target.copy(cameraTargetLookRef.current);
            cameraTargetPosRef.current = null;
            cameraTargetLookRef.current = null;
          } else {
            needsMoreFrames = true;
          }
        }
      }

      if (controls.enableDamping) {
        const moved = controls.update();
        if (moved) needsMoreFrames = true;
      } else {
        controls.update();
      }

      renderer.render(scene, camera);

      if (needsMoreFrames && !disposed) {
        scheduleRender();
      }
    };

    const scheduleRender = () => {
      if (disposed || rafId !== 0) return;
      rafId = window.requestAnimationFrame(drawFrame);
    };
    requestRenderRef.current = scheduleRender;

    const handleControlChange = () => {
      if (!isSoftwareGl) scheduleRender();
    };
    const handleControlEnd = () => {
      scheduleRender();
    };
    controls.addEventListener('change', handleControlChange);
    controls.addEventListener('end', handleControlEnd);

    const resizeObserver = new ResizeObserver((entries) => {
      if (disposed) return;
      const entry = entries[0];
      if (!entry) return;
      const cw = Math.max(entry.contentRect.width, 240);
      const ch = Math.max(entry.contentRect.height, 240);
      camera.aspect = cw / ch;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(cw, ch, false);
      scheduleRender();
    });
    resizeObserver.observe(container);

    const handleLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleRestored = () => {
      setContextLost(false);
      scheduleRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleRestored);

    scheduleRender();

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.removeEventListener('change', handleControlChange);
      controls.removeEventListener('end', handleControlEnd);
      renderer.domElement.removeEventListener('webglcontextlost', handleLost);
      renderer.domElement.removeEventListener(
        'webglcontextrestored',
        handleRestored,
      );
      controls.dispose();
      envTarget.dispose();
      contactShadowTex.dispose();

      const sharedAllTex = new Set<THREE.Texture>([
        ...Object.values(textures),
        ...(calendarDeckRef.current
          ? [...calendarDeckRef.current.textures, calendarDeckRef.current.reverseTexture]
          : []),
      ]);
      for (const faceId of faces) {
        textures[faceId].dispose();
        materials[faceId].dispose();
      }
      if (calendarDeckRef.current) {
        calendarDeckRef.current.textures.forEach((t) => t.dispose());
        calendarDeckRef.current.materials.forEach((m) => m.dispose());
        calendarDeckRef.current.reverseTexture.dispose();
        calendarDeckRef.current.reverseMaterial.dispose();
        calendarDeckRef.current = null;
      }
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (!m) return;
            const std = m as THREE.MeshStandardMaterial;
            if (std.map && !sharedAllTex.has(std.map)) std.map.dispose();
            if (std.bumpMap && !sharedAllTex.has(std.bumpMap)) std.bumpMap.dispose();
            m.dispose();
          });
        }
      });

      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update studio backdrop background
  useEffect(() => {
    if (!sceneRef.current) return;
    sceneRef.current.background = new THREE.Color(getBackdropHex(backdrop));
    requestRenderRef.current();
  }, [backdrop]);

  // Update autoRotate & openAmount targets (reset cleanly to front on spin stop)
  useEffect(() => {
    const wasSpinning = prevAutoRotateRef.current;
    prevAutoRotateRef.current = autoRotate;
    autoRotateRef.current = autoRotate;
    if (wasSpinning && !autoRotate) {
      if (modelHolderRef.current) {
        const twoPi = Math.PI * 2;
        let rot = ((modelHolderRef.current.rotation.y % twoPi) + twoPi) % twoPi;
        if (rot > Math.PI) rot -= twoPi;
        modelHolderRef.current.rotation.y = rot;
      }
      resetSpinToZeroRef.current = true;
    } else if (autoRotate) {
      resetSpinToZeroRef.current = false;
    }
    requestRenderRef.current();
  }, [autoRotate]);

  useEffect(() => {
    openTargetRef.current = openAmount;
    requestRenderRef.current();
  }, [openAmount]);

  // Respond to external camera preset triggers
  useEffect(() => {
    if (!cameraPresetSignal) return;
    const { pos, look } = getPresetVectors(cameraPresetSignal.preset);
    if (isSoftwareGlRef.current && cameraRef.current && controlsRef.current) {
      cameraRef.current.position.copy(pos);
      controlsRef.current.target.copy(look);
      controlsRef.current.update();
    } else {
      cameraTargetPosRef.current = pos;
      cameraTargetLookRef.current = look;
    }
    requestRenderRef.current();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cameraPresetSignal]);

  // Update face CanvasTextures whenever user artwork / colors / finish / dimensions change
  useEffect(() => {
    const canvases = faceCanvasesRef.current;
    const textures = faceTexturesRef.current;
    const materials = faceMaterialsRef.current;
    if (!canvases || !textures || !materials) return;

    const faceAspects = getProductFaceAspects(archetype, dimensions, sizeId);

    const redrawCalendarMonths = (rawFrontImg: HTMLImageElement | null) => {
      const deck = calendarDeckRef.current;
      if (!deck) return;
      if (archetype !== 'desk-calendar' && archetype !== 'wall-calendar') return;
      const isWall = archetype === 'wall-calendar';
      const calAspect = faceAspects.front || 1;

      for (let m = 0; m < 12; m++) {
        const customUrl = calendarMonthPhotos?.[m] ?? null;
        const cachedMonthImg = customUrl ? imageCacheRef.current.get(customUrl) : undefined;
        const hasLoadedMonthImg = Boolean(
          cachedMonthImg && cachedMonthImg.complete && cachedMonthImg.naturalWidth > 0,
        );

        renderCalendarMonthToCanvas(
          deck.canvases[m],
          canvases.front,
          m,
          calendarAccentColor,
          finish,
          hasLoadedMonthImg ? cachedMonthImg! : rawFrontImg,
          hasLoadedMonthImg ? false : isPrecomposedCalendarFront,
          productName,
          isWall,
          calAspect,
          artworkOrientation,
        );
        deck.textures[m].needsUpdate = true;

        const oldCalMat = deck.materials[m];
        const newCalMat = createMaterialForFace(deck.textures[m], finish);
        deck.materials[m] = newCalMat;
        if (modelHolderRef.current) {
          modelHolderRef.current.traverse((obj) => {
            if (obj instanceof THREE.Mesh && obj.material === oldCalMat) {
              obj.material = newCalMat;
            }
          });
        }
        oldCalMat.dispose();

        if (customUrl && !hasLoadedMonthImg) {
          const monthImg = new Image();
          monthImg.crossOrigin = 'anonymous';
          monthImg.onload = () => {
            imageCacheRef.current.set(customUrl, monthImg);
            if (latestCalendarMonthPhotosRef.current?.[m] !== customUrl) return;
            const liveDeck = calendarDeckRef.current;
            if (!liveDeck || !liveDeck.canvases[m]) return;
            renderCalendarMonthToCanvas(
              liveDeck.canvases[m],
              canvases.front,
              m,
              calendarAccentColor,
              finish,
              monthImg,
              false,
              productName,
              isWall,
              calAspect,
              artworkOrientation,
            );
            liveDeck.textures[m].needsUpdate = true;
            requestRenderRef.current();
          };
          monthImg.src = customUrl;
        }
      }

      drawReverseCalendarNotesCanvas(
        deck.reverseCanvas,
        calendarAccentColor,
        finish,
        isWall,
      );
      deck.reverseTexture.needsUpdate = true;
      const oldRevMat = deck.reverseMaterial;
      const newRevMat = createMaterialForFace(deck.reverseTexture, finish);
      deck.reverseMaterial = newRevMat;
      if (modelHolderRef.current) {
        modelHolderRef.current.traverse((obj) => {
          if (obj instanceof THREE.Mesh && obj.material === oldRevMat) {
            obj.material = newRevMat;
          }
        });
      }
      oldRevMat.dispose();
    };

    for (const faceId of ALL_SIX_FACES) {
      const cfg = faceArtworks[faceId];
      const canvas = canvases[faceId];
      const tex = textures[faceId];
      const aspect = faceAspects[faceId] || 1;

      // Replace material properties matching finish
      const oldMat = materials[faceId];
      const newMat = createMaterialForFace(tex, finish);
      materials[faceId] = newMat;
      if (modelHolderRef.current) {
        modelHolderRef.current.traverse((obj) => {
          if (obj instanceof THREE.Mesh && obj.material === oldMat) {
            obj.material = newMat;
          }
        });
      }
      oldMat.dispose();

      if (cfg.imageDataUrl) {
        const cached = imageCacheRef.current.get(cfg.imageDataUrl);
        if (cached && cached.complete && cached.naturalWidth > 0) {
          drawFaceCanvas(
            canvas,
            faceId,
            cfg,
            finish,
            cached,
            productName,
            sizeLabel,
            aspect,
            archetype === 'bunting-banner',
          );
          tex.needsUpdate = true;
          if (faceId === 'front') redrawCalendarMonths(cached);
        } else {
          drawFaceCanvas(
            canvas,
            faceId,
            cfg,
            finish,
            null,
            productName,
            sizeLabel,
            aspect,
            archetype === 'bunting-banner',
          );
          tex.needsUpdate = true;
          if (faceId === 'front') redrawCalendarMonths(null);
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.onload = () => {
            imageCacheRef.current.set(cfg.imageDataUrl!, img);
            drawFaceCanvas(
              canvas,
              faceId,
              cfg,
              finish,
              img,
              productName,
              sizeLabel,
              aspect,
              archetype === 'bunting-banner',
            );
            tex.needsUpdate = true;
            if (faceId === 'front') redrawCalendarMonths(img);
            requestRenderRef.current();
          };
          img.src = cfg.imageDataUrl;
        }
      } else {
        drawFaceCanvas(
          canvas,
          faceId,
          cfg,
          finish,
          null,
          productName,
          sizeLabel,
          aspect,
          archetype === 'bunting-banner',
        );
        tex.needsUpdate = true;
        if (faceId === 'front') redrawCalendarMonths(null);
      }
    }

    requestRenderRef.current();
  }, [
    archetype,
    dimensions.width,
    dimensions.height,
    dimensions.depth,
    faceArtworks,
    finish,
    productName,
    sizeLabel,
    calendarAccentColor,
    isPrecomposedCalendarFront,
    calendarMonthPhotos,
    artworkOrientation,
    sizeId,
  ]);

  // Rebuild composite 3D packaging model whenever archetype, dimensions, or baseColor changes
  useEffect(() => {
    const holder = modelHolderRef.current;
    const materials = faceMaterialsRef.current;
    if (!holder || !materials) return;

    const sharedCalendarMats = calendarDeckRef.current
      ? [...calendarDeckRef.current.materials, calendarDeckRef.current.reverseMaterial]
      : [];
    const sharedTexSet = new Set<THREE.Texture>([
      ...(faceTexturesRef.current ? Object.values(faceTexturesRef.current) : []),
      ...(calendarDeckRef.current
        ? [...calendarDeckRef.current.textures, calendarDeckRef.current.reverseTexture]
        : []),
    ]);

    // Clear and dispose old model geometries (keep shared faceTextures, faceMaterials & calendar deck)
    while (holder.children.length > 0) {
      const child = holder.children[0];
      holder.remove(child);
      child.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (
            obj.material instanceof THREE.Material &&
            !Object.values(materials).includes(obj.material) &&
            !sharedCalendarMats.includes(obj.material)
          ) {
            const std = obj.material as THREE.MeshStandardMaterial;
            if (std.map && !sharedTexSet.has(std.map)) std.map.dispose();
            if (std.bumpMap && !sharedTexSet.has(std.bumpMap)) std.bumpMap.dispose();
            obj.material.dispose();
          }
        }
      });
    }

    holder.rotation.set(0, 0, 0);
    const built = buildPackagingModel(
      archetype,
      dimensions,
      materials,
      faceArtworks.front.backgroundColor,
      finish,
      calendarDeckRef.current,
      sizeId,
    );
    holder.add(built.root);
    animRefsRef.current = built;
    currentOpenRef.current = openTargetRef.current;
    built.applyOpenAmount(currentOpenRef.current);

    if (shadowDiscRef.current) {
      shadowDiscRef.current.scale.set(
        Math.max(1.1, dimensions.width * 1.45),
        Math.max(1.1, dimensions.depth * 1.45),
        1,
      );
    }

    if (cameraRef.current && controlsRef.current) {
      const { pos, look } = getPresetVectors('hero');
      cameraRef.current.position.copy(pos);
      controlsRef.current.target.copy(look);
      controlsRef.current.update();
    }

    requestRenderRef.current();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    archetype,
    dimensions.width,
    dimensions.height,
    dimensions.depth,
    faceArtworks.front.backgroundColor,
    finish,
    sizeId,
  ]);

  if (contextLost) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#EFECE4] dark:bg-[#151820] text-center p-6">
        <div className="max-w-xs space-y-2">
          <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#D8006C] font-semibold">
            3D Context Interrupted
          </p>
          <p className="text-xs text-[#4B5563] dark:text-[#D1D5DB]">
            Waiting for browser graphics context recovery…
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="w-full h-full cursor-grab active:cursor-grabbing select-none"
      aria-label={`Interactive 3D packaging model for ${productName}`}
    />
  );
});
```

### File: `src/components/MockupStudioInsights.tsx`

```tsx
import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Camera,
  Check,
  CheckSquare,
  ClipboardCopy,
  Download,
  FileCode2,
  Grid2x2,
  Layers,
  Package,
  Printer,
  RotateCcw,
  Square,
} from 'lucide-react';
import { PRODUCTS, ProductItem } from '../data/catalog';
import {
  ProductMockupSpec,
  SizeUnit,
  StandardSizeOption,
  buildDielineSvg,
  formatMockupDimensions,
} from '../data/mockups';
import {
  FaceArtworkMap,
  MATERIAL_FINISHES,
  MaterialFinish,
  Mockup3DProfile,
  formatOrderSummaryFor3D,
} from '../data/mockup3d';
import { AppRoute } from './Navbar';
import { MockupVisual } from './MockupVisual';

interface MockupStudioInsightsProps {
  product: ProductItem;
  spec: ProductMockupSpec;
  activeSize: StandardSizeOption;
  profile: Mockup3DProfile;
  unit: SizeUnit;
  finish: MaterialFinish;
  faceArtworks: FaceArtworkMap;
  hasAnyCustomPhoto: boolean;
  onSelectSize: (sizeId: string) => void;
  onSelectProduct: (productId: string) => void;
  onFocusFace: (faceId: Mockup3DProfile['editableFaces'][number]['id']) => void;
  onDownloadSnapshot: () => void;
  onNavigate: (path: AppRoute, prefill?: string) => void;
}

type InsightsTab = 'specs' | 'export' | 'planner';

const RUN_QUANTITIES = [500, 1000, 2500, 5000, 10000, 25000] as const;

const PACKING_OPTIONS = [
  { id: 'flat', label: 'Flat Packed', note: 'Lowest freight volume' },
  { id: 'assembled', label: 'Pre-Glued / Ready', note: 'Ready to use out of box' },
  { id: 'bundled', label: 'Shrink Bundled', note: 'Grouped sets of 50 / 100' },
] as const;

const ADDON_FINISHES_BY_CATEGORY: Record<
  ProductItem['category'],
  { id: string; label: string; note: string }[]
> = {
  Packaging: [
    { id: 'spot-uv', label: 'Spot UV', note: 'Raised gloss highlights' },
    { id: 'foil', label: 'Gold / Silver Foil', note: 'Metallic hot stamping' },
    { id: 'emboss', label: 'Emboss / Deboss', note: 'Tactile raised logo' },
    { id: 'window', label: 'Window Patching', note: 'Clear PET product view' },
  ],
  'Marketing & Display': [
    { id: 'spot-uv', label: 'Spot UV', note: 'Logo pop under store light' },
    { id: 'foil', label: 'Metallic Foil', note: 'High-impact title trim' },
    { id: 'uv-coat', label: 'Weather-Resistant Coat', note: 'Outdoor / retail durability' },
    { id: 'die-cut', label: 'Custom Die-Cut Shape', note: 'Contour trimmed outline' },
  ],
  'Corporate & Stationery': [
    { id: 'spot-uv', label: 'Spot UV Cover', note: 'Executive gloss contrast' },
    { id: 'foil', label: 'Foil Stamping', note: 'Cover branding & year' },
    { id: 'emboss', label: 'Blind Deboss', note: 'Subtle pressed emblem' },
    { id: 'rounded', label: 'Rounded Corners', note: 'Smooth edge finishing' },
  ],
};

function getPrePressChecklist(
  product: ProductItem,
  spec: ProductMockupSpec,
  size: StandardSizeOption,
) {
  const base = [
    {
      id: 'color-mode',
      label: 'Set artwork color mode to CMYK',
      detail: 'Convert RGB assets and tag any Pantone spot inks.',
    },
    {
      id: 'bleed',
      label: `Extend bleed past cut lines (${size.bleed})`,
      detail: 'Keep key text and logos safely inside the cyan fold/safe line.',
    },
    {
      id: 'resolution',
      label: 'Use 300+ DPI photos & linked graphics',
      detail: 'Avoid screenshots or low-resolution web images for crisp press output.',
    },
    {
      id: 'fonts',
      label: 'Outline all fonts to vector curves',
      detail: `Prevents font substitution when exporting ${spec.artworkFormat}.`,
    },
    {
      id: 'dieline',
      label: 'Place dieline on a separate overprint layer',
      detail: 'Do not merge cut or crease lines into printable background artwork.',
    },
  ];

  const productSpecific = (() => {
    if (product.id === 'table-calendar' || product.id === 'wall-calendar') {
      return {
        id: 'specific-calendar',
        label: 'Verify all 12 monthly photos & 2026 dates',
        detail: 'Leave clear top margin for wiro punching and hanging loop.',
      };
    }
    if (product.id === 'shrink-film') {
      return {
        id: 'specific-shrink',
        label: 'Account for container curve & heat shrink warp',
        detail: 'Check vertical distortion near bottle shoulders and cap neck bands.',
      };
    }
    if (product.id === 'bunting') {
      return {
        id: 'specific-bunting',
        label: 'Keep logos clear of diagonal pennant trim edges',
        detail: 'Reserve top ribbon margin for string stitching and tape.',
      };
    }
    if (product.id === 'pen') {
      return {
        id: 'specific-pen',
        label: 'Check minimum stroke weight & vector logo width',
        detail: 'Single-color screen and UV imprints read sharpest with bold type.',
      };
    }
    if (product.id === 'rigid-box') {
      return {
        id: 'specific-rigid',
        label: 'Confirm wrap turn-in & magnetic flap clearance',
        detail: 'Extend background pattern evenly around board edges and inner lips.',
      };
    }
    return {
      id: 'specific-barcode',
      label: 'Verify barcodes, batch coding & legal markings',
      detail: 'Maintain quiet zone around EAN/QR codes for reliable retail scanning.',
    };
  })();

  return [...base, productSpecific];
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Image failed to load'));
    img.src = src;
  });
}

function drawRoundedContain(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
  const boxAspect = w / Math.max(1, h);
  let dw = w;
  let dh = h;
  if (aspect > boxAspect) {
    dh = w / aspect;
  } else {
    dw = h * aspect;
  }
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}

export function MockupStudioInsights({
  product,
  spec,
  activeSize,
  profile,
  unit,
  finish,
  faceArtworks,
  hasAnyCustomPhoto,
  onSelectSize,
  onSelectProduct,
  onFocusFace,
  onDownloadSnapshot,
  onNavigate,
}: MockupStudioInsightsProps) {
  const [activeTab, setActiveTab] = useState<InsightsTab>('specs');
  const [copiedSpec, setCopiedSpec] = useState(false);
  const [isExportingSheet, setIsExportingSheet] = useState(false);
  const [sheetError, setSheetError] = useState<string | null>(null);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [quantity, setQuantity] = useState<number>(2500);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [packingMode, setPackingMode] = useState<(typeof PACKING_OPTIONS)[number]['id']>('flat');

  useEffect(() => {
    setCheckedIds({});
    setSelectedAddons([]);
    setSheetError(null);
  }, [product.id]);

  const checklist = useMemo(
    () => getPrePressChecklist(product, spec, activeSize),
    [product, spec, activeSize],
  );
  const checkedCount = checklist.filter((item) => checkedIds[item.id]).length;
  const finishInfo = MATERIAL_FINISHES.find((f) => f.id === finish);
  const addonOptions = ADDON_FINISHES_BY_CATEGORY[product.category];
  const dimensionText = formatMockupDimensions(activeSize, unit);

  const relatedProducts = useMemo(
    () =>
      PRODUCTS.filter(
        (item) => item.category === product.category && item.id !== product.id,
      ).slice(0, 4),
    [product.category, product.id],
  );

  const productionGuidance = useMemo(() => {
    if (quantity <= 1000) {
      return {
        method: 'Digital Short-Run / Offset Proof',
        turnaround: '4 – 6 working days',
        note: 'Ideal for pilot launches, events, and fast approvals with minimal plate setup.',
      };
    }
    if (quantity <= 5000) {
      return {
        method: 'Sheetfed CMYK Offset Print',
        turnaround: '7 – 10 working days',
        note: 'Balanced unit economics with true Pantone ink matching and specialty lamination.',
      };
    }
    return {
      method: 'High-Volume Automated Offset',
      turnaround: '10 – 15 working days',
      note: 'Best per-piece cost with dedicated die-cutting, automated gluing, and batch QC.',
    };
  }, [quantity]);

  const handleDownloadDielineSvg = () => {
    const svgText = buildDielineSvg(product.name, spec, activeSize, unit);
    const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${product.id}-${activeSize.id}-dieline.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopySpec = async () => {
    const summary = [
      `Product: ${product.number} · ${product.name}`,
      `Structure: ${spec.structureType}`,
      `Size: ${activeSize.label} (${dimensionText})`,
      `Format: ${spec.dimensionFormat}`,
      `Material: ${activeSize.material}`,
      `Finish: ${finishInfo?.label ?? finish} (${finishInfo?.spec ?? ''})`,
      `Bleed & Margin: ${activeSize.bleed}`,
      `Artwork File: ${spec.artworkFormat}`,
      `Typical Use: ${activeSize.useCase}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopiedSpec(true);
      window.setTimeout(() => setCopiedSpec(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = summary;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopiedSpec(true);
        window.setTimeout(() => setCopiedSpec(false), 2000);
      } catch {
        setCopiedSpec(false);
      }
      document.body.removeChild(textarea);
    }
  };

  const handleDownloadProofSheet = async () => {
    setIsExportingSheet(true);
    setSheetError(null);
    try {
      const W = 1800;
      const H = 1220;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');

      // Background
      ctx.fillStyle = '#FAF8F4';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#111318';
      ctx.lineWidth = 3;
      ctx.strokeRect(28, 28, W - 56, H - 56);

      // CMYK color registration bars
      const cmyk = ['#00A8E8', '#D8006C', '#F7D117', '#111318'];
      cmyk.forEach((hex, idx) => {
        ctx.fillStyle = hex;
        ctx.fillRect(28 + idx * 80, 28, 80, 10);
      });

      // Header
      ctx.fillStyle = '#111318';
      ctx.font = 'bold 34px Arial, sans-serif';
      ctx.fillText(
        `${product.number} · ${product.name.toUpperCase()} — 6-SIDE ARTWORK PROOF SHEET`,
        60,
        96,
      );
      ctx.fillStyle = '#D8006C';
      ctx.font = 'bold 20px monospace';
      ctx.fillText(
        `${activeSize.label} (${dimensionText})  |  ${activeSize.material}  |  ${finishInfo?.label ?? finish}`,
        60,
        132,
      );
      ctx.strokeStyle = 'rgba(17,19,24,0.16)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(60, 158);
      ctx.lineTo(W - 60, 158);
      ctx.stroke();

      // 3x2 grid for editable faces
      const faces = profile.editableFaces.slice(0, 6);
      const cols = 3;
      const padX = 60;
      const gapX = 32;
      const gapY = 30;
      const gridTop = 190;
      const cellW = Math.floor((W - padX * 2 - gapX * (cols - 1)) / cols);
      const cellH = 420;

      for (let i = 0; i < faces.length; i++) {
        const face = faces[i];
        const cfg = faceArtworks[face.id];
        const col = i % cols;
        const row = Math.floor(i / cols);
        const x = padX + col * (cellW + gapX);
        const y = gridTop + row * (cellH + gapY);

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x, y, cellW, cellH);
        ctx.strokeStyle = 'rgba(17,19,24,0.22)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, cellW, cellH);

        // Panel swatch / art area
        const artPad = 18;
        const headerH = 44;
        const artX = x + artPad;
        const artY = y + headerH + 8;
        const artW = cellW - artPad * 2;
        const artH = cellH - headerH - artPad - 12;

        ctx.fillStyle = cfg.backgroundColor || '#FAF8F4';
        ctx.fillRect(artX, artY, artW, artH);
        ctx.strokeStyle = 'rgba(17,19,24,0.12)';
        ctx.lineWidth = 1;
        ctx.strokeRect(artX, artY, artW, artH);

        if (cfg.imageDataUrl) {
          try {
            const img = await loadImageElement(cfg.imageDataUrl);
            drawRoundedContain(ctx, img, artX + 10, artY + 10, artW - 20, artH - 20);
          } catch {
            ctx.fillStyle = '#525866';
            ctx.font = 'bold 16px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('PREVIEW UNAVAILABLE', artX + artW / 2, artY + artH / 2);
            ctx.textAlign = 'left';
          }
        } else {
          ctx.fillStyle = '#525866';
          ctx.font = 'bold 16px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(
            `BASE COLOUR (${(cfg.backgroundColor || '#FAF8F4').toUpperCase()})`,
            artX + artW / 2,
            artY + artH / 2,
          );
          ctx.textAlign = 'left';
        }

        // Panel title bar
        ctx.fillStyle = '#111318';
        ctx.font = 'bold 18px monospace';
        ctx.fillText(face.label.toUpperCase(), x + artPad, y + 32);
        ctx.fillStyle = '#525866';
        ctx.font = '14px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(
          cfg.imageDataUrl ? 'ARTWORK ATTACHED' : 'BLANK FACE',
          x + cellW - artPad,
          y + 31,
        );
        ctx.textAlign = 'left';
      }

      // Footer
      ctx.strokeStyle = 'rgba(17,19,24,0.16)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(60, H - 104);
      ctx.lineTo(W - 60, H - 104);
      ctx.stroke();

      ctx.fillStyle = '#111318';
      ctx.font = 'bold 17px Arial, sans-serif';
      ctx.fillText(
        'EXCEL PRINT AND PACKS PVT. LTD.  ·  A-55, Basement, Naraina Industrial Area Phase 1, Naraina, Delhi - 110028',
        60,
        H - 64,
      );
      ctx.fillStyle = '#525866';
      ctx.font = '15px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${spec.artworkFormat}  ·  ${activeSize.bleed}`, W - 60, H - 64);
      ctx.textAlign = 'left';

      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = `${product.id}-${activeSize.id}-6side-proof-sheet.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      setSheetError('Could not generate the proof sheet right now. Try downloading the 3D PNG or SVG dieline instead.');
    } finally {
      setIsExportingSheet(false);
    }
  };

  const handleDownloadFaceImage = (
    faceId: Mockup3DProfile['editableFaces'][number]['id'],
    shortLabel: string,
  ) => {
    const src = faceArtworks[faceId].imageDataUrl;
    if (!src) return;
    const isSvg = src.startsWith('data:image/svg+xml');
    const ext = isSvg ? 'svg' : 'png';
    const link = document.createElement('a');
    link.href = src;
    link.download = `${product.id}-${activeSize.id}-${shortLabel.toLowerCase().replace(/\s+/g, '-')}.${ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const buildPlannerPrefill = () => {
    const base = formatOrderSummaryFor3D(
      product.id,
      activeSize.id,
      unit,
      finish,
      hasAnyCustomPhoto,
    );
    const addonLabels = addonOptions
      .filter((a) => selectedAddons.includes(a.id))
      .map((a) => a.label);
    const packingLabel =
      PACKING_OPTIONS.find((p) => p.id === packingMode)?.label ?? packingMode;
    return [
      base,
      `Estimated Quantity: ${quantity.toLocaleString('en-IN')} units`,
      `Recommended Press: ${productionGuidance.method}`,
      `Packing Preference: ${packingLabel}`,
      addonLabels.length > 0 ? `Optional Add-Ons: ${addonLabels.join(', ')}` : null,
      `Pre-Press Checklist: ${checkedCount}/${checklist.length} ready`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  return (
    <div
      data-testid="studio-insights-section"
      className="space-y-5"
    >
      {/* Tabbed Technical Workbench directly beneath Side Artwork Preview */}
      <div className="bg-white dark:bg-[#181B22] border border-[#111318]/14 dark:border-[#FAF8F4]/14 overflow-hidden">
        {/* Workbench Tabs */}
        <div className="px-4 py-2.5 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-[#FAF8F4]/75 dark:bg-[#14171E] flex flex-wrap items-center justify-between gap-2">
          <div
            role="tablist"
            aria-label="Mockup technical details"
            className="flex flex-wrap items-center gap-1.5"
          >
            {(
              [
                { id: 'specs', label: 'Dieline & Specs', icon: FileCode2 },
                { id: 'export', label: 'Pre-Press & Export', icon: CheckSquare },
                { id: 'planner', label: 'Production Planner', icon: Printer },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-testid={`studio-insights-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 border font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                      : 'bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/16 dark:border-[#FAF8F4]/18 hover:border-[#D8006C] hover:text-[#D8006C]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <span className="font-mono-tech text-[10px] text-[#525866] dark:text-[#9CA3AF] tabular-nums whitespace-nowrap">
            {product.number} · {activeSize.label}
          </span>
        </div>

        {/* Tab 1: Live 2D Dieline Schematic & Print Specifications */}
        {activeTab === 'specs' && (
          <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            {/* Live 2D Blueprint Preview */}
            <div className="md:col-span-5 flex flex-col border border-[#111318]/14 dark:border-[#FAF8F4]/14 overflow-hidden">
              <div className="flex-1 min-h-[225px]">
                <MockupVisual
                  product={product}
                  spec={spec}
                  selectedSize={activeSize}
                  unit={unit}
                  viewMode="blueprint"
                />
              </div>
              <div className="px-3 py-2 border-t border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-white dark:bg-[#181B22] flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#525866] dark:text-[#9CA3AF] truncate">
                  2D Structural Dieline
                </span>
                <button
                  type="button"
                  data-testid="insights-download-svg-btn"
                  onClick={handleDownloadDielineSvg}
                  className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em] text-[#D8006C] hover:text-[#B8005B] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3 h-3" aria-hidden="true" />
                  <span>SVG</span>
                </button>
              </div>
            </div>

            {/* Print Specification Matrix + Quick Export Row */}
            <div className="md:col-span-7 flex flex-col justify-between gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
                <div className="pb-2.5 border-b border-[#111318]/10 dark:border-[#FAF8F4]/10">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#525866] dark:text-[#9CA3AF]">
                    Structure Type
                  </div>
                  <div className="text-sm font-semibold text-[#111318] dark:text-[#FAF8F4] mt-0.5 leading-snug">
                    {spec.structureType}
                  </div>
                </div>

                <div className="pb-2.5 border-b border-[#111318]/10 dark:border-[#FAF8F4]/10">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#525866] dark:text-[#9CA3AF]">
                    Dimensions ({spec.dimensionFormat})
                  </div>
                  <div className="text-sm font-bold font-mono-tech tabular-nums text-[#111318] dark:text-[#FAF8F4] mt-0.5">
                    {dimensionText}
                  </div>
                </div>

                <div className="pb-2.5 border-b border-[#111318]/10 dark:border-[#FAF8F4]/10">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#525866] dark:text-[#9CA3AF]">
                    Material / Stock
                  </div>
                  <div className="text-sm font-medium text-[#111318] dark:text-[#FAF8F4] mt-0.5 leading-snug">
                    {activeSize.material}
                  </div>
                </div>

                <div className="pb-2.5 border-b border-[#111318]/10 dark:border-[#FAF8F4]/10">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#525866] dark:text-[#9CA3AF]">
                    Selected Finish
                  </div>
                  <div className="text-sm font-medium text-[#111318] dark:text-[#FAF8F4] mt-0.5 leading-snug">
                    {finishInfo?.label ?? finish}
                    <span className="text-[#525866] dark:text-[#9CA3AF] font-normal">
                      {' '}· {finishInfo?.spec}
                    </span>
                  </div>
                </div>

                <div className="pb-2.5 border-b border-[#111318]/10 dark:border-[#FAF8F4]/10">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#525866] dark:text-[#9CA3AF]">
                    Bleed &amp; Safe Margin
                  </div>
                  <div className="text-sm font-medium text-[#111318] dark:text-[#FAF8F4] mt-0.5">
                    {activeSize.bleed}
                  </div>
                </div>

                <div className="pb-2.5 border-b border-[#111318]/10 dark:border-[#FAF8F4]/10">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#525866] dark:text-[#9CA3AF]">
                    Artwork File Spec
                  </div>
                  <div className="text-sm font-medium text-[#111318] dark:text-[#FAF8F4] mt-0.5 leading-snug">
                    {spec.artworkFormat}
                  </div>
                </div>

                <div className="sm:col-span-2 pb-1">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#525866] dark:text-[#9CA3AF]">
                    Typical Application
                  </div>
                  <div className="text-sm text-[#111318] dark:text-[#FAF8F4] mt-0.5">
                    {activeSize.useCase}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                <button
                  type="button"
                  data-testid="insights-proof-sheet-btn"
                  disabled={isExportingSheet}
                  onClick={() => void handleDownloadProofSheet()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#111318] hover:bg-[#D8006C] disabled:opacity-60 text-white dark:bg-[#FAF8F4] dark:text-[#111318] dark:hover:bg-[#D8006C] dark:hover:text-white font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <Grid2x2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isExportingSheet ? 'Generating…' : 'Download 6-Side Proof'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadDielineSvg}
                  className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#111318]/20 dark:border-[#FAF8F4]/20 bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C] font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <FileCode2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Dieline SVG</span>
                </button>

                <button
                  type="button"
                  data-testid="insights-copy-spec-btn"
                  onClick={() => void handleCopySpec()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#111318]/20 dark:border-[#FAF8F4]/20 bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C] font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  {copiedSpec ? (
                    <Check className="w-3.5 h-3.5 text-[#D8006C]" aria-hidden="true" />
                  ) : (
                    <ClipboardCopy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{copiedSpec ? 'Copied' : 'Copy Spec'}</span>
                </button>
              </div>
              {sheetError && (
                <p className="text-xs text-[#D8006C]">{sheetError}</p>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Pre-Press Checklist & Individual Face Exports */}
        {activeTab === 'export' && (
          <div className="p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display font-bold text-sm uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4]">
                  Pre-Press Readiness Checklist
                </h3>
                <p className="text-xs text-[#525866] dark:text-[#9CA3AF]">
                  Verify print artwork requirements for {product.name} before production.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  data-testid="prepress-progress-label"
                  className="font-mono-tech text-[11px] font-bold tabular-nums text-[#D8006C]"
                >
                  {checkedCount} / {checklist.length} Checked
                </span>
                {checkedCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setCheckedIds({})}
                    className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#525866] dark:text-[#9CA3AF] hover:text-[#D8006C] cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>

            <div className="w-full h-1.5 bg-[#111318]/10 dark:bg-[#FAF8F4]/12 overflow-hidden">
              <div
                className="h-full bg-[#D8006C] transition-transform origin-left duration-200"
                style={{
                  transform: `scaleX(${checklist.length ? checkedCount / checklist.length : 0})`,
                }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {checklist.map((item) => {
                const isChecked = Boolean(checkedIds[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-testid={`prepress-item-${item.id}`}
                    aria-pressed={isChecked}
                    onClick={() =>
                      setCheckedIds((prev) => ({
                        ...prev,
                        [item.id]: !prev[item.id],
                      }))
                    }
                    className={`flex items-start gap-2.5 p-3 border text-left transition-colors cursor-pointer ${
                      isChecked
                        ? 'bg-[#FAF8F4] dark:bg-[#14171E] border-[#D8006C]/55'
                        : 'bg-white dark:bg-[#181B22] border-[#111318]/14 dark:border-[#FAF8F4]/14 hover:border-[#D8006C]'
                    }`}
                  >
                    {isChecked ? (
                      <CheckSquare
                        className="w-4 h-4 text-[#D8006C] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <Square
                        className="w-4 h-4 text-[#525866] dark:text-[#9CA3AF] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <div className="min-w-0">
                      <div
                        className={`text-xs font-semibold leading-snug ${
                          isChecked
                            ? 'text-[#111318] dark:text-[#FAF8F4]'
                            : 'text-[#111318] dark:text-[#FAF8F4]'
                        }`}
                      >
                        {item.label}
                      </div>
                      <div className="text-[11px] text-[#525866] dark:text-[#9CA3AF] mt-0.5 leading-snug">
                        {item.detail}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[#111318]/12 dark:border-[#FAF8F4]/12 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF]">
                  Export Artwork &amp; Mockup Files
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={onDownloadSnapshot}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#D8006C] hover:bg-[#B8005B] text-white font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>3D Snapshot PNG</span>
                  </button>
                  <button
                    type="button"
                    disabled={isExportingSheet}
                    onClick={() => void handleDownloadProofSheet()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#111318] hover:bg-[#D8006C] text-white dark:bg-[#FAF8F4] dark:text-[#111318] font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Grid2x2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>6-Side Proof PNG</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadDielineSvg}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#111318]/20 dark:border-[#FAF8F4]/20 text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C] font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FileCode2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Dieline SVG</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {profile.editableFaces.map((face) => {
                  const hasImg = Boolean(faceArtworks[face.id].imageDataUrl);
                  return (
                    <button
                      key={face.id}
                      type="button"
                      disabled={!hasImg}
                      onClick={() =>
                        handleDownloadFaceImage(face.id, face.shortLabel)
                      }
                      title={
                        hasImg
                          ? `Download ${face.label} artwork`
                          : `No artwork image on ${face.label}`
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#111318]/15 dark:border-[#FAF8F4]/18 bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C] hover:text-[#D8006C] disabled:opacity-40 disabled:cursor-not-allowed font-mono-tech text-[10px] font-semibold uppercase whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Download className="w-3 h-3" aria-hidden="true" />
                      <span>{face.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
              {sheetError && (
                <p className="text-xs text-[#D8006C]">{sheetError}</p>
              )}
            </div>
          </div>
        )}

        {/* Tab 3: Print Run Quantity & Finishing Planner */}
        {activeTab === 'planner' && (
          <div className="p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-7 space-y-4">
                {/* Quantity Selector */}
                <div>
                  <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] mb-1.5">
                    Estimated Order Quantity
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                    {RUN_QUANTITIES.map((qty) => {
                      const active = quantity === qty;
                      return (
                        <button
                          key={qty}
                          type="button"
                          data-testid={`planner-qty-${qty}`}
                          onClick={() => setQuantity(qty)}
                          className={`py-2 px-2 border font-mono-tech text-[11px] font-bold tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                              : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/18 hover:border-[#D8006C]'
                          }`}
                        >
                          {qty.toLocaleString('en-IN')}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Finishing Add-ons */}
                <div>
                  <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] mb-1.5">
                    Optional Finishing Enhancements
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {addonOptions.map((addon) => {
                      const active = selectedAddons.includes(addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleAddon(addon.id)}
                          className={`flex items-start gap-2 p-2.5 border text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#D8006C]/8 dark:bg-[#D8006C]/15 border-[#D8006C]'
                              : 'bg-[#FAF8F4] dark:bg-[#14171E] border-[#111318]/14 dark:border-[#FAF8F4]/14 hover:border-[#D8006C]'
                          }`}
                        >
                          {active ? (
                            <CheckSquare
                              className="w-3.5 h-3.5 text-[#D8006C] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          ) : (
                            <Square
                              className="w-3.5 h-3.5 text-[#525866] dark:text-[#9CA3AF] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          )}
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-[#111318] dark:text-[#FAF8F4] truncate">
                              {addon.label}
                            </div>
                            <div className="text-[10px] text-[#525866] dark:text-[#9CA3AF] truncate">
                              {addon.note}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Delivery Packing */}
                <div>
                  <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF] mb-1.5">
                    Dispatch Packing Preference
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {PACKING_OPTIONS.map((opt) => {
                      const active = packingMode === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPackingMode(opt.id)}
                          className={`p-2 border text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                              : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/14 dark:border-[#FAF8F4]/18 hover:border-[#D8006C]'
                          }`}
                        >
                          <div className="font-mono-tech text-[10px] font-bold uppercase truncate">
                            {opt.label}
                          </div>
                          <div className="text-[10px] opacity-75 truncate mt-0.5">
                            {opt.note}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Production Recommendation Summary */}
              <div className="md:col-span-5 bg-[#FAF8F4] dark:bg-[#14171E] border border-[#111318]/14 dark:border-[#FAF8F4]/14 p-4 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[#D8006C]">
                    <Package className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Recommended Production Plan</span>
                  </div>

                  <div className="space-y-2.5 text-sm">
                    <div className="pb-2 border-b border-[#111318]/10 dark:border-[#FAF8F4]/10">
                      <div className="font-mono-tech text-[10px] uppercase text-[#525866] dark:text-[#9CA3AF]">
                        Print Method
                      </div>
                      <div
                        data-testid="planner-recommended-method"
                        className="font-semibold text-[#111318] dark:text-[#FAF8F4] mt-0.5"
                      >
                        {productionGuidance.method}
                      </div>
                    </div>

                    <div className="pb-2 border-b border-[#111318]/10 dark:border-[#FAF8F4]/10">
                      <div className="font-mono-tech text-[10px] uppercase text-[#525866] dark:text-[#9CA3AF]">
                        Typical Lead Time
                      </div>
                      <div className="font-bold font-mono-tech tabular-nums text-[#111318] dark:text-[#FAF8F4] mt-0.5">
                        {productionGuidance.turnaround}
                      </div>
                    </div>

                    <div className="pb-2 border-b border-[#111318]/10 dark:border-[#FAF8F4]/10">
                      <div className="font-mono-tech text-[10px] uppercase text-[#525866] dark:text-[#9CA3AF]">
                        Base Run Summary
                      </div>
                      <div className="text-xs text-[#111318] dark:text-[#FAF8F4] mt-0.5 leading-snug">
                        {quantity.toLocaleString('en-IN')} pcs · {activeSize.label} ({dimensionText}) · {finishInfo?.label ?? finish}
                      </div>
                    </div>

                    <p className="text-xs text-[#525866] dark:text-[#9CA3AF] leading-relaxed">
                      {productionGuidance.note}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  data-testid="planner-request-quote-btn"
                  onClick={() => onNavigate('/contact', buildPlannerPrefill())}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#D8006C] hover:bg-[#B8005B] text-white font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap transition-colors cursor-pointer"
                >
                  <span>Request Quote with Plan</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Always-Visible Standard Sizes Comparison Matrix + Related Products */}
      <div className="bg-white dark:bg-[#181B22] border border-[#111318]/14 dark:border-[#FAF8F4]/14 overflow-hidden">
        <div className="px-4 py-2.5 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-[#FAF8F4]/75 dark:bg-[#14171E] flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2">
            <Layers className="w-3.5 h-3.5 text-[#D8006C]" aria-hidden="true" />
            <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#111318] dark:text-[#FAF8F4]">
              Compare Standard Sizes · Click any row to load in 3D
            </span>
          </div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#525866] dark:text-[#9CA3AF] tabular-nums">
            {spec.standardSizes.length} Options · {unit}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-[#FAF8F4]/40 dark:bg-[#14171E]/60 font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#525866] dark:text-[#9CA3AF]">
                <th className="py-2 px-4 font-semibold">Format</th>
                <th className="py-2 px-3 font-semibold">Dimensions</th>
                <th className="py-2 px-3 font-semibold">Stock / Board</th>
                <th className="py-2 px-3 font-semibold">Bleed / Margin</th>
                <th className="py-2 px-4 font-semibold text-right">3D View</th>
              </tr>
            </thead>
            <tbody>
              {spec.standardSizes.map((size) => {
                const isSelected = size.id === activeSize.id;
                return (
                  <tr
                    key={size.id}
                    data-testid={`compare-size-row-${size.id}`}
                    onClick={() => {
                      onSelectSize(size.id);
                      onFocusFace('front');
                    }}
                    className={`border-b last:border-b-0 border-[#111318]/10 dark:border-[#FAF8F4]/10 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#D8006C]/7 dark:bg-[#D8006C]/14'
                        : 'hover:bg-[#FAF8F4] dark:hover:bg-[#14171E]'
                    }`}
                  >
                    <td className="py-2.5 px-4 text-xs font-semibold text-[#111318] dark:text-[#FAF8F4] whitespace-nowrap">
                      {size.label}
                    </td>
                    <td className="py-2.5 px-3 font-mono-tech text-xs font-bold tabular-nums text-[#111318] dark:text-[#FAF8F4] whitespace-nowrap">
                      {formatMockupDimensions(size, unit)}
                    </td>
                    <td className="py-2.5 px-3 text-xs text-[#525866] dark:text-[#9CA3AF] min-w-[160px]">
                      {size.material}
                    </td>
                    <td className="py-2.5 px-3 text-xs text-[#525866] dark:text-[#9CA3AF] whitespace-nowrap">
                      {size.bleed}
                    </td>
                    <td className="py-2.5 px-4 text-right whitespace-nowrap">
                      {isSelected ? (
                        <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-bold uppercase text-[#D8006C]">
                          <Check className="w-3 h-3" aria-hidden="true" />
                          Active
                        </span>
                      ) : (
                        <span className="font-mono-tech text-[10px] font-semibold uppercase text-[#525866] dark:text-[#9CA3AF]">
                          Load
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Related Products Quick Switcher */}
        {relatedProducts.length > 0 && (
          <div className="px-4 py-3 border-t border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-[#FAF8F4]/60 dark:bg-[#14171E]/60">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF]">
                More in {product.category}
              </span>
              <span className="font-mono-tech text-[10px] text-[#525866] dark:text-[#9CA3AF]">
                Instant 3D model switch
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {relatedProducts.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  data-testid={`related-product-btn-${rel.id}`}
                  onClick={() => onSelectProduct(rel.id)}
                  className="flex items-center gap-2 p-2 bg-white dark:bg-[#181B22] border border-[#111318]/14 dark:border-[#FAF8F4]/14 hover:border-[#D8006C] text-left transition-colors cursor-pointer"
                >
                  {rel.image && (
                    <img
                      src={rel.image}
                      alt={rel.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 object-cover border border-[#111318]/12 bg-white shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="font-mono-tech text-[9px] text-[#525866] dark:text-[#9CA3AF] tabular-nums leading-none">
                      {rel.number}
                    </div>
                    <div className="text-xs font-semibold text-[#111318] dark:text-[#FAF8F4] truncate mt-0.5">
                      {rel.name}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
```

### File: `src/components/MockupVisual.tsx`

```tsx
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
```

### File: `src/components/Navbar.tsx`

```tsx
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
```

### File: `src/components/ProductVisual.tsx`

```tsx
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
```

### File: `src/data/catalog.test.ts`

```ts
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  CLIENTS,
  PRODUCTS,
  SERVICES,
  filterClientsBySector,
  filterProductsByCategory,
  getCategoryCounts,
  validateContactForm,
} from './catalog';
import {
  INQUIRY_RECIPIENTS,
  deliverInquiryEmail,
  sanitizeContactPayload,
} from '../../server.ts';
import {
  PRODUCT_MOCKUPS,
  buildDielineSvg,
  formatMockupDimensions,
  getMockupByProductId,
} from './mockups';
import {
  ALL_SIX_FACES,
  MOCKUP_3D_PROFILES,
  createInitialFaceMap,
  formatOrderSummaryFor3D,
  getMockup3DProfile,
  getSampleMockupsForProduct,
  parseDimensionsMm,
} from './mockup3d';
import {
  CALENDAR_2026_MONTHS,
  renderSvgCalendar2026Month,
  renderSvgYear2026Planner,
} from '../utils/calendar2026';

test('catalog maintains exact 21 products across 3 categories (9 / 7 / 5) with images', () => {
  assert.equal(PRODUCTS.length, 21);
  const counts = getCategoryCounts(PRODUCTS);
  assert.equal(counts['Packaging'], 9);
  assert.equal(counts['Marketing & Display'], 7);
  assert.equal(counts['Corporate & Stationery'], 5);
  assert.ok(PRODUCTS.every((p) => Boolean(p.image)));
  assert.equal(new Set(PRODUCTS.map((p) => p.image)).size, 21);

  PRODUCTS.forEach((product, index) => {
    assert.equal(product.number, String(index + 1).padStart(2, '0'));
    const diskPath = path.resolve(process.cwd(), product.image!.slice(1));
    assert.ok(fs.existsSync(diskPath), `Missing product image: ${diskPath}`);
  });

  const carryBag = PRODUCTS.find((p) => p.id === 'carry-bag');
  const cannister = PRODUCTS.find((p) => p.id === 'cannister');
  const shrinkFilm = PRODUCTS.find((p) => p.id === 'shrink-film');
  const tags = PRODUCTS.find((p) => p.id === 'tags');
  assert.equal(carryBag?.number, '04');
  assert.equal(cannister?.number, '06');
  assert.equal(shrinkFilm?.number, '08');
  assert.equal(shrinkFilm?.category, 'Packaging');
  assert.equal(tags?.number, '09');
  assert.equal(tags?.category, 'Packaging');
});

test('services list contains all 6 core capabilities in numbered order', () => {
  assert.equal(SERVICES.length, 6);
  assert.deepEqual(
    SERVICES.map((s) => s.title),
    [
      'Offset Printing',
      'Dummy Making for Samples',
      'Digital Prints for Samples',
      'Monocarton Manufacturing',
      'Corrugated Boxes',
      'Metpet Printing',
    ],
  );
  SERVICES.forEach((service, index) => {
    assert.equal(service.number, String(index + 1).padStart(2, '0'));
    const diskPath = path.resolve(process.cwd(), service.image.slice(1));
    assert.ok(fs.existsSync(diskPath), `Missing service image: ${diskPath}`);
  });
});

test('clients roster contains all 8 specified client brands with valid logo files', () => {
  assert.equal(CLIENTS.length, 8);
  const names = CLIENTS.map((c) => c.name);
  assert.deepEqual(names, [
    'GSK',
    'Apollo Pharmacy',
    'Thrive Co.',
    'SBL',
    'Ozone Pharmaceutical Ltd.',
    'Dr. Morepen',
    'Air India',
    'Bellavita',
  ]);
  for (const client of CLIENTS) {
    assert.ok(client.logo.startsWith('/assets/clients/'));
    const diskPath = path.resolve(process.cwd(), 'public', client.logo.slice(1));
    assert.ok(fs.existsSync(diskPath), `Missing logo file: ${diskPath}`);
  }
});

test('filtering helpers return expected subsets', () => {
  assert.equal(filterProductsByCategory(PRODUCTS, 'All').length, 21);
  assert.equal(filterProductsByCategory(PRODUCTS, 'Packaging').length, 9);
  assert.equal(filterClientsBySector(CLIENTS, 'All').length, 8);
  assert.equal(
    filterClientsBySector(CLIENTS, 'Pharma & Healthcare').length,
    5,
  );
  assert.equal(
    filterClientsBySector(CLIENTS, 'FMCG & D2C').length,
    2,
  );
  assert.equal(
    filterClientsBySector(CLIENTS, 'Aviation & Hospitality').length,
    1,
  );
});

test('contact form validation rejects missing/invalid fields and accepts valid input', () => {
  const invalid = validateContactForm({
    name: '',
    company: '',
    email: 'not-an-email',
    phone: '123',
    reason: '',
    message: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.company);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.reason);

  const validValues = {
    name: 'Rahul Sharma',
    company: 'Acme Foods Pvt. Ltd.',
    email: 'rahul@example.com',
    phone: '+91 98765 43210',
    reason: 'Request a quote',
    message: 'Need 10,000 monocartons',
  };
  const valid = validateContactForm(validValues);
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});

  assert.deepEqual([...INQUIRY_RECIPIENTS], [
    'dhruvgupta212001@gmail.com',
    'aarushmangla2003@gmail.com',
    'atulgupta.excel@gmail.com',
  ]);
});

test('server direct web submission sends to all 3 recipients without exposing mail IDs', async () => {
  const originalFetch = globalThis.fetch;
  const originalSmtpUser = process.env.SMTP_USER;
  const originalSmtpPass = process.env.SMTP_PASS;
  const originalResend = process.env.RESEND_API_KEY;
  delete process.env.SMTP_USER;
  delete process.env.SMTP_PASS;
  delete process.env.RESEND_API_KEY;

  let capturedUrl = '';
  let capturedBody: Record<string, unknown> = {};

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    capturedUrl = String(input);
    capturedBody = JSON.parse(String(init?.body || '{}'));
    return new Response(JSON.stringify({ success: 'true' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }) as typeof fetch;

  try {
    const sanitized = sanitizeContactPayload({
      name: 'Priya Nair\r\nBcc: evil@attacker.com',
      company: 'Nova Pharma',
      email: 'priya@novapharma.example',
      phone: '+91 98111 22334',
      reason: 'Sample / dummy request',
      message: 'Need 5000 cartons',
    });
    assert.ok(sanitized.values);
    assert.ok(!sanitized.values.name.includes('\n'));

    const res = await deliverInquiryEmail(sanitized.values);
    assert.equal(res.ok, true);
    assert.equal(res.status, 200);
    assert.ok(
      capturedUrl.includes(encodeURIComponent('dhruvgupta212001@gmail.com')),
    );
    assert.equal(
      capturedBody._cc,
      'aarushmangla2003@gmail.com,atulgupta.excel@gmail.com',
    );
    assert.equal(capturedBody._replyto, 'priya@novapharma.example');
  } finally {
    globalThis.fetch = originalFetch;
    if (originalSmtpUser !== undefined) process.env.SMTP_USER = originalSmtpUser;
    if (originalSmtpPass !== undefined) process.env.SMTP_PASS = originalSmtpPass;
    if (originalResend !== undefined) process.env.RESEND_API_KEY = originalResend;
  }
});

test('mockups provide standard sizes and SVG templates for all 21 products', () => {
  assert.equal(PRODUCT_MOCKUPS.length, PRODUCTS.length);
  for (const product of PRODUCTS) {
    const spec = getMockupByProductId(product.id);
    assert.ok(spec, `Missing mockup spec for product: ${product.id}`);
    assert.equal(spec.standardSizes.length, 4, `Expected 4 standard sizes for ${product.id}`);
    for (const size of spec.standardSizes) {
      assert.ok(size.mm.length > 0);
      assert.ok(size.inches.length > 0);
      assert.equal(formatMockupDimensions(size, 'mm'), size.mm);
      assert.equal(formatMockupDimensions(size, 'in'), size.inches);
    }
    const svg = buildDielineSvg(
      product.name,
      spec,
      spec.standardSizes[0],
      'mm',
    );
    assert.ok(svg.includes('<svg'));
    assert.ok(svg.includes(product.name.toUpperCase()));
    assert.ok(svg.includes(spec.standardSizes[0].mm));
  }
});

test('3D studio profiles, 6 faces, and 4 sample mockups cover all 21 products', () => {
  assert.equal(MOCKUP_3D_PROFILES.length, PRODUCTS.length);
  assert.equal(ALL_SIX_FACES.length, 6);

  for (const product of PRODUCTS) {
    const profile = getMockup3DProfile(product.id);
    assert.equal(profile.productId, product.id);
    assert.equal(
      profile.editableFaces.length,
      6,
      `Expected all 6 editable faces for ${product.id}`,
    );

    const spec = getMockupByProductId(product.id)!;
    for (const size of spec.standardSizes) {
      const dim = parseDimensionsMm(size.mm, profile.archetype);
      assert.ok(dim.width > 0 && dim.height > 0 && dim.depth > 0);
      assert.ok(Math.max(dim.width, dim.height, dim.depth) <= 1.7);
    }

    const faces = createInitialFaceMap(profile.defaultBoxColor);
    for (const faceId of ALL_SIX_FACES) {
      assert.equal(faces[faceId].backgroundColor, profile.defaultBoxColor);
      assert.equal(faces[faceId].imageDataUrl, null);
    }

    const samples = getSampleMockupsForProduct(product.id);
    assert.equal(samples.length, 4, `Expected 4 sample 3D mockups for ${product.id}`);
    for (const sample of samples) {
      for (const faceId of ALL_SIX_FACES) {
        assert.ok(
          sample.faces[faceId].startsWith('data:image/svg+xml'),
          `Expected SVG artwork for ${product.id}/${sample.id}/${faceId}`,
        );
      }
    }
  }

  const orderSummary = formatOrderSummaryFor3D(
    'monocarton',
    'pharma-vial',
    'mm',
    'matte',
    true,
  );
  assert.ok(orderSummary.includes('Monocarton'));
  assert.ok(orderSummary.includes('55 × 55 × 125 mm'));
  assert.ok(orderSummary.includes('Custom artwork'));

  const shrinkSpec = getMockupByProductId('shrink-film')!;
  assert.ok(shrinkSpec.standardSizes.some((s) => s.id === 'pof-12in'));
  assert.ok(shrinkSpec.standardSizes.some((s) => s.id === 'full-sleeve'));
  assert.ok(shrinkSpec.standardSizes.some((s) => s.id === 'neck-band'));
  const printedSleeveSamples = getSampleMockupsForProduct(
    'shrink-film',
    parseDimensionsMm('140 × 165 mm', 'shrink-sleeve', 'full-sleeve'),
    'vertical',
    'full-sleeve',
  );
  assert.ok(printedSleeveSamples.some((s) => s.id === 'shr-printed-tub'));
  assert.ok(printedSleeveSamples.some((s) => s.id === 'shr-printed-neck'));
  const printedTub = printedSleeveSamples.find((s) => s.id === 'shr-printed-tub')!;
  assert.ok(
    decodeURIComponent(printedTub.faces.front).includes('360° PRINTED SHRINK SLEEVE'),
  );
});

test('2026 calendar specs match real 2026 dates across all 12 months including 6-row May and August', () => {
  assert.equal(CALENDAR_2026_MONTHS.length, 12);

  // Real 2026 weekday start indices (0=Sun..6=Sat) & month lengths (2026 is not leap)
  const expected: Array<[string, number, number]> = [
    ['JANUARY 2026', 4, 31],
    ['FEBRUARY 2026', 0, 28],
    ['MARCH 2026', 0, 31],
    ['APRIL 2026', 3, 30],
    ['MAY 2026', 5, 31],
    ['JUNE 2026', 1, 30],
    ['JULY 2026', 3, 31],
    ['AUGUST 2026', 6, 31],
    ['SEPTEMBER 2026', 2, 30],
    ['OCTOBER 2026', 4, 31],
    ['NOVEMBER 2026', 0, 30],
    ['DECEMBER 2026', 2, 31],
  ];

  expected.forEach(([label, startDay, days], idx) => {
    const m = CALENDAR_2026_MONTHS[idx];
    assert.equal(m.label, label);
    assert.equal(m.startDay, startDay);
    assert.equal(m.daysInMonth, days);

    const svg = renderSvgCalendar2026Month(0, 0, 500, 300, idx, '#D8006C', '#111318');
    assert.ok(svg.includes(label));
    assert.ok(svg.includes(`>${days}<`), `Missing final day ${days} for ${label}`);
    assert.ok(!svg.includes(`>${days + 1}<`), `Overflow day rendered for ${label}`);
  });

  // Back planner renders all 12 months for 2026 cleanly
  const backPlannerSvg = renderSvgYear2026Planner(0, 0, 520, 420, '#D8006C', '#111318', true);
  for (const m of CALENDAR_2026_MONTHS) {
    assert.ok(backPlannerSvg.includes(`${m.shortName} 2026`));
  }

  for (const pid of ['table-calendar', 'wall-calendar']) {
    const profile = getMockup3DProfile(pid);
    assert.equal(profile.openLabel, 'Flip 2026 Pages');
    const samples = getSampleMockupsForProduct(pid);
    const decodedFront = decodeURIComponent(samples[0].faces.front);
    assert.ok(decodedFront.includes('JANUARY 2026'));
  }
});
```

### File: `src/data/catalog.ts`

```ts
export type ProductCategory =
  | 'Packaging'
  | 'Marketing & Display'
  | 'Corporate & Stationery';

export interface ProductItem {
  id: string;
  number: string;
  name: string;
  category: ProductCategory;
  description: string;
  image?: string;
  featured?: boolean;
  specLabel: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  highlights: string[];
  image: string;
}

export type ClientSector =
  | 'Pharma & Healthcare'
  | 'FMCG & D2C'
  | 'Aviation & Hospitality';

export interface ClientItem {
  id: string;
  number: string;
  name: string;
  sector: ClientSector;
  tagline: string;
  deliverables: string[];
  accentColor: string;
  logo: string;
}

export interface ContactFormValues {
  name: string;
  company: string;
  email: string;
  phone: string;
  reason: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

export const CONTACT_REASONS = [
  'Request a quote',
  'Sample / dummy request',
  'Bulk order enquiry',
  'Existing order support',
  'Partnership',
  'Other',
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'offset-printing',
    number: '01',
    title: 'Offset Printing',
    summary:
      'High-volume, four-colour offset printing with consistent colour from the first sheet to the last.',
    highlights: [
      'CMYK and Pantone spot colours',
      'Lamination, UV, foiling and embossing',
      'Paper and board of every GSM',
    ],
    image: '/src/assets/images/service_offset_print_sheets_1797668493756.jpg',
  },
  {
    id: 'dummy-making',
    number: '02',
    title: 'Dummy Making for Samples',
    summary:
      'Hand-built structural dummies so you can see, hold and approve the pack before production.',
    highlights: [
      'Structural design and fit checks',
      'Blank or printed mock-ups',
      'Quick turnaround for approvals',
    ],
    image: '/src/assets/images/service_dummy_making_1795674262784.jpg',
  },
  {
    id: 'digital-prints',
    number: '03',
    title: 'Digital Prints for Samples',
    summary:
      'Short-run digital prints for colour proofs, presentations and pre-launch samples.',
    highlights: [
      'Colour-accurate proofs',
      'No plates, low minimums',
      'Ideal for client presentations',
    ],
    image: '/src/assets/images/service_digital_proofs_1795674263575.jpg',
  },
  {
    id: 'monocarton-manufacturing',
    number: '04',
    title: 'Monocarton Manufacturing',
    summary:
      'End-to-end folding carton production — printing, die-cutting, pasting and finishing under one roof.',
    highlights: [
      'Automatic die-cutting and folder-gluing',
      'Pharma, FMCG, cosmetic and food grade',
      'Strict quality checks at every stage',
    ],
    image: '/src/assets/images/product_monocarton_clear.jpg',
  },
  {
    id: 'corrugated-boxes',
    number: '05',
    title: 'Corrugated Boxes',
    summary:
      'Sturdy corrugated shippers and printed e-commerce boxes built for safe transit.',
    highlights: [
      '5-7 ply E-flute and all other types of corrugated boxes',
      'Flexo and offset-laminated print',
      'Custom sizes and inserts',
    ],
    image: '/src/assets/images/corrugated_boxes_studio_1796817306388.jpg',
  },
  {
    id: 'metpet-printing',
    number: '06',
    title: 'Metpet Printing',
    summary:
      'UV offset printing on metallized polyester laminated board for high-shelf-impact metallic packaging.',
    highlights: [
      'UV offset with opaque white underbase',
      'Silver, gold and holographic Metpet boards',
      'Spot UV, drip-off and texture finishes',
    ],
    image: '/src/assets/images/metpet_printing_studio_1796817306926.jpg',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'monocarton',
    number: '01',
    name: 'Monocarton',
    category: 'Packaging',
    description:
      'Precision die-cut folding cartons with vivid offset print, lamination and foiling.',
    image: '/src/assets/images/product_monocarton_clear.jpg',
    featured: true,
    specLabel: 'Up to 400 GSM FBB/SBS',
  },
  {
    id: 'rigid-box',
    number: '02',
    name: 'Rigid Box',
    category: 'Packaging',
    description:
      'Premium board boxes with wrapped finishes, magnetic lids and luxury inserts.',
    image: '/src/assets/images/product_rigid_box_clear.jpg',
    featured: true,
    specLabel: '1200–1600 GSM Kappa Board',
  },
  {
    id: 'corrugated-boxes',
    number: '03',
    name: 'Corrugated Boxes',
    category: 'Packaging',
    description:
      '5-7 ply E-flute and all other types of corrugated boxes engineered for strength, with printed branding.',
    image: '/src/assets/images/corrugated_boxes_studio_1796817306388.jpg',
    featured: true,
    specLabel: '5-7 Ply E-Flute & All Other Corrugated Boxes',
  },
  {
    id: 'carry-bag',
    number: '04',
    name: 'Carry Bag',
    category: 'Packaging',
    description:
      'Printed paper bags with rope or ribbon handles for retail and events.',
    image: '/src/assets/images/product_carry_bag_clear.jpg',
    featured: true,
    specLabel: '170–300 GSM Art / Kraft Board',
  },
  {
    id: 'tapes',
    number: '05',
    name: 'Tapes',
    category: 'Packaging',
    description:
      'Custom printed BOPP and paper tapes that seal and brand every shipment.',
    image: '/src/assets/images/printed_bopp_tapes_1796111166477.jpg',
    specLabel: 'BOPP & Kraft Gummed Rolls',
  },
  {
    id: 'cannister',
    number: '06',
    name: 'Cannister',
    category: 'Packaging',
    description:
      'Cylindrical paper tubes for tea, cosmetics and gifting, with custom caps.',
    image: '/src/assets/images/product_cannister_clear.jpg',
    specLabel: 'Spiral Paper Tube + Metal/Paper Lid',
  },
  {
    id: 'label',
    number: '07',
    name: 'Label',
    category: 'Packaging',
    description:
      'Self-adhesive bottle labels and product stickers in cut sheets, any shape.',
    image: '/src/assets/images/bottle_label_studio_v2_1795680092051.jpg',
    specLabel: 'Chromo, Clear BOPP & Metallic',
  },
  {
    id: 'shrink-film',
    number: '08',
    name: 'Shrink Film',
    category: 'Packaging',
    description:
      'High-clarity POF and PVC shrink films, tamper-evident neck bands, and 360° printed shrink sleeves for jars, bottles & multipack sealing.',
    image: '/src/assets/images/shrink_film_packaging_1796111574866.jpg',
    specLabel: 'POF & PVC Rolls / Printed Sleeves',
  },
  {
    id: 'tags',
    number: '09',
    name: 'Tags',
    category: 'Packaging',
    description:
      'Custom die-cut hang tags and swing tags with eyelets, strings and foil detailing.',
    image: '/src/assets/images/product_hang_tags_1796115379447.jpg',
    specLabel: '350 GSM Art Card / Kraft + Eyelet',
  },
  {
    id: 'catalogue',
    number: '10',
    name: 'Catalogue',
    category: 'Marketing & Display',
    description:
      'Perfect-bound and saddle-stitched catalogues with true-to-life colour.',
    image: '/src/assets/images/product_catalogue_clear.jpg',
    specLabel: 'Perfect Bound / Center Pin',
  },
  {
    id: 'brochure',
    number: '11',
    name: 'Brochure',
    category: 'Marketing & Display',
    description:
      'Bi-fold, tri-fold and gate-fold brochures on premium art paper.',
    image: '/src/assets/images/product_brochure_clear.jpg',
    specLabel: '130–300 GSM Matte / Gloss Art',
  },
  {
    id: 'dangler',
    number: '12',
    name: 'Dangler',
    category: 'Marketing & Display',
    description:
      'Die-cut shelf danglers that pull shopper attention at the point of sale.',
    image: '/src/assets/images/product_dangler_clear.jpg',
    specLabel: '300–350 GSM Die-Cut + Strip',
  },
  {
    id: 'bunting',
    number: '13',
    name: 'Bunting',
    category: 'Marketing & Display',
    description:
      'Colourful promotional buntings for stores, launches and festive campaigns.',
    image: '/src/assets/images/bunting_clear_v2_1795680112364.jpg',
    specLabel: 'Double-Sided Art Card String',
  },
  {
    id: 'tent-card',
    number: '14',
    name: 'Tent Card',
    category: 'Marketing & Display',
    description:
      'Folded table tents for menus, offers and counter-top messaging.',
    image: '/src/assets/images/tent_card_clear_v2_1795680112256.jpg',
    specLabel: '350 GSM Creased & Interlocked',
  },
  {
    id: 'standee',
    number: '15',
    name: 'Standee',
    category: 'Marketing & Display',
    description:
      'Roll-up and cut-out standees for exhibitions, lobbies and retail floors.',
    image: '/src/assets/images/standee_clear_v2_1795680114350.jpg',
    specLabel: 'Sunboard / Roll-Up Cassette',
  },
  {
    id: 'table-top-standee',
    number: '16',
    name: 'Table Top Standee',
    category: 'Marketing & Display',
    description:
      'Compact roll-up and easel-back displays that sell from the counter top.',
    image: '/src/assets/images/tabletop_rollup_standee_1796112431394.jpg',
    specLabel: 'Mini Roll-Up Cassette / Kappa Board',
  },
  {
    id: 'table-calendar',
    number: '17',
    name: 'Table Calendar',
    category: 'Corporate & Stationery',
    description:
      'Wiro-bound desk calendars that keep your brand in view all year.',
    image: '/src/assets/images/product_table_calendar_clear.jpg',
    specLabel: 'Wiro-Bound + Rigid Tent Stand',
  },
  {
    id: 'wall-calendar',
    number: '18',
    name: 'Wall Calendar',
    category: 'Corporate & Stationery',
    description:
      'Large-format wall calendars with rich photography and sharp detail.',
    image: '/src/assets/images/product_wall_calendar_clear_1795678991277.jpg',
    specLabel: '6 / 12 Sheet Rim or Wiro Hanger',
  },
  {
    id: 'diary',
    number: '19',
    name: 'Diary',
    category: 'Corporate & Stationery',
    description:
      'Hardbound corporate diaries with embossing, debossing and ribbon markers.',
    image: '/src/assets/images/product_diary_clear.jpg',
    specLabel: 'PU Leather / Linen Casebound',
  },
  {
    id: 'gum-writing-pad',
    number: '20',
    name: 'Gum Writing Pad',
    category: 'Corporate & Stationery',
    description:
      'Gum-bound branded notepads for offices, conferences and hotels.',
    image: '/src/assets/images/product_gum_writing_pad_clear.jpg',
    specLabel: '80–100 GSM Uncoated Maplitho',
  },
  {
    id: 'pen',
    number: '21',
    name: 'Pen',
    category: 'Corporate & Stationery',
    description:
      'Logo-printed promotional pens that travel everywhere your clients go.',
    image: '/src/assets/images/product_pen_clear.jpg',
    specLabel: 'UV / Pad / Laser Branded',
  },
];

export const CLIENTS: ClientItem[] = [
  {
    id: 'gsk',
    number: '01',
    name: 'GSK',
    sector: 'Pharma & Healthcare',
    tagline:
      'Global biopharma leader demanding strict regulatory colour consistency, micro-typography clarity, and tamper-evident folding cartons.',
    deliverables: [
      'Pharma Monocartons',
      'Patient Leaflets & Inserts',
      'Pantone Spot-Matched Prints',
    ],
    accentColor: '#F36633',
    logo: '/assets/clients/gsk.svg',
  },
  {
    id: 'apollo-pharmacy',
    number: '02',
    name: 'Apollo Pharmacy',
    sector: 'Pharma & Healthcare',
    tagline:
      'Trusted retail pharmacy network supplied with high-volume OTC cartons, branded retail carry bags, and in-store promotional displays.',
    deliverables: [
      'OTC Medicine Cartons',
      'Branded Retail Carry Bags',
      'Point-of-Sale Danglers & Tent Cards',
    ],
    accentColor: '#007C89',
    logo: '/assets/clients/apollo-pharmacy.svg',
  },
  {
    id: 'thrive-co',
    number: '03',
    name: 'Thrive Co.',
    sector: 'FMCG & D2C',
    tagline:
      'Science-backed hair and skincare D2C brand crafted with tactile matte-laminated monocartons, spot UV highlights, and rigid gift boxes.',
    deliverables: [
      'Cosmetic Monocartons',
      'Rigid Gifting Boxes',
      'Printed E-Commerce Shippers',
    ],
    accentColor: '#111318',
    logo: '/assets/clients/thrive-co.png',
  },
  {
    id: 'sbl',
    number: '04',
    name: 'SBL',
    sector: 'Pharma & Healthcare',
    tagline:
      'Leading Indian homeopathic medicine manufacturer relying on crisp micro-print cartons, tamper-evident bottle labels, and product literature.',
    deliverables: [
      'Homeopathic Monocartons',
      'Bottle & Vial Roll Labels',
      'Product Catalogues & Leaflets',
    ],
    accentColor: '#1B7F4B',
    logo: '/assets/clients/sbl.png',
  },
  {
    id: 'ozone-pharmaceutical',
    number: '05',
    name: 'Ozone Pharmaceutical Ltd.',
    sector: 'Pharma & Healthcare',
    tagline:
      'Established Indian pharmaceutical manufacturer relying on regulatory-grade folding cartons, blister foils packaging, and technical product literature.',
    deliverables: [
      'Pharma Monocartons',
      'Patient Leaflets & Inserts',
      'Corrugated Master Shippers',
    ],
    accentColor: '#104D7F',
    logo: '/assets/clients/ozone-pharmaceutical.png',
  },
  {
    id: 'dr-morepen',
    number: '06',
    name: 'Dr. Morepen',
    sector: 'Pharma & Healthcare',
    tagline:
      'Trusted consumer healthcare and OTC wellness brand partnering on high-visibility retail cartons, diagnostic device boxes, and point-of-sale displays.',
    deliverables: [
      'OTC & Wellness Cartons',
      'Medical Device Rigid & Folding Boxes',
      'Retail Shelf Displays & Labels',
    ],
    accentColor: '#0057A8',
    logo: '/assets/clients/dr-morepen.png',
  },
  {
    id: 'air-india',
    number: '07',
    name: 'Air India',
    sector: 'Aviation & Hospitality',
    tagline:
      'India’s flagship carrier partnering on precision in-flight meal boxes, amenity kit rigid packaging, boarding sleeves, and corporate stationery.',
    deliverables: [
      'In-Flight Meal & Snack Cartons',
      'Amenity & Lounge Rigid Boxes',
      'Branded Boarding Sleeves & Menus',
    ],
    accentColor: '#C8102E',
    logo: '/assets/clients/air-india.svg',
  },
  {
    id: 'bellavita',
    number: '08',
    name: 'Bellavita',
    sector: 'FMCG & D2C',
    tagline:
      'Leading luxury fragrance and personal care brand crafted with foil-stamped perfume monocartons, magnetic gift boxes, and printed retail kits.',
    deliverables: [
      'Foil-Stamped Perfume Cartons',
      'Magnetic Luxury Gift Boxes',
      'Retail Carry Bags & Display Stands',
    ],
    accentColor: '#1A4D6D',
    logo: '/assets/clients/bellavita.png',
  },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Packaging',
  'Marketing & Display',
  'Corporate & Stationery',
];

export const CLIENT_SECTORS: ClientSector[] = [
  'Pharma & Healthcare',
  'FMCG & D2C',
  'Aviation & Hospitality',
];

export function filterProductsByCategory(
  products: ProductItem[],
  category: ProductCategory | 'All',
): ProductItem[] {
  if (category === 'All') {
    return products;
  }
  return products.filter((item) => item.category === category);
}

export function getCategoryCounts(
  products: ProductItem[],
): Record<ProductCategory, number> {
  return {
    Packaging: products.filter((p) => p.category === 'Packaging').length,
    'Marketing & Display': products.filter(
      (p) => p.category === 'Marketing & Display',
    ).length,
    'Corporate & Stationery': products.filter(
      (p) => p.category === 'Corporate & Stationery',
    ).length,
  };
}

export function filterClientsBySector(
  clients: ClientItem[],
  sector: ClientSector | 'All',
): ClientItem[] {
  if (sector === 'All') {
    return clients;
  }
  return clients.filter((client) => client.sector === sector);
}

export function validateContactForm(
  values: ContactFormValues,
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  if (!values.company.trim()) {
    errors.company = 'Please enter your company name.';
  }
  const email = values.email.trim();
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.';
  } else if (digits.length < 7) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (!values.reason.trim()) {
    errors.reason = 'Please select a reason for contacting.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
```

### File: `src/data/mockup3d.ts`

```ts
import { PRODUCTS } from './catalog';
import { SizeUnit, getMockupByProductId } from './mockups';
import {
  CALENDAR_TOP_ART_RATIO,
  renderSvgCalendar2026Month,
  renderSvgYear2026Planner,
} from '../utils/calendar2026';

export type BoxFaceId = 'front' | 'back' | 'left' | 'right' | 'top' | 'bottom';

export type MaterialFinish = 'matte' | 'gloss' | 'kraft' | 'metpet';

export type StudioBackdrop = 'studio-paper' | 'pure-white' | 'charcoal';

export type ArtworkOrientation = 'horizontal' | 'vertical';

export type Archetype3D =
  | 'monocarton'
  | 'rigid-box'
  | 'corrugated-box'
  | 'carry-bag'
  | 'cannister'
  | 'tape-roll'
  | 'shrink-sleeve'
  | 'label-bottle'
  | 'hang-tag'
  | 'booklet'
  | 'folded-leaflet'
  | 'dangler-drop'
  | 'bunting-banner'
  | 'tent-card'
  | 'rollup-standee'
  | 'desk-calendar'
  | 'wall-calendar'
  | 'gum-pad'
  | 'promo-pen';

export interface FaceArtworkConfig {
  imageDataUrl: string | null;
  fit: 'cover' | 'contain';
  scale: number;
  offsetX: number;
  offsetY: number;
  rotationDeg: number;
  backgroundColor: string;
}

export type FaceArtworkMap = Record<BoxFaceId, FaceArtworkConfig>;

export interface EditableFaceMeta {
  id: BoxFaceId;
  label: string;
  shortLabel: string;
  hint: string;
}

export interface Mockup3DProfile {
  productId: string;
  archetype: Archetype3D;
  supportsOpen: boolean;
  openLabel: string;
  editableFaces: EditableFaceMeta[];
  defaultBoxColor: string;
  recommendedFinish: MaterialFinish;
}

export interface NormalizedBoxDimensions {
  width: number;
  height: number;
  depth: number;
  rawMm: [number, number, number];
}

export type SampleMotif =
  | 'pharma'
  | 'botanical'
  | 'luxury'
  | 'minimal'
  | 'kraft'
  | 'bold';

export interface ProductSampleMockup {
  id: string;
  productId: string;
  title: string;
  brand: string;
  subtitle: string;
  badge: string;
  boxColor: string;
  accentColor: string;
  inkColor: string;
  finish: MaterialFinish;
  motif: SampleMotif;
  recommendedSizeId?: string;
  faces: Record<BoxFaceId, string>;
}

export const ALL_SIX_FACES: BoxFaceId[] = [
  'front',
  'back',
  'left',
  'right',
  'top',
  'bottom',
];

export const DEFAULT_FACE_CONFIG: FaceArtworkConfig = {
  imageDataUrl: null,
  fit: 'cover',
  scale: 1,
  offsetX: 0,
  offsetY: 0,
  rotationDeg: 0,
  backgroundColor: '#FAF6EE',
};

export function createInitialFaceMap(baseColor: string): FaceArtworkMap {
  return {
    front: { ...DEFAULT_FACE_CONFIG, backgroundColor: baseColor },
    back: { ...DEFAULT_FACE_CONFIG, backgroundColor: baseColor },
    left: { ...DEFAULT_FACE_CONFIG, backgroundColor: baseColor },
    right: { ...DEFAULT_FACE_CONFIG, backgroundColor: baseColor },
    top: { ...DEFAULT_FACE_CONFIG, backgroundColor: baseColor },
    bottom: { ...DEFAULT_FACE_CONFIG, backgroundColor: baseColor },
  };
}

export const BOX_COLOR_SWATCHES: { name: string; hex: string }[] = [
  { name: 'Ivory FBB / SBS', hex: '#FAF6EE' },
  { name: 'Pure White', hex: '#FFFFFF' },
  { name: 'Virgin Kraft', hex: '#C79B6B' },
  { name: 'Obsidian Black', hex: '#181B22' },
  { name: 'Royal Indigo', hex: '#1E2D59' },
  { name: 'Botanical Sage', hex: '#395B4A' },
  { name: 'Brand Magenta', hex: '#C9145F' },
  { name: 'Warm Sand', hex: '#E6D6C1' },
];

export const MATERIAL_FINISHES: {
  id: MaterialFinish;
  label: string;
  spec: string;
}[] = [
  { id: 'matte', label: 'Matte Lam', spec: 'Velvet soft-touch ink finish' },
  { id: 'gloss', label: 'Gloss Lam', spec: 'High-clarity reflective coat' },
  { id: 'kraft', label: 'Kraft Board', spec: 'Uncoated natural fiber grain' },
  { id: 'metpet', label: 'Metpet Foil', spec: 'Metallized silver polyester sheen' },
];

const STANDARD_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Front Panel', shortLabel: 'Front', hint: 'Primary display face' },
  { id: 'back', label: 'Back Panel', shortLabel: 'Back', hint: 'Specs, dosage & barcode' },
  { id: 'left', label: 'Left Side', shortLabel: 'Left', hint: 'Left side panel / flap' },
  { id: 'right', label: 'Right Side', shortLabel: 'Right', hint: 'Right specs / batch' },
  { id: 'top', label: 'Top / Lid', shortLabel: 'Top', hint: 'Top tuck or lid cap' },
  { id: 'bottom', label: 'Bottom Base', shortLabel: 'Bottom', hint: 'Base specs & lot code' },
];

const BAG_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Bag Front', shortLabel: 'Front', hint: 'Main retail face' },
  { id: 'back', label: 'Bag Back', shortLabel: 'Back', hint: 'Reverse bag face' },
  { id: 'left', label: 'Left Gusset', shortLabel: 'Left', hint: 'Left V-crease gusset' },
  { id: 'right', label: 'Right Gusset', shortLabel: 'Right', hint: 'Right V-crease gusset' },
  { id: 'top', label: 'Top Collar', shortLabel: 'Top', hint: 'Reinforced turnover cuff' },
  { id: 'bottom', label: 'Base Card', shortLabel: 'Bottom', hint: 'Bottom gusset card' },
];

const TAPE_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Front Wrap', shortLabel: 'Front', hint: 'Primary repeat strip' },
  { id: 'back', label: 'Back Wrap', shortLabel: 'Back', hint: 'Opposite repeat strip' },
  { id: 'left', label: 'Left Wrap', shortLabel: 'Left', hint: 'Left roll arc strip' },
  { id: 'right', label: 'Right Wrap', shortLabel: 'Right', hint: 'Right roll arc strip' },
  { id: 'top', label: 'Top Film Edge', shortLabel: 'Top', hint: 'Top concentric roll view' },
  { id: 'bottom', label: 'Bottom Core Edge', shortLabel: 'Bottom', hint: 'Bottom roll & core view' },
];

const CYLINDER_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Front Wrap', shortLabel: 'Front', hint: 'Hero label zone' },
  { id: 'back', label: 'Back Specs', shortLabel: 'Back', hint: 'Ingredients & barcode' },
  { id: 'left', label: 'Left Wrap', shortLabel: 'Left', hint: 'Brand story & origin' },
  { id: 'right', label: 'Right Wrap', shortLabel: 'Right', hint: 'Usage & net weight' },
  { id: 'top', label: 'Lid / Cap', shortLabel: 'Top', hint: 'Top cap or plug lid' },
  { id: 'bottom', label: 'Base Seal', shortLabel: 'Bottom', hint: 'Base lot & batch code' },
];

const SHRINK_ROLL_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Front Cluster', shortLabel: 'Front', hint: 'High-clarity wound film rolls' },
  { id: 'back', label: 'Back View', shortLabel: 'Back', hint: 'Reverse cylindrical film gloss' },
  { id: 'left', label: 'Left Core End', shortLabel: 'Left', hint: 'Horizontal roll & kraft core' },
  { id: 'right', label: 'Right Tall Roll', shortLabel: 'Right', hint: 'Standing roll film sheen' },
  { id: 'top', label: 'Top Cores', shortLabel: 'Top', hint: 'Concentric film layers & kraft core' },
  { id: 'bottom', label: 'Base Rings', shortLabel: 'Bottom', hint: 'Bottom film rings & kraft cores' },
];

const TAG_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Tag Front', shortLabel: 'Front', hint: 'Primary hang tag design' },
  { id: 'back', label: 'Tag Back', shortLabel: 'Back', hint: 'Care icons, price & barcode' },
  { id: 'left', label: 'Left Trim', shortLabel: 'Left', hint: 'Left card edge strip' },
  { id: 'right', label: 'Right Trim', shortLabel: 'Right', hint: 'Right card edge strip' },
  { id: 'top', label: 'Top Collar', shortLabel: 'Top', hint: 'Top eyelet header trim' },
  { id: 'bottom', label: 'Bottom Trim', shortLabel: 'Bottom', hint: 'Bottom chamfer edge' },
];

const BOOK_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Front Cover', shortLabel: 'Front', hint: 'Main cover design' },
  { id: 'back', label: 'Back Cover', shortLabel: 'Back', hint: 'Synopsis & ISBN barcode' },
  { id: 'left', label: 'Spine', shortLabel: 'Spine', hint: 'Vertical bound spine' },
  { id: 'right', label: 'Right Pages', shortLabel: 'Right', hint: 'Fore-edge page block' },
  { id: 'top', label: 'Top Pages', shortLabel: 'Top', hint: 'Top paper block edge' },
  { id: 'bottom', label: 'Bottom Pages', shortLabel: 'Bottom', hint: 'Bottom paper block edge' },
];

const BROCHURE_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Front Cover', shortLabel: 'Front', hint: 'Outer cover panel' },
  { id: 'back', label: 'Back Panel', shortLabel: 'Back', hint: 'Contact & address panel' },
  { id: 'left', label: 'Left Flap', shortLabel: 'Left', hint: 'Inside left spread flap' },
  { id: 'right', label: 'Right Flap', shortLabel: 'Right', hint: 'Inside right spread flap' },
  { id: 'top', label: 'Top Fold Trim', shortLabel: 'Top', hint: 'Upper fold accent strip' },
  { id: 'bottom', label: 'Bottom Fold Trim', shortLabel: 'Bottom', hint: 'Lower fold accent strip' },
];

const DISPLAY_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Front Display', shortLabel: 'Front', hint: 'Customer-facing display' },
  { id: 'back', label: 'Back Display', shortLabel: 'Back', hint: 'Reverse promotional side' },
  { id: 'left', label: 'Left Frame Edge', shortLabel: 'Left', hint: 'Left fold / frame edge' },
  { id: 'right', label: 'Right Frame Edge', shortLabel: 'Right', hint: 'Right fold / frame edge' },
  { id: 'top', label: 'Top Crest', shortLabel: 'Top', hint: 'Top ridge / hanger bar' },
  { id: 'bottom', label: 'Base Plate', shortLabel: 'Bottom', hint: 'Interlocking base / anchor' },
];

const STANDEE_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Banner Front', shortLabel: 'Front', hint: 'Full display graphic' },
  { id: 'back', label: 'Banner Back', shortLabel: 'Back', hint: 'Reverse liner & specs' },
  { id: 'left', label: 'Left Rail', shortLabel: 'Left', hint: 'Left cassette & frame trim' },
  { id: 'right', label: 'Right Rail', shortLabel: 'Right', hint: 'Right cassette & frame trim' },
  { id: 'top', label: 'Top Clamp Bar', shortLabel: 'Top', hint: 'Anodized clamp header' },
  { id: 'bottom', label: 'Cassette Base', shortLabel: 'Bottom', hint: 'Stand base plate' },
];

const CALENDAR_DESK_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Calendar Leaf', shortLabel: 'Front', hint: 'Monthly photo & date grid' },
  { id: 'back', label: 'Back Planner', shortLabel: 'Back', hint: 'Reverse 12-month planner' },
  { id: 'left', label: 'Left Stand Side', shortLabel: 'Left', hint: 'Left A-frame easel board' },
  { id: 'right', label: 'Right Stand Side', shortLabel: 'Right', hint: 'Right A-frame easel board' },
  { id: 'top', label: 'Wiro Top Ridge', shortLabel: 'Top', hint: 'Double-loop wiro zone' },
  { id: 'bottom', label: 'Base Brand Strip', shortLabel: 'Bottom', hint: 'Stand footer imprint' },
];

const CALENDAR_WALL_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Front Sheet', shortLabel: 'Front', hint: 'Visual banner & date grid' },
  { id: 'back', label: 'Back Sheet', shortLabel: 'Back', hint: 'Reverse full-year sheet' },
  { id: 'left', label: 'Left Sheet Edge', shortLabel: 'Left', hint: 'Left multi-sheet trim' },
  { id: 'right', label: 'Right Sheet Edge', shortLabel: 'Right', hint: 'Right multi-sheet trim' },
  { id: 'top', label: 'Metal Rim Top', shortLabel: 'Top', hint: 'Top hanger rim' },
  { id: 'bottom', label: 'Bottom Foot Trim', shortLabel: 'Bottom', hint: 'Lower brand imprint' },
];

const NOTEPAD_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Top Sheet', shortLabel: 'Front', hint: 'Letterhead & ruled lines' },
  { id: 'back', label: 'Backing Board', shortLabel: 'Back', hint: 'Rigid greyboard back' },
  { id: 'left', label: 'Left Sheet Stack', shortLabel: 'Left', hint: 'Left 50-sheet edge' },
  { id: 'right', label: 'Right Sheet Stack', shortLabel: 'Right', hint: 'Right 50-sheet edge' },
  { id: 'top', label: 'Gummed Header', shortLabel: 'Top', hint: 'Top cloth / gummed strip' },
  { id: 'bottom', label: 'Bottom Foot Edge', shortLabel: 'Bottom', hint: 'Lower sheet & board edge' },
];

const PEN_SIX_FACES: EditableFaceMeta[] = [
  { id: 'front', label: 'Barrel Front', shortLabel: 'Front', hint: 'Primary barrel logo' },
  { id: 'back', label: 'Barrel Back', shortLabel: 'Back', hint: 'Reverse specs & website' },
  { id: 'left', label: 'Lower Barrel', shortLabel: 'Left', hint: 'Lower barrel edition band' },
  { id: 'right', label: 'Grip Sleeve', shortLabel: 'Right', hint: 'Contoured grip section' },
  { id: 'top', label: 'Top & Clip Zone', shortLabel: 'Top', hint: 'Upper barrel beside clip' },
  { id: 'bottom', label: 'Stand Plate', shortLabel: 'Bottom', hint: 'Display cradle nameplate' },
];

export const MOCKUP_3D_PROFILES: Mockup3DProfile[] = [
  {
    productId: 'monocarton',
    archetype: 'monocarton',
    supportsOpen: true,
    openLabel: 'Open Tuck Lid',
    editableFaces: STANDARD_SIX_FACES,
    defaultBoxColor: '#FAF6EE',
    recommendedFinish: 'matte',
  },
  {
    productId: 'rigid-box',
    archetype: 'rigid-box',
    supportsOpen: true,
    openLabel: 'Lift Rigid Lid',
    editableFaces: STANDARD_SIX_FACES,
    defaultBoxColor: '#181B22',
    recommendedFinish: 'matte',
  },
  {
    productId: 'corrugated-boxes',
    archetype: 'corrugated-box',
    supportsOpen: true,
    openLabel: 'Open Flaps',
    editableFaces: STANDARD_SIX_FACES,
    defaultBoxColor: '#C79B6B',
    recommendedFinish: 'kraft',
  },
  {
    productId: 'carry-bag',
    archetype: 'carry-bag',
    supportsOpen: true,
    openLabel: 'Flare Bag Top',
    editableFaces: BAG_SIX_FACES,
    defaultBoxColor: '#FAF6EE',
    recommendedFinish: 'matte',
  },
  {
    productId: 'tapes',
    archetype: 'tape-roll',
    supportsOpen: true,
    openLabel: 'Peel Tape Strip',
    editableFaces: TAPE_SIX_FACES,
    defaultBoxColor: '#FAF6EE',
    recommendedFinish: 'gloss',
  },
  {
    productId: 'cannister',
    archetype: 'cannister',
    supportsOpen: true,
    openLabel: 'Lift Metal Lid',
    editableFaces: CYLINDER_SIX_FACES,
    defaultBoxColor: '#395B4A',
    recommendedFinish: 'matte',
  },
  {
    productId: 'label',
    archetype: 'label-bottle',
    supportsOpen: false,
    openLabel: 'Rotate View',
    editableFaces: CYLINDER_SIX_FACES,
    defaultBoxColor: '#FAF6EE',
    recommendedFinish: 'gloss',
  },
  {
    productId: 'shrink-film',
    archetype: 'shrink-sleeve',
    supportsOpen: true,
    openLabel: 'Spread Rolls',
    editableFaces: SHRINK_ROLL_SIX_FACES,
    defaultBoxColor: '#F4F7FA',
    recommendedFinish: 'gloss',
  },
  {
    productId: 'tags',
    archetype: 'hang-tag',
    supportsOpen: true,
    openLabel: 'Tilt Swing',
    editableFaces: TAG_SIX_FACES,
    defaultBoxColor: '#FAF6EE',
    recommendedFinish: 'matte',
  },
  {
    productId: 'catalogue',
    archetype: 'booklet',
    supportsOpen: true,
    openLabel: 'Open Cover',
    editableFaces: BOOK_SIX_FACES,
    defaultBoxColor: '#FFFFFF',
    recommendedFinish: 'gloss',
  },
  {
    productId: 'brochure',
    archetype: 'folded-leaflet',
    supportsOpen: true,
    openLabel: 'Unfold Panels',
    editableFaces: BROCHURE_SIX_FACES,
    defaultBoxColor: '#FFFFFF',
    recommendedFinish: 'matte',
  },
  {
    productId: 'dangler',
    archetype: 'dangler-drop',
    supportsOpen: true,
    openLabel: 'Sway Wobbler',
    editableFaces: DISPLAY_SIX_FACES,
    defaultBoxColor: '#FAF6EE',
    recommendedFinish: 'gloss',
  },
  {
    productId: 'bunting',
    archetype: 'bunting-banner',
    supportsOpen: false,
    openLabel: 'Spread View',
    editableFaces: DISPLAY_SIX_FACES,
    defaultBoxColor: '#C9145F',
    recommendedFinish: 'gloss',
  },
  {
    productId: 'tent-card',
    archetype: 'tent-card',
    supportsOpen: true,
    openLabel: 'Lift Tent Angle',
    editableFaces: DISPLAY_SIX_FACES,
    defaultBoxColor: '#FAF6EE',
    recommendedFinish: 'matte',
  },
  {
    productId: 'standee',
    archetype: 'rollup-standee',
    supportsOpen: true,
    openLabel: 'Retract Banner',
    editableFaces: STANDEE_SIX_FACES,
    defaultBoxColor: '#FFFFFF',
    recommendedFinish: 'matte',
  },
  {
    productId: 'table-top-standee',
    archetype: 'rollup-standee',
    supportsOpen: true,
    openLabel: 'Retract Mini',
    editableFaces: STANDEE_SIX_FACES,
    defaultBoxColor: '#FFFFFF',
    recommendedFinish: 'matte',
  },
  {
    productId: 'table-calendar',
    archetype: 'desk-calendar',
    supportsOpen: true,
    openLabel: 'Flip 2026 Pages',
    editableFaces: CALENDAR_DESK_SIX_FACES,
    defaultBoxColor: '#FFFFFF',
    recommendedFinish: 'matte',
  },
  {
    productId: 'wall-calendar',
    archetype: 'wall-calendar',
    supportsOpen: true,
    openLabel: 'Flip 2026 Pages',
    editableFaces: CALENDAR_WALL_SIX_FACES,
    defaultBoxColor: '#FFFFFF',
    recommendedFinish: 'gloss',
  },
  {
    productId: 'diary',
    archetype: 'booklet',
    supportsOpen: true,
    openLabel: 'Open Hardcover',
    editableFaces: BOOK_SIX_FACES,
    defaultBoxColor: '#181B22',
    recommendedFinish: 'matte',
  },
  {
    productId: 'gum-writing-pad',
    archetype: 'gum-pad',
    supportsOpen: true,
    openLabel: 'Lift Top Sheet',
    editableFaces: NOTEPAD_SIX_FACES,
    defaultBoxColor: '#FFFFFF',
    recommendedFinish: 'matte',
  },
  {
    productId: 'pen',
    archetype: 'promo-pen',
    supportsOpen: false,
    openLabel: 'Inspect Barrel',
    editableFaces: PEN_SIX_FACES,
    defaultBoxColor: '#1E2D59',
    recommendedFinish: 'metpet',
  },
];

export function getMockup3DProfile(productId: string): Mockup3DProfile {
  return (
    MOCKUP_3D_PROFILES.find((profile) => profile.productId === productId) ??
    MOCKUP_3D_PROFILES[0]
  );
}

/**
 * Parses dimension text like "55 × 55 × 125 mm", "Ø 85 × 160 mm", or
 * "297 × 210 → 99 × 210 mm" into normalized 3D scene dimensions `[w, h, d]`
 * bounded around ~1.65 world units on the largest axis while keeping faithful aspect ratio.
 */
export function isPrintedShrinkSleeveSize(sizeId?: string | null): boolean {
  return sizeId === 'full-sleeve' || sizeId === 'neck-band';
}

export function parseDimensionsMm(
  mmString: string,
  archetype: Archetype3D,
  sizeId?: string,
): NormalizedBoxDimensions {
  const afterArrow = mmString.includes('→')
    ? mmString.split('→').pop() || mmString
    : mmString;

  const isDiameter = afterArrow.includes('Ø');
  const nums = (afterArrow.match(/\d+(?:\.\d+)?/g) || []).map((n) =>
    Number.parseFloat(n),
  );

  let rawW = nums[0] || 100;
  let rawD = nums[1] || rawW;
  let rawH = nums[2] || rawD;

  if (archetype === 'monocarton' || archetype === 'rigid-box' || archetype === 'corrugated-box') {
    rawW = nums[0] || 120;
    rawD = nums[1] || 80;
    rawH = nums[2] || 140;
  } else if (archetype === 'carry-bag') {
    rawW = nums[0] || 250;
    rawH = nums[1] || 330;
    rawD = nums[2] || 100;
  } else if (archetype === 'cannister') {
    rawW = nums[0] || 85;
    rawD = rawW;
    rawH = nums[1] || 160;
  } else if (archetype === 'shrink-sleeve') {
    if (isPrintedShrinkSleeveSize(sizeId)) {
      // Hero cylindrical supplement tub + companion slim dropper bottle with full printed sleeves
      rawW = 158;
      rawH = sizeId === 'neck-band' ? 128 : 138;
      rawD = 118;
    } else {
      // Cluster of LDPE/POF wound shrink film rolls on brown kraft cardboard cores
      const isShortBand = nums.length >= 2 && nums[1] <= 75 && /mm/i.test(afterArrow);
      const isWideRoll = nums[0] >= 380;
      rawW = 165;
      rawH = isShortBand ? 106 : isWideRoll ? 126 : 120;
      rawD = 128;
    }
  } else if (archetype === 'tape-roll') {
    rawW = 115;
    rawD = 115;
    rawH = Math.max(42, Math.min(82, nums[0] || 48));
  } else if (archetype === 'label-bottle') {
    rawW = 85;
    rawD = 85;
    rawH = 165;
  } else if (archetype === 'hang-tag' || archetype === 'dangler-drop') {
    if (isDiameter) {
      rawW = nums[0] || 120;
      rawH = rawW;
    } else {
      rawW = nums[0] || 60;
      rawH = nums[1] || 100;
    }
    rawD = Math.max(3, rawW * 0.035);
  } else if (archetype === 'booklet') {
    rawW = nums[0] || 148;
    rawH = nums[1] || 210;
    rawD = nums[2] || 20;
  } else if (archetype === 'folded-leaflet') {
    rawW = nums[0] || 99;
    rawH = nums[1] || 210;
    rawD = 10;
  } else if (
    archetype === 'tent-card' ||
    archetype === 'desk-calendar' ||
    archetype === 'rollup-standee' ||
    archetype === 'wall-calendar' ||
    archetype === 'gum-pad'
  ) {
    rawW = nums[0] || 148;
    rawH = nums[1] || 210;
    rawD =
      archetype === 'tent-card' || archetype === 'desk-calendar'
        ? Math.round(rawH * 0.48)
        : archetype === 'gum-pad'
          ? 18
          : 12;
  } else if (archetype === 'bunting-banner') {
    rawW = nums[0] || 150;
    rawH = nums[1] || 210;
    rawD = 6;
  } else if (archetype === 'promo-pen') {
    rawW = 142;
    rawH = 14;
    rawD = 14;
  }

  const maxAxis = Math.max(rawW, rawH, rawD, 1);
  const targetMax = 1.65;
  const scale = targetMax / maxAxis;

  return {
    width: Math.max(0.18, Number((rawW * scale).toFixed(4))),
    height: Math.max(0.14, Number((rawH * scale).toFixed(4))),
    depth: Math.max(0.05, Number((rawD * scale).toFixed(4))),
    rawMm: [rawW, rawH, rawD],
  };
}

function encodeSvg(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function esc(str: string): string {
  return str
    .replace(/&(?!amp;|lt;|gt;|quot;|apos;)/g, '&amp;')
    .replace(/[<>]/g, '');
}

interface SampleSeed {
  id: string;
  title: string;
  brand: string;
  subtitle: string;
  badge: string;
  boxColor: string;
  accentColor: string;
  inkColor: string;
  finish: MaterialFinish;
  motif: SampleMotif;
  recommendedSizeId?: string;
}

function renderMotifArt(
  motif: SampleMotif,
  accent: string,
  ink: string,
  cx: number,
  cy: number,
  scale = 1,
): string {
  let shape = '';
  if (motif === 'pharma') {
    shape = `<g>
      <rect x="236" y="112" width="128" height="128" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="3"/>
      <rect x="284" y="138" width="32" height="76" fill="${accent}"/>
      <rect x="262" y="160" width="76" height="32" fill="${accent}"/>
    </g>`;
  } else if (motif === 'botanical') {
    shape = `<g>
      <circle cx="300" cy="176" r="76" fill="${accent}" fill-opacity="0.14"/>
      <path d="M300 108 C334 150 338 210 300 248 C262 210 266 150 300 108 Z" fill="${accent}"/>
      <path d="M236 178 C272 180 292 204 300 238 C262 228 240 206 236 178 Z" fill="${accent}" fill-opacity="0.72"/>
      <path d="M364 178 C328 180 308 204 300 238 C338 228 360 206 364 178 Z" fill="${accent}" fill-opacity="0.72"/>
    </g>`;
  } else if (motif === 'luxury') {
    shape = `<g>
      <polygon points="300,104 358,176 300,248 242,176" fill="none" stroke="${accent}" stroke-width="3.5"/>
      <polygon points="300,128 338,176 300,224 262,176" fill="${accent}" fill-opacity="0.22"/>
      <circle cx="300" cy="176" r="14" fill="${accent}"/>
    </g>`;
  } else if (motif === 'kraft') {
    shape = `<g>
      <rect x="220" y="118" width="160" height="114" fill="none" stroke="${ink}" stroke-width="3" stroke-dasharray="10 5"/>
      <polygon points="300,136 336,198 264,198" fill="none" stroke="${accent}" stroke-width="4"/>
      <text x="300" y="218" text-anchor="middle" font-family="monospace" font-size="14" font-weight="bold" fill="${ink}">100% RECYCLED</text>
    </g>`;
  } else if (motif === 'bold') {
    shape = `<g>
      <circle cx="300" cy="176" r="70" fill="${accent}"/>
      <circle cx="332" cy="154" r="34" fill="#F7D117"/>
      <rect x="234" y="166" width="132" height="18" fill="${ink}"/>
    </g>`;
  } else {
    shape = `<g>
      <rect x="238" y="120" width="124" height="112" fill="${accent}" fill-opacity="0.16"/>
      <line x1="252" y1="146" x2="348" y2="146" stroke="${accent}" stroke-width="6"/>
      <line x1="252" y1="176" x2="348" y2="176" stroke="${ink}" stroke-width="4"/>
      <line x1="252" y1="206" x2="318" y2="206" stroke="${accent}" stroke-width="6"/>
    </g>`;
  }
  return `<g transform="translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) scale(${scale.toFixed(3)}) translate(-300, -176)">${shape}</g>`;
}

export function getProductFaceAspects(
  archetype: Archetype3D,
  dimensions?: NormalizedBoxDimensions,
  sizeId?: string,
): Record<BoxFaceId, number> {
  const W = dimensions?.width ?? 1;
  const H = Math.max(0.1, dimensions?.height ?? 1);
  const D = Math.max(0.05, dimensions?.depth ?? 0.5);

  if (archetype === 'tape-roll') {
    const tapeQuadAspect = ((Math.PI / 2) * W * 0.48) / H;
    return {
      front: tapeQuadAspect,
      back: tapeQuadAspect,
      left: tapeQuadAspect,
      right: tapeQuadAspect,
      top: 1,
      bottom: 1,
    };
  }

  if (archetype === 'dangler-drop') {
    return {
      front: 1,
      back: 1,
      left: 5,
      right: 5,
      top: 5,
      bottom: 5,
    };
  }

  if (archetype === 'promo-pen') {
    return {
      front: 900 / 210,
      back: 900 / 210,
      left: 900 / 120,
      right: 600 / 520,
      top: 900 / 120,
      bottom: 720 / 180,
    };
  }

  if (archetype === 'cannister') {
    const bodyH = H * 0.88;
    const radius = W * 0.5;
    const segAspect = ((Math.PI * 0.5) * radius) / Math.max(0.1, bodyH);
    return {
      front: segAspect,
      back: segAspect,
      left: segAspect,
      right: segAspect,
      top: 1,
      bottom: 1,
    };
  }

  if (archetype === 'label-bottle') {
    const radius = W * 0.46;
    const sleeveH = H * 0.5;
    return {
      front: (Math.PI * 0.5 * radius) / sleeveH,
      back: (Math.PI * 0.4 * radius) / sleeveH,
      left: (Math.PI * 0.48 * radius) / sleeveH,
      right: (Math.PI * 0.48 * radius) / sleeveH,
      top: 1,
      bottom: 1,
    };
  }

  if (archetype === 'shrink-sleeve') {
    if (isPrintedShrinkSleeveSize(sizeId)) {
      return {
        front: 0.92,
        back: 0.92,
        left: 0.92,
        right: 0.92,
        top: 2.8,
        bottom: 1.0,
      };
    }
    return {
      front: 1.35,
      back: 1.35,
      left: 1.05,
      right: 1.05,
      top: 1.25,
      bottom: 1.25,
    };
  }

  if (archetype === 'booklet') {
    const coverThick = 0.024;
    const spineThick = Math.max(0.14, D * 0.95);
    const pbW = Math.max(0.14, W - coverThick * 1.4);
    const pbH = Math.max(0.14, H - coverThick * 1.5);
    const pbD = Math.max(0.06, spineThick - coverThick * 2);
    return {
      front: W / H,
      back: W / H,
      left: Math.max(0.1, spineThick / H),
      right: Math.max(0.1, pbD / pbH),
      top: Math.min(10.0, pbW / pbD),
      bottom: Math.min(10.0, pbW / pbD),
    };
  }

  if (archetype === 'folded-leaflet') {
    const panelW = W * 0.72;
    const panelAspect = panelW / H;
    return {
      front: panelAspect,
      back: panelAspect,
      left: panelAspect,
      right: panelAspect,
      top: 8.5,
      bottom: 8.5,
    };
  }

  if (archetype === 'gum-pad') {
    const padThick = Math.max(0.15, D * 0.95);
    const stackSideAspect = Math.min(8.5, (H * 0.99) / padThick);
    const footAspect = Math.min(8.5, (W * 0.99) / (padThick + 0.02));
    const gumTopAspect = Math.min(8.5, (W * 0.99) / Math.max(0.08, H * 0.075));
    return {
      front: W / H,
      back: W / H,
      left: stackSideAspect,
      right: stackSideAspect,
      top: gumTopAspect,
      bottom: footAspect,
    };
  }

  if (archetype === 'desk-calendar') {
    return {
      front: W / H,
      back: W / H,
      left: 0.14,
      right: 0.14,
      top: 8.5,
      bottom: Math.min(8.5, (W * 0.96) / Math.max(0.08, H * 0.16 * 0.9)),
    };
  }

  if (archetype === 'wall-calendar') {
    return {
      front: W / H,
      back: W / H,
      left: 0.12,
      right: 0.12,
      top: 8.5,
      bottom: 8.5,
    };
  }

  if (archetype === 'tent-card') {
    const tiltAngle = 0.24;
    const halfSpread = Math.sin(tiltAngle) * H;
    return {
      front: W / H,
      back: W / H,
      left: 0.14,
      right: 0.14,
      top: 8.5,
      bottom: Math.min(6.0, (W * 0.98) / Math.max(0.12, halfSpread * 1.9)),
    };
  }

  if (archetype === 'rollup-standee') {
    const cassetteH = Math.max(0.08, H * 0.085);
    const cassetteD = Math.max(0.24, W * 0.36);
    const cassetteW = W * 1.06;
    return {
      front: W / H,
      back: W / H,
      left: (cassetteD * 0.94) / (cassetteH * 0.9),
      right: (cassetteD * 0.94) / (cassetteH * 0.9),
      top: Math.min(10.0, (W * 1.01) / (0.052 * 0.9)),
      bottom: Math.min(8.5, (cassetteW * 0.96) / (cassetteD * 0.9)),
    };
  }

  if (archetype === 'hang-tag') {
    return {
      front: W / H,
      back: W / H,
      left: 0.14,
      right: 0.14,
      top: 8.5,
      bottom: 8.5,
    };
  }

  if (archetype === 'bunting-banner') {
    return {
      front: W / H,
      back: W / H,
      left: 0.14,
      right: 0.14,
      top: 8.5,
      bottom: 8.5,
    };
  }

  if (archetype === 'carry-bag') {
    return {
      front: W / H,
      back: W / H,
      left: D / H,
      right: D / H,
      top: Math.min(8.5, (W * 1.04) / Math.max(0.08, H * 0.105)),
      bottom: W / D,
    };
  }

  // Standard 3D packaging cartons, rigid boxes, corrugated cartons
  return {
    front: W / H,
    back: W / H,
    left: D / H,
    right: D / H,
    top: W / D,
    bottom: W / D,
  };
}

function calcPanelCanvas(aspect: number): {
  vw: number;
  vh: number;
  unit: number;
  isWide: boolean;
} {
  const clamped = Math.max(0.08, Math.min(10.0, aspect || 1));
  const base = 640;
  const vw = clamped >= 1 ? base : Math.max(76, Math.round(base * clamped));
  const vh = clamped >= 1 ? Math.max(76, Math.round(base / clamped)) : base;
  return { vw, vh, unit: Math.min(vw, vh), isWide: vw / vh > 1.28 };
}

function fitFontSize(
  text: string,
  maxPx: number,
  maxWidthPx: number,
  widthRatio = 0.78,
  letterSpacing = 0,
): number {
  const safeLen = Math.max(1, text.length);
  const avail = Math.max(8, maxWidthPx - Math.max(0, safeLen - 1) * letterSpacing);
  const computed = Math.floor(Math.min(maxPx, avail / (safeLen * widthRatio)));
  return Math.max(6, computed);
}

function splitIntoBalancedTwoLines(text: string): [string, string] | null {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length < 2) return null;
  let bestIdx = 1;
  let bestMaxLen = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' ');
    const b = words.slice(i).join(' ');
    const maxLen = Math.max(a.length, b.length);
    if (maxLen < bestMaxLen) {
      bestMaxLen = maxLen;
      bestIdx = i;
    }
  }
  return [words.slice(0, bestIdx).join(' '), words.slice(bestIdx).join(' ')];
}

function renderFittedSvgText(opts: {
  text: string;
  x: number;
  y: number;
  maxWidth: number;
  maxFontSize: number;
  minFontSize?: number;
  anchor?: 'start' | 'middle' | 'end';
  fontFamily: string;
  fontWeight?: string | number;
  fill: string;
  widthRatio?: number;
  letterSpacing?: number;
  lineHeight?: number;
  maxLines?: number;
}): { svg: string; linesCount: number; fontSize: number } {
  const raw = opts.text.trim();
  const safeText = esc(raw);
  const isMono = opts.fontFamily.includes('mono');
  const ratio = opts.widthRatio ?? (isMono ? 0.72 : 0.80);
  const ls = opts.letterSpacing ?? 0;
  const anchor = opts.anchor ?? 'middle';
  const weight = opts.fontWeight ?? 'bold';
  const lh = opts.lineHeight ?? 1.18;
  const hardFitSingle = fitFontSize(raw, opts.maxFontSize, opts.maxWidth, ratio, ls);
  const lsAttr = ls > 0 ? ` letter-spacing="${ls}"` : '';

  if ((opts.maxLines ?? 2) >= 2 && hardFitSingle < opts.maxFontSize * 0.80) {
    const split = splitIntoBalancedTwoLines(raw);
    if (split) {
      const [l1, l2] = split;
      const twoFs = Math.min(
        fitFontSize(l1, opts.maxFontSize * 0.94, opts.maxWidth, ratio, ls),
        fitFontSize(l2, opts.maxFontSize * 0.94, opts.maxWidth, ratio, ls),
      );
      if (twoFs > hardFitSingle) {
        const y1 = opts.y - twoFs * (lh * 0.42);
        const y2 = y1 + twoFs * lh;
        return {
          linesCount: 2,
          fontSize: twoFs,
          svg: `<text x="${opts.x.toFixed(1)}" y="${y1.toFixed(1)}" text-anchor="${anchor}" font-family="${opts.fontFamily}" font-size="${twoFs}" font-weight="${weight}"${lsAttr} fill="${opts.fill}">${esc(l1)}</text>
                <text x="${opts.x.toFixed(1)}" y="${y2.toFixed(1)}" text-anchor="${anchor}" font-family="${opts.fontFamily}" font-size="${twoFs}" font-weight="${weight}"${lsAttr} fill="${opts.fill}">${esc(l2)}</text>`,
        };
      }
    }
  }

  return {
    linesCount: 1,
    fontSize: hardFitSingle,
    svg: `<text x="${opts.x.toFixed(1)}" y="${opts.y.toFixed(1)}" text-anchor="${anchor}" font-family="${opts.fontFamily}" font-size="${hardFitSingle}" font-weight="${weight}"${lsAttr} fill="${opts.fill}">${safeText}</text>`,
  };
}

function renderSvgBarcode(
  x: number,
  y: number,
  w: number,
  h: number,
  label: string,
): string {
  const bars = [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 2, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 3];
  const padX = w * 0.08;
  const innerW = w - padX * 2;
  const totalUnits = bars.reduce((a, b) => a + b * 2, 0);
  let cursor = x + padX;
  const barY = y + h * 0.12;
  const barH = h * 0.54;
  const rects: string[] = [];

  bars.forEach((u, idx) => {
    const bw = (u / totalUnits) * innerW * 1.65;
    if (idx % 2 === 0) {
      rects.push(
        `<rect x="${cursor.toFixed(1)}" y="${barY.toFixed(1)}" width="${Math.max(1.8, bw).toFixed(1)}" height="${barH.toFixed(1)}"/>`,
      );
    }
    cursor += bw + (u / totalUnits) * innerW * 0.35;
  });

  const safeLabel = esc(label);
  const txtFs = fitFontSize(label, h * 0.19, w * 0.86, 0.70);
  return `<g>
    <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="#FFFFFF"/>
    <g fill="#111318">${rects.join('')}</g>
    <text x="${(x + w / 2).toFixed(1)}" y="${(y + h * 0.87).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${txtFs}" font-weight="bold" fill="#111318">${safeLabel}</text>
  </g>`;
}


function renderSvgPageEdges(
  vw: number,
  vh: number,
  coverHex: string,
  accent: string,
  mode: 'book-fore' | 'book-headfoot' | 'pad-edge',
): string {
  const lines: string[] = [];
  const trim = Math.max(8, Math.round(Math.min(vw, vh) * 0.11));

  if (mode === 'book-headfoot') {
    // Top head-edge & Bottom foot-edge of hardcover book/diary:
    // Top (y=0..trim) & Bottom (y=vh-trim..vh) = cover boards, Left (x=0..headbandW) = woven spine headband, Right (x=vw) = open fore-edge
    const headbandW = Math.max(12, Math.round(vw * 0.032));
    lines.push(`<rect width="${vw}" height="${vh}" fill="#F6F1E5"/>`);
    lines.push(`<rect x="0" y="0" width="${vw}" height="${trim}" fill="${coverHex}"/>`);
    lines.push(`<rect x="0" y="${vh - trim}" width="${vw}" height="${trim}" fill="${coverHex}"/>`);
    lines.push(`<rect x="0" y="${trim}" width="${headbandW}" height="${Math.max(4, vh - trim * 2)}" fill="${accent}"/>`);
    lines.push(`<line x1="0" y1="${trim}" x2="${vw}" y2="${trim}" stroke="${accent}" stroke-width="2.5"/>`);
    lines.push(`<line x1="0" y1="${vh - trim}" x2="${vw}" y2="${vh - trim}" stroke="${accent}" stroke-width="2.5"/>`);
    const innerH = vh - trim * 2;
    const count = 14;
    const step = innerH / count;
    for (let i = 1; i < count; i++) {
      const ly = trim + i * step;
      lines.push(
        `<line x1="${headbandW}" y1="${ly.toFixed(1)}" x2="${vw}" y2="${ly.toFixed(1)}" stroke="${i % 3 === 0 ? 'rgba(17,19,24,0.28)' : 'rgba(17,19,24,0.14)'}" stroke-width="${i % 3 === 0 ? '1.8' : '1.1'}"/>`,
      );
    }
  } else if (mode === 'pad-edge') {
    // Stacked horizontal writing sheets (gum-pad left, right & bottom): 400 GSM kraft greyboard ONLY along bottom (y=vh-boardH..vh)
    const boardH = Math.max(8, Math.round(vh * 0.16));
    const sheetH = vh - boardH;
    lines.push(`<rect width="${vw}" height="${vh}" fill="#FAF6EC"/>`);
    lines.push(`<rect x="0" y="${sheetH}" width="${vw}" height="${boardH}" fill="${coverHex}"/>`);
    lines.push(`<line x1="0" y1="${sheetH}" x2="${vw}" y2="${sheetH}" stroke="${accent}" stroke-width="2.5"/>`);
    const count = 12;
    const step = sheetH / count;
    for (let i = 1; i < count; i++) {
      lines.push(
        `<line x1="0" y1="${(i * step).toFixed(1)}" x2="${vw}" y2="${(i * step).toFixed(1)}" stroke="${i % 3 === 0 ? 'rgba(17,19,24,0.26)' : 'rgba(17,19,24,0.13)'}" stroke-width="${i % 3 === 0 ? '1.8' : '1.1'}"/>`,
      );
    }
  } else {
    // Vertical page striations (book fore-edge right panel: front cover on left u=0, back cover on right u=1)
    lines.push(`<rect width="${vw}" height="${vh}" fill="#F6F1E5"/>`);
    lines.push(`<rect x="0" y="0" width="${trim}" height="${vh}" fill="${coverHex}"/>`);
    lines.push(`<rect x="${vw - trim}" y="0" width="${trim}" height="${vh}" fill="${coverHex}"/>`);
    lines.push(`<rect x="${trim}" y="0" width="4" height="${vh}" fill="${accent}"/>`);
    const innerW = vw - trim * 2;
    const count = 18;
    const step = innerW / count;
    for (let i = 1; i < count; i++) {
      const lx = trim + i * step;
      lines.push(
        `<line x1="${lx.toFixed(1)}" y1="0" x2="${lx.toFixed(1)}" y2="${vh}" stroke="${i % 3 === 0 ? 'rgba(17,19,24,0.28)' : 'rgba(17,19,24,0.14)'}" stroke-width="${i % 3 === 0 ? '2' : '1.2'}"/>`,
      );
    }
  }
  return encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}">${lines.join('')}</svg>`);
}

function buildSixSampleFaces(
  seed: SampleSeed,
  productId: string,
  archetype: Archetype3D,
  dimensions?: NormalizedBoxDimensions,
  artworkOrientation?: ArtworkOrientation,
  sizeId?: string,
): Record<BoxFaceId, string> {
  const brand = esc(seed.brand);
  const sub = esc(seed.subtitle);
  const badge = esc(seed.badge);
  const bg = seed.boxColor;
  const accent = seed.accentColor;
  const ink = seed.inkColor;
  const muted = ink === '#FAF8F4' ? '#E2E8F0' : '#334155';
  const divider = ink === '#FAF8F4' ? 'rgba(250,248,244,0.34)' : 'rgba(17,19,24,0.24)';

  const isPrintedShrinkSample =
    archetype === 'shrink-sleeve' &&
    (seed.id === 'shr-printed-tub' ||
      seed.id === 'shr-printed-neck' ||
      isPrintedShrinkSleeveSize(sizeId));

  const effectiveSizeId = isPrintedShrinkSample
    ? isPrintedShrinkSleeveSize(sizeId)
      ? sizeId
      : seed.recommendedSizeId ?? 'full-sleeve'
    : sizeId;

  const aspects = getProductFaceAspects(archetype, dimensions, effectiveSizeId);

  const f = calcPanelCanvas(aspects.front);
  const b = calcPanelCanvas(aspects.back);
  const l = calcPanelCanvas(aspects.left);
  const r = calcPanelCanvas(aspects.right);
  const t = calcPanelCanvas(aspects.top);
  const bot = calcPanelCanvas(aspects.bottom);
  const s = l;

  // ── 1. CALENDAR ORIGINAL LAYOUTS (Table Calendar & Wall Calendar) ────────
  if (archetype === 'desk-calendar' || archetype === 'wall-calendar') {
    const isDesk = archetype === 'desk-calendar';
    const calTopH = Math.round(f.vh * CALENDAR_TOP_ART_RATIO);
    const calFrontHorizontal = artworkOrientation
      ? artworkOrientation === 'horizontal'
      : f.vw / calTopH > 1.35;
    const calBrand = renderFittedSvgText({
      text: seed.brand,
      x: f.vw / 2,
      y: calTopH * (calFrontHorizontal ? 0.69 : 0.71),
      maxWidth: f.vw * 0.86,
      maxFontSize: Math.min(f.unit * 0.088, calTopH * 0.22),
      anchor: 'middle',
      fontFamily: 'Arial, sans-serif',
      fontWeight: 900,
      fill: ink,
      widthRatio: 0.80,
      maxLines: 1,
    });
    const calSub = renderFittedSvgText({
      text: seed.subtitle,
      x: f.vw / 2,
      y: calTopH * 0.88,
      maxWidth: f.vw * 0.86,
      maxFontSize: Math.min(f.unit * 0.042, calTopH * 0.125),
      anchor: 'middle',
      fontFamily: 'monospace',
      fontWeight: 'bold',
      fill: accent,
      widthRatio: 0.72,
      maxLines: 1,
    });
    const calHeaderInner = `${renderMotifArt(seed.motif, accent, ink, f.vw / 2, calTopH * (calFrontHorizontal ? 0.37 : 0.39), Math.min(f.vw / 520, calTopH / 380) * (calFrontHorizontal ? 0.68 : 0.72))}
         ${calBrand.svg}
         ${calSub.svg}`;
    const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
      <rect width="${f.vw}" height="${f.vh}" fill="#FFFFFF"/>
      <rect x="0" y="0" width="${f.vw}" height="${calTopH}" fill="${bg}"/>
      <rect x="0" y="0" width="${f.vw}" height="${Math.round(calTopH * 0.14)}" fill="${accent}"/>
      ${calHeaderInner}
      ${renderSvgCalendar2026Month(0, calTopH, f.vw, f.vh - calTopH, 0, accent, '#111318')}
    </svg>`);

    // Back = Complete 12-Month 2026 Full Year Overview Planner
    const calBackTitle = /2026/.test(seed.brand)
      ? `${seed.brand} · FULL YEAR PLANNER`
      : `${seed.brand} · 2026 FULL YEAR PLANNER`;
    const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.vw} ${b.vh}">
      <rect width="${b.vw}" height="${b.vh}" fill="#FAF8F4"/>
      <rect x="0" y="0" width="${b.vw}" height="${Math.round(b.vh * 0.13)}" fill="${accent}"/>
      <text x="${b.vw / 2}" y="${(b.vh * 0.085).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(calBackTitle, b.unit * 0.052, b.vw * 0.86, 0.80)}" font-weight="900" fill="#FFFFFF">${esc(calBackTitle)}</text>
      ${renderSvgYear2026Planner(b.vw * 0.045, b.vh * 0.16, b.vw * 0.91, b.vh * 0.72, accent, '#111318', b.isWide)}
      <rect x="0" y="${Math.round(b.vh * 0.91)}" width="${b.vw}" height="${Math.round(b.vh * 0.09)}" fill="#111318"/>
      <text x="${b.vw / 2}" y="${(b.vh * 0.965).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, b.unit * 0.036, b.vw * 0.86, 0.72)}" font-weight="bold" fill="#FFFFFF">${badge}</text>
    </svg>`);

    // Side edge trim calibrated to vertical board edge aspect (never squished horizontal text)
    const sideBoard = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l.vw} ${l.vh}">
      <rect width="${l.vw}" height="${l.vh}" fill="${isDesk ? '#1E222B' : bg}"/>
      <rect x="0" y="0" width="${l.vw}" height="${Math.round(l.vh * 0.09)}" fill="${accent}"/>
      <line x1="${(l.vw * 0.35).toFixed(1)}" y1="0" x2="${(l.vw * 0.35).toFixed(1)}" y2="${l.vh}" stroke="${divider}" stroke-width="2"/>
      <line x1="${(l.vw * 0.65).toFixed(1)}" y1="0" x2="${(l.vw * 0.65).toFixed(1)}" y2="${l.vh}" stroke="${divider}" stroke-width="2"/>
      <rect x="0" y="${Math.round(l.vh * 0.91)}" width="${l.vw}" height="${Math.round(l.vh * 0.09)}" fill="${accent}"/>
    </svg>`);

    const top = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t.vw} ${t.vh}">
      <rect width="${t.vw}" height="${t.vh}" fill="#1E222B"/>
      <rect x="0" y="0" width="${t.vw}" height="${Math.round(t.vh * 0.28)}" fill="${accent}"/>
      <rect x="0" y="${Math.round(t.vh * 0.72)}" width="${t.vw}" height="${Math.round(t.vh * 0.28)}" fill="${accent}"/>
    </svg>`);

    const bottom = isDesk
      ? encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${bot.vw} ${bot.vh}">
          <rect width="${bot.vw}" height="${bot.vh}" fill="${bg}"/>
          <rect x="0" y="0" width="${bot.vw}" height="${Math.round(bot.vh * 0.16)}" fill="${accent}"/>
          <text x="${bot.vw / 2}" y="${(bot.vh * 0.49).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, bot.vh * 0.27, bot.vw * 0.86, 0.80)}" font-weight="900" fill="${ink}">${brand}</text>
          <text x="${bot.vw / 2}" y="${(bot.vh * 0.75).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('EXCEL PRINT & PACKS', bot.vh * 0.16, bot.vw * 0.86, 0.72)}" font-weight="bold" fill="${accent}">EXCEL PRINT &amp; PACKS</text>
          <rect x="0" y="${Math.round(bot.vh * 0.86)}" width="${bot.vw}" height="${Math.round(bot.vh * 0.14)}" fill="${ink}"/>
        </svg>`)
      : encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${bot.vw} ${bot.vh}">
          <rect width="${bot.vw}" height="${bot.vh}" fill="${ink}"/>
          <rect x="0" y="0" width="${bot.vw}" height="${Math.round(bot.vh * 0.28)}" fill="${accent}"/>
        </svg>`);

    return { front, back, left: sideBoard, right: sideBoard, top, bottom };
  }

  // ── 2. GUM WRITING PAD ORIGINAL LAYOUT ──────────────────────────────────
  if (archetype === 'gum-pad') {
    const headH = Math.round(f.vh * 0.20);
    const rules: string[] = [];
    const ruleStart = headH + Math.round(f.vh * 0.08);
    const ruleGap = Math.round((f.vh - ruleStart - f.vh * 0.08) / 11);
    for (let i = 0; i < 12; i++) {
      const ry = ruleStart + i * ruleGap;
      rules.push(`<line x1="${Math.round(f.vw * 0.08)}" y1="${ry}" x2="${Math.round(f.vw * 0.92)}" y2="${ry}" stroke="#CBD5E1" stroke-width="1.6"/>`);
    }
    const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
      <rect width="${f.vw}" height="${f.vh}" fill="#FFFDF9"/>
      <rect x="0" y="0" width="${f.vw}" height="${Math.round(headH * 0.26)}" fill="${accent}"/>
      ${renderMotifArt(seed.motif, accent, '#111318', f.vw / 2, headH * 0.48, Math.min(f.vw / 1100, headH / 290))}
      <text x="${f.vw / 2}" y="${(headH * 0.83).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, headH * 0.24, f.vw * 0.84, 0.80)}" font-weight="900" fill="#111318">${brand}</text>
      <line x1="${Math.round(f.vw * 0.08)}" y1="${headH}" x2="${Math.round(f.vw * 0.92)}" y2="${headH}" stroke="${accent}" stroke-width="2.5"/>
      <line x1="${Math.round(f.vw * 0.16)}" y1="${headH}" x2="${Math.round(f.vw * 0.16)}" y2="${Math.round(f.vh * 0.94)}" stroke="rgba(216,0,108,0.24)" stroke-width="1.5"/>
      ${rules.join('')}
      <text x="${f.vw / 2}" y="${(f.vh * 0.96).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.subtitle, f.unit * 0.036, f.vw * 0.84, 0.72)}" fill="#64748B">${sub}</text>
    </svg>`);

    const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.vw} ${b.vh}">
      <rect width="${b.vw}" height="${b.vh}" fill="#A78B67"/>
      <rect x="0" y="${Math.round(b.vh * 0.82)}" width="${b.vw}" height="${Math.round(b.vh * 0.18)}" fill="#1E222B"/>
      ${renderMotifArt(seed.motif, accent, '#1F2937', b.vw / 2, b.vh * 0.27, Math.min(b.vw / 640, b.vh / 640) * 0.76)}
      <text x="${b.vw / 2}" y="${(b.vh * 0.48).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize('400 GSM GREYBOARD BACK', b.unit * 0.060, b.vw * 0.84, 0.78)}" font-weight="800" fill="#1F2937">400 GSM GREYBOARD BACK</text>
      <text x="${b.vw / 2}" y="${(b.vh * 0.57).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, b.unit * 0.044, b.vw * 0.84, 0.72)}" fill="#1F2937">${badge}</text>
      <text x="${b.vw / 2}" y="${(b.vh * 0.92).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('EXCEL PRINT & PACKS', b.unit * 0.044, b.vw * 0.84, 0.72)}" font-weight="bold" fill="#FFFFFF">EXCEL PRINT &amp; PACKS</text>
    </svg>`);

    const leftStack = renderSvgPageEdges(l.vw, l.vh, '#A78B67', accent, 'pad-edge');
    const rightStack = renderSvgPageEdges(r.vw, r.vh, '#A78B67', accent, 'pad-edge');
    const botStack = renderSvgPageEdges(bot.vw, bot.vh, '#A78B67', accent, 'pad-edge');
    const topGum = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t.vw} ${t.vh}">
      <rect width="${t.vw}" height="${t.vh}" fill="${accent}"/>
      <text x="${t.vw / 2}" y="${(t.vh * 0.62).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('TOP GUMMED BINDING', t.vh * 0.40, t.vw * 0.84, 0.72)}" font-weight="bold" fill="#FFFFFF">TOP GUMMED BINDING</text>
    </svg>`);

    return { front, back, left: leftStack, right: rightStack, top: topGum, bottom: botStack };
  }

  // ── 3. BOOKS & DIARIES (Catalogue & Diary) ──────────────────────────────
  if (archetype === 'booklet') {
    const isDiary = productId === 'diary';
    const spineBandW = Math.round(f.vw * 0.055);
    const fCenterX = spineBandW + (f.vw - spineBandW) * 0.5;
    const fCoverW = f.vw - spineBandW;
    const fBrand = renderFittedSvgText({
      text: seed.brand,
      x: fCenterX,
      y: f.vh * 0.62,
      maxWidth: fCoverW * 0.82,
      maxFontSize: f.unit * 0.102,
      anchor: 'middle',
      fontFamily: 'Arial, sans-serif',
      fontWeight: 900,
      fill: ink,
      widthRatio: 0.80,
      maxLines: 2,
    });
    const fSub = renderFittedSvgText({
      text: seed.subtitle,
      x: fCenterX,
      y: fBrand.linesCount === 2 ? f.vh * 0.76 : f.vh * 0.73,
      maxWidth: fCoverW * 0.82,
      maxFontSize: f.unit * 0.046,
      anchor: 'middle',
      fontFamily: 'monospace',
      fontWeight: 'bold',
      fill: accent,
      widthRatio: 0.72,
      maxLines: 2,
    });
    const bookBodyInner = `${renderMotifArt(seed.motif, accent, ink, fCenterX, f.vh * 0.34, Math.min(fCoverW / 500, f.vh / 520) * (artworkOrientation === 'horizontal' ? 0.88 : 1.0))}
         ${fBrand.svg}
         ${fSub.svg}`;
    const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
      <rect width="${f.vw}" height="${f.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${spineBandW}" height="${f.vh}" fill="${accent}"/>
      <rect x="${spineBandW}" y="0" width="${f.vw - spineBandW}" height="${Math.round(f.vh * 0.09)}" fill="${accent}"/>
      ${bookBodyInner}
      <rect x="0" y="${Math.round(f.vh * 0.89)}" width="${f.vw}" height="${Math.round(f.vh * 0.11)}" fill="${ink}"/>
      <text x="${fCenterX.toFixed(1)}" y="${(f.vh * 0.96).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, f.unit * 0.042, fCoverW * 0.84, 0.72)}" font-weight="bold" fill="${bg}">${badge}</text>
    </svg>`);

    // Back cover: spine is on RIGHT edge (u=1) facing -X, so matching 5.5% accent hinge runs along RIGHT edge
    const bSpineW = Math.round(b.vw * 0.055);
    const bInnerW = b.vw - bSpineW;
    const bCenterX = bInnerW * 0.5;
    const bHeadH = Math.round(b.vh * 0.09);
    const bFootH = Math.round(b.vh * 0.11);
    const bBackHeadText = isDiary ? 'EDITION 2026 · CASEBOUND' : 'PRODUCT INDEX & SPECS';
    const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.vw} ${b.vh}">
      <rect width="${b.vw}" height="${b.vh}" fill="${bg}"/>
      <rect x="${b.vw - bSpineW}" y="0" width="${bSpineW}" height="${b.vh}" fill="${accent}"/>
      <rect x="0" y="0" width="${b.vw}" height="${bHeadH}" fill="${accent}"/>
      <text x="${bCenterX.toFixed(1)}" y="${(bHeadH * 0.65).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, bHeadH * 0.48, bInnerW * 0.84, 0.80)}" font-weight="900" fill="#FFFFFF">${brand}</text>
      ${renderMotifArt(seed.motif, accent, ink, bCenterX, b.vh * 0.21, Math.min(bInnerW / 560, b.vh / 640) * 0.66)}
      <text x="${bCenterX.toFixed(1)}" y="${(b.vh * 0.37).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(bBackHeadText, b.unit * 0.052, bInnerW * 0.82, 0.78)}" font-weight="800" fill="${ink}">${esc(bBackHeadText)}</text>
      <text x="${bCenterX.toFixed(1)}" y="${(b.vh * 0.44).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.subtitle, b.unit * 0.042, bInnerW * 0.82, 0.72)}" fill="${muted}">${sub}</text>
      <text x="${bCenterX.toFixed(1)}" y="${(b.vh * 0.51).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('EXCEL PRINT & PACKS PVT. LTD.', b.unit * 0.04, bInnerW * 0.82, 0.72)}" fill="${muted}">EXCEL PRINT &amp; PACKS PVT. LTD.</text>
      ${renderSvgBarcode(bCenterX - bInnerW * 0.32, b.vh * 0.62, bInnerW * 0.64, b.vh * 0.16, 'ISBN 978-93-2026-01')}
      <rect x="0" y="${b.vh - bFootH}" width="${b.vw}" height="${bFootH}" fill="${ink}"/>
      <text x="${bCenterX.toFixed(1)}" y="${(b.vh - bFootH * 0.34).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, b.unit * 0.04, bInnerW * 0.84, 0.72)}" font-weight="bold" fill="${bg}">${badge}</text>
    </svg>`);

    const spineLabel = /2026/i.test(seed.brand) ? `${seed.brand} · EDITION` : `${seed.brand} · 2026`;
    const spineFs = fitFontSize(spineLabel, l.vw * 0.54, l.vh * 0.58, 0.78, 2);
    const spineLogoScale = Math.min(l.vw / 185, (l.vh * 0.09) / 145);
    const leftSpine = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l.vw} ${l.vh}">
      <rect width="${l.vw}" height="${l.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${l.vw}" height="${Math.round(l.vh * 0.09)}" fill="${accent}"/>
      <rect x="0" y="${Math.round(l.vh * 0.89)}" width="${l.vw}" height="${Math.round(l.vh * 0.11)}" fill="${ink}"/>
      ${renderMotifArt(seed.motif, accent, ink, l.vw * 0.50, l.vh * 0.165, spineLogoScale)}
      <text transform="translate(${(l.vw * 0.50).toFixed(1)}, ${(l.vh * 0.55).toFixed(1)}) rotate(-90)" text-anchor="middle" dominant-baseline="central" font-family="Arial, sans-serif" font-size="${spineFs}" font-weight="900" letter-spacing="2" fill="${ink}">${esc(spineLabel)}</text>
    </svg>`);

    const rightPages = renderSvgPageEdges(r.vw, r.vh, bg, accent, 'book-fore');
    const topPages = renderSvgPageEdges(t.vw, t.vh, bg, accent, 'book-headfoot');
    const bottomPages = renderSvgPageEdges(bot.vw, bot.vh, bg, accent, 'book-headfoot');
    return { front, back, left: leftSpine, right: rightPages, top: topPages, bottom: bottomPages };
  }

  // ── 4. BOPP / KRAFT TAPE ROLL ORIGINAL LAYOUT ───────────────────────────
  if (archetype === 'tape-roll') {
    const emblemBg =
      ink === '#FAF8F4' ? 'rgba(0, 168, 232, 0.14)' : 'rgba(17, 19, 24, 0.08)';
    const hairlineColor =
      ink === '#FAF8F4' ? 'rgba(250, 248, 244, 0.45)' : 'rgba(17, 19, 24, 0.30)';
    const tapeBandScale = Math.min(f.vw / 580, f.vh / 320);
    const band = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
      <rect width="${f.vw}" height="${f.vh}" fill="${bg}"/>
      <rect x="${(f.vw * 0.39).toFixed(1)}" y="${(f.vh * 0.065).toFixed(1)}" width="${(f.vw * 0.22).toFixed(1)}" height="${(f.vh * 0.29).toFixed(1)}" fill="${emblemBg}"/>
      ${renderMotifArt(seed.motif, accent, ink, f.vw / 2, f.vh * 0.21, Math.max(0.45, tapeBandScale * 0.72))}
      <text x="${f.vw / 2}" y="${(f.vh * 0.65).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, f.vh * 0.18, f.vw * 0.80, 0.80, 2.0)}" font-weight="900" letter-spacing="2.0" fill="${ink}">${brand}</text>
      <text x="${f.vw / 2}" y="${(f.vh * 0.80).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.subtitle, f.vh * 0.085, f.vw * 0.80, 0.76, 1.8)}" font-weight="800" letter-spacing="1.8" fill="${accent}">${sub}</text>
      <rect x="0" y="${Math.round(f.vh * 0.92)}" width="${f.vw}" height="${Math.max(2, Math.round(f.vh * 0.01))}" fill="${hairlineColor}"/>
    </svg>`);

    const sideBand = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l.vw} ${l.vh}">
      <rect width="${l.vw}" height="${l.vh}" fill="${bg}"/>
      ${renderMotifArt(seed.motif, accent, ink, l.vw / 2, l.vh * 0.24, Math.max(0.42, tapeBandScale * 0.65))}
      <text x="${l.vw / 2}" y="${(l.vh * 0.61).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, l.vh * 0.16, l.vw * 0.80, 0.80, 1.8)}" font-weight="900" letter-spacing="1.8" fill="${ink}">${brand}</text>
      <text x="${l.vw / 2}" y="${(l.vh * 0.79).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, l.vh * 0.09, l.vw * 0.80, 0.72)}" font-weight="bold" fill="${accent}">${badge}</text>
      <rect x="0" y="${Math.round(l.vh * 0.92)}" width="${l.vw}" height="${Math.max(2, Math.round(l.vh * 0.01))}" fill="${hairlineColor}"/>
    </svg>`);

    // Concentric annular roll ring (RingGeometry cuts out inner r < 168; render text + twin motifs cleanly inside visible r ∈ [178..286])
    const ringFace = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
      <rect width="600" height="600" fill="${bg}"/>
      <circle cx="300" cy="300" r="290" fill="${bg}" stroke="${accent}" stroke-width="10"/>
      <circle cx="300" cy="300" r="256" fill="none" stroke="rgba(17,19,24,0.12)" stroke-width="2" stroke-dasharray="10 6"/>
      <circle cx="300" cy="300" r="218" fill="none" stroke="rgba(17,19,24,0.12)" stroke-width="2"/>
      <circle cx="300" cy="300" r="184" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="2"/>
      <circle cx="300" cy="300" r="168" fill="#B88758" stroke="#8B5A2B" stroke-width="8"/>
      ${renderMotifArt(seed.motif, accent, ink, 71, 300, 0.34)}
      ${renderMotifArt(seed.motif, accent, ink, 529, 300, 0.34)}
      <text x="300" y="96" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, 26, 250, 0.80)}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="300" y="514" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, 18, 244, 0.72)}" font-weight="bold" fill="${accent}">${badge}</text>
    </svg>`);

    return { front: band, right: sideBand, back: band, left: sideBand, top: ringFace, bottom: ringFace };
  }

  // ── 5A. PRINTED SHRINK SLEEVE OR CLEAR LDPE / POF SHRINK FILM ROLLS ─────
  if (archetype === 'shrink-sleeve') {
    if (isPrintedShrinkSample) {
      const sleeveHorizontal = artworkOrientation === 'horizontal';
      const splitX1 = (f.vw * 0.56).toFixed(1);
      const splitX2 = (f.vw * 0.72).toFixed(1);
      const bandTop = Math.round(f.vh * 0.085);
      const bandBot = Math.round(f.vh * 0.875);

      const sBrandFit = renderFittedSvgText({
        text: seed.brand,
        x: f.vw / 2,
        y: sleeveHorizontal ? f.vh * 0.56 : f.vh * 0.34,
        maxWidth: f.vw * 0.84,
        maxFontSize: f.unit * (sleeveHorizontal ? 0.12 : 0.135),
        anchor: 'middle',
        fontFamily: 'Arial, sans-serif',
        fontWeight: 900,
        fill: ink,
        widthRatio: 0.80,
        maxLines: 2,
      });
      const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
        <rect width="${f.vw}" height="${f.vh}" fill="${bg}"/>
        <polygon points="${splitX1},0 ${f.vw},0 ${f.vw},${f.vh} ${splitX2},${f.vh}" fill="${accent}"/>
        <rect x="0" y="0" width="${f.vw}" height="${bandTop}" fill="#FFFFFF" fill-opacity="0.16"/>
        ${
          sleeveHorizontal
            ? `${renderMotifArt(seed.motif, '#FFFFFF', '#111318', f.vw / 2, f.vh * 0.31, Math.min(f.vw / 500, f.vh / 500) * 0.72)}
               ${sBrandFit.svg}
               <text x="${f.vw / 2}" y="${(f.vh * (sBrandFit.linesCount === 2 ? 0.76 : 0.71)).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.subtitle, f.unit * 0.048, f.vw * 0.84, 0.72)}" font-weight="bold" fill="#FFFFFF">${sub}</text>`
            : `<text x="${f.vw / 2}" y="${(f.vh * 0.21).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.subtitle, f.unit * 0.046, f.vw * 0.84, 0.72, 1)}" font-weight="bold" fill="#FFFFFF" letter-spacing="1">${sub}</text>
               ${sBrandFit.svg}
               ${renderMotifArt(seed.motif, '#FFFFFF', '#111318', f.vw / 2, f.vh * 0.58, Math.min(f.vw / 420, f.vh / 440) * 0.90)}
               <rect x="${Math.round(f.vw * 0.14)}" y="${Math.round(f.vh * 0.73)}" width="${Math.round(f.vw * 0.72)}" height="${Math.round(f.vh * 0.085)}" rx="6" fill="#FFFFFF"/>
               <text x="${f.vw / 2}" y="${(f.vh * 0.788).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize('360° PRINTED SHRINK SLEEVE', f.unit * 0.048, f.vw * 0.66, 0.78)}" font-weight="900" fill="${bg}">360° PRINTED SHRINK SLEEVE</text>`
        }
        <rect x="0" y="${bandBot}" width="${f.vw}" height="${f.vh - bandBot}" fill="#FFFFFF" fill-opacity="0.94"/>
        <text x="${f.vw / 2}" y="${(f.vh * 0.955).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, f.unit * 0.044, f.vw * 0.84, 0.72)}" font-weight="bold" fill="#111318">${badge}</text>
      </svg>`);

      const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.vw} ${b.vh}">
        <rect width="${b.vw}" height="${b.vh}" fill="${bg}"/>
        <rect x="0" y="0" width="${b.vw}" height="${Math.round(b.vh * 0.10)}" fill="${accent}"/>
        <text x="${b.vw / 2}" y="${(b.vh * 0.068).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('SUPPLEMENT FACTS & DIRECTIONS', b.unit * 0.052, b.vw * 0.84, 0.72)}" font-weight="bold" fill="#FFFFFF">SUPPLEMENT FACTS &amp; DIRECTIONS</text>
        <rect x="${Math.round(b.vw * 0.08)}" y="${Math.round(b.vh * 0.14)}" width="${Math.round(b.vw * 0.84)}" height="${Math.round(b.vh * 0.44)}" rx="8" fill="#FFFFFF" fill-opacity="0.95"/>
        <text x="${b.vw / 2}" y="${(b.vh * 0.22).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, b.unit * 0.066, b.vw * 0.74, 0.80)}" font-weight="900" fill="#111318">${brand}</text>
        <line x1="${Math.round(b.vw * 0.13)}" y1="${(b.vh * 0.255).toFixed(1)}" x2="${Math.round(b.vw * 0.87)}" y2="${(b.vh * 0.255).toFixed(1)}" stroke="#111318" stroke-width="3"/>
        <text x="${b.vw / 2}" y="${(b.vh * 0.325).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('SLEEVE: 50μ ROTOGRAVURE PVC', b.unit * 0.04, b.vw * 0.74, 0.72)}" font-weight="bold" fill="#334155">SLEEVE: 50μ ROTOGRAVURE PVC</text>
        <text x="${b.vw / 2}" y="${(b.vh * 0.395).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('NECK: PERFORATED TAMPER SEAL', b.unit * 0.04, b.vw * 0.74, 0.72)}" font-weight="bold" fill="#334155">NECK: PERFORATED TAMPER SEAL</text>
        <text x="${b.vw / 2}" y="${(b.vh * 0.465).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('GLOSS SCUFF RESISTANT PRINT', b.unit * 0.04, b.vw * 0.74, 0.72)}" font-weight="bold" fill="${bg}">GLOSS SCUFF RESISTANT PRINT</text>
        <text x="${b.vw / 2}" y="${(b.vh * 0.535).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('EXCEL PRINT & PACKS PVT. LTD.', b.unit * 0.04, b.vw * 0.74, 0.72)}" fill="#475569">EXCEL PRINT &amp; PACKS PVT. LTD.</text>
        ${renderSvgBarcode(b.vw * 0.10, b.vh * 0.63, b.vw * 0.80, b.vh * 0.21, '8 904556 320184')}
        <rect x="0" y="${Math.round(b.vh * 0.89)}" width="${b.vw}" height="${Math.round(b.vh * 0.11)}" fill="#FFFFFF" fill-opacity="0.95"/>
        <text x="${b.vw / 2}" y="${(b.vh * 0.96).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('360° HEAT-SHRINK SLEEVE', b.unit * 0.044, b.vw * 0.84, 0.72)}" font-weight="bold" fill="#111318">360° HEAT-SHRINK SLEEVE</text>
      </svg>`);

      const makeSleeveSide = (panel: { vw: number; vh: number; unit: number }, heading: string, detail: string) =>
        encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${panel.vw} ${panel.vh}">
          <rect width="${panel.vw}" height="${panel.vh}" fill="${bg}"/>
          <polygon points="0,0 ${Math.round(panel.vw * 0.36)},0 ${Math.round(panel.vw * 0.16)},${panel.vh} 0,${panel.vh}" fill="${accent}"/>
          <rect x="0" y="0" width="${panel.vw}" height="${Math.round(panel.vh * 0.085)}" fill="#FFFFFF" fill-opacity="0.18"/>
          ${renderMotifArt(seed.motif, '#FFFFFF', ink, panel.vw / 2, panel.vh * 0.28, Math.min(panel.vw / 420, panel.vh / 520) * 0.62)}
          <text x="${panel.vw / 2}" y="${(panel.vh * 0.49).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(heading, panel.unit * 0.076, panel.vw * 0.80, 0.80)}" font-weight="900" fill="#FFFFFF">${esc(heading)}</text>
          <text x="${panel.vw / 2}" y="${(panel.vh * 0.61).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, panel.unit * 0.086, panel.vw * 0.80, 0.80)}" font-weight="900" fill="${ink}">${brand}</text>
          <text x="${panel.vw / 2}" y="${(panel.vh * 0.72).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(detail, panel.unit * 0.044, panel.vw * 0.80, 0.72)}" fill="#FFFFFF">${esc(detail)}</text>
          <rect x="0" y="${Math.round(panel.vh * 0.875)}" width="${panel.vw}" height="${Math.round(panel.vh * 0.125)}" fill="#FFFFFF" fill-opacity="0.94"/>
          <text x="${panel.vw / 2}" y="${(panel.vh * 0.955).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, panel.unit * 0.042, panel.vw * 0.84, 0.72)}" font-weight="bold" fill="#111318">${badge}</text>
        </svg>`);

      const neckBandRepeat = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t.vw} ${t.vh}">
        <rect width="${t.vw}" height="${t.vh}" fill="${bg}"/>
        <rect x="0" y="0" width="${t.vw}" height="${Math.round(t.vh * 0.12)}" fill="${accent}"/>
        <rect x="0" y="${Math.round(t.vh * 0.78)}" width="${t.vw}" height="${Math.round(t.vh * 0.22)}" fill="#FFFFFF" fill-opacity="0.94"/>
        <line x1="0" y1="${Math.round(t.vh * 0.76)}" x2="${t.vw}" y2="${Math.round(t.vh * 0.76)}" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="10 8"/>
        ${[0.125, 0.375, 0.625, 0.875]
          .map(
            (rx) => `<g>
              ${renderMotifArt(seed.motif, '#FFFFFF', '#111318', t.vw * rx, t.vh * 0.44, Math.min(t.vw / 960, t.vh / 240) * 0.44)}
              <text x="${(t.vw * rx).toFixed(1)}" y="${(t.vh * 0.93).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.brand, t.vh * 0.14, t.vw * 0.21, 0.72)}" font-weight="bold" fill="#111318">${brand}</text>
            </g>`,
          )
          .join('')}
      </svg>`);

      const baseSeal = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${bot.vw} ${bot.vh}">
        <rect width="${bot.vw}" height="${bot.vh}" fill="#FAF8F4"/>
        <circle cx="${bot.vw / 2}" cy="${bot.vh / 2}" r="${Math.round(bot.unit * 0.43)}" fill="${bg}" stroke="${accent}" stroke-width="10"/>
        <circle cx="${bot.vw / 2}" cy="${bot.vh / 2}" r="${Math.round(bot.unit * 0.35)}" fill="#FAF8F4"/>
        <text x="${bot.vw / 2}" y="${(bot.vh * 0.46).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, bot.unit * 0.075, bot.vw * 0.56, 0.80)}" font-weight="900" fill="#111318">${brand}</text>
        <text x="${bot.vw / 2}" y="${(bot.vh * 0.58).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('HEAT-SHRINK BASE SEAL', bot.unit * 0.045, bot.vw * 0.56, 0.72)}" font-weight="bold" fill="${accent}">HEAT-SHRINK BASE SEAL</text>
      </svg>`);

      return {
        front,
        back,
        left: makeSleeveSide(l, 'CONTOUR WRAP', 'ROTOGRAVURE 360°'),
        right: makeSleeveSide(r, 'TAMPER SEAL', 'HIGH-GLOSS SLEEVE'),
        top: neckBandRepeat,
        bottom: baseSeal,
      };
    }

    const filmBase = seed.boxColor || '#F4F7FA';
    const filmEdge = seed.accentColor || '#CFD8E3';

    const makeFilmRollTile = (view: 'cluster' | 'standing' | 'corering') => {
      if (view === 'corering') {
        return encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
          <defs>
            <radialGradient id="coilG" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#FFFFFF"/>
              <stop offset="55%" stop-color="${filmBase}"/>
              <stop offset="100%" stop-color="${filmEdge}"/>
            </radialGradient>
          </defs>
          <rect width="600" height="600" fill="#F6F7F9"/>
          <circle cx="300" cy="300" r="245" fill="url(#coilG)" stroke="#B9C3CF" stroke-width="4"/>
          <circle cx="300" cy="300" r="222" fill="none" stroke="#94A3B8" stroke-opacity="0.32" stroke-width="1.8"/>
          <circle cx="300" cy="300" r="198" fill="none" stroke="#FFFFFF" stroke-opacity="0.65" stroke-width="2"/>
          <circle cx="300" cy="300" r="172" fill="none" stroke="#94A3B8" stroke-opacity="0.30" stroke-width="1.6"/>
          <circle cx="300" cy="300" r="146" fill="none" stroke="#94A3B8" stroke-opacity="0.28" stroke-width="1.5"/>
          <circle cx="300" cy="300" r="122" fill="none" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="2"/>
          <circle cx="300" cy="300" r="98" fill="#8C6038" stroke="#644122" stroke-width="6"/>
          <circle cx="300" cy="300" r="76" fill="#3D2612" stroke="#A6784C" stroke-width="3"/>
        </svg>`);
      }

      if (view === 'standing') {
        return encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
          <defs>
            <linearGradient id="rollCyl" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#CFD6DF"/>
              <stop offset="28%" stop-color="#F7F9FC"/>
              <stop offset="56%" stop-color="#FFFFFF"/>
              <stop offset="82%" stop-color="${filmBase}"/>
              <stop offset="100%" stop-color="#C5CED8"/>
            </linearGradient>
          </defs>
          <rect width="600" height="600" fill="#F6F7F9"/>
          <ellipse cx="300" cy="500" rx="146" ry="26" fill="rgba(17,19,24,0.12)"/>
          <rect x="256" y="76" width="88" height="44" rx="4" fill="#8C6038"/>
          <ellipse cx="300" cy="76" rx="44" ry="12" fill="#9E7147"/>
          <ellipse cx="300" cy="76" rx="30" ry="7.5" fill="#3B2410"/>
          <rect x="165" y="108" width="270" height="390" rx="18" fill="url(#rollCyl)" stroke="#C2CBD6" stroke-width="2"/>
          <ellipse cx="300" cy="108" rx="135" ry="26" fill="${filmBase}" stroke="#C2CBD6" stroke-width="2"/>
          <ellipse cx="300" cy="108" rx="92" ry="17" fill="none" stroke="#94A3B8" stroke-opacity="0.35" stroke-width="1.5"/>
          <ellipse cx="300" cy="108" rx="44" ry="11" fill="#8C6038"/>
          <ellipse cx="300" cy="108" rx="30" ry="7" fill="#3B2410"/>
          <rect x="240" y="136" width="38" height="340" rx="12" fill="#FFFFFF" fill-opacity="0.45"/>
        </svg>`);
      }

      return encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 600">
        <defs>
          <linearGradient id="filmGloss" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#CFD6DF"/>
            <stop offset="26%" stop-color="#F5F8FB"/>
            <stop offset="52%" stop-color="#FFFFFF"/>
            <stop offset="78%" stop-color="${filmBase}"/>
            <stop offset="100%" stop-color="#C4CDD8"/>
          </linearGradient>
        </defs>
        <rect width="780" height="600" fill="#F6F7F9"/>
        <ellipse cx="390" cy="492" rx="305" ry="38" fill="rgba(17,19,24,0.09)"/>
        <!-- Back Tall Roll -->
        <rect x="362" y="102" width="160" height="342" rx="12" fill="url(#filmGloss)" stroke="#BFC8D3" stroke-width="1.8"/>
        <ellipse cx="442" cy="102" rx="80" ry="16" fill="${filmBase}" stroke="#BFC8D3" stroke-width="1.5"/>
        <ellipse cx="442" cy="96" rx="28" ry="8" fill="#8C6038"/>
        <ellipse cx="442" cy="96" rx="18" ry="5" fill="#3D2612"/>
        <!-- Front Right Tall Roll -->
        <rect x="492" y="182" width="174" height="312" rx="12" fill="url(#filmGloss)" stroke="#BFC8D3" stroke-width="1.8"/>
        <ellipse cx="579" cy="182" rx="87" ry="18" fill="${filmBase}" stroke="#BFC8D3" stroke-width="1.5"/>
        <ellipse cx="579" cy="176" rx="30" ry="8.5" fill="#8C6038"/>
        <ellipse cx="579" cy="176" rx="19" ry="5.5" fill="#3D2612"/>
        <!-- Mid Left Roll -->
        <rect x="148" y="218" width="166" height="220" rx="12" fill="url(#filmGloss)" stroke="#BFC8D3" stroke-width="1.8"/>
        <ellipse cx="231" cy="218" rx="83" ry="17" fill="${filmBase}" stroke="#BFC8D3" stroke-width="1.5"/>
        <ellipse cx="231" cy="212" rx="28" ry="8" fill="#8C6038"/>
        <ellipse cx="231" cy="212" rx="18" ry="5" fill="#3D2612"/>
        <!-- Front Center Short Roll -->
        <rect x="278" y="308" width="184" height="176" rx="12" fill="url(#filmGloss)" stroke="#BFC8D3" stroke-width="1.8"/>
        <ellipse cx="370" cy="308" rx="92" ry="18" fill="${filmBase}" stroke="#BFC8D3" stroke-width="1.5"/>
        <ellipse cx="370" cy="302" rx="31" ry="8.5" fill="#8C6038"/>
        <ellipse cx="370" cy="302" rx="20" ry="5.5" fill="#3D2612"/>
        <!-- Horizontal Front Left Roll -->
        <g transform="rotate(14 198 426)">
          <rect x="86" y="346" width="212" height="156" rx="16" fill="url(#filmGloss)" stroke="#BFC8D3" stroke-width="1.8"/>
          <ellipse cx="298" cy="424" rx="46" ry="78" fill="${filmBase}" stroke="#BFC8D3" stroke-width="1.8"/>
          <ellipse cx="298" cy="424" rx="32" ry="56" fill="none" stroke="#94A3B8" stroke-opacity="0.38" stroke-width="1.5"/>
          <ellipse cx="304" cy="424" rx="18" ry="30" fill="#8C6038"/>
          <ellipse cx="306" cy="424" rx="12" ry="20" fill="#3D2612"/>
        </g>
      </svg>`);
    };

    return {
      front: makeFilmRollTile('cluster'),
      back: makeFilmRollTile('cluster'),
      left: makeFilmRollTile('standing'),
      right: makeFilmRollTile('standing'),
      top: makeFilmRollTile('corering'),
      bottom: makeFilmRollTile('corering'),
    };
  }

  // ── 5B. CYLINDER CANNISTERS & WRAP LABEL BOTTLES ────────────────────────
  if (archetype === 'cannister' || archetype === 'label-bottle') {
    const cylHorizontal = artworkOrientation === 'horizontal';
    const cylBrand = renderFittedSvgText({
      text: seed.brand,
      x: f.vw / 2,
      y: f.vh * 0.61,
      maxWidth: f.vw * 0.84,
      maxFontSize: f.unit * 0.11,
      anchor: 'middle',
      fontFamily: 'Arial, sans-serif',
      fontWeight: 900,
      fill: ink,
      widthRatio: 0.80,
      maxLines: 2,
    });
    const cylSub = renderFittedSvgText({
      text: seed.subtitle,
      x: f.vw / 2,
      y: f.vh * (cylBrand.linesCount === 2 ? 0.755 : 0.72),
      maxWidth: f.vw * 0.84,
      maxFontSize: f.unit * 0.052,
      anchor: 'middle',
      fontFamily: 'monospace',
      fontWeight: 'bold',
      fill: accent,
      widthRatio: 0.72,
      maxLines: 2,
    });
    const cylInner = `${renderMotifArt(seed.motif, accent, ink, f.vw / 2, f.vh * 0.33, Math.min(f.vw / 420, f.vh / 440) * (cylHorizontal ? 0.88 : 0.95))}
         ${cylBrand.svg}
         ${cylSub.svg}`;
    const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
      <rect width="${f.vw}" height="${f.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${f.vw}" height="${Math.round(f.vh * 0.10)}" fill="${accent}"/>
      ${cylInner}
      <rect x="0" y="${Math.round(f.vh * 0.86)}" width="${f.vw}" height="${Math.round(f.vh * 0.14)}" fill="${ink}"/>
      <text x="${f.vw / 2}" y="${(f.vh * 0.945).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, f.unit * 0.048, f.vw * 0.84, 0.72)}" font-weight="bold" fill="${bg}">${badge}</text>
    </svg>`);

    const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.vw} ${b.vh}">
      <rect width="${b.vw}" height="${b.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${b.vw}" height="${Math.round(b.vh * 0.10)}" fill="${accent}"/>
      <text x="${b.vw / 2}" y="${(b.vh * 0.068).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('INGREDIENTS & DIRECTIONS', b.unit * 0.055, b.vw * 0.84, 0.72)}" font-weight="bold" fill="#FFFFFF">INGREDIENTS &amp; DIRECTIONS</text>
      ${renderMotifArt(seed.motif, accent, ink, b.vw / 2, b.vh * 0.20, Math.min(b.vw / 440, b.vh / 640) * 0.48)}
      <text x="${b.vw / 2}" y="${(b.vh * 0.34).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.brand, b.unit * 0.046, b.vw * 0.84, 0.72)}" font-weight="bold" fill="${ink}">${brand}</text>
      <text x="${b.vw / 2}" y="${(b.vh * 0.405).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(`• ${seed.subtitle}`, b.unit * 0.038, b.vw * 0.84, 0.72)}" fill="${muted}">• ${sub}</text>
      <text x="${b.vw / 2}" y="${(b.vh * 0.465).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('• SEAL TIGHTLY AFTER USE', b.unit * 0.038, b.vw * 0.84, 0.72)}" fill="${muted}">• SEAL TIGHTLY AFTER USE</text>
      <text x="${b.vw / 2}" y="${(b.vh * 0.525).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('• EXCEL PRINT & PACKS', b.unit * 0.038, b.vw * 0.84, 0.72)}" fill="${muted}">• EXCEL PRINT &amp; PACKS</text>
      ${renderSvgBarcode(b.vw * 0.10, b.vh * 0.59, b.vw * 0.80, b.vh * 0.20, '8 904123 550419')}
      <rect x="0" y="${Math.round(b.vh * 0.88)}" width="${b.vw}" height="${Math.round(b.vh * 0.12)}" fill="${ink}"/>
      <text x="${b.vw / 2}" y="${(b.vh * 0.955).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('RECYCLABLE · BATCH 09', b.unit * 0.042, b.vw * 0.84, 0.72)}" font-weight="bold" fill="${bg}">RECYCLABLE · BATCH 09</text>
    </svg>`);

    const sideWrap = (panel: { vw: number; vh: number; unit: number }, heading: string, detail: string) =>
      encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${panel.vw} ${panel.vh}">
        <rect width="${panel.vw}" height="${panel.vh}" fill="${bg}"/>
        <rect x="0" y="0" width="${panel.vw}" height="${Math.round(panel.vh * 0.10)}" fill="${accent}"/>
        <rect x="0" y="${Math.round(panel.vh * 0.88)}" width="${panel.vw}" height="${Math.round(panel.vh * 0.12)}" fill="${accent}"/>
        ${renderMotifArt(seed.motif, accent, ink, panel.vw / 2, panel.vh * 0.24, Math.min(panel.vw / 420, panel.vh / 580) * 0.54)}
        <text x="${panel.vw / 2}" y="${(panel.vh * 0.42).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(heading, panel.unit * 0.072, panel.vw * 0.84, 0.80)}" font-weight="900" fill="${accent}">${esc(heading)}</text>
        <text x="${panel.vw / 2}" y="${(panel.vh * 0.54).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, panel.unit * 0.084, panel.vw * 0.84, 0.80)}" font-weight="900" fill="${ink}">${brand}</text>
        <text x="${panel.vw / 2}" y="${(panel.vh * 0.64).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(detail, panel.unit * 0.044, panel.vw * 0.84, 0.72)}" fill="${muted}">${esc(detail)}</text>
        <text x="${panel.vw / 2}" y="${(panel.vh * 0.955).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, panel.unit * 0.042, panel.vw * 0.84, 0.72)}" font-weight="bold" fill="#FFFFFF">${badge}</text>
      </svg>`);

    const lidFace = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
      <rect width="600" height="600" fill="${bg}"/>
      <circle cx="300" cy="300" r="245" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="10"/>
      ${renderMotifArt(seed.motif, accent, ink, 300, 205, 0.48)}
      <text x="300" y="320" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, 42, 390, 0.80)}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="300" y="362" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.subtitle, 19, 360, 0.72)}" font-weight="bold" fill="${accent}">${sub}</text>
    </svg>`);

    const baseSeal = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
      <rect width="600" height="600" fill="${bg}"/>
      <circle cx="300" cy="300" r="230" fill="none" stroke="${ink}" stroke-width="6"/>
      ${renderMotifArt(seed.motif, accent, ink, 300, 195, 0.42)}
      <text x="300" y="295" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('LOT EP-2026-09', 22, 350, 0.72)}" font-weight="bold" fill="${ink}">LOT EP-2026-09</text>
      <text x="300" y="335" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('MFG 12/2026 · EXCEL', 18, 350, 0.72)}" fill="${muted}">MFG 12/2026 · EXCEL</text>
      <text x="300" y="375" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('PAP 21 · RECYCLABLE', 18, 350, 0.72)}" font-weight="bold" fill="${accent}">PAP 21 · RECYCLABLE</text>
    </svg>`);

    return {
      front,
      back,
      left: sideWrap(l, 'CRAFT & ORIGIN', 'PREMIUM GRADE PRINT'),
      right: sideWrap(r, 'KEY BENEFITS', seed.badge),
      top: lidFace,
      bottom: baseSeal,
    };
  }

  // ── 6A. CIRCULAR DIE-CUT CEILING DANGLER (Everything centered safely inside circle) ──
  if (archetype === 'dangler-drop') {
    const dBrand = renderFittedSvgText({
      text: seed.brand,
      x: 300,
      y: 336,
      maxWidth: 380,
      maxFontSize: 44,
      anchor: 'middle',
      fontFamily: 'Arial, sans-serif',
      fontWeight: 900,
      fill: ink,
      widthRatio: 0.80,
      maxLines: 2,
    });
    const dSub = renderFittedSvgText({
      text: seed.subtitle,
      x: 300,
      y: dBrand.linesCount === 2 ? 404 : 386,
      maxWidth: 340,
      maxFontSize: 20,
      anchor: 'middle',
      fontFamily: 'monospace',
      fontWeight: 'bold',
      fill: accent,
      widthRatio: 0.72,
      maxLines: 1,
    });
    const danglerBody = `${renderMotifArt(seed.motif, accent, ink, 300, 192, artworkOrientation === 'horizontal' ? 0.66 : 0.72)}
         ${dBrand.svg}
         ${dSub.svg}`;
    const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
      <rect width="600" height="600" fill="${bg}"/>
      <circle cx="300" cy="300" r="282" fill="none" stroke="${accent}" stroke-width="14"/>
      <circle cx="300" cy="300" r="260" fill="none" stroke="${accent}" stroke-opacity="0.34" stroke-width="3"/>
      ${danglerBody}
      <rect x="135" y="426" width="330" height="48" rx="24" fill="${ink}"/>
      <text x="300" y="456" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, 18, 286, 0.72)}" font-weight="bold" fill="${bg}">${badge}</text>
    </svg>`);

    const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
      <rect width="600" height="600" fill="${bg}"/>
      <circle cx="300" cy="300" r="282" fill="none" stroke="${accent}" stroke-width="14"/>
      <circle cx="300" cy="300" r="260" fill="none" stroke="${accent}" stroke-opacity="0.30" stroke-width="3"/>
      <rect x="170" y="96" width="260" height="38" rx="19" fill="${accent}"/>
      <text x="300" y="121" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, 19, 218, 0.80)}" font-weight="900" fill="#FFFFFF">${brand}</text>
      ${renderMotifArt(seed.motif, accent, ink, 300, 212, 0.54)}
      <text x="300" y="302" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, 34, 380, 0.80)}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="300" y="340" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.subtitle, 18, 336, 0.72)}" fill="${muted}">${sub}</text>
      ${renderSvgBarcode(165, 368, 270, 68, 'EXCEL PRINT & PACKS')}
      <rect x="170" y="464" width="260" height="40" rx="20" fill="${ink}"/>
      <text x="300" y="490" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, 16, 220, 0.72)}" font-weight="bold" fill="${bg}">${badge}</text>
    </svg>`);

    const rimBand = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 120">
      <rect width="600" height="120" fill="${bg}"/>
      <rect x="0" y="30" width="600" height="60" fill="${accent}"/>
    </svg>`);

    return {
      front,
      back,
      left: rimBand,
      right: rimBand,
      top: rimBand,
      bottom: rimBand,
    };
  }

  // ── 6B. BOUTIQUE PAPER CARRY BAG (Real 3D Gussets, Turned-in Cuffs & Handles) ──
  if (archetype === 'carry-bag') {
    const bagBrand = renderFittedSvgText({
      text: seed.brand,
      x: f.vw / 2,
      y: f.vh * 0.65,
      maxWidth: f.vw * 0.80,
      maxFontSize: f.unit * 0.098,
      anchor: 'middle',
      fontFamily: 'Arial, sans-serif',
      fontWeight: 900,
      fill: ink,
      widthRatio: 0.80,
      maxLines: 2,
    });
    const bagSub = renderFittedSvgText({
      text: seed.subtitle,
      x: f.vw / 2,
      y: f.vh * (bagBrand.linesCount === 2 ? 0.775 : 0.74),
      maxWidth: f.vw * 0.80,
      maxFontSize: f.unit * 0.044,
      anchor: 'middle',
      fontFamily: 'monospace',
      fontWeight: 'bold',
      fill: accent,
      widthRatio: 0.72,
      maxLines: 1,
    });
    const bagBody = `${renderMotifArt(seed.motif, accent, ink, f.vw / 2, f.vh * 0.42, Math.min(f.vw / 500, f.vh / 520) * (artworkOrientation === 'horizontal' ? 0.80 : 0.86))}
         ${bagBrand.svg}
         ${bagSub.svg}`;
    const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
      <rect width="${f.vw}" height="${f.vh}" fill="${bg}"/>
      <line x1="0" y1="${(f.vh * 0.095).toFixed(1)}" x2="${f.vw}" y2="${(f.vh * 0.095).toFixed(1)}" stroke="${ink}" stroke-opacity="0.14" stroke-width="1.5"/>
      <rect x="${Math.round(f.vw * 0.06)}" y="${Math.round(f.vh * 0.13)}" width="${Math.round(f.vw * 0.88)}" height="${Math.round(f.vh * 0.71)}" fill="none" stroke="${accent}" stroke-opacity="0.28" stroke-width="2.5"/>
      ${bagBody}
      <rect x="0" y="${Math.round(f.vh * 0.90)}" width="${f.vw}" height="${Math.round(f.vh * 0.10)}" fill="${ink}"/>
      <text x="${f.vw / 2}" y="${(f.vh * 0.965).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, f.unit * 0.040, f.vw * 0.84, 0.72)}" font-weight="bold" fill="${bg}">${badge}</text>
    </svg>`);

    const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.vw} ${b.vh}">
      <rect width="${b.vw}" height="${b.vh}" fill="${bg}"/>
      <line x1="0" y1="${(b.vh * 0.095).toFixed(1)}" x2="${b.vw}" y2="${(b.vh * 0.095).toFixed(1)}" stroke="${ink}" stroke-opacity="0.14" stroke-width="1.5"/>
      ${renderMotifArt(seed.motif, accent, ink, b.vw / 2, b.vh * 0.39, Math.min(b.vw / 560, b.vh / 580) * 0.68)}
      <text x="${b.vw / 2}" y="${(b.vh * 0.59).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, b.unit * 0.084, b.vw * 0.80, 0.80)}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="${b.vw / 2}" y="${(b.vh * 0.67).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.subtitle, b.unit * 0.040, b.vw * 0.80, 0.72)}" font-weight="bold" fill="${muted}">${sub}</text>
      <rect x="${Math.round(b.vw * 0.18)}" y="${Math.round(b.vh * 0.73)}" width="${Math.round(b.vw * 0.64)}" height="${Math.round(b.vh * 0.075)}" fill="none" stroke="${divider}" stroke-width="2"/>
      <text x="${b.vw / 2}" y="${(b.vh * 0.78).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('EXCEL PRINT & PACKS', b.unit * 0.036, b.vw * 0.58, 0.72)}" font-weight="bold" fill="${ink}">EXCEL PRINT &amp; PACKS</text>
      <rect x="0" y="${Math.round(b.vh * 0.90)}" width="${b.vw}" height="${Math.round(b.vh * 0.10)}" fill="${accent}"/>
      <text x="${b.vw / 2}" y="${(b.vh * 0.965).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, b.unit * 0.040, b.vw * 0.84, 0.72)}" font-weight="bold" fill="#FFFFFF">${badge}</text>
    </svg>`);

    const gussetSvg = (panel: { vw: number; vh: number; unit: number }, label: string) =>
      encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${panel.vw} ${panel.vh}">
        <rect width="${panel.vw}" height="${panel.vh}" fill="${bg}"/>
        <rect x="0" y="0" width="${(panel.vw / 2).toFixed(1)}" height="${panel.vh}" fill="#000000" fill-opacity="0.04"/>
        <rect x="0" y="0" width="${panel.vw}" height="${Math.round(panel.vh * 0.09)}" fill="${accent}"/>
        <line x1="${(panel.vw / 2).toFixed(1)}" y1="0" x2="${(panel.vw / 2).toFixed(1)}" y2="${(panel.vh * 0.87).toFixed(1)}" stroke="${ink}" stroke-opacity="0.28" stroke-width="2.5" stroke-dasharray="10 6"/>
        <polyline points="0,${panel.vh} ${(panel.vw / 2).toFixed(1)},${(panel.vh * 0.87).toFixed(1)} ${panel.vw},${panel.vh}" fill="none" stroke="${ink}" stroke-opacity="0.28" stroke-width="2.5"/>
        ${renderMotifArt(seed.motif, accent, ink, panel.vw / 2, panel.vh * 0.255, Math.min(panel.vw / 320, panel.vh / 640) * 0.56)}
        <text x="${panel.vw / 2}" y="${(panel.vh * 0.48).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, panel.unit * 0.105, panel.vw * 0.80, 0.80)}" font-weight="900" fill="${ink}">${brand}</text>
        <text x="${panel.vw / 2}" y="${(panel.vh * 0.59).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(label, panel.unit * 0.054, panel.vw * 0.80, 0.72)}" font-weight="bold" fill="${accent}">${esc(label)}</text>
        <rect x="0" y="${Math.round(panel.vh * 0.92)}" width="${panel.vw}" height="${Math.round(panel.vh * 0.08)}" fill="${ink}"/>
      </svg>`);

    const topCuff = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t.vw} ${t.vh}">
      <rect width="${t.vw}" height="${t.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${t.vw}" height="${Math.round(t.vh * 0.18)}" fill="${accent}"/>
      <rect x="0" y="${Math.round(t.vh * 0.82)}" width="${t.vw}" height="${Math.round(t.vh * 0.18)}" fill="${accent}"/>
      <text x="${t.vw / 2}" y="${(t.vh * 0.52).toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, t.vh * 0.34, t.vw * 0.78, 0.80)}" font-weight="900" fill="${ink}">${brand}</text>
    </svg>`);

    const bagBottomSvg = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${bot.vw} ${bot.vh}">
      <rect width="${bot.vw}" height="${bot.vh}" fill="${bg}"/>
      <rect x="${Math.round(bot.vw * 0.04)}" y="${Math.round(bot.vh * 0.06)}" width="${Math.round(bot.vw * 0.92)}" height="${Math.round(bot.vh * 0.88)}" fill="none" stroke="${ink}" stroke-opacity="0.22" stroke-width="2.5"/>
      <polyline points="0,0 ${(bot.vw * 0.24).toFixed(1)},${(bot.vh * 0.5).toFixed(1)} 0,${bot.vh}" fill="none" stroke="${ink}" stroke-opacity="0.22" stroke-width="2"/>
      <polyline points="${bot.vw},0 ${(bot.vw * 0.76).toFixed(1)},${(bot.vh * 0.5).toFixed(1)} ${bot.vw},${bot.vh}" fill="none" stroke="${ink}" stroke-opacity="0.22" stroke-width="2"/>
      <line x1="${(bot.vw * 0.24).toFixed(1)}" y1="${(bot.vh * 0.5).toFixed(1)}" x2="${(bot.vw * 0.76).toFixed(1)}" y2="${(bot.vh * 0.5).toFixed(1)}" stroke="${ink}" stroke-opacity="0.16" stroke-width="2" stroke-dasharray="8 6"/>
      ${renderMotifArt(seed.motif, accent, ink, bot.vw / 2, bot.vh * 0.27, Math.min(bot.vw / 560, bot.vh / 520) * 0.48)}
      <text x="${bot.vw / 2}" y="${(bot.vh * 0.55).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, bot.unit * 0.095, bot.vw * 0.66, 0.80)}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="${bot.vw / 2}" y="${(bot.vh * 0.74).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('REINFORCED BASE CARD', bot.vh * 0.105, bot.vw * 0.66, 0.72)}" font-weight="bold" fill="${accent}">REINFORCED BASE CARD</text>
    </svg>`);

    return {
      front,
      back,
      left: gussetSvg(l, 'SIDE GUSSET'),
      right: gussetSvg(r, badge),
      top: topCuff,
      bottom: bagBottomSvg,
    };
  }

  // ── 6B-PEN. PROMOTIONAL CLICK PEN (Horizontal High-Contrast Barrel & Grip Artwork) ─
  if (archetype === 'promo-pen') {
    const vw = 900;
    const vh = 210;
    const trimW = 32;
    const maxTextW = vw - (trimW + 40) * 2;
    const penBrandFs = fitFontSize(seed.brand, 66, maxTextW, 0.80, 1.6);
    const penSubFs = fitFontSize(seed.subtitle, 24, maxTextW, 0.72, 1.4);

    const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}">
      <rect width="${vw}" height="${vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${trimW}" height="${vh}" fill="${accent}"/>
      <rect x="${vw - trimW}" y="0" width="${trimW}" height="${vh}" fill="${accent}"/>
      <rect x="${trimW + 10}" y="0" width="6" height="${vh}" fill="${accent}" fill-opacity="0.78"/>
      <rect x="${vw - trimW - 16}" y="0" width="6" height="${vh}" fill="${accent}" fill-opacity="0.78"/>
      <line x1="${trimW + 24}" y1="16" x2="${vw - trimW - 24}" y2="16" stroke="${divider}" stroke-width="2"/>
      <line x1="${trimW + 24}" y1="${vh - 16}" x2="${vw - trimW - 24}" y2="${vh - 16}" stroke="${divider}" stroke-width="2"/>
      <text x="${vw / 2}" y="${Math.round(vh * 0.49)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${penBrandFs}" font-weight="900" letter-spacing="1.6" fill="${ink}">${brand}</text>
      <text x="${vw / 2}" y="${Math.round(vh * 0.78)}" text-anchor="middle" font-family="monospace" font-size="${penSubFs}" font-weight="bold" letter-spacing="1.4" fill="${accent}">${sub}</text>
    </svg>`);

    const backHeadline = `${seed.brand} · ${seed.badge}`;
    const backFs = fitFontSize(backHeadline, 40, vw - 140, 0.80, 1.4);
    const backMetaFs = fitFontSize('CUSTOM IMPRINT · WWW.EXCELPRINTPACKS.COM', 22, vw - 140, 0.72, 1.1);
    const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}">
      <rect width="${vw}" height="${vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${trimW}" height="${vh}" fill="${accent}"/>
      <rect x="${vw - trimW}" y="0" width="${trimW}" height="${vh}" fill="${accent}"/>
      <rect x="0" y="${vh - 20}" width="${vw}" height="20" fill="${accent}"/>
      <text x="${vw / 2}" y="${Math.round(vh * 0.43)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${backFs}" font-weight="900" letter-spacing="1.4" fill="${ink}">${esc(backHeadline)}</text>
      <text x="${vw / 2}" y="${Math.round(vh * 0.71)}" text-anchor="middle" font-family="monospace" font-size="${backMetaFs}" font-weight="bold" letter-spacing="1.1" fill="${muted}">CUSTOM IMPRINT · WWW.EXCELPRINTPACKS.COM</text>
    </svg>`);

    const stripW = 900;
    const stripH = 120;
    const makeLowerBand = (labelText: string) => {
      const stripFs = fitFontSize(labelText, 34, stripW - 120, 0.80, 1.4);
      return encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${stripW} ${stripH}">
        <rect width="${stripW}" height="${stripH}" fill="${bg}"/>
        <rect x="0" y="0" width="28" height="${stripH}" fill="${accent}"/>
        <rect x="${stripW - 28}" y="0" width="28" height="${stripH}" fill="${accent}"/>
        <text x="${stripW / 2}" y="${Math.round(stripH * 0.54)}" text-anchor="middle" dominant-baseline="central" font-family="Arial, sans-serif" font-size="${stripFs}" font-weight="900" letter-spacing="1.4" fill="${ink}">${esc(labelText)}</text>
      </svg>`);
    };

    // Top barrel segment sits underneath spring-steel clip across x ∈ [0..0.60*W]; center text cleanly in uncovered right barrel [0.63..0.95*W]
    const topZoneCx = Math.round(stripW * 0.79);
    const topZoneW = Math.round(stripW * 0.30);
    const topBrandFs = fitFontSize(seed.brand, 28, topZoneW, 0.80, 1.0);
    const topClipBand = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${stripW} ${stripH}">
      <rect width="${stripW}" height="${stripH}" fill="${bg}"/>
      <rect x="0" y="0" width="28" height="${stripH}" fill="${accent}"/>
      <rect x="${stripW - 28}" y="0" width="28" height="${stripH}" fill="${accent}"/>
      <line x1="40" y1="${Math.round(stripH * 0.5)}" x2="${Math.round(stripW * 0.59)}" y2="${Math.round(stripH * 0.5)}" stroke="${accent}" stroke-width="5" stroke-opacity="0.5"/>
      <text x="${topZoneCx}" y="${Math.round(stripH * 0.52)}" text-anchor="middle" dominant-baseline="central" font-family="Arial, sans-serif" font-size="${topBrandFs}" font-weight="900" letter-spacing="1.0" fill="${ink}">${brand}</text>
    </svg>`);

    // 3D tactile rubber rings sit near nib (right u ∈ [0.68..0.95] on gripFront); center emblem + brand on smooth left grip [0.08..0.60]
    const gripW = 600;
    const gripH = 520;
    const isDarkBg = ink === '#FAF8F4';
    const gripBase = isDarkBg ? '#13161D' : '#232834';
    const gripStripe = 'rgba(255,255,255,0.12)';
    const gripLines = Array.from({ length: 3 }, (_, i) => {
      const gx = 415 + i * 52;
      return `<rect x="${gx}" y="0" width="12" height="${gripH}" fill="${gripStripe}"/>`;
    }).join('');
    const gripBrandFs = fitFontSize(seed.brand, 34, 290, 0.72, 1.6);
    const right = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${gripW} ${gripH}">
      <rect width="${gripW}" height="${gripH}" fill="${gripBase}"/>
      ${gripLines}
      <rect x="0" y="0" width="26" height="${gripH}" fill="${accent}"/>
      <rect x="${gripW - 26}" y="0" width="26" height="${gripH}" fill="${accent}"/>
      ${renderMotifArt(seed.motif, accent, '#FAF8F4', 208, Math.round(gripH * 0.36), 0.72)}
      <text x="208" y="${Math.round(gripH * 0.66)}" text-anchor="middle" dominant-baseline="central" font-family="monospace" font-size="${gripBrandFs}" font-weight="bold" letter-spacing="1.6" fill="#FAF8F4">${brand}</text>
    </svg>`);

    const sw = 720;
    const sh = 180;
    const standBrandFs = fitFontSize(seed.brand, 40, sw - 96, 0.80, 2.2);
    const standSubText = `${seed.subtitle} · ${seed.badge}`;
    const standSubFs = fitFontSize(standSubText, 19, sw - 96, 0.72, 1.2);
    const bottom = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${sw} ${sh}">
      <rect width="${sw}" height="${sh}" fill="#171A22"/>
      <rect x="14" y="14" width="${sw - 28}" height="${sh - 28}" fill="none" stroke="${accent}" stroke-width="4"/>
      <rect x="0" y="0" width="${sw}" height="10" fill="${accent}"/>
      <text x="${sw / 2}" y="84" text-anchor="middle" font-family="Arial, sans-serif" font-size="${standBrandFs}" font-weight="900" letter-spacing="2.2" fill="#FAF8F4">${brand}</text>
      <text x="${sw / 2}" y="130" text-anchor="middle" font-family="monospace" font-size="${standSubFs}" font-weight="bold" letter-spacing="1.2" fill="${accent}">${esc(standSubText)}</text>
    </svg>`);

    return {
      front,
      back,
      left: makeLowerBand(`${seed.brand}  ·  ${seed.badge}`),
      right,
      top: topClipBand,
      bottom,
    };
  }

  // ── 6C. FOLDED TRI-FOLD BROCHURE / LEAFLET (3 Full-Height Proportional Wings) ──
  if (archetype === 'folded-leaflet') {
    const frontBrand = renderFittedSvgText({
      text: seed.brand,
      x: f.vw / 2,
      y: f.vh * 0.63,
      maxWidth: f.vw * 0.80,
      maxFontSize: f.unit * 0.112,
      anchor: 'middle',
      fontFamily: 'Arial, sans-serif',
      fontWeight: 900,
      fill: ink,
      widthRatio: 0.80,
      maxLines: 2,
    });
    const frontSub = renderFittedSvgText({
      text: seed.subtitle,
      x: f.vw / 2,
      y: frontBrand.linesCount === 2 ? f.vh * 0.775 : f.vh * 0.745,
      maxWidth: f.vw * 0.80,
      maxFontSize: f.unit * 0.050,
      anchor: 'middle',
      fontFamily: 'monospace',
      fontWeight: 'bold',
      fill: accent,
      widthRatio: 0.72,
      maxLines: 2,
    });

    const leafletInner = `${renderMotifArt(seed.motif, accent, ink, f.vw / 2, f.vh * 0.35, Math.min(f.vw / 420, f.vh / 480) * (artworkOrientation === 'horizontal' ? 0.86 : 0.94))}
         ${frontBrand.svg}
         ${frontSub.svg}`;
    const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
      <rect width="${f.vw}" height="${f.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${f.vw}" height="${Math.round(f.vh * 0.09)}" fill="${accent}"/>
      <rect x="0" y="${Math.round(f.vh * 0.89)}" width="${f.vw}" height="${Math.round(f.vh * 0.11)}" fill="${ink}"/>
      ${leafletInner}
      <text x="${f.vw / 2}" y="${(f.vh * 0.96).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, f.unit * 0.046, f.vw * 0.80, 0.72)}" font-weight="bold" fill="${bg}">${badge}</text>
    </svg>`);

    const backBrand = renderFittedSvgText({
      text: seed.brand,
      x: b.vw / 2,
      y: b.vh * 0.355,
      maxWidth: b.vw * 0.78,
      maxFontSize: b.unit * 0.088,
      anchor: 'middle',
      fontFamily: 'Arial, sans-serif',
      fontWeight: 900,
      fill: ink,
      widthRatio: 0.80,
      maxLines: 2,
    });
    const backSub = renderFittedSvgText({
      text: seed.subtitle,
      x: b.vw / 2,
      y: backBrand.linesCount === 2 ? b.vh * 0.448 : b.vh * 0.425,
      maxWidth: b.vw * 0.78,
      maxFontSize: b.unit * 0.046,
      anchor: 'middle',
      fontFamily: 'monospace',
      fontWeight: 'bold',
      fill: accent,
      widthRatio: 0.72,
      maxLines: 1,
    });
    const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.vw} ${b.vh}">
      <rect width="${b.vw}" height="${b.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${b.vw}" height="${Math.round(b.vh * 0.09)}" fill="${accent}"/>
      <text x="${b.vw / 2}" y="${(b.vh * 0.06).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize('CONTACT & SPECS', b.unit * 0.064, b.vw * 0.80, 0.80)}" font-weight="900" fill="#FFFFFF">CONTACT &amp; SPECS</text>
      ${renderMotifArt(seed.motif, accent, ink, b.vw / 2, b.vh * 0.205, Math.min(b.vw / 480, b.vh / 580) * 0.56)}
      ${backBrand.svg}
      ${backSub.svg}
      <line x1="${Math.round(b.vw * 0.11)}" y1="${(b.vh * 0.488).toFixed(1)}" x2="${Math.round(b.vw * 0.89)}" y2="${(b.vh * 0.488).toFixed(1)}" stroke="${divider}" stroke-width="2"/>
      <text x="${b.vw / 2}" y="${(b.vh * 0.55).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('• OFFSET 4-COLOUR PRINT', b.unit * 0.042, b.vw * 0.80, 0.72)}" fill="${muted}">• OFFSET 4-COLOUR PRINT</text>
      <text x="${b.vw / 2}" y="${(b.vh * 0.608).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('• PRECISION CREASE FOLD', b.unit * 0.042, b.vw * 0.80, 0.72)}" fill="${muted}">• PRECISION CREASE FOLD</text>
      <text x="${b.vw / 2}" y="${(b.vh * 0.666).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('• EXCEL PRINT & PACKS', b.unit * 0.042, b.vw * 0.80, 0.72)}" fill="${muted}">• EXCEL PRINT &amp; PACKS</text>
      ${renderSvgBarcode(b.vw * 0.12, b.vh * 0.705, b.vw * 0.76, b.vh * 0.145, 'WWW.EXCELPRINTPACKS.COM')}
      <rect x="0" y="${Math.round(b.vh * 0.89)}" width="${b.vw}" height="${Math.round(b.vh * 0.11)}" fill="${ink}"/>
      <text x="${b.vw / 2}" y="${(b.vh * 0.96).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, b.unit * 0.046, b.vw * 0.80, 0.72)}" font-weight="bold" fill="${bg}">${badge}</text>
    </svg>`);

    const makeWingPanel = (
      panel: { vw: number; vh: number; unit: number },
      kicker: string,
      headline: string,
      lines: string[],
    ) => {
      const wingHead = renderFittedSvgText({
        text: headline,
        x: panel.vw / 2,
        y: panel.vh * 0.20,
        maxWidth: panel.vw * 0.80,
        maxFontSize: panel.unit * 0.090,
        anchor: 'middle',
        fontFamily: 'Arial, sans-serif',
        fontWeight: 900,
        fill: ink,
        widthRatio: 0.80,
        maxLines: 2,
      });
      const ruleY = wingHead.linesCount === 2 ? panel.vh * 0.285 : panel.vh * 0.255;
      const lineBaseY = wingHead.linesCount === 2 ? panel.vh * 0.37 : panel.vh * 0.35;
      const lineStep = panel.vh * 0.068;
      return encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${panel.vw} ${panel.vh}">
        <rect width="${panel.vw}" height="${panel.vh}" fill="${bg}"/>
        <rect x="0" y="0" width="${panel.vw}" height="${Math.round(panel.vh * 0.09)}" fill="${accent}"/>
        <text x="${panel.vw / 2}" y="${(panel.vh * 0.06).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(kicker, panel.unit * 0.056, panel.vw * 0.80, 0.72)}" font-weight="bold" fill="#FFFFFF">${esc(kicker)}</text>
        ${wingHead.svg}
        <line x1="${Math.round(panel.vw * 0.11)}" y1="${ruleY.toFixed(1)}" x2="${Math.round(panel.vw * 0.89)}" y2="${ruleY.toFixed(1)}" stroke="${accent}" stroke-width="3"/>
        <text x="${panel.vw / 2}" y="${lineBaseY.toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(lines[0], panel.unit * 0.044, panel.vw * 0.80, 0.72)}" fill="${muted}">${esc(lines[0])}</text>
        <text x="${panel.vw / 2}" y="${(lineBaseY + lineStep).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(lines[1], panel.unit * 0.044, panel.vw * 0.80, 0.72)}" fill="${muted}">${esc(lines[1])}</text>
        <text x="${panel.vw / 2}" y="${(lineBaseY + lineStep * 2).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(lines[2], panel.unit * 0.044, panel.vw * 0.80, 0.72)}" fill="${muted}">${esc(lines[2])}</text>
        ${renderMotifArt(seed.motif, accent, ink, panel.vw / 2, panel.vh * 0.70, Math.min(panel.vw / 500, panel.vh / 580) * 0.70)}
        <rect x="0" y="${Math.round(panel.vh * 0.89)}" width="${panel.vw}" height="${Math.round(panel.vh * 0.11)}" fill="${ink}"/>
        <text x="${panel.vw / 2}" y="${(panel.vh * 0.96).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, panel.unit * 0.044, panel.vw * 0.80, 0.72)}" font-weight="bold" fill="${bg}">${badge}</text>
      </svg>`);
    };

    const thinFoldRim = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t.vw} ${t.vh}">
      <rect width="${t.vw}" height="${t.vh}" fill="${accent}"/>
    </svg>`);

    return {
      front,
      back,
      left: makeWingPanel(l, '01 · HIGHLIGHTS', seed.brand, [`• ${seed.subtitle}`, '• CRISP COLOR GAMUT', '• SHARP SCORE FOLD']),
      right: makeWingPanel(r, '02 · DETAILS', seed.subtitle, ['• HIGH-GLOSS COATED', '• READY TO DISTRIBUTE', `• ${seed.badge}`]),
      top: thinFoldRim,
      bottom: thinFoldRim,
    };
  }

  // ── 6C-B. CURVED TRIANGULAR BUNTING GARLAND (Artwork fitted cleanly inside triangle pennant) ─
  if (archetype === 'bunting-banner') {
    const triBrand = renderFittedSvgText({
      text: seed.brand,
      x: f.vw / 2,
      y: f.vh * 0.43,
      maxWidth: f.vw * 0.44,
      maxFontSize: f.unit * 0.090,
      anchor: 'middle',
      fontFamily: 'Arial, sans-serif',
      fontWeight: 900,
      fill: ink,
      widthRatio: 0.80,
      maxLines: 2,
    });
    const triSub = renderFittedSvgText({
      text: seed.subtitle,
      x: f.vw / 2,
      y: f.vh * 0.56,
      maxWidth: f.vw * 0.31,
      maxFontSize: f.unit * 0.042,
      anchor: 'middle',
      fontFamily: 'monospace',
      fontWeight: 'bold',
      fill: accent,
      widthRatio: 0.72,
      maxLines: 2,
    });

    const frontTriBody = `${renderMotifArt(seed.motif, accent, ink, f.vw / 2, f.vh * 0.22, Math.min(f.vw / 560, f.vh / 580) * (artworkOrientation === 'horizontal' ? 0.68 : 0.72))}
         ${triBrand.svg}
         ${triSub.svg}`;

    const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
      <rect width="${f.vw}" height="${f.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${f.vw}" height="${Math.round(f.vh * 0.085)}" fill="${accent}"/>
      <line x1="0" y1="${(f.vh * 0.068).toFixed(1)}" x2="${f.vw}" y2="${(f.vh * 0.068).toFixed(1)}" stroke="#FFFFFF" stroke-opacity="0.48" stroke-width="2" stroke-dasharray="7 5"/>
      <polygon points="${(f.vw * 0.065).toFixed(1)},${(f.vh * 0.098).toFixed(1)} ${(f.vw * 0.935).toFixed(1)},${(f.vh * 0.098).toFixed(1)} ${(f.vw * 0.5).toFixed(1)},${(f.vh * 0.905).toFixed(1)}" fill="none" stroke="${accent}" stroke-opacity="0.38" stroke-width="2.5"/>
      ${frontTriBody}
      <polygon points="${(f.vw * 0.5).toFixed(1)},${(f.vh * 0.695).toFixed(1)} ${(f.vw * 0.525).toFixed(1)},${(f.vh * 0.725).toFixed(1)} ${(f.vw * 0.5).toFixed(1)},${(f.vh * 0.755).toFixed(1)} ${(f.vw * 0.475).toFixed(1)},${(f.vh * 0.725).toFixed(1)}" fill="${accent}" fill-opacity="0.85"/>
      <polyline points="0,0 ${(f.vw / 2).toFixed(1)},${f.vh} ${f.vw},0" fill="none" stroke="${ink}" stroke-opacity="0.16" stroke-width="2" stroke-dasharray="6 5"/>
    </svg>`);

    const backBrand = renderFittedSvgText({
      text: seed.brand,
      x: b.vw / 2,
      y: b.vh * 0.42,
      maxWidth: b.vw * 0.44,
      maxFontSize: b.unit * 0.086,
      minFontSize: 12,
      anchor: 'middle',
      fontFamily: 'Arial, sans-serif',
      fontWeight: 900,
      fill: ink,
      widthRatio: 0.74,
      maxLines: 2,
    });
    const backSub = renderFittedSvgText({
      text: seed.subtitle,
      x: b.vw / 2,
      y: b.vh * 0.55,
      maxWidth: b.vw * 0.31,
      maxFontSize: b.unit * 0.041,
      minFontSize: 10,
      anchor: 'middle',
      fontFamily: 'monospace',
      fontWeight: 'bold',
      fill: muted,
      widthRatio: 0.68,
      maxLines: 2,
    });
    const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.vw} ${b.vh}">
      <rect width="${b.vw}" height="${b.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${b.vw}" height="${Math.round(b.vh * 0.085)}" fill="${accent}"/>
      <text x="${b.vw / 2}" y="${(b.vh * 0.056).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('DOUBLE-SIDED BUNTING', b.vh * 0.040, b.vw * 0.78, 0.68)}" font-weight="bold" fill="#FFFFFF">DOUBLE-SIDED BUNTING</text>
      <polygon points="${(b.vw * 0.065).toFixed(1)},${(b.vh * 0.098).toFixed(1)} ${(b.vw * 0.935).toFixed(1)},${(b.vh * 0.098).toFixed(1)} ${(b.vw * 0.5).toFixed(1)},${(b.vh * 0.905).toFixed(1)}" fill="none" stroke="${accent}" stroke-opacity="0.34" stroke-width="2.5"/>
      ${renderMotifArt(seed.motif, accent, ink, b.vw / 2, b.vh * 0.22, Math.min(b.vw / 560, b.vh / 580) * 0.68)}
      ${backBrand.svg}
      ${backSub.svg}
      <text x="${b.vw / 2}" y="${(b.vh * 0.665).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('EXCEL PRINT', b.unit * 0.036, b.vw * 0.23, 0.68)}" font-weight="bold" fill="${accent}">EXCEL PRINT</text>
      <polyline points="0,0 ${(b.vw / 2).toFixed(1)},${b.vh} ${b.vw},0" fill="none" stroke="${ink}" stroke-opacity="0.16" stroke-width="2" stroke-dasharray="6 5"/>
    </svg>`);

    const thinTriEdge = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l.vw} ${l.vh}">
      <rect width="${l.vw}" height="${l.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${l.vw}" height="${Math.round(l.vh * 0.085)}" fill="${accent}"/>
    </svg>`);
    const topStitchBand = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t.vw} ${t.vh}">
      <rect width="${t.vw}" height="${t.vh}" fill="${accent}"/>
    </svg>`);

    return {
      front,
      back,
      left: thinTriEdge,
      right: thinTriEdge,
      top: topStitchBand,
      bottom: topStitchBand,
    };
  }

  // ── 6D. RETAIL DISPLAYS, HANG TAG & STANDEES ────────────────────────────
  if (
    archetype === 'hang-tag' ||
    archetype === 'tent-card' ||
    archetype === 'rollup-standee'
  ) {
    const displayBrand = renderFittedSvgText({
      text: seed.brand,
      x: f.vw / 2,
      y: f.vh * 0.65,
      maxWidth: f.vw * 0.84,
      maxFontSize: f.unit * 0.102,
      anchor: 'middle',
      fontFamily: 'Arial, sans-serif',
      fontWeight: 900,
      fill: ink,
      widthRatio: 0.80,
      maxLines: 2,
    });
    const displaySub = renderFittedSvgText({
      text: seed.subtitle,
      x: f.vw / 2,
      y: f.vh * (displayBrand.linesCount === 2 ? 0.785 : 0.75),
      maxWidth: f.vw * 0.84,
      maxFontSize: f.unit * 0.048,
      anchor: 'middle',
      fontFamily: 'monospace',
      fontWeight: 'bold',
      fill: accent,
      widthRatio: 0.72,
      maxLines: 2,
    });
    const displayBody = `${renderMotifArt(seed.motif, accent, ink, f.vw / 2, f.vh * 0.35, Math.min(f.vw / 500, f.vh / 480) * (artworkOrientation === 'horizontal' ? 0.90 : 1.0))}
         ${displayBrand.svg}
         ${displaySub.svg}`;
    const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
      <rect width="${f.vw}" height="${f.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${f.vw}" height="${Math.round(f.vh * 0.09)}" fill="${accent}"/>
      <rect x="0" y="${Math.round(f.vh * 0.89)}" width="${f.vw}" height="${Math.round(f.vh * 0.11)}" fill="${ink}"/>
      ${displayBody}
      <text x="${f.vw / 2}" y="${(f.vh * 0.96).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, f.unit * 0.044, f.vw * 0.84, 0.72)}" font-weight="bold" fill="${bg}">${badge}</text>
    </svg>`);

    const isHangTag = archetype === 'hang-tag';
    const backHeadline = isHangTag
      ? 'CARE & AUTHENTICITY'
      : archetype === 'rollup-standee'
        ? 'DISPLAY SPECIFICATION'
        : `${seed.brand} · INFO`;

    // Hang-tag brass eyelet sits at top center (~5..12% from top); push back header cleanly below eyelet so grommet never punches text
    const backHeadBandH = Math.round(
      b.vh * (isHangTag ? 0.05 : archetype === 'rollup-standee' ? 0.135 : 0.11),
    );
    const backTitleBannerY = isHangTag ? Math.round(b.vh * 0.14) : 0;
    const backTitleBannerH = isHangTag ? Math.round(b.vh * 0.085) : backHeadBandH;
    const backTitleTextY =
      archetype === 'rollup-standee'
        ? backTitleBannerY + backTitleBannerH * 0.72
        : backTitleBannerY + backTitleBannerH * 0.64;

    const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.vw} ${b.vh}">
      <rect width="${b.vw}" height="${b.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${b.vw}" height="${backHeadBandH}" fill="${accent}"/>
      ${isHangTag ? `<rect x="0" y="${backTitleBannerY}" width="${b.vw}" height="${backTitleBannerH}" fill="${accent}"/>` : ''}
      <text x="${b.vw / 2}" y="${backTitleTextY.toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(backHeadline, b.unit * 0.056, b.vw * 0.84, 0.80)}" font-weight="900" fill="#FFFFFF">${esc(backHeadline)}</text>
      ${renderMotifArt(seed.motif, accent, ink, b.vw / 2, b.vh * (isHangTag ? 0.36 : 0.30), Math.min(b.vw / 640, b.vh / 580) * 0.72)}
      <text x="${b.vw / 2}" y="${(b.vh * (isHangTag ? 0.56 : 0.52)).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, b.unit * 0.08, b.vw * 0.84, 0.80)}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="${b.vw / 2}" y="${(b.vh * (isHangTag ? 0.635 : 0.60)).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.subtitle, b.unit * 0.045, b.vw * 0.84, 0.72)}" fill="${muted}">${sub}</text>
      ${renderSvgBarcode(b.vw * 0.16, b.vh * (isHangTag ? 0.70 : 0.69), b.vw * 0.68, b.vh * 0.15, 'EXCEL PRINT & PACKS')}
      <rect x="0" y="${Math.round(b.vh * 0.90)}" width="${b.vw}" height="${Math.round(b.vh * 0.10)}" fill="${ink}"/>
      <text x="${b.vw / 2}" y="${(b.vh * 0.965).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, b.unit * 0.042, b.vw * 0.84, 0.72)}" font-weight="bold" fill="${bg}">${badge}</text>
    </svg>`);

    if (archetype === 'rollup-standee') {
      const makeEndcap = (panel: { vw: number; vh: number; unit: number }, text: string) =>
        encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${panel.vw} ${panel.vh}">
          <rect width="${panel.vw}" height="${panel.vh}" fill="#1E222B"/>
          <rect x="0" y="0" width="${panel.vw}" height="${Math.round(panel.vh * 0.16)}" fill="${accent}"/>
          <text x="${panel.vw / 2}" y="${(panel.vh * 0.54).toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-family="monospace" font-size="${fitFontSize(text, panel.vh * 0.24, panel.vw * 0.82, 0.72)}" font-weight="bold" fill="#FAF8F4">${esc(text)}</text>
          <rect x="0" y="${Math.round(panel.vh * 0.84)}" width="${panel.vw}" height="${Math.round(panel.vh * 0.16)}" fill="${accent}"/>
        </svg>`);
      const topRail = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t.vw} ${t.vh}">
        <rect width="${t.vw}" height="${t.vh}" fill="${accent}"/>
        <text x="${t.vw / 2}" y="${(t.vh * 0.52).toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, t.vh * 0.46, t.vw * 0.84, 0.80)}" font-weight="900" fill="#FFFFFF">${brand}</text>
      </svg>`);
      // Banner sheet sits across cassette mid-line (y = 50%); center base deck text cleanly on front deck (y = 70%)
      const baseDeckText = `${seed.brand} · ${seed.badge}`;
      const baseDeck = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${bot.vw} ${bot.vh}">
        <rect width="${bot.vw}" height="${bot.vh}" fill="#1E222B"/>
        <rect x="0" y="0" width="${bot.vw}" height="${Math.round(bot.vh * 0.14)}" fill="${accent}"/>
        <rect x="0" y="${Math.round(bot.vh * 0.86)}" width="${bot.vw}" height="${Math.round(bot.vh * 0.14)}" fill="${accent}"/>
        <text x="${bot.vw / 2}" y="${(bot.vh * 0.71).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(baseDeckText, bot.vh * 0.14, bot.vw * 0.84, 0.72)}" font-weight="bold" fill="#FAF8F4">${esc(baseDeckText)}</text>
      </svg>`);
      return {
        front,
        back,
        left: makeEndcap(l, seed.brand),
        right: makeEndcap(r, seed.badge),
        top: topRail,
        bottom: baseDeck,
      };
    }

    // Cardstock thin vertical rims (hang-tag, tent-card) -> crisp trim, never squished text
    const thinVTrim = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l.vw} ${l.vh}">
      <rect width="${l.vw}" height="${l.vh}" fill="${bg}"/>
      <rect x="0" y="0" width="${l.vw}" height="${Math.round(l.vh * 0.09)}" fill="${accent}"/>
      <rect x="0" y="${Math.round(l.vh * 0.89)}" width="${l.vw}" height="${Math.round(l.vh * 0.11)}" fill="${ink}"/>
    </svg>`);
    const thinHTrim = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t.vw} ${t.vh}">
      <rect width="${t.vw}" height="${t.vh}" fill="${accent}"/>
    </svg>`);

    const bottomDisplay =
      archetype === 'tent-card'
        ? encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${bot.vw} ${bot.vh}">
            <rect width="${bot.vw}" height="${bot.vh}" fill="${bg}"/>
            <rect x="0" y="0" width="${bot.vw}" height="${Math.round(bot.vh * 0.16)}" fill="${accent}"/>
            <text x="${bot.vw / 2}" y="${(bot.vh * 0.52).toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, bot.unit * 0.22, bot.vw * 0.84, 0.80)}" font-weight="900" fill="${ink}">${brand}</text>
            <rect x="0" y="${Math.round(bot.vh * 0.82)}" width="${bot.vw}" height="${Math.round(bot.vh * 0.18)}" fill="${ink}"/>
            <text x="${bot.vw / 2}" y="${(bot.vh * 0.94).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, bot.vh * 0.10, bot.vw * 0.84, 0.72)}" font-weight="bold" fill="${bg}">${badge}</text>
          </svg>`)
        : thinHTrim;

    return {
      front,
      back,
      left: thinVTrim,
      right: thinVTrim,
      top: thinHTrim,
      bottom: bottomDisplay,
    };
  }

  // ── 7. BOXES & CARTONS (Monocarton, Rigid Box, Corrugated Boxes) ────────
  const isCorrugated = archetype === 'corrugated-box';
  const isRigid = archetype === 'rigid-box';

  const safeBrandW = 0.80; // Arial 900 uppercase safe width ratio
  const safeMonoW = 0.72; // Monospace bold uppercase safe width ratio

  // Dedicated Corrugated Box layout: centered lockups + accurate character-width ratios + generous safe zones so no letter ever cuts or collides on any size/orientation
  if (isCorrugated) {
    // 1. FRONT
    const cfTopH = Math.round(f.vh * (f.isWide ? 0.12 : 0.085));
    const cfBotH = Math.round(f.vh * (f.isWide ? 0.15 : 0.11));
    const cfBodyH = Math.max(40, f.vh - cfTopH - cfBotH);
    const cfPadX = Math.round(f.vw * 0.055);
    const cfLandscape =
      f.vw / f.vh > 1.55 || (artworkOrientation === 'horizontal' && f.vw / f.vh >= 1.15);

    let cfInner = '';
    if (cfLandscape) {
      const cfTextMaxW = f.vw - cfPadX * 2;
      const cfMotifScale = Math.min((f.vw * 0.24) / 200, (cfBodyH * 0.36) / 160) * 0.90;
      const cfMotifCy = cfTopH + cfBodyH * 0.23;
      const cfBrandFit = renderFittedSvgText({
        text: seed.brand,
        x: f.vw / 2,
        y: cfTopH + cfBodyH * 0.56,
        maxWidth: cfTextMaxW,
        maxFontSize: Math.min(f.unit * 0.135, cfBodyH * 0.28),
        minFontSize: 8,
        anchor: 'middle',
        fontFamily: 'Arial, sans-serif',
        fontWeight: 900,
        fill: ink,
        widthRatio: safeBrandW,
        maxLines: 2,
      });
      const cfSubY = Math.min(
        f.vh - cfBotH - Math.max(8, cfBodyH * 0.06),
        cfTopH + cfBodyH * (cfBrandFit.linesCount === 2 ? 0.85 : 0.81),
      );
      const cfSubFit = renderFittedSvgText({
        text: seed.subtitle,
        x: f.vw / 2,
        y: cfSubY,
        maxWidth: cfTextMaxW,
        maxFontSize: Math.min(f.unit * 0.062, cfBodyH * 0.15),
        minFontSize: 7,
        anchor: 'middle',
        fontFamily: 'monospace',
        fontWeight: 'bold',
        fill: accent,
        widthRatio: safeMonoW,
        maxLines: 1,
      });
      cfInner = `${renderMotifArt(seed.motif, accent, ink, f.vw / 2, cfMotifCy, cfMotifScale)}${cfBrandFit.svg}${cfSubFit.svg}`;
    } else {
      const cfMotifScale = Math.min((f.vw * 0.46) / 200, (cfBodyH * 0.36) / 160) * 0.90;
      const cfMotifCy = cfTopH + cfBodyH * 0.26;
      const cfTextMaxW = f.vw - cfPadX * 2;
      const cfBrandFit = renderFittedSvgText({
        text: seed.brand,
        x: f.vw / 2,
        y: cfTopH + cfBodyH * 0.62,
        maxWidth: cfTextMaxW,
        maxFontSize: Math.min(f.unit * 0.095, cfBodyH * 0.19),
        minFontSize: 8,
        anchor: 'middle',
        fontFamily: 'Arial, sans-serif',
        fontWeight: 900,
        fill: ink,
        widthRatio: safeBrandW,
        maxLines: 2,
      });
      const cfSubY = Math.min(
        f.vh - cfBotH - Math.max(10, cfBodyH * 0.08),
        cfTopH + cfBodyH * (cfBrandFit.linesCount === 2 ? 0.84 : 0.79),
      );
      const cfSubFit = renderFittedSvgText({
        text: seed.subtitle,
        x: f.vw / 2,
        y: cfSubY,
        maxWidth: cfTextMaxW,
        maxFontSize: Math.min(f.unit * 0.044, cfBodyH * 0.105),
        minFontSize: 7,
        anchor: 'middle',
        fontFamily: 'monospace',
        fontWeight: 'bold',
        fill: accent,
        widthRatio: safeMonoW,
        maxLines: 1,
      });
      cfInner = `
        ${renderMotifArt(seed.motif, accent, ink, f.vw / 2, cfMotifCy, cfMotifScale)}
        ${cfBrandFit.svg}
        ${cfSubFit.svg}
        <line x1="${cfPadX}" y1="${Math.min(f.vh - cfBotH - 6, cfSubY + Math.max(8, cfBodyH * 0.04))}" x2="${f.vw - cfPadX}" y2="${Math.min(f.vh - cfBotH - 6, cfSubY + Math.max(8, cfBodyH * 0.04))}" stroke="${divider}" stroke-width="2"/>
      `;
    }
    const cfBadgeFs = fitFontSize(seed.badge, cfBotH * 0.44, f.vw * 0.86, safeMonoW);
    const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
  <rect width="${f.vw}" height="${f.vh}" fill="${bg}"/>
  <rect x="0" y="0" width="${f.vw}" height="${cfTopH}" fill="${accent}"/>
  <rect x="0" y="${f.vh - cfBotH}" width="${f.vw}" height="${cfBotH}" fill="${ink}"/>
  ${cfInner}
  <text x="${f.vw / 2}" y="${(f.vh - cfBotH * 0.35).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${cfBadgeFs}" font-weight="bold" fill="${bg}">${badge}</text>
</svg>`);

    // 2. BACK
    const cbHeadH = Math.round(b.vh * (b.isWide ? 0.15 : 0.11));
    const cbFootH = Math.round(b.vh * (b.isWide ? 0.11 : 0.065));
    const cbBodyH = Math.max(40, b.vh - cbHeadH - cbFootH);
    const cbPad = Math.round(Math.min(b.vw * 0.055, b.unit * 0.08));
    const cbHeadMaxW = Math.max(80, b.vw - cbPad * 2 - cbHeadH * 1.6);
    const cbHeadFs = fitFontSize(seed.brand, cbHeadH * 0.46, cbHeadMaxW, safeBrandW);
    const cbFootText = 'RECYCLABLE CARTON · PAP 21';
    const cbFootFs = fitFontSize(cbFootText, cbFootH * 0.46, b.vw * 0.86, safeMonoW);

    let cbBody = '';
    if (b.isWide) {
      const cbBarW = Math.round(b.vw * 0.31);
      const cbBarX = b.vw - cbPad - cbBarW;
      const cbColW = Math.max(100, cbBarX - cbPad - Math.round(b.vw * 0.04));
      const cbColCx = cbPad + cbColW / 2;
      const cbBarH = Math.min(cbBodyH * 0.72, b.vh * 0.50);
      const cbTitle = 'SPECIFICATION & USAGE';
      const cbLine1 = `SERIES: ${seed.subtitle}`;
      const cbLine2 = `EDITION: ${seed.badge}`;
      const cbLine3 = 'KEEP DRY · DO NOT DROP';
      const cbLongest = [cbLine1, cbLine2, cbLine3].reduce((a, c) =>
        c.length > a.length ? c : a,
      );
      const cbTitleFs = fitFontSize(cbTitle, Math.min(b.unit * 0.072, cbBodyH * 0.17), cbColW * 0.96, safeBrandW);
      const cbLineFs = fitFontSize(cbLongest, Math.min(b.unit * 0.046, cbBodyH * 0.125), cbColW * 0.96, safeMonoW);
      const cbTop = cbHeadH + cbBodyH * 0.24;
      const cbStep = cbBodyH * 0.20;
      cbBody = `
        <text x="${cbColCx.toFixed(1)}" y="${cbTop.toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${cbTitleFs}" font-weight="900" fill="${ink}">SPECIFICATION &amp; USAGE</text>
        <text x="${cbColCx.toFixed(1)}" y="${(cbTop + cbStep).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${cbLineFs}" font-weight="bold" fill="${muted}">${esc(cbLine1)}</text>
        <text x="${cbColCx.toFixed(1)}" y="${(cbTop + cbStep * 1.92).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${cbLineFs}" font-weight="bold" fill="${muted}">${esc(cbLine2)}</text>
        <text x="${cbColCx.toFixed(1)}" y="${(cbTop + cbStep * 2.84).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${cbLineFs}" font-weight="bold" fill="${muted}">${esc(cbLine3)}</text>
        ${renderSvgBarcode(cbBarX, cbHeadH + (cbBodyH - cbBarH) / 2, cbBarW, cbBarH, '8 904123 550912')}
      `;
    } else {
      const innerW = b.vw - cbPad * 2;
      const cbLine1 = `SERIES: ${seed.subtitle}`;
      const cbLine2 = `FINISH: ${seed.badge}`;
      const cbLine3 = 'STORAGE: COOL & DRY PLACE';
      const cbLine4 = '• Precision offset litho colour';
      const cbLongest = [cbLine1, cbLine2, cbLine3].reduce((a, c) =>
        c.length > a.length ? c : a,
      );
      const cbTitleFs = fitFontSize('SPECIFICATION & USAGE', b.unit * 0.066, innerW * 0.96, safeBrandW);
      const cbLineFs = fitFontSize(cbLongest, b.unit * 0.044, innerW * 0.96, safeMonoW);
      const cbQaFs = fitFontSize('QUALITY ASSURANCE', b.unit * 0.054, innerW * 0.96, safeBrandW);
      const cbSubLineFs = fitFontSize(cbLine4, b.unit * 0.042, innerW * 0.96, safeMonoW);
      const y0 = cbHeadH + Math.round(cbBodyH * 0.24);
      const step = Math.round(cbBodyH * 0.075);
      const barH = Math.round(b.vh * 0.15);
      const barY = b.vh - cbFootH - cbPad - barH;
      const cbMotifScale = Math.min((innerW * 0.26) / 160, (cbBodyH * 0.15) / 145);
      cbBody = `
        ${renderMotifArt(seed.motif, accent, ink, b.vw / 2, cbHeadH + cbBodyH * 0.105, cbMotifScale)}
        <text x="${b.vw / 2}" y="${y0}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${cbTitleFs}" font-weight="900" fill="${ink}">SPECIFICATION &amp; USAGE</text>
        <text x="${b.vw / 2}" y="${y0 + step * 1.1}" text-anchor="middle" font-family="monospace" font-size="${cbLineFs}" font-weight="bold" fill="${muted}">${esc(cbLine1)}</text>
        <text x="${b.vw / 2}" y="${y0 + step * 2.0}" text-anchor="middle" font-family="monospace" font-size="${cbLineFs}" font-weight="bold" fill="${muted}">${esc(cbLine2)}</text>
        <text x="${b.vw / 2}" y="${y0 + step * 2.9}" text-anchor="middle" font-family="monospace" font-size="${cbLineFs}" font-weight="bold" fill="${muted}">${esc(cbLine3)}</text>
        <line x1="${cbPad}" y1="${y0 + step * 3.65}" x2="${b.vw - cbPad}" y2="${y0 + step * 3.65}" stroke="${divider}" stroke-width="2"/>
        <text x="${b.vw / 2}" y="${y0 + step * 4.55}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${cbQaFs}" font-weight="800" fill="${ink}">QUALITY ASSURANCE</text>
        <text x="${b.vw / 2}" y="${y0 + step * 5.4}" text-anchor="middle" font-family="monospace" font-size="${cbSubLineFs}" fill="${muted}">${esc(cbLine4)}</text>
        ${renderSvgBarcode(cbPad, barY, innerW, barH, '8 904123 550912')}
      `;
    }
    const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.vw} ${b.vh}">
  <rect width="${b.vw}" height="${b.vh}" fill="${bg}"/>
  <rect x="0" y="0" width="${b.vw}" height="${cbHeadH}" fill="${accent}"/>
  <text x="${b.vw / 2}" y="${Math.round(cbHeadH * 0.65)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${cbHeadFs}" font-weight="900" fill="#FFFFFF">${brand}</text>
  ${cbBody}
  <rect x="0" y="${b.vh - cbFootH}" width="${b.vw}" height="${cbFootH}" fill="${ink}"/>
  <text x="${b.vw / 2}" y="${(b.vh - cbFootH * 0.32).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${cbFootFs}" font-weight="bold" fill="${bg}">${cbFootText}</text>
</svg>`);

    // 3. LEFT
    const clBandH = Math.round(l.vh * (l.isWide ? 0.13 : 0.085));
    const clBotH = Math.round(l.vh * (l.isWide ? 0.16 : 0.11));
    const clBodyH = Math.max(36, l.vh - clBandH - clBotH);
    const clPad = Math.round(l.vw * 0.06);
    const clCareText = '↑ THIS WAY UP · KEEP DRY';
    const clBadgeFs = fitFontSize(seed.badge, clBotH * 0.44, l.vw * 0.86, safeMonoW);
    const clLandscape = l.vw / l.vh > 1.45;
    let clInner = '';
    if (clLandscape) {
      const clTextW = l.vw - clPad * 2;
      const clMotifScale = Math.min((l.vw * 0.22) / 160, (clBodyH * 0.32) / 145) * 0.88;
      clInner = `
        ${renderMotifArt(seed.motif, accent, ink, l.vw / 2, clBandH + clBodyH * 0.21, clMotifScale)}
        <text x="${l.vw / 2}" y="${(clBandH + clBodyH * 0.50).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, Math.min(l.unit * 0.11, clBodyH * 0.24), clTextW, safeBrandW)}" font-weight="900" fill="${ink}">${brand}</text>
        <text x="${l.vw / 2}" y="${(clBandH + clBodyH * 0.70).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.subtitle, Math.min(l.unit * 0.052, clBodyH * 0.135), clTextW, safeMonoW)}" font-weight="bold" fill="${accent}">${sub}</text>
        <text x="${l.vw / 2}" y="${(clBandH + clBodyH * 0.88).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(clCareText, Math.min(l.unit * 0.048, clBodyH * 0.125), clTextW, safeMonoW)}" font-weight="bold" fill="${muted}">${esc(clCareText)}</text>
      `;
    } else {
      const clTextW = l.vw - clPad * 2;
      const clMotifScale = Math.min((l.vw * 0.44) / 160, (clBodyH * 0.36) / 145) * 0.78;
      const clBrandFit = renderFittedSvgText({
        text: seed.brand,
        x: l.vw / 2,
        y: clBandH + clBodyH * 0.52,
        maxWidth: clTextW,
        maxFontSize: Math.min(l.unit * 0.095, clBodyH * 0.20),
        minFontSize: 8,
        anchor: 'middle',
        fontFamily: 'Arial, sans-serif',
        fontWeight: 900,
        fill: ink,
        widthRatio: safeBrandW,
        maxLines: 2,
      });
      clInner = `
        ${renderMotifArt(seed.motif, accent, ink, l.vw / 2, clBandH + clBodyH * 0.24, clMotifScale)}
        ${clBrandFit.svg}
        <text x="${l.vw / 2}" y="${(clBandH + clBodyH * 0.69).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.subtitle, Math.min(l.unit * 0.044, clBodyH * 0.11), clTextW, safeMonoW)}" font-weight="bold" fill="${accent}">${sub}</text>
        <line x1="${clPad}" y1="${(clBandH + clBodyH * 0.77).toFixed(1)}" x2="${l.vw - clPad}" y2="${(clBandH + clBodyH * 0.77).toFixed(1)}" stroke="${divider}" stroke-width="2"/>
        <text x="${l.vw / 2}" y="${(clBandH + clBodyH * 0.89).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(clCareText, Math.min(l.unit * 0.044, clBodyH * 0.11), clTextW, safeMonoW)}" font-weight="bold" fill="${muted}">${esc(clCareText)}</text>
      `;
    }
    const left = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l.vw} ${l.vh}">
  <rect width="${l.vw}" height="${l.vh}" fill="${bg}"/>
  <rect x="0" y="0" width="${l.vw}" height="${clBandH}" fill="${accent}"/>
  <rect x="0" y="${l.vh - clBotH}" width="${l.vw}" height="${clBotH}" fill="${accent}"/>
  ${clInner}
  <text x="${l.vw / 2}" y="${(l.vh - clBotH * 0.35).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${clBadgeFs}" font-weight="bold" fill="#FFFFFF">${badge}</text>
</svg>`);

    // 4. RIGHT
    const crBandH = Math.round(r.vh * (r.isWide ? 0.14 : 0.085));
    const crBotH = Math.round(r.vh * (r.isWide ? 0.09 : 0.06));
    const crBodyH = Math.max(36, r.vh - crBandH - crBotH);
    const crPad = Math.round(r.vw * 0.055);
    const crHeadFs = fitFontSize('PRODUCT SPECS', crBandH * 0.45, r.vw * 0.84, safeMonoW);
    const crBoardText = 'HIGH-BURST FLUTED BOARD';
    const crLandscape = r.vw / r.vh > 1.45;
    let crInner = '';
    if (crLandscape) {
      const crBarW = r.vw * 0.31;
      const crBarX = r.vw - crPad - crBarW;
      const crColX = crPad;
      const crColW = Math.max(96, crBarX - crColX - r.vw * 0.04);
      const crColCx = crColX + crColW / 2;
      const crMotifScale = Math.min((crColW * 0.34) / 160, (crBodyH * 0.28) / 145) * 0.88;
      const crPillH = Math.max(18, Math.round(crBodyH * 0.22));
      const crPillY = crBandH + crBodyH * 0.70;
      const crBarH = Math.min(crBodyH * 0.74, r.vh * 0.44);
      crInner = `
        ${renderMotifArt(seed.motif, accent, ink, crColCx, crBandH + crBodyH * 0.17, crMotifScale)}
        <text x="${crColCx.toFixed(1)}" y="${(crBandH + crBodyH * 0.42).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, Math.min(r.unit * 0.098, crBodyH * 0.21), crColW * 0.96, safeBrandW)}" font-weight="900" fill="${ink}">${brand}</text>
        <text x="${crColCx.toFixed(1)}" y="${(crBandH + crBodyH * 0.60).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(crBoardText, Math.min(r.unit * 0.045, crBodyH * 0.13), crColW * 0.96, safeMonoW)}" font-weight="bold" fill="${muted}">${crBoardText}</text>
        <rect x="${crColX.toFixed(1)}" y="${crPillY.toFixed(1)}" width="${crColW.toFixed(1)}" height="${crPillH}" fill="${accent}"/>
        <text x="${crColCx.toFixed(1)}" y="${(crPillY + crPillH * 0.64).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, crPillH * 0.44, crColW * 0.88, safeMonoW)}" font-weight="bold" fill="#FFFFFF">${badge}</text>
        ${renderSvgBarcode(crBarX, crBandH + (crBodyH - crBarH) / 2, crBarW, crBarH, 'BATCH 09-2026')}
      `;
    } else {
      const crTextW = r.vw - crPad * 2;
      const crMotifScale = Math.min((r.vw * 0.34) / 160, (crBodyH * 0.24) / 145) * 0.82;
      const crPillH = Math.round(crBodyH * 0.12);
      const crPillY = crBandH + crBodyH * 0.48;
      const crBarW = r.vw - crPad * 2;
      const crBarH = Math.round(crBodyH * 0.25);
      const crBarY = Math.max(crPillY + crPillH + 8, r.vh - crBotH - Math.round(r.unit * 0.05) - crBarH);
      crInner = `
        ${renderMotifArt(seed.motif, accent, ink, r.vw / 2, crBandH + crBodyH * 0.16, crMotifScale)}
        <text x="${r.vw / 2}" y="${(crBandH + crBodyH * 0.33).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, Math.min(r.unit * 0.088, crBodyH * 0.13), crTextW, safeBrandW)}" font-weight="900" fill="${ink}">${brand}</text>
        <text x="${r.vw / 2}" y="${(crBandH + crBodyH * 0.425).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(crBoardText, Math.min(r.unit * 0.044, crBodyH * 0.085), crTextW, safeMonoW)}" font-weight="bold" fill="${muted}">${crBoardText}</text>
        <rect x="0" y="${crPillY.toFixed(1)}" width="${r.vw}" height="${crPillH}" fill="${accent}"/>
        <text x="${r.vw / 2}" y="${(crPillY + crPillH * 0.62).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, crPillH * 0.42, crTextW, safeMonoW)}" font-weight="bold" fill="#FFFFFF">${badge}</text>
        ${renderSvgBarcode(crPad, crBarY, crBarW, Math.max(24, Math.min(crBarH, r.vh - crBotH - crBarY - 6)), 'BATCH 09-2026')}
      `;
    }
    const right = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r.vw} ${r.vh}">
  <rect width="${r.vw}" height="${r.vh}" fill="${bg}"/>
  <rect x="0" y="0" width="${r.vw}" height="${crBandH}" fill="${ink}"/>
  <text x="${r.vw / 2}" y="${(crBandH * 0.64).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${crHeadFs}" font-weight="bold" fill="${bg}">PRODUCT SPECS</text>
  ${crInner}
  <rect x="0" y="${r.vh - crBotH}" width="${r.vw}" height="${crBotH}" fill="${accent}"/>
</svg>`);

    // 5. TOP (clear flap zones on either side of center packing tape seam)
    const ctTopH = Math.round(t.vh * (t.isWide ? 0.10 : 0.08));
    const ctSealH = Math.round(t.vh * (t.isWide ? 0.18 : 0.13));
    const ctTapeY = t.vh * 0.42;
    const ctTapeH = t.vh * 0.16;
    const ctUpperH = Math.max(30, ctTapeY - ctTopH);
    const ctLowerTop = ctTapeY + ctTapeH;
    const ctLowerH = Math.max(26, t.vh - ctSealH - ctLowerTop);
    const ctPad = Math.round(t.vw * 0.06);
    const ctMotifScale = Math.min((t.vw * 0.24) / 160, (ctUpperH * 0.40) / 145) * 0.85;
    const ctBrandFs = fitFontSize(seed.brand, Math.min(t.unit * 0.095, ctUpperH * 0.34), t.vw - ctPad * 2, safeBrandW);
    const ctSubFs = fitFontSize(seed.subtitle, Math.min(t.unit * 0.052, ctLowerH * 0.40), t.vw - ctPad * 2, safeMonoW);
    const ctSealFs = fitFontSize('TOP SEAL · OPEN HERE', ctSealH * 0.44, t.vw * 0.86, safeMonoW);
    const top = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t.vw} ${t.vh}">
  <rect width="${t.vw}" height="${t.vh}" fill="${bg}"/>
  <rect x="0" y="0" width="${t.vw}" height="${ctTopH}" fill="${accent}"/>
  <rect x="0" y="${ctTapeY.toFixed(1)}" width="${t.vw}" height="${ctTapeH.toFixed(1)}" fill="${accent}" fill-opacity="0.22"/>
  <line x1="0" y1="${(t.vh * 0.50).toFixed(1)}" x2="${t.vw}" y2="${(t.vh * 0.50).toFixed(1)}" stroke="${ink}" stroke-width="3" stroke-dasharray="10 6"/>
  ${renderMotifArt(seed.motif, accent, ink, t.vw / 2, ctTopH + ctUpperH * 0.34, ctMotifScale)}
  <text x="${t.vw / 2}" y="${(ctTopH + ctUpperH * 0.80).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${ctBrandFs}" font-weight="900" fill="${ink}">${brand}</text>
  <text x="${t.vw / 2}" y="${(ctLowerTop + ctLowerH * 0.58).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${ctSubFs}" font-weight="bold" fill="${accent}">${sub}</text>
  <rect x="0" y="${t.vh - ctSealH}" width="${t.vw}" height="${ctSealH}" fill="${ink}"/>
  <text x="${t.vw / 2}" y="${(t.vh - ctSealH * 0.34).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${ctSealFs}" font-weight="bold" fill="${bg}">TOP SEAL · OPEN HERE</text>
</svg>`);

    // 6. BOTTOM
    const cbotHeadH = Math.round(bot.vh * (bot.isWide ? 0.19 : 0.13));
    const cbotFootH = Math.round(bot.vh * (bot.isWide ? 0.12 : 0.075));
    const cbotPad = Math.round(bot.vw * 0.055);
    const cbotMidH = Math.max(40, bot.vh - cbotHeadH - cbotFootH);
    const cbotLineMaxW = bot.vw - cbotPad * 2;
    const cbotLine1 = 'LOT / BATCH : EP-2026-12';
    const cbotLine2 = 'MFG DATE    : 12 / 2026';
    const cbotLine3 = 'PACKED BY   : EXCEL PRINT';
    const cbotLineFs = fitFontSize(cbotLine3, Math.min(bot.unit * 0.050, cbotMidH * 0.125), cbotLineMaxW, safeMonoW);
    const cbotMotifScale = Math.min((bot.vw * 0.24) / 160, (cbotMidH * 0.26) / 145) * 0.85;
    const cbotHeadFs = fitFontSize('BASE LOT & RECYCLE INFO', cbotHeadH * 0.44, bot.vw * 0.86, safeMonoW);
    const cbotFootFs = fitFontSize('PAP 21 · 100% RECYCLABLE', cbotFootH * 0.50, bot.vw * 0.86, safeMonoW);
    const cbotBrandFs = fitFontSize(seed.brand, Math.min(bot.unit * 0.078, cbotMidH * 0.16), cbotLineMaxW, safeBrandW);
    const bottom = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${bot.vw} ${bot.vh}">
  <rect width="${bot.vw}" height="${bot.vh}" fill="${bg}"/>
  <rect x="0" y="0" width="${bot.vw}" height="${cbotHeadH}" fill="${accent}"/>
  <text x="${bot.vw / 2}" y="${(cbotHeadH * 0.64).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${cbotHeadFs}" font-weight="bold" fill="#FFFFFF">BASE LOT &amp; RECYCLE INFO</text>
  ${renderMotifArt(seed.motif, accent, ink, bot.vw / 2, cbotHeadH + cbotMidH * 0.16, cbotMotifScale)}
  <text x="${bot.vw / 2}" y="${(cbotHeadH + cbotMidH * 0.40).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${cbotLineFs}" font-weight="bold" fill="${ink}">${cbotLine1}</text>
  <text x="${bot.vw / 2}" y="${(cbotHeadH + cbotMidH * 0.54).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${cbotLineFs}" fill="${muted}">${cbotLine2}</text>
  <text x="${bot.vw / 2}" y="${(cbotHeadH + cbotMidH * 0.68).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${cbotLineFs}" fill="${muted}">${cbotLine3}</text>
  <text x="${bot.vw / 2}" y="${(cbotHeadH + cbotMidH * 0.89).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${cbotBrandFs}" font-weight="900" fill="${ink}">${brand}</text>
  <rect x="0" y="${bot.vh - cbotFootH}" width="${bot.vw}" height="${cbotFootH}" fill="${ink}"/>
  <text x="${bot.vw / 2}" y="${(bot.vh - cbotFootH * 0.30).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${cbotFootFs}" font-weight="bold" fill="${bg}">PAP 21 · 100% RECYCLABLE</text>
</svg>`);

    return { front, back, left, right, top, bottom };
  }

  // 1. FRONT — 100% edge-to-edge bleed with flush top & bottom bands, centered lockup on all orientations & rigid lid clearance
  const fTopH = Math.round(f.vh * (isRigid ? 0.11 : f.isWide ? 0.14 : 0.085));
  const fBotH = Math.round(f.vh * (f.isWide ? 0.16 : 0.11));
  const fLidBottomY = Math.round(f.vh * 0.32);
  const fSafeTop = isRigid ? fLidBottomY : fTopH;
  const fBodyH = Math.max(40, f.vh - fSafeTop - fBotH);
  const fPadX = Math.round(f.vw * 0.06);
  const fTextMaxW = f.vw - fPadX * 2;
  const fLandscape = artworkOrientation
    ? artworkOrientation === 'horizontal'
    : f.vw / f.vh > 1.75 || (isRigid && f.isWide);
  const fBadgeFs = fitFontSize(seed.badge, fBotH * 0.44, f.vw * 0.88, safeMonoW);

  let frontInnerSvg = '';
  if (fLandscape) {
    const fMotifScale = Math.min((f.vw * 0.28) / 220, (fBodyH * 0.36) / 170) * 0.94;
    const fMotifCy = fSafeTop + fBodyH * 0.24;
    const fBrandFs = fitFontSize(seed.brand, Math.min(f.unit * 0.13, fBodyH * 0.28), fTextMaxW, safeBrandW, 1.4);
    const fSubFs = fitFontSize(seed.subtitle, Math.min(f.unit * 0.064, fBodyH * 0.15), fTextMaxW, safeBrandW, 1.1);
    frontInnerSvg = `
      ${renderMotifArt(seed.motif, accent, ink, f.vw / 2, fMotifCy, fMotifScale)}
      <text x="${f.vw / 2}" y="${(fSafeTop + fBodyH * 0.60).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fBrandFs}" font-weight="900" letter-spacing="1.4" fill="${ink}">${brand}</text>
      <text x="${f.vw / 2}" y="${(fSafeTop + fBodyH * 0.82).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fSubFs}" font-weight="700" letter-spacing="1.1" fill="${accent}">${sub}</text>
    `;
  } else {
    const fMotifScale =
      Math.min(f.vw / 520, (f.vh - fTopH - fBotH) / 480) *
      (isRigid ? 0.82 : f.isWide ? 0.86 : 1.04);
    const fMotifCy = fSafeTop + fBodyH * (f.isWide ? 0.28 : 0.29);
    const fBrandFs = fitFontSize(seed.brand, Math.min(f.unit * 0.095, fBodyH * 0.22), fTextMaxW, safeBrandW, 1.5);
    const fSubFs = fitFontSize(seed.subtitle, Math.min(f.unit * 0.045, fBodyH * 0.12), fTextMaxW, safeBrandW, 1.2);
    const fBrandY = fSafeTop + fBodyH * 0.64;
    const fSubY = Math.min(f.vh - fBotH - 12, fBrandY + Math.max(16, fBrandFs * 0.92));
    frontInnerSvg = `
      ${renderMotifArt(seed.motif, accent, ink, f.vw / 2, fMotifCy, fMotifScale)}
      <text x="${f.vw / 2}" y="${fBrandY.toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fBrandFs}" font-weight="900" letter-spacing="1.5" fill="${ink}">${brand}</text>
      <text x="${f.vw / 2}" y="${fSubY.toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fSubFs}" font-weight="700" letter-spacing="1.2" fill="${accent}">${sub}</text>
      <line x1="${(f.vw * 0.14).toFixed(1)}" y1="${Math.min(f.vh - fBotH - 5, fSubY + f.vh * 0.04).toFixed(1)}" x2="${(f.vw * 0.86).toFixed(1)}" y2="${Math.min(f.vh - fBotH - 5, fSubY + f.vh * 0.04).toFixed(1)}" stroke="${divider}" stroke-width="2"/>
    `;
  }

  const front = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.vw} ${f.vh}">
  <rect width="${f.vw}" height="${f.vh}" fill="${bg}"/>
  <rect x="0" y="0" width="${f.vw}" height="${fTopH}" fill="${accent}"/>
  ${isRigid ? `<text x="${f.vw / 2}" y="${(fLidBottomY * 0.66).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.subtitle, Math.min(f.unit * 0.044, (fLidBottomY - fTopH) * 0.38), f.vw * 0.84, safeMonoW, 1.6)}" font-weight="bold" letter-spacing="1.6" fill="${accent}">${sub}</text><line x1="0" y1="${fLidBottomY}" x2="${f.vw}" y2="${fLidBottomY}" stroke="${accent}" stroke-opacity="0.45" stroke-width="2.5"/>` : ''}
  <rect x="0" y="${f.vh - fBotH}" width="${f.vw}" height="${fBotH}" fill="${ink}"/>
  ${frontInnerSvg}
  <text x="${f.vw / 2}" y="${(f.vh - fBotH * 0.36).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fBadgeFs}" font-weight="bold" fill="${bg}">${badge}</text>
</svg>`);

  // 2. BACK — full-bleed header & footer bands + centered specs & barcode (clears rigid lid seam cleanly)
  const bHeadH = Math.round(b.vh * (isRigid ? 0.11 : b.isWide ? 0.16 : 0.11));
  const bFootH = Math.round(b.vh * (b.isWide ? 0.10 : 0.055));
  const bLidY = Math.round(b.vh * 0.32);
  const bSafeTop = isRigid ? bLidY : bHeadH;
  const bBodyH = Math.max(40, b.vh - bSafeTop - bFootH);
  const bPad = Math.round(Math.min(b.vw * 0.055, b.unit * 0.075));
  const bHeadFs = fitFontSize(seed.brand, bHeadH * 0.48, b.vw - bPad * 2, safeBrandW);
  let backBody = '';
  if (b.isWide) {
    const barW = b.vw * 0.32;
    const barX = b.vw - bPad - barW;
    const colW = Math.max(96, barX - bPad - b.vw * 0.04);
    const colCx = bPad + colW / 2;
    const bLine1 = `SERIES: ${seed.subtitle}`;
    const bLine2 = `EDITION: ${seed.badge}`;
    const bLine3 = 'ISO 9001 OFFSET PRINTED';
    const bLongest = [bLine1, bLine2, bLine3].reduce((a, c) =>
      c.length > a.length ? c : a,
    );
    const specTitleFs = fitFontSize('SPECIFICATION & USAGE', Math.min(b.unit * 0.075, bBodyH * 0.18), colW * 0.96, safeBrandW);
    const lineFs = fitFontSize(bLongest, Math.min(b.unit * 0.048, bBodyH * 0.13), colW * 0.96, safeMonoW);
    const barH = Math.min(bBodyH * 0.72, (b.vh - bSafeTop - bFootH) * 0.68);
    const textTop = bSafeTop + bBodyH * 0.24;
    const textStep = bBodyH * 0.20;
    backBody = `
      ${isRigid ? `<text x="${b.vw / 2}" y="${(bLidY * 0.74).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.subtitle, Math.max(8, (bLidY - bHeadH) * 0.38), b.vw - bPad * 2, safeMonoW)}" font-weight="bold" fill="${accent}">${sub}</text>` : ''}
      <text x="${colCx.toFixed(1)}" y="${textTop.toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${specTitleFs}" font-weight="800" fill="${ink}">SPECIFICATION &amp; USAGE</text>
      <text x="${colCx.toFixed(1)}" y="${(textTop + textStep).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${lineFs}" fill="${muted}">${esc(bLine1)}</text>
      <text x="${colCx.toFixed(1)}" y="${(textTop + textStep * 1.9).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${lineFs}" fill="${muted}">${esc(bLine2)}</text>
      <text x="${colCx.toFixed(1)}" y="${(textTop + textStep * 2.8).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${lineFs}" fill="${muted}">${bLine3}</text>
      ${renderSvgBarcode(barX, bSafeTop + (bBodyH - barH) / 2, barW, barH, '8 904123 550912')}`;
  } else {
    const innerW = b.vw - bPad * 2;
    const bLine1 = `SERIES: ${seed.subtitle}`;
    const bLine2 = `FINISH: ${seed.badge}`;
    const bLine3 = 'STORAGE: COOL & DRY PLACE';
    const bLine4 = '• Precision offset litho colour';
    const bLongest = [bLine1, bLine2, bLine3, bLine4].reduce((a, c) =>
      c.length > a.length ? c : a,
    );
    const specTitleFs = fitFontSize('SPECIFICATION & USAGE', b.unit * 0.068, innerW * 0.96, safeBrandW);
    const lineFs = fitFontSize(bLongest, b.unit * 0.044, innerW * 0.96, safeMonoW);
    const qaFs = fitFontSize('QUALITY ASSURANCE', b.unit * 0.055, innerW * 0.96, safeBrandW);
    const y0 = bSafeTop + Math.round(bBodyH * 0.24);
    const step = Math.round(bBodyH * 0.075);
    const barH = Math.round(b.vh * 0.15);
    const barY = b.vh - bFootH - bPad - barH;
    const bMotifScale = Math.min((innerW * 0.26) / 160, (bBodyH * 0.15) / 145);
    backBody = `
      ${isRigid ? `<text x="${b.vw / 2}" y="${(bLidY * 0.74).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.subtitle, Math.max(8, (bLidY - bHeadH) * 0.34), innerW, safeMonoW)}" font-weight="bold" fill="${accent}">${sub}</text>` : ''}
      ${renderMotifArt(seed.motif, accent, ink, b.vw / 2, bSafeTop + bBodyH * 0.105, bMotifScale)}
      <text x="${b.vw / 2}" y="${y0}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${specTitleFs}" font-weight="800" fill="${ink}">SPECIFICATION &amp; USAGE</text>
      <text x="${b.vw / 2}" y="${y0 + step * 1.1}" text-anchor="middle" font-family="monospace" font-size="${lineFs}" fill="${muted}">${esc(bLine1)}</text>
      <text x="${b.vw / 2}" y="${y0 + step * 2.0}" text-anchor="middle" font-family="monospace" font-size="${lineFs}" fill="${muted}">${esc(bLine2)}</text>
      <text x="${b.vw / 2}" y="${y0 + step * 2.9}" text-anchor="middle" font-family="monospace" font-size="${lineFs}" fill="${muted}">${esc(bLine3)}</text>
      <line x1="${bPad}" y1="${y0 + step * 3.65}" x2="${b.vw - bPad}" y2="${y0 + step * 3.65}" stroke="${divider}" stroke-width="2"/>
      <text x="${b.vw / 2}" y="${y0 + step * 4.55}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${qaFs}" font-weight="700" fill="${ink}">QUALITY ASSURANCE</text>
      <text x="${b.vw / 2}" y="${y0 + step * 5.4}" text-anchor="middle" font-family="monospace" font-size="${lineFs}" fill="${muted}">${esc(bLine4)}</text>
      ${renderSvgBarcode(bPad, barY, innerW, barH, '8 904123 550912')}`;
  }

  const back = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.vw} ${b.vh}">
  <rect width="${b.vw}" height="${b.vh}" fill="${bg}"/>
  <rect x="0" y="0" width="${b.vw}" height="${bHeadH}" fill="${accent}"/>
  <text x="${b.vw / 2}" y="${Math.round(bHeadH * 0.65)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${bHeadFs}" font-weight="900" fill="#FFFFFF">${brand}</text>
  ${isRigid ? `<line x1="0" y1="${bLidY}" x2="${b.vw}" y2="${bLidY}" stroke="${accent}" stroke-opacity="0.45" stroke-width="2.5"/>` : ''}
  ${backBody}
  <rect x="0" y="${b.vh - bFootH}" width="${b.vw}" height="${bFootH}" fill="${ink}"/>
  <text x="${b.vw / 2}" y="${(b.vh - bFootH * 0.32).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('RECYCLABLE CARTON · PAP 21', bFootH * 0.48, b.vw * 0.88, safeMonoW)}" font-weight="bold" fill="${bg}">RECYCLABLE CARTON · PAP 21</text>
</svg>`);

  // 3. LEFT — flush matching top/bottom bands + centered upright crest & brand connecting seamlessly across corners
  const sBandH = Math.round(l.vh * (isRigid ? 0.11 : l.isWide ? 0.14 : 0.085));
  const sBotH = Math.round(l.vh * (l.isWide ? 0.16 : 0.11));
  const sLidY = Math.round(l.vh * 0.32);
  const lSafeTop = isRigid ? sLidY : sBandH;
  const lBodyH = Math.max(36, l.vh - lSafeTop - sBotH);
  const lPad = Math.round(l.vw * 0.06);
  const lTextW = l.vw - lPad * 2;
  const lLandscape = l.vw / l.vh > 1.5;
  const sBadgeFs = fitFontSize(seed.badge, sBotH * 0.44, l.vw * 0.86, safeMonoW);
  const lCareText = 'HANDLE WITH CARE · KEEP DRY';

  let leftInnerSvg = '';
  if (lLandscape) {
    const lMotifScale = Math.min((l.vw * 0.24) / 160, (lBodyH * 0.32) / 145) * 0.88;
    leftInnerSvg = `
      ${renderMotifArt(seed.motif, accent, ink, l.vw / 2, lSafeTop + lBodyH * 0.21, lMotifScale)}
      <text x="${l.vw / 2}" y="${(lSafeTop + lBodyH * 0.50).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, Math.min(l.unit * 0.115, lBodyH * 0.24), lTextW, safeBrandW)}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="${l.vw / 2}" y="${(lSafeTop + lBodyH * 0.70).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.subtitle, Math.min(l.unit * 0.052, lBodyH * 0.135), lTextW, safeMonoW)}" font-weight="700" fill="${accent}">${sub}</text>
      <text x="${l.vw / 2}" y="${(lSafeTop + lBodyH * 0.88).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(lCareText, Math.min(l.unit * 0.048, lBodyH * 0.125), lTextW, safeMonoW)}" fill="${muted}">${lCareText}</text>
    `;
  } else {
    const lMotifScale = Math.min(l.vw / 360, lBodyH / 420) * 0.72;
    const sBrandFs = fitFontSize(seed.brand, Math.min(l.unit * 0.10, lBodyH * 0.22), lTextW, safeBrandW);
    const sSubFs = fitFontSize(seed.subtitle, Math.min(l.unit * 0.048, lBodyH * 0.12), lTextW, safeMonoW);
    leftInnerSvg = `
      ${renderMotifArt(seed.motif, accent, ink, l.vw / 2, lSafeTop + lBodyH * 0.24, lMotifScale)}
      <text x="${l.vw / 2}" y="${(lSafeTop + lBodyH * 0.52).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${sBrandFs}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="${l.vw / 2}" y="${(lSafeTop + lBodyH * 0.66).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${sSubFs}" font-weight="700" fill="${accent}">${sub}</text>
      <line x1="${lPad}" y1="${(lSafeTop + lBodyH * 0.75).toFixed(1)}" x2="${l.vw - lPad}" y2="${(lSafeTop + lBodyH * 0.75).toFixed(1)}" stroke="${divider}" stroke-width="2"/>
      <text x="${l.vw / 2}" y="${(lSafeTop + lBodyH * 0.89).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(lCareText, Math.min(l.unit * 0.046, lBodyH * 0.12), lTextW, safeMonoW)}" fill="${muted}">${lCareText}</text>
    `;
  }

  const left = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l.vw} ${l.vh}">
  <rect width="${l.vw}" height="${l.vh}" fill="${bg}"/>
  <rect x="0" y="0" width="${l.vw}" height="${sBandH}" fill="${accent}"/>
  ${isRigid ? `<line x1="0" y1="${sLidY}" x2="${l.vw}" y2="${sLidY}" stroke="${accent}" stroke-opacity="0.45" stroke-width="2.5"/>` : ''}
  <rect x="0" y="${l.vh - sBotH}" width="${l.vw}" height="${sBotH}" fill="${accent}"/>
  ${leftInnerSvg}
  <text x="${l.vw / 2}" y="${(l.vh - sBotH * 0.36).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${sBadgeFs}" font-weight="bold" fill="#FFFFFF">${badge}</text>
</svg>`);

  // 4. RIGHT — flush top ink header + centered crest, specs & barcode
  const rHeadFs = fitFontSize('PRODUCT SPECS', sBandH * 0.45, r.vw * 0.84, safeMonoW);
  const rSafeTop = isRigid ? sLidY : sBandH;
  const rBotStripH = Math.round(sBotH * 0.55);
  const rBodyH = Math.max(36, r.vh - rSafeTop - rBotStripH);
  const rPad = Math.round(r.vw * 0.055);
  const rLandscape = r.vw / r.vh > 1.5;

  let rightInnerSvg = '';
  if (rLandscape) {
    const rBarW = r.vw * 0.32;
    const rBarX = r.vw - rPad - rBarW;
    const rColX = rPad;
    const rColW = Math.max(96, rBarX - rColX - r.vw * 0.04);
    const rColCx = rColX + rColW / 2;
    const rMotifScale = Math.min((rColW * 0.34) / 160, (rBodyH * 0.28) / 145) * 0.88;
    const rPillH = Math.max(18, Math.round(rBodyH * 0.22));
    const rPillY = rSafeTop + rBodyH * 0.70;
    const rBarH = Math.min(rBodyH * 0.76, r.vh * 0.42);
    const rBarY = rSafeTop + (rBodyH - rBarH) * 0.5;
    rightInnerSvg = `
      ${renderMotifArt(seed.motif, accent, ink, rColCx, rSafeTop + rBodyH * 0.17, rMotifScale)}
      <text x="${rColCx.toFixed(1)}" y="${(rSafeTop + rBodyH * 0.42).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, Math.min(r.unit * 0.098, rBodyH * 0.21), rColW * 0.96, safeBrandW)}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="${rColCx.toFixed(1)}" y="${(rSafeTop + rBodyH * 0.60).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('OFFSET LITHO PRINTED', Math.min(r.unit * 0.046, rBodyH * 0.13), rColW * 0.96, safeMonoW)}" fill="${muted}">OFFSET LITHO PRINTED</text>
      <rect x="${rColX.toFixed(1)}" y="${rPillY.toFixed(1)}" width="${rColW.toFixed(1)}" height="${rPillH}" fill="${accent}"/>
      <text x="${rColCx.toFixed(1)}" y="${(rPillY + rPillH * 0.64).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, rPillH * 0.44, rColW * 0.88, safeMonoW)}" font-weight="bold" fill="#FFFFFF">${badge}</text>
      ${renderSvgBarcode(rBarX, rBarY, rBarW, rBarH, 'BATCH 09-2026')}
    `;
  } else {
    const rTextW = r.vw - rPad * 2;
    const rMotifScale = Math.min(r.vw / 420, rBodyH / 480) * 0.58;
    const rPillH = Math.round(rBodyH * 0.125);
    const rPillY = rSafeTop + rBodyH * 0.47;
    const rBarW = r.vw - rPad * 2;
    const rBarH = Math.round(rBodyH * 0.26);
    const rBarY = Math.max(rPillY + rPillH + 8, r.vh - rBotStripH - Math.round(r.unit * 0.05) - rBarH);
    rightInnerSvg = `
      ${renderMotifArt(seed.motif, accent, ink, r.vw / 2, rSafeTop + rBodyH * 0.16, rMotifScale)}
      <text x="${r.vw / 2}" y="${(rSafeTop + rBodyH * 0.33).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, Math.min(r.unit * 0.09, rBodyH * 0.14), rTextW, safeBrandW)}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="${r.vw / 2}" y="${(rSafeTop + rBodyH * 0.42).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('OFFSET LITHO PRINTED', Math.min(r.unit * 0.046, rBodyH * 0.09), rTextW, safeMonoW)}" fill="${muted}">OFFSET LITHO PRINTED</text>
      <rect x="0" y="${rPillY.toFixed(1)}" width="${r.vw}" height="${rPillH}" fill="${accent}"/>
      <text x="${r.vw / 2}" y="${(rPillY + rPillH * 0.62).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.badge, rPillH * 0.42, rTextW, safeMonoW)}" font-weight="bold" fill="#FFFFFF">${badge}</text>
      ${renderSvgBarcode(rPad, rBarY, rBarW, Math.max(24, Math.min(rBarH, r.vh - rBotStripH - rBarY - 6)), 'BATCH 09-2026')}
    `;
  }

  const right = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r.vw} ${r.vh}">
  <rect width="${r.vw}" height="${r.vh}" fill="${bg}"/>
  <rect x="0" y="0" width="${r.vw}" height="${sBandH}" fill="${ink}"/>
  <text x="${r.vw / 2}" y="${(sBandH * 0.64).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${rHeadFs}" font-weight="bold" fill="${bg}">PRODUCT SPECS</text>
  ${isRigid ? `<line x1="0" y1="${sLidY}" x2="${r.vw}" y2="${sLidY}" stroke="${accent}" stroke-opacity="0.45" stroke-width="2.5"/>` : ''}
  ${rightInnerSvg}
  <rect x="0" y="${r.vh - rBotStripH}" width="${r.vw}" height="${rBotStripH}" fill="${accent}"/>
</svg>`);

  // 5. TOP — 100% full-bleed with centered crest & brand
  const tSealH = Math.round(t.vh * (t.isWide ? 0.22 : 0.13));
  const tTopH = Math.round(t.vh * 0.08);
  const tMidH = Math.max(40, t.vh - tSealH - tTopH);
  const tPad = Math.round(t.vw * 0.06);
  const tTextMaxW = t.vw - tPad * 2;
  const tBrandFs = fitFontSize(seed.brand, Math.min(t.unit * 0.095, tMidH * 0.24), tTextMaxW, safeBrandW);
  let topInnerSvg = '';
  if (t.isWide) {
    const tMotifScale = Math.min((t.vw * 0.26) / 160, (tMidH * 0.36) / 145) * 0.88;
    topInnerSvg = `
      ${renderMotifArt(seed.motif, accent, ink, t.vw / 2, tTopH + tMidH * 0.26, tMotifScale)}
      <text x="${t.vw / 2}" y="${(tTopH + tMidH * 0.60).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${tBrandFs}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="${t.vw / 2}" y="${(tTopH + tMidH * 0.83).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.subtitle, Math.min(t.unit * 0.055, tMidH * 0.16), tTextMaxW, safeMonoW)}" font-weight="bold" fill="${accent}">${sub}</text>
    `;
  } else {
    const tCircleR = Math.round(Math.min(t.vw, tMidH) * 0.34);
    const tCircleCy = tTopH + tMidH * 0.44;
    const tMotifScale = Math.min((tCircleR * 1.15) / 160, (tMidH * 0.36) / 145);
    topInnerSvg = `
      <circle cx="${t.vw / 2}" cy="${tCircleCy.toFixed(1)}" r="${tCircleR}" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="3"/>
      ${renderMotifArt(seed.motif, accent, ink, t.vw / 2, tCircleCy - tCircleR * 0.22, tMotifScale)}
      <text x="${t.vw / 2}" y="${(tCircleCy + tCircleR * 0.44).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, tBrandFs, tCircleR * 1.72, safeBrandW)}" font-weight="900" fill="${ink}">${brand}</text>
      <text x="${t.vw / 2}" y="${(t.vh - tSealH - t.unit * 0.05).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize(seed.subtitle, t.unit * 0.052, t.vw * 0.86, safeMonoW)}" font-weight="bold" fill="${accent}">${sub}</text>
    `;
  }

  const top = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t.vw} ${t.vh}">
  <rect width="${t.vw}" height="${t.vh}" fill="${bg}"/>
  <rect x="0" y="0" width="${t.vw}" height="${tTopH}" fill="${accent}"/>
  ${topInnerSvg}
  <rect x="0" y="${t.vh - tSealH}" width="${t.vw}" height="${tSealH}" fill="${ink}"/>
  <text x="${t.vw / 2}" y="${(t.vh - tSealH * 0.34).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('TOP SEAL · OPEN HERE', tSealH * 0.44, t.vw * 0.86, safeMonoW)}" font-weight="bold" fill="${bg}">TOP SEAL · OPEN HERE</text>
</svg>`);

  // 6. BOTTOM — 100% full-bleed with centered emblem & spec rows
  const bHeadBarH = Math.round(bot.vh * (bot.isWide ? 0.22 : 0.13));
  const bBotBarH = Math.round(bot.vh * (bot.isWide ? 0.12 : 0.07));
  const botPad = Math.round(bot.vw * 0.055);
  const bMidH = bot.vh - bHeadBarH - bBotBarH;
  const bLineMaxW = bot.vw - botPad * 2;
  const bLineFs = fitFontSize('LOT / BATCH : EP-2026-12', Math.min(bot.unit * 0.052, bMidH * 0.125), bLineMaxW, safeMonoW);
  const bMotifScale = Math.min((bot.vw * 0.24) / 160, (bMidH * 0.26) / 145) * 0.88;

  const bottom = encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${bot.vw} ${bot.vh}">
  <rect width="${bot.vw}" height="${bot.vh}" fill="${bg}"/>
  <rect x="0" y="0" width="${bot.vw}" height="${bHeadBarH}" fill="${accent}"/>
  <text x="${bot.vw / 2}" y="${(bHeadBarH * 0.64).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('BASE LOT & RECYCLE INFO', bHeadBarH * 0.44, bot.vw * 0.88, safeMonoW)}" font-weight="bold" fill="#FFFFFF">BASE LOT &amp; RECYCLE INFO</text>
  ${renderMotifArt(seed.motif, accent, ink, bot.vw / 2, bHeadBarH + bMidH * 0.16, bMotifScale)}
  <text x="${bot.vw / 2}" y="${(bHeadBarH + bMidH * 0.40).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${bLineFs}" font-weight="bold" fill="${ink}">LOT / BATCH : EP-2026-12</text>
  <text x="${bot.vw / 2}" y="${(bHeadBarH + bMidH * 0.54).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${bLineFs}" fill="${muted}">MFG DATE    : 12 / 2026</text>
  <text x="${bot.vw / 2}" y="${(bHeadBarH + bMidH * 0.68).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${bLineFs}" fill="${muted}">PACKED BY   : EXCEL PRINT</text>
  <text x="${bot.vw / 2}" y="${(bHeadBarH + bMidH * 0.89).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fitFontSize(seed.brand, Math.min(bot.unit * 0.08, bMidH * 0.16), bLineMaxW, safeBrandW)}" font-weight="900" fill="${ink}">${brand}</text>
  <rect x="0" y="${bot.vh - bBotBarH}" width="${bot.vw}" height="${bBotBarH}" fill="${ink}"/>
  <text x="${bot.vw / 2}" y="${(bot.vh - bBotBarH * 0.30).toFixed(1)}" text-anchor="middle" font-family="monospace" font-size="${fitFontSize('PAP 21 · 100% RECYCLABLE', bBotBarH * 0.52, bot.vw * 0.88, safeMonoW)}" font-weight="bold" fill="${bg}">PAP 21 · 100% RECYCLABLE</text>
</svg>`);

  return { front, back, left, right, top, bottom };
}

const SAMPLE_SEEDS_BY_PRODUCT: Record<string, SampleSeed[]> = {
  monocarton: [
    {
      id: 'mono-pharma',
      title: 'CareVita Pharma Rx',
      brand: 'CAREVITA PRO',
      subtitle: 'D3 + ZINC ORAL SUSPENSION',
      badge: 'UP TO 400 GSM FBB/SBS',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'pharma',
      recommendedSizeId: 'pharma-vial',
    },
    {
      id: 'mono-botanical',
      title: 'Verdant Cream',
      brand: 'VERDANT',
      subtitle: 'BOTANICAL SKIN ESSENCE',
      badge: '400 GSM FBB/SBS · MATTE',
      boxColor: '#F3EFE6',
      accentColor: '#395B4A',
      inkColor: '#1D2B24',
      finish: 'matte',
      motif: 'botanical',
      recommendedSizeId: 'jar-carton',
    },
    {
      id: 'mono-serum',
      title: 'GlowC 20% Serum',
      brand: 'LUMINA LABS',
      subtitle: 'VITAMIN C FACE DROPS',
      badge: 'METPET UV PRINT',
      boxColor: '#FAF6EE',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'metpet',
      motif: 'bold',
      recommendedSizeId: 'cosmetic-serum',
    },
    {
      id: 'mono-soap',
      title: 'PureOat Soap Bar',
      brand: 'PUREOAT NATURALS',
      subtitle: 'COLD PROCESS BOTANICAL SOAP',
      badge: '400 GSM FBB/SBS · GLOSS',
      boxColor: '#E6D6C1',
      accentColor: '#8B5A2B',
      inkColor: '#1E1A15',
      finish: 'gloss',
      motif: 'kraft',
      recommendedSizeId: 'soap-cream',
    },
  ],
  'rigid-box': [
    {
      id: 'rigid-aurum',
      title: 'Aurum No.09 Oud',
      brand: 'AURUM NO. 09',
      subtitle: 'EXTRAIT DE PARFUM 100 ML',
      badge: '1400 GSM KAPPA · FOIL',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'luxury',
      recommendedSizeId: 'perfume-box',
    },
    {
      id: 'rigid-watch',
      title: 'Kronos Horizon',
      brand: 'KRONOS GENEVE',
      subtitle: 'AUTOMATIC CHRONOGRAPH',
      badge: 'RIGID JEWELLERY BOX',
      boxColor: '#1E2D59',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'metpet',
      motif: 'luxury',
      recommendedSizeId: 'jewellery-watch',
    },
    {
      id: 'rigid-hamper',
      title: 'Solstice Hamper',
      brand: 'SOLSTICE GIFTING',
      subtitle: 'CURATED FESTIVE COLLECTION',
      badge: 'MATTE WRAP · INSERT',
      boxColor: '#FAF6EE',
      accentColor: '#C9145F',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'bold',
      recommendedSizeId: 'gift-hamper',
    },
    {
      id: 'rigid-apparel',
      title: 'Atelier Couture',
      brand: 'ATELIER NOIR',
      subtitle: 'SIGNATURE APPAREL COFFRET',
      badge: 'MAGNETIC KAPPA BOX',
      boxColor: '#395B4A',
      accentColor: '#E6D6C1',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'minimal',
      recommendedSizeId: 'apparel-magnetic',
    },
  ],
  'corrugated-boxes': [
    {
      id: 'corr-terrapack',
      title: 'TerraPack Mailer',
      brand: 'TERRAPACK CO.',
      subtitle: 'ECO D2C MAILER SHIPPER',
      badge: '5-7 PLY E-FLUTE KRAFT',
      boxColor: '#C79B6B',
      accentColor: '#111318',
      inkColor: '#111318',
      finish: 'kraft',
      motif: 'kraft',
      recommendedSizeId: 'ecom-mailer-sm',
    },
    {
      id: 'corr-vedafresh',
      title: 'VedaFresh Kit',
      brand: 'VEDAFRESH ORGANICS',
      subtitle: 'WELLNESS SUBSCRIPTION KIT',
      badge: '5-7 PLY E-FLUTE · VIRGIN',
      boxColor: '#FAF6EE',
      accentColor: '#395B4A',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'botanical',
      recommendedSizeId: 'd2c-kit-md',
    },
    {
      id: 'corr-voltguard',
      title: 'VoltGuard Tech',
      brand: 'VOLTGUARD AUDIO',
      subtitle: 'PROTECTIVE TRANSIT CARTON',
      badge: '5-7 PLY E-FLUTE TRANSIT',
      boxColor: '#181B22',
      accentColor: '#00A8E8',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'minimal',
      recommendedSizeId: 'rsc-dispatch',
    },
    {
      id: 'corr-export',
      title: 'Apex Freight Master',
      brand: 'APEX LOGISTICS',
      subtitle: '7-PLY EXPORT MASTER PACK',
      badge: '5-7 PLY E-FLUTE MASTER',
      boxColor: '#C79B6B',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'kraft',
      motif: 'kraft',
      recommendedSizeId: 'export-master',
    },
  ],
  'carry-bag': [
    {
      id: 'bag-maison',
      title: 'Maison Rose Tote',
      brand: 'MAISON ROSE',
      subtitle: 'BOUTIQUE RETAIL CARRIER',
      badge: '250 GSM · ROPE CORD',
      boxColor: '#FAF6EE',
      accentColor: '#C9145F',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'luxury',
      recommendedSizeId: 'boutique-small',
    },
    {
      id: 'bag-apothecary',
      title: 'HerbCraft Carry Bag',
      brand: 'HERBCRAFT CLINIC',
      subtitle: 'BOTANICAL WELLNESS BAG',
      badge: '270 GSM SBS · MATTE',
      boxColor: '#395B4A',
      accentColor: '#E6D6C1',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'botanical',
      recommendedSizeId: 'retail-medium',
    },
    {
      id: 'bag-noir',
      title: 'Savile Suit Carrier',
      brand: 'SAVILE ROW STUDIO',
      subtitle: 'LUXURY VERTICAL APPAREL',
      badge: '300 GSM · SATIN RIBBON',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'luxury',
      recommendedSizeId: 'apparel-tall',
    },
    {
      id: 'bag-roaster',
      title: 'Kraft Café Hamper',
      brand: 'ORIGIN ROASTERY',
      subtitle: 'ARTISAN COFFEE & BAKERY',
      badge: 'WIDE GUSSET KRAFT',
      boxColor: '#C79B6B',
      accentColor: '#111318',
      inkColor: '#111318',
      finish: 'kraft',
      motif: 'kraft',
      recommendedSizeId: 'wide-hamper',
    },
  ],
  tapes: [
    {
      id: 'tape-fragile',
      title: 'Fragile Seal Tape',
      brand: 'HANDLE WITH CARE',
      subtitle: 'TAMPER ALERT BOPP ROLL',
      badge: '45 MICRON BOPP',
      boxColor: '#FFFFFF',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'bold',
      recommendedSizeId: 'bopp-60',
    },
    {
      id: 'tape-brandpop',
      title: 'Cyan Studio Tape',
      brand: 'EXCEL PACKS',
      subtitle: 'HIGH-TACK BRANDING ROLL',
      badge: '42 MICRON PRINTED',
      boxColor: '#1E2D59',
      accentColor: '#00A8E8',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'minimal',
      recommendedSizeId: 'bopp-48',
    },
    {
      id: 'tape-kraft',
      title: 'Eco Kraft Gummed',
      brand: '100% RECYCLABLE',
      subtitle: 'PLASTIC-FREE CARTON SEAL',
      badge: '130 GSM GUMMED KRAFT',
      boxColor: '#C79B6B',
      accentColor: '#395B4A',
      inkColor: '#111318',
      finish: 'kraft',
      motif: 'kraft',
      recommendedSizeId: 'kraft-48',
    },
    {
      id: 'tape-export',
      title: 'Prime Dispatch 72mm',
      brand: 'PRIORITY EXPORT',
      subtitle: 'SECURITY SEALING ROLL',
      badge: '50 MICRON WIDE BOPP',
      boxColor: '#181B22',
      accentColor: '#F7D117',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'bold',
      recommendedSizeId: 'bopp-72',
    },
  ],
  cannister: [
    {
      id: 'can-darjeeling',
      title: 'Darjeeling Flush',
      brand: 'HIMALAYA ESTATE',
      subtitle: 'FIRST FLUSH LOOSE LEAF TEA',
      badge: 'SPIRAL TUBE · TIN LID',
      boxColor: '#395B4A',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'botanical',
      recommendedSizeId: 'tea-small',
    },
    {
      id: 'can-saffron',
      title: 'Kashmir Saffron Tin',
      brand: 'ROYAL SPICE CO.',
      subtitle: 'PURE MONGRA THREADS',
      badge: 'FOIL STAMPED CYLINDER',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'metpet',
      motif: 'luxury',
      recommendedSizeId: 'cosmetic-tube',
    },
    {
      id: 'can-candle',
      title: 'Cedar & Bergamot',
      brand: 'ATELIER AROMA',
      subtitle: 'HAND-POURED SOY CANDLE',
      badge: 'RIGID GIFT TUBE',
      boxColor: '#FAF6EE',
      accentColor: '#C9145F',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'minimal',
      recommendedSizeId: 'gift-jar',
    },
    {
      id: 'can-coffee',
      title: 'Monsoon Malabar',
      brand: 'ESTATE ROASTERS',
      subtitle: 'SINGLE ORIGIN WHOLE BEAN',
      badge: 'KRAFT TUBE + METAL CAP',
      boxColor: '#C79B6B',
      accentColor: '#111318',
      inkColor: '#111318',
      finish: 'kraft',
      motif: 'kraft',
      recommendedSizeId: 'bottle-tall',
    },
  ],
  label: [
    {
      id: 'lbl-argan',
      title: 'Cold-Pressed Argan',
      brand: 'MOROCCAN OIL',
      subtitle: '100% PURE FACIAL SERUM',
      badge: 'CLEAR / METALLIC BOPP',
      boxColor: '#FAF6EE',
      accentColor: '#395B4A',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'botanical',
      recommendedSizeId: 'vial-dropper',
    },
    {
      id: 'lbl-syrup',
      title: 'TussRelief Syrup',
      brand: 'MEDILIFE CARE',
      subtitle: 'HERBAL COUGH FORMULA',
      badge: 'CHROMO + VARNISH',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'pharma',
      recommendedSizeId: 'syrup-wrap',
    },
    {
      id: 'lbl-honey',
      title: 'Wild Forest Honey',
      brand: 'NILGIRI APIARY',
      subtitle: 'RAW UNFILTERED HARVEST',
      badge: 'GOLD METPET STICKER',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'metpet',
      motif: 'luxury',
      recommendedSizeId: 'square-jar',
    },
    {
      id: 'lbl-kombucha',
      title: 'Ginger Kombucha',
      brand: 'FERMENT CULT',
      subtitle: 'SPARKLING PROBIOTIC TONIC',
      badge: 'WATERPROOF WHITE BOPP',
      boxColor: '#1E2D59',
      accentColor: '#D8006C',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'bold',
      recommendedSizeId: 'beverage-500',
    },
  ],
  'shrink-film': [
    {
      id: 'shr-energy',
      title: 'LDPE Clear Rolls',
      brand: 'HIGH CLARITY LDPE',
      subtitle: 'CLEAR WOUND SHRINK ROLLS',
      badge: 'HIGH CLARITY · KRAFT CORE',
      boxColor: '#F4F7FA',
      accentColor: '#CBD5E1',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'minimal',
      recommendedSizeId: 'pof-12in',
    },
    {
      id: 'shr-multipack',
      title: 'Heavy Industrial POF',
      brand: 'HEAVY DUTY WRAP',
      subtitle: 'MULTI-PACK SHRINK ROLLS',
      badge: '19–50 MICRON · KRAFT CORE',
      boxColor: '#EEF2F6',
      accentColor: '#B8C4D0',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'minimal',
      recommendedSizeId: 'pof-16in',
    },
    {
      id: 'shr-printed-tub',
      title: 'Printed Full-Body Sleeve',
      brand: 'NUTRIPEAK ISOLATE',
      subtitle: '360° CONTOUR PRINTED SLEEVE',
      badge: '50 MICRON PVC · TUB & BOTTLE',
      boxColor: '#0E7EC8',
      accentColor: '#D8006C',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'bold',
      recommendedSizeId: 'full-sleeve',
    },
    {
      id: 'shr-printed-neck',
      title: 'Printed Neck & Bottle Sleeve',
      brand: 'HYDROLYTE ZERO',
      subtitle: 'PERFORATED TAMPER BAND + SLEEVE',
      badge: '40 MICRON PERFORATED PVC',
      boxColor: '#151822',
      accentColor: '#F4C400',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'minimal',
      recommendedSizeId: 'neck-band',
    },
  ],
  tags: [
    {
      id: 'tag-denim',
      title: 'Selvedge Apparel Tag',
      brand: 'RAW CRAFT DENIM',
      subtitle: '14 OZ JAPANESE SELVEDGE',
      badge: '400 GSM + BRASS EYELET',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'luxury',
      recommendedSizeId: 'garment-std',
    },
    {
      id: 'tag-botanical',
      title: 'Artisan Soap Swing Tag',
      brand: 'MEADOW SOAP CO.',
      subtitle: 'HANDMADE IN SMALL BATCHES',
      badge: '350 GSM VIRGIN KRAFT',
      boxColor: '#C79B6B',
      accentColor: '#395B4A',
      inkColor: '#111318',
      finish: 'kraft',
      motif: 'kraft',
      recommendedSizeId: 'round-gift',
    },
    {
      id: 'tag-boutique',
      title: 'Boutique Linen Tag',
      brand: 'LOOM & LEAF',
      subtitle: 'PURE HANDSPUN COTTON',
      badge: 'SQUARE TEXTURE CARD',
      boxColor: '#FAF6EE',
      accentColor: '#C9145F',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'minimal',
      recommendedSizeId: 'square-boutique',
    },
    {
      id: 'tag-care',
      title: 'Folded Care Booklet',
      brand: 'MERINO KNITS',
      subtitle: 'GARMENT CARE & ORIGIN',
      badge: 'CENTER CREASE BOOKLET',
      boxColor: '#1E2D59',
      accentColor: '#00A8E8',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'minimal',
      recommendedSizeId: 'folded-care',
    },
  ],
  catalogue: [
    {
      id: 'cat-pharma',
      title: 'Pharma Formulary',
      brand: 'MEDICORP 2026',
      subtitle: 'CLINICAL PRODUCT INDEX',
      badge: '170 GSM PERFECT BOUND',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'pharma',
      recommendedSizeId: 'a4-standard',
    },
    {
      id: 'cat-lookbook',
      title: 'Autumn Lookbook',
      brand: 'ATELIER STUDIO',
      subtitle: 'SEASONAL COLLECTION VOL. 4',
      badge: 'SQUARE PORTFOLIO',
      boxColor: '#FAF6EE',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'bold',
      recommendedSizeId: 'square-portfolio',
    },
    {
      id: 'cat-decor',
      title: 'Architectural Marble',
      brand: 'STONE & FORM',
      subtitle: 'SURFACE DESIGN SPEC GUIDE',
      badge: '300 GSM SPOT UV COVER',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'luxury',
      recommendedSizeId: 'b5-editorial',
    },
    {
      id: 'cat-pocket',
      title: 'Industrial Spec Guide',
      brand: 'VALVE TECH INDIA',
      subtitle: 'PRECISION COMPONENTS',
      badge: 'A5 COMPACT GUIDE',
      boxColor: '#1E2D59',
      accentColor: '#F7D117',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'minimal',
      recommendedSizeId: 'a5-compact',
    },
  ],
  brochure: [
    {
      id: 'bro-clinic',
      title: 'Clinic Tri-Fold',
      brand: 'CITYCARE HOSPITAL',
      subtitle: 'PREVENTIVE HEALTH CHECKS',
      badge: 'A4 TRI-FOLD (DL)',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'pharma',
      recommendedSizeId: 'a4-trifold',
    },
    {
      id: 'bro-spa',
      title: 'Ayurvedic Spa Menu',
      brand: 'SERENE WELLNESS',
      subtitle: 'THERAPIES & PACKAGES',
      badge: '170 GSM MATTE ART',
      boxColor: '#F3EFE6',
      accentColor: '#395B4A',
      inkColor: '#1D2B24',
      finish: 'matte',
      motif: 'botanical',
      recommendedSizeId: 'a4-bifold',
    },
    {
      id: 'bro-estate',
      title: 'Gate-Fold Launch',
      brand: 'SKYLINE RESIDENCES',
      subtitle: 'PENTHOUSE BROCHURE',
      badge: '6-PANEL GATE-FOLD',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'metpet',
      motif: 'luxury',
      recommendedSizeId: 'gate-fold',
    },
    {
      id: 'bro-corp',
      title: 'Corporate Profile A3',
      brand: 'EXCEL PACKS',
      subtitle: 'PRINTING CAPABILITIES',
      badge: 'A3 BI-FOLD TO A4',
      boxColor: '#FAF6EE',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'bold',
      recommendedSizeId: 'a3-bifold',
    },
  ],
  dangler: [
    {
      id: 'dng-offer',
      title: 'Flat 25% Off Wobbler',
      brand: 'FLAT 25% OFF',
      subtitle: 'SEASONAL PHARMACY PROMO',
      badge: 'Ø 150 MM · PVC STRIP',
      boxColor: '#FAF6EE',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'bold',
      recommendedSizeId: 'round-150',
    },
    {
      id: 'dng-launch',
      title: 'New Vitamin Launch',
      brand: 'NEW ARRIVAL',
      subtitle: 'DAILY IMMUNITY GUMMIES',
      badge: '350 GSM DOUBLE-SIDE',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'pharma',
      recommendedSizeId: 'square-180',
    },
    {
      id: 'dng-coffee',
      title: 'Freshly Brewed POS',
      brand: 'FRESH ROAST',
      subtitle: 'TRY OUR NEW ESPRESSO',
      badge: 'A5 VERTICAL DROP',
      boxColor: '#C79B6B',
      accentColor: '#111318',
      inkColor: '#111318',
      finish: 'kraft',
      motif: 'kraft',
      recommendedSizeId: 'a5-vertical',
    },
    {
      id: 'dng-aisle',
      title: 'Zero Sugar Aisle Drop',
      brand: 'ZERO SUGAR',
      subtitle: 'HIGH-SHELF VISIBILITY',
      badge: '3 MM SUNBOARD DROP',
      boxColor: '#1E2D59',
      accentColor: '#F7D117',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'minimal',
      recommendedSizeId: 'a4-aisle',
    },
  ],
  bunting: [
    {
      id: 'bnt-grand',
      title: 'Grand Opening Flags',
      brand: 'GRAND OPENING',
      subtitle: 'WELCOME IN-STORE EVENT',
      badge: '150×210 MM · 3 M STRING',
      boxColor: '#C9145F',
      accentColor: '#F7D117',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'bold',
      recommendedSizeId: 'triangle-std',
    },
    {
      id: 'bnt-wellness',
      title: 'Pharmacy Health Week',
      brand: 'WELLNESS WEEK',
      subtitle: 'FREE VITAMIN CONSULT',
      badge: '300 GSM GLOSS PENNANT',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'pharma',
      recommendedSizeId: 'rect-flag',
    },
    {
      id: 'bnt-festive',
      title: 'Festive Retail Fair',
      brand: 'FESTIVE SALE',
      subtitle: 'LIMITED TIME OFFERS',
      badge: '350 GSM SATIN TAPE',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'metpet',
      motif: 'luxury',
      recommendedSizeId: 'large-promo',
    },
    {
      id: 'bnt-dealer',
      title: 'Outdoor Dealer Flags',
      brand: 'AUTHORIZED PARTNER',
      subtitle: 'WEATHERPROOF SYNTHETIC',
      badge: '250 MICRON TEAR-PROOF',
      boxColor: '#395B4A',
      accentColor: '#E6D6C1',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'botanical',
      recommendedSizeId: 'shield-cut',
    },
  ],
  'tent-card': [
    {
      id: 'tnt-qr',
      title: 'Café QR Table Tent',
      brand: 'SCAN FOR MENU',
      subtitle: 'FRESH PASTRIES & COFFEE',
      badge: '350 GSM + GLOSS LAM',
      boxColor: '#FAF6EE',
      accentColor: '#C9145F',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'bold',
      recommendedSizeId: 'cafe-compact',
    },
    {
      id: 'tnt-clinic',
      title: 'Pharmacy Offer Tent',
      brand: 'HEALTHY LIVING',
      subtitle: 'ASK YOUR PHARMACIST',
      badge: 'A5 COUNTER TENT',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'pharma',
      recommendedSizeId: 'a5-counter',
    },
    {
      id: 'tnt-lounge',
      title: 'Evening Reserve Menu',
      brand: 'LOUNGE SPECIALS',
      subtitle: 'CHEF CURATED DRINKS',
      badge: '400 GSM SPOT UV',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'luxury',
      recommendedSizeId: 'slim-menu',
    },
    {
      id: 'tnt-desk',
      title: 'Zero-Fee Desk Card',
      brand: 'INSTANT CHECKOUT',
      subtitle: 'NO CONVENIENCE FEE',
      badge: 'WIDE LANDSCAPE TENT',
      boxColor: '#1E2D59',
      accentColor: '#00A8E8',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'minimal',
      recommendedSizeId: 'wide-counter',
    },
  ],
  standee: [
    {
      id: 'std-expo',
      title: 'Medical Expo Banner',
      brand: 'MEDITECH SUMMIT',
      subtitle: 'NEXT-GEN DIAGNOSTICS',
      badge: '2.5×6 FT · ALU CASSETTE',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'pharma',
      recommendedSizeId: 'rollup-25x6',
    },
    {
      id: 'std-sale',
      title: 'Retail Mega Roll-Up',
      brand: 'SEASON CLEARANCE',
      subtitle: 'UP TO 40% IN-STORE',
      badge: '3×6 FT STARFLEX',
      boxColor: '#FAF6EE',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'bold',
      recommendedSizeId: 'rollup-3x6',
    },
    {
      id: 'std-lobby',
      title: 'Grand Lobby Pillar',
      brand: 'AURA HOSPITALITY',
      subtitle: 'CONFERENCE & BANQUETS',
      badge: '3×6.5 FT HEAVY BASE',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'luxury',
      recommendedSizeId: 'rollup-tall',
    },
    {
      id: 'std-botanic',
      title: 'Organic Store Tower',
      brand: 'PURE HARVEST',
      subtitle: 'FARM TO TABLE WELLNESS',
      badge: '5 MM SUNBOARD STAND',
      boxColor: '#395B4A',
      accentColor: '#E6D6C1',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'botanical',
      recommendedSizeId: 'sunboard-cutout',
    },
  ],
  'table-top-standee': [
    {
      id: 'tts-special',
      title: 'Special Offer Desk',
      brand: 'SPECIAL OFFER',
      subtitle: 'EXCLUSIVE DESK DEAL · CHECKOUT',
      badge: 'MINI ROLL-UP (A4)',
      boxColor: '#FFFFFF',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'bold',
      recommendedSizeId: 'mini-a4',
    },
    {
      id: 'tts-clinic',
      title: 'Clinic Check-In QR',
      brand: 'PATIENT CHECK-IN',
      subtitle: 'SCAN FOR FAST TOKEN',
      badge: 'SILVER MINI CASSETTE',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'pharma',
      recommendedSizeId: 'kappa-a5',
    },
    {
      id: 'tts-loyalty',
      title: 'VIP Counter Rewards',
      brand: 'VIP MEMBERS',
      subtitle: 'EARN POINTS ON EVERY ORDER',
      badge: '1400 GSM KAPPA EASEL',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'luxury',
      recommendedSizeId: 'kappa-a4',
    },
    {
      id: 'tts-botanical',
      title: 'Skincare Tester Desk',
      brand: 'TRY ME FREE',
      subtitle: 'PURE PLANT HYDRATION',
      badge: 'WIDE MINI STAND (A3)',
      boxColor: '#F3EFE6',
      accentColor: '#395B4A',
      inkColor: '#1D2B24',
      finish: 'matte',
      motif: 'botanical',
      recommendedSizeId: 'mini-a3',
    },
  ],
  'table-calendar': [
    {
      id: 'tcal-botanical',
      title: 'Botanical 2026 Desk',
      brand: '2026 BOTANICALS',
      subtitle: 'MONTHLY NATURE EDITIONS',
      badge: '250 GSM WIRO STAND',
      boxColor: '#F3EFE6',
      accentColor: '#395B4A',
      inkColor: '#1D2B24',
      finish: 'matte',
      motif: 'botanical',
      recommendedSizeId: 'compact-land',
    },
    {
      id: 'tcal-exec',
      title: 'Corporate Executive',
      brand: 'EXCEL PLANNER',
      subtitle: 'YEAR-ROUND DESK COMPANION',
      badge: '300 GSM + FOIL BASE',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'luxury',
      recommendedSizeId: 'exec-wiro',
    },
    {
      id: 'tcal-clinic',
      title: 'Physician Clinic Desk',
      brand: 'WELLNESS 2026',
      subtitle: 'PORTRAIT MEDICAL CALENDAR',
      badge: 'A5 PORTRAIT HARDBOARD',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'pharma',
      recommendedSizeId: 'portrait-tent',
    },
    {
      id: 'tcal-square',
      title: 'Studio CMYK Grid',
      brand: 'DESIGN NOTES',
      subtitle: 'MODERN SQUARE CALENDAR',
      badge: '180×180 MM TEXTURED',
      boxColor: '#FAF6EE',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'bold',
      recommendedSizeId: 'square-desk',
    },
  ],
  'wall-calendar': [
    {
      id: 'wcal-corporate',
      title: 'Corporate 12-Sheet',
      brand: '2026 YEAR PLANNER',
      subtitle: 'FULL CORPORATE HOLIDAYS',
      badge: '15×20 IN · WIRO HANGER',
      boxColor: '#FFFFFF',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'bold',
      recommendedSizeId: 'wall-15x20',
    },
    {
      id: 'wcal-clinic',
      title: 'Clinic Health Wall',
      brand: 'DAILY WELLNESS',
      subtitle: 'CLINIC REFERENCE EDITION',
      badge: '12×18 IN ART PAPER',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'pharma',
      recommendedSizeId: 'wall-12x18',
    },
    {
      id: 'wcal-heritage',
      title: 'Executive Heritage',
      brand: 'HERITAGE INDIA',
      subtitle: 'LIMITED COLLECTOR SHEETS',
      badge: '18×23 IN + EYELET',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'luxury',
      recommendedSizeId: 'wall-18x23',
    },
    {
      id: 'wcal-poster',
      title: 'Distributor Poster',
      brand: 'TRADE CALENDAR',
      subtitle: 'SINGLE-SHEET METAL RIM',
      badge: '20×30 IN TIN RIM',
      boxColor: '#1E2D59',
      accentColor: '#F7D117',
      inkColor: '#FAF8F4',
      finish: 'gloss',
      motif: 'minimal',
      recommendedSizeId: 'wall-20x30',
    },
  ],
  diary: [
    {
      id: 'dry-obsidian',
      title: 'Obsidian Executive',
      brand: 'EXECUTIVE 2026',
      subtitle: 'HARDCOVER PU · GOLD FOIL',
      badge: 'A5 DATED · 368 PAGES',
      boxColor: '#181B22',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'luxury',
      recommendedSizeId: 'a5-exec',
    },
    {
      id: 'dry-indigo',
      title: 'Royal Board Planner',
      brand: 'LEADERSHIP EDITION',
      subtitle: 'LINEN CASEBOUND JOURNAL',
      badge: 'B5 MANAGER SIZE',
      boxColor: '#1E2D59',
      accentColor: '#E6D6C1',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'minimal',
      recommendedSizeId: 'b5-manager',
    },
    {
      id: 'dry-sage',
      title: 'Botanical Hardcover',
      brand: 'FIELD NOTES',
      subtitle: 'UNCOATED CREAM MAPLITHO',
      badge: 'A4 STUDIO JOURNAL',
      boxColor: '#395B4A',
      accentColor: '#E6D6C1',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'botanical',
      recommendedSizeId: 'a4-planner',
    },
    {
      id: 'dry-pocket',
      title: 'Pocket Field Diary',
      brand: 'SALES EDITION',
      subtitle: 'COMPACT TRAVEL ORGANIZER',
      badge: '110×165 MM SOFT PU',
      boxColor: '#C79B6B',
      accentColor: '#111318',
      inkColor: '#111318',
      finish: 'kraft',
      motif: 'kraft',
      recommendedSizeId: 'pocket-diary',
    },
  ],
  'gum-writing-pad': [
    {
      id: 'pad-hotel',
      title: 'Grand Hotel Note Pad',
      brand: 'GRAND RESIDENCY',
      subtitle: 'GUEST DESK WRITING PAD',
      badge: 'A5 · 90 GSM UNCOATED',
      boxColor: '#FAF6EE',
      accentColor: '#D4AF37',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'luxury',
      recommendedSizeId: 'a5-hotel',
    },
    {
      id: 'pad-rx',
      title: 'Physician Rx Pad',
      brand: 'DR. CONSULT PAD',
      subtitle: 'TEAR-OFF CLINICAL HEADER',
      badge: '100 GSM MAPLITHO',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'pharma',
      recommendedSizeId: 'a5-hotel',
    },
    {
      id: 'pad-conf',
      title: 'Summit Boardroom Pad',
      brand: 'ANNUAL SUMMIT',
      subtitle: 'TOP-GUMMED CONFERENCE NOTES',
      badge: 'A4 · 400 GSM BACK',
      boxColor: '#FFFFFF',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'matte',
      motif: 'bold',
      recommendedSizeId: 'a4-conference',
    },
    {
      id: 'pad-memo',
      title: 'Pocket Hospital Slip',
      brand: 'RECEPTION MEMO',
      subtitle: 'QUICK APPOINTMENT PAD',
      badge: 'A6 · 50 SHEETS',
      boxColor: '#F3EFE6',
      accentColor: '#395B4A',
      inkColor: '#1D2B24',
      finish: 'matte',
      motif: 'minimal',
      recommendedSizeId: 'a6-memo',
    },
  ],
  pen: [
    {
      id: 'pen-cobalt',
      title: 'Cobalt Exec Metallic',
      brand: 'EXCEL EXECUTIVE',
      subtitle: 'LASER ENGRAVED BARREL',
      badge: '40×6 MM METAL LASER',
      boxColor: '#1E2D59',
      accentColor: '#D4AF37',
      inkColor: '#FAF8F4',
      finish: 'metpet',
      motif: 'luxury',
      recommendedSizeId: 'metal-laser',
    },
    {
      id: 'pen-clinic',
      title: 'Clinic Rx Click Pen',
      brand: 'CAREVITA RX',
      subtitle: 'ABS PLASTIC BARREL PRINT',
      badge: '45×7 MM UV IMPRINT',
      boxColor: '#FFFFFF',
      accentColor: '#00A8E8',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'pharma',
      recommendedSizeId: 'plastic-barrel',
    },
    {
      id: 'pen-noir',
      title: 'Matte Noir Soft-Touch',
      brand: 'ATELIER NOIR',
      subtitle: 'MATTE CHROME TRIM PEN',
      badge: 'CLIP + BARREL ZONE',
      boxColor: '#181B22',
      accentColor: '#D8006C',
      inkColor: '#FAF8F4',
      finish: 'matte',
      motif: 'minimal',
      recommendedSizeId: 'clip-zone',
    },
    {
      id: 'pen-wrap',
      title: '360° Brand Pop Pen',
      brand: 'EXCEL PRINT EXPO',
      subtitle: 'FULL-WRAP ROTARY CMYK',
      badge: '80×28 MM FULL BARREL',
      boxColor: '#FAF6EE',
      accentColor: '#D8006C',
      inkColor: '#111318',
      finish: 'gloss',
      motif: 'bold',
      recommendedSizeId: 'wrap-360',
    },
  ],
};

const BUILT_SAMPLES_CACHE: Record<string, ProductSampleMockup[]> = {};

export function getSampleMockupsForProduct(
  productId: string,
  dimensions?: NormalizedBoxDimensions,
  artworkOrientation?: ArtworkOrientation,
  sizeId?: string,
): ProductSampleMockup[] {
  const orientationKey = artworkOrientation ?? 'auto';
  const sizeKey = sizeId ?? '';
  const cacheKey = dimensions
    ? `${productId}::${dimensions.width.toFixed(3)}x${dimensions.height.toFixed(3)}x${dimensions.depth.toFixed(3)}::${orientationKey}::${sizeKey}`
    : `${productId}::${orientationKey}::${sizeKey}`;
  if (BUILT_SAMPLES_CACHE[cacheKey]) {
    return BUILT_SAMPLES_CACHE[cacheKey];
  }
  const profile = getMockup3DProfile(productId);
  const seeds =
    SAMPLE_SEEDS_BY_PRODUCT[productId] ?? SAMPLE_SEEDS_BY_PRODUCT.monocarton;
  const built: ProductSampleMockup[] = seeds.map((seed) => ({
    ...seed,
    productId,
    faces: buildSixSampleFaces(
      seed,
      productId,
      profile.archetype,
      dimensions,
      artworkOrientation,
      sizeId,
    ),
  }));
  BUILT_SAMPLES_CACHE[cacheKey] = built;
  return built;
}

export function formatOrderSummaryFor3D(
  productId: string,
  sizeId: string,
  unit: SizeUnit,
  finish: MaterialFinish,
  hasCustomArtwork: boolean,
): string {
  const product = PRODUCTS.find((p) => p.id === productId);
  const spec = getMockupByProductId(productId);
  const size =
    spec?.standardSizes.find((s) => s.id === sizeId) ?? spec?.standardSizes[0];
  const finishLabel =
    MATERIAL_FINISHES.find((f) => f.id === finish)?.label ?? finish;
  const dimText = size ? (unit === 'mm' ? size.mm : size.inches) : '';
  return `3D Mockup Sample Request: ${product?.name ?? productId} — ${
    size?.label ?? sizeId
  } (${dimText}), Finish: ${finishLabel}${
    hasCustomArtwork ? ' [Custom artwork previewed in 3D Studio]' : ''
  }`;
}
```

### File: `src/data/mockups.ts`

```ts
export type SizeUnit = 'mm' | 'in';

export interface StandardSizeOption {
  id: string;
  label: string;
  /** Primary dimensions in mm [width/length, height/width, depth/height] */
  mm: string;
  /** Equivalent dimensions in inches */
  inches: string;
  /** Recommended board/paper/film specification */
  material: string;
  /** Artwork bleed / fold allowance */
  bleed: string;
  /** Typical industry application */
  useCase: string;
}

export interface ProductMockupSpec {
  productId: string;
  structureType: string;
  dimensionFormat: string;
  artworkFormat: string;
  standardSizes: StandardSizeOption[];
}

export const PRODUCT_MOCKUPS: ProductMockupSpec[] = [
  {
    productId: 'monocarton',
    structureType: 'Reverse / Straight Tuck-In Folding Carton',
    dimensionFormat: 'L × W × H',
    artworkFormat: 'PDF / AI (CMYK + 3 mm Bleed)',
    standardSizes: [
      {
        id: 'pharma-vial',
        label: 'Pharma Vial / Syrup',
        mm: '55 × 55 × 125 mm',
        inches: '2.2 × 2.2 × 4.9 in',
        material: 'Up to 400 GSM FBB/SBS',
        bleed: '3 mm Bleed · 4 mm Safe',
        useCase: '100 ml syrups, dropper bottles & vials',
      },
      {
        id: 'cosmetic-serum',
        label: 'Cosmetic Serum',
        mm: '45 × 45 × 140 mm',
        inches: '1.8 × 1.8 × 5.5 in',
        material: 'Up to 400 GSM FBB/SBS (Cyber XL)',
        bleed: '3 mm Bleed · 4 mm Safe',
        useCase: '30 ml serums, tubes & ampoules',
      },
      {
        id: 'soap-cream',
        label: 'FMCG / Soap Box',
        mm: '85 × 35 × 60 mm',
        inches: '3.3 × 1.4 × 2.4 in',
        material: 'Up to 400 GSM FBB/SBS',
        bleed: '3 mm Bleed · 4 mm Safe',
        useCase: 'Bar soaps, OTC creams & blisters',
      },
      {
        id: 'jar-carton',
        label: 'Large Jar Carton',
        mm: '75 × 75 × 180 mm',
        inches: '3.0 × 3.0 × 7.1 in',
        material: 'Up to 400 GSM FBB/SBS + Lamination',
        bleed: '3 mm Bleed · 5 mm Safe',
        useCase: 'Supplements, cosmetics & tall jars',
      },
    ],
  },
  {
    productId: 'rigid-box',
    structureType: 'Kappa Board Top-Bottom / Magnetic Lid Box',
    dimensionFormat: 'L × W × H',
    artworkFormat: 'Wrap Sheet PDF + Foil Mask (15 mm Turn-In)',
    standardSizes: [
      {
        id: 'jewellery-watch',
        label: 'Jewellery / Watch',
        mm: '110 × 110 × 65 mm',
        inches: '4.3 × 4.3 × 2.6 in',
        material: '1200 GSM Kappa + 150 GSM Art Wrap',
        bleed: '15 mm Wrap Turn-In',
        useCase: 'Watches, fine jewellery & keepsakes',
      },
      {
        id: 'perfume-box',
        label: 'Fragrance / Perfume',
        mm: '150 × 100 × 70 mm',
        inches: '5.9 × 3.9 × 2.8 in',
        material: '1400 GSM Kappa + Foam Insert',
        bleed: '15 mm Wrap Turn-In',
        useCase: '50–100 ml luxury perfume bottles',
      },
      {
        id: 'gift-hamper',
        label: 'Medium Gift Hamper',
        mm: '250 × 200 × 90 mm',
        inches: '9.8 × 7.9 × 3.5 in',
        material: '1400 GSM Kappa + Matte Wrap',
        bleed: '18 mm Wrap Turn-In',
        useCase: 'Festive gifting, D2C PR kits & combos',
      },
      {
        id: 'apparel-magnetic',
        label: 'Magnetic Apparel Box',
        mm: '320 × 240 × 110 mm',
        inches: '12.6 × 9.4 × 4.3 in',
        material: '1600 GSM Kappa + Concealed Magnets',
        bleed: '18 mm Wrap Turn-In',
        useCase: 'Shirts, footwear & corporate hampers',
      },
    ],
  },
  {
    productId: 'corrugated-boxes',
    structureType: 'Slotted RSC & Die-Cut Mailer Carton',
    dimensionFormat: 'L × W × H',
    artworkFormat: 'Flexo Vector / Offset Top-Liner PDF',
    standardSizes: [
      {
        id: 'ecom-mailer-sm',
        label: 'E-Com Mailer (Small)',
        mm: '200 × 150 × 75 mm',
        inches: '7.9 × 5.9 × 3.0 in',
        material: '5-7 Ply E-Flute & All Other Types of Corrugated Boxes',
        bleed: '5 mm Print Margin',
        useCase: 'D2C skincare, small electronics & kits',
      },
      {
        id: 'd2c-kit-md',
        label: 'D2C Kit (Medium)',
        mm: '305 × 230 × 100 mm',
        inches: '12.0 × 9.1 × 3.9 in',
        material: '5-7 Ply E-Flute & All Other Types of Corrugated Boxes',
        bleed: '5 mm Print Margin',
        useCase: 'Subscription boxes & multi-item orders',
      },
      {
        id: 'rsc-dispatch',
        label: 'Warehouse RSC',
        mm: '400 × 300 × 250 mm',
        inches: '15.7 × 11.8 × 9.8 in',
        material: '5-7 Ply E-Flute & All Other Types of Corrugated Boxes',
        bleed: '10 mm Safe Zone',
        useCase: 'Pharma & FMCG secondary shippers',
      },
      {
        id: 'export-master',
        label: 'Export Master Carton',
        mm: '600 × 400 × 400 mm',
        inches: '23.6 × 15.7 × 15.7 in',
        material: '5-7 Ply E-Flute & All Other Types of Corrugated Boxes',
        bleed: '10 mm Safe Zone',
        useCase: 'Bulk palletized & export freight',
      },
    ],
  },
  {
    productId: 'carry-bag',
    structureType: 'Gusseted Paper Bag with Reinforced Turnover Top',
    dimensionFormat: 'W × H × Gusset',
    artworkFormat: 'Full-Sheet Spread PDF (40 mm Top Fold)',
    standardSizes: [
      {
        id: 'boutique-small',
        label: 'Boutique Small',
        mm: '180 × 230 × 80 mm',
        inches: '7.1 × 9.1 × 3.1 in',
        material: '250 GSM Art Card + Cotton Cord',
        bleed: '3 mm Bleed · 40 mm Top Turn',
        useCase: 'Cosmetics, jewellery & small retail',
      },
      {
        id: 'retail-medium',
        label: 'Pharmacy / Retail Med',
        mm: '250 × 330 × 100 mm',
        inches: '9.8 × 13.0 × 3.9 in',
        material: '270 GSM SBS Board + Ribbon',
        bleed: '3 mm Bleed · 40 mm Top Turn',
        useCase: 'Retail stores, gifting & pharmacies',
      },
      {
        id: 'apparel-tall',
        label: 'Apparel Vertical',
        mm: '300 × 400 × 120 mm',
        inches: '11.8 × 15.7 × 4.7 in',
        material: '300 GSM Art Board + Bottom Base',
        bleed: '3 mm Bleed · 45 mm Top Turn',
        useCase: 'Garment retail & corporate brochures',
      },
      {
        id: 'wide-hamper',
        label: 'Wide Landscape Bag',
        mm: '420 × 320 × 140 mm',
        inches: '16.5 × 12.6 × 5.5 in',
        material: '300 GSM Board + 400 GSM Base',
        bleed: '3 mm Bleed · 45 mm Top Turn',
        useCase: 'Shoe boxes, hampers & bulk retail',
      },
    ],
  },
  {
    productId: 'tapes',
    structureType: 'Continuous Printed BOPP / Gummed Roll',
    dimensionFormat: 'Width × Roll Length',
    artworkFormat: '1-3 Colour Vector Repeat (150–250 mm Pitch)',
    standardSizes: [
      {
        id: 'bopp-48',
        label: 'Standard Seal (48 mm)',
        mm: '48 mm × 65 m',
        inches: '1.9 in × 71 yd',
        material: '42 Micron Printed BOPP',
        bleed: '2 mm Edge Margin',
        useCase: 'Standard courier & monocarton sealing',
      },
      {
        id: 'bopp-60',
        label: 'Heavy Duty (60 mm)',
        mm: '60 mm × 65 m',
        inches: '2.4 in × 71 yd',
        material: '45 Micron Printed BOPP',
        bleed: '2 mm Edge Margin',
        useCase: '5-ply corrugated box sealing',
      },
      {
        id: 'bopp-72',
        label: 'Wide Export (72 mm)',
        mm: '72 mm × 100 m',
        inches: '2.8 in × 109 yd',
        material: '50 Micron High-Tack BOPP',
        bleed: '3 mm Edge Margin',
        useCase: 'Master cartons & heavy dispatch',
      },
      {
        id: 'kraft-48',
        label: 'Kraft Gummed Tape',
        mm: '48 mm × 50 m',
        inches: '1.9 in × 55 yd',
        material: '130 GSM Reinforced Kraft',
        bleed: '2 mm Edge Margin',
        useCase: 'Eco-friendly D2C brand sealing',
      },
    ],
  },
  {
    productId: 'cannister',
    structureType: 'Spiral Wound Cylindrical Tube + Seamed / Plug Lid',
    dimensionFormat: 'Diameter × Height',
    artworkFormat: 'Cylindrical Wrap Label (Circumference × H)',
    standardSizes: [
      {
        id: 'tea-small',
        label: 'Tea / Spice Tube',
        mm: 'Ø 73 × 120 mm',
        inches: 'Ø 2.9 × 4.7 in',
        material: '1.5 mm Spiral Kraft + Tin Lid',
        bleed: '3 mm Overlap Seam',
        useCase: 'Loose leaf tea, coffee & spices',
      },
      {
        id: 'cosmetic-tube',
        label: 'Cosmetic Cylinder',
        mm: 'Ø 85 × 160 mm',
        inches: 'Ø 3.3 × 6.3 in',
        material: '1.8 mm Rolled-Edge Paper Tube',
        bleed: '3 mm Overlap Seam',
        useCase: 'Essential oils, candles & serums',
      },
      {
        id: 'bottle-tall',
        label: 'Tall Bottle Tube',
        mm: 'Ø 99 × 320 mm',
        inches: 'Ø 3.9 × 12.6 in',
        material: '2.0 mm Rigid Tube + Metal Cap',
        bleed: '4 mm Overlap Seam',
        useCase: 'Beverage bottles, posters & scrolls',
      },
      {
        id: 'gift-jar',
        label: 'Wide Gift Cannister',
        mm: 'Ø 110 × 180 mm',
        inches: 'Ø 4.3 × 7.1 in',
        material: '2.0 mm Tube + Foil Wrapped Lid',
        bleed: '4 mm Overlap Seam',
        useCase: 'Dry fruits, confections & festive kits',
      },
    ],
  },
  {
    productId: 'label',
    structureType: 'Self-Adhesive Die-Cut Sticker / Wrap Label',
    dimensionFormat: 'W × H',
    artworkFormat: 'Vector Die-Line + 2 mm Bleed (Sheet / Cut)',
    standardSizes: [
      {
        id: 'vial-dropper',
        label: 'Vial / Dropper Label',
        mm: '60 × 30 mm',
        inches: '2.4 × 1.2 in',
        material: 'Clear BOPP / Chromo Paper',
        bleed: '2 mm Bleed · 2 mm Safe',
        useCase: '10–30 ml serums, eye drops & vials',
      },
      {
        id: 'syrup-wrap',
        label: '100 ml Bottle Wrap',
        mm: '110 × 55 mm',
        inches: '4.3 × 2.2 in',
        material: 'Gloss Chromo + Aqua Varnish',
        bleed: '2 mm Bleed · 3 mm Safe',
        useCase: 'Pharma syrups & tonic bottles',
      },
      {
        id: 'square-jar',
        label: 'Square Jar / Seal',
        mm: '75 × 75 mm',
        inches: '3.0 × 3.0 in',
        material: 'Matte / Metallic Silver BOPP',
        bleed: '2 mm Bleed · 3 mm Safe',
        useCase: 'Cosmetic jars, pouches & carton seals',
      },
      {
        id: 'beverage-500',
        label: '500 ml Wrap Label',
        mm: '210 × 80 mm',
        inches: '8.3 × 3.1 in',
        material: 'Waterproof White BOPP',
        bleed: '3 mm Bleed · 4 mm Safe',
        useCase: 'Beverage, oil & household bottles',
      },
    ],
  },
  {
    productId: 'shrink-film',
    structureType: 'Center-Fold POF Roll & Pre-Formed Shrink Sleeve',
    dimensionFormat: 'Layflat Width × Cut / Length',
    artworkFormat: 'Distortion-Compensated Sleeve Vector',
    standardSizes: [
      {
        id: 'neck-band',
        label: 'Neck Tamper Band',
        mm: '95 × 50 mm',
        inches: '3.7 × 2.0 in',
        material: '40 Micron Perforated PVC',
        bleed: '3 mm Cut Margin',
        useCase: 'Tamper-evident cap & jar seals',
      },
      {
        id: 'pof-12in',
        label: 'POF Overwrap (12 in)',
        mm: '305 mm × 1500 m',
        inches: '12.0 in × 4920 ft',
        material: '15 Micron High-Clarity POF',
        bleed: 'Center-Folded Roll',
        useCase: 'Monocartons, trays & gift packs',
      },
      {
        id: 'pof-16in',
        label: 'Multipack POF (16 in)',
        mm: '406 mm × 1330 m',
        inches: '16.0 in × 4360 ft',
        material: '19 Micron Heavy Duty POF',
        bleed: 'Center-Folded Roll',
        useCase: 'Combo packs, books & carton bundles',
      },
      {
        id: 'full-sleeve',
        label: 'Printed Full-Body Sleeve',
        mm: '140 × 165 mm',
        inches: '5.5 × 6.5 in',
        material: '50 Micron Rotogravure PVC',
        bleed: '5 mm Top/Bottom Shrink',
        useCase: 'Contoured bottles & energy drinks',
      },
    ],
  },
  {
    productId: 'tags',
    structureType: 'Die-Cut Hang Tag with Punched Eyelet & String',
    dimensionFormat: 'W × H (4 mm Eyelet Hole)',
    artworkFormat: 'Print + Foil / Emboss Spot Channel PDF',
    standardSizes: [
      {
        id: 'garment-std',
        label: 'Standard Apparel Tag',
        mm: '50 × 90 mm',
        inches: '2.0 × 3.5 in',
        material: '350 GSM Art Card + Matte Lam',
        bleed: '3 mm Bleed · 10 mm Hole Zone',
        useCase: 'Shirts, denim & fashion retail',
      },
      {
        id: 'square-boutique',
        label: 'Square Boutique Tag',
        mm: '65 × 65 mm',
        inches: '2.6 × 2.6 in',
        material: '400 GSM Textured Card + Eyelet',
        bleed: '3 mm Bleed · 10 mm Hole Zone',
        useCase: 'Accessories, jars & artisanal goods',
      },
      {
        id: 'folded-care',
        label: 'Folded Booklet Tag',
        mm: '55 × 110 mm',
        inches: '2.2 × 4.3 in',
        material: '350 GSM Art Card + Brass Eyelet',
        bleed: '3 mm Bleed · Center Crease',
        useCase: 'Multi-language care & brand story',
      },
      {
        id: 'round-gift',
        label: 'Round Die-Cut Tag',
        mm: 'Ø 60 mm',
        inches: 'Ø 2.4 in',
        material: '350 GSM Virgin Kraft / Art Card',
        bleed: '3 mm Bleed · 8 mm Hole Offset',
        useCase: 'Carry bags, hampers & bottle necks',
      },
    ],
  },
  {
    productId: 'catalogue',
    structureType: 'Perfect-Bound / Saddle-Stitched Multi-Page Book',
    dimensionFormat: 'Closed W × H (+ Spine)',
    artworkFormat: 'Single-Page PDF + Cover Spread with Spine',
    standardSizes: [
      {
        id: 'a5-compact',
        label: 'A5 Compact Lookbook',
        mm: '148 × 210 mm',
        inches: '5.8 × 8.3 in',
        material: '130 GSM Inner / 300 GSM Cover',
        bleed: '3 mm Bleed · 5 mm Inner Safe',
        useCase: 'Pocket product guides & price books',
      },
      {
        id: 'b5-editorial',
        label: 'B5 Editorial Catalogue',
        mm: '176 × 250 mm',
        inches: '6.9 × 9.8 in',
        material: '150 GSM Art + Perfect Binding',
        bleed: '3 mm Bleed · 6 mm Gutter Safe',
        useCase: 'Pharma formularies & seasonal lines',
      },
      {
        id: 'a4-standard',
        label: 'A4 Standard Corporate',
        mm: '210 × 297 mm',
        inches: '8.3 × 11.7 in',
        material: '170 GSM Matte Art + 300 Cover',
        bleed: '3 mm Bleed · 8 mm Spine Margin',
        useCase: 'Industrial, hardware & brand manuals',
      },
      {
        id: 'square-portfolio',
        label: 'Square Showcase Book',
        mm: '210 × 210 mm',
        inches: '8.3 × 8.3 in',
        material: '170 GSM Art + Spot UV Cover',
        bleed: '3 mm Bleed · 6 mm Gutter Safe',
        useCase: 'Design portfolios, decor & jewellery',
      },
    ],
  },
  {
    productId: 'brochure',
    structureType: 'Creased Multi-Panel Bi-Fold / Tri-Fold / Gate-Fold',
    dimensionFormat: 'Open Size → Folded Size',
    artworkFormat: '2-Sided Flat Spread with Crease Guides',
    standardSizes: [
      {
        id: 'a4-trifold',
        label: 'A4 Tri-Fold (DL)',
        mm: '297 × 210 → 99 × 210 mm',
        inches: '11.7 × 8.3 → 3.9 × 8.3 in',
        material: '170 GSM Matte / Gloss Art Paper',
        bleed: '3 mm Bleed · 97/100/100 Panels',
        useCase: 'Pharma detailing & service mailers',
      },
      {
        id: 'a4-bifold',
        label: 'A4 Bi-Fold (A5)',
        mm: '297 × 210 → 148.5 × 210 mm',
        inches: '11.7 × 8.3 → 5.8 × 8.3 in',
        material: '250 GSM Art Card + Crease',
        bleed: '3 mm Bleed · 5 mm Margin',
        useCase: 'Hospital, clinic & clinic flyers',
      },
      {
        id: 'a3-bifold',
        label: 'A3 Bi-Fold (A4)',
        mm: '420 × 297 → 210 × 297 mm',
        inches: '16.5 × 11.7 → 8.3 × 11.7 in',
        material: '250–300 GSM Matte Laminated',
        bleed: '3 mm Bleed · 6 mm Margin',
        useCase: 'Corporate profiles & product folders',
      },
      {
        id: 'gate-fold',
        label: '6-Panel Gate-Fold',
        mm: '420 × 210 → 210 × 210 mm',
        inches: '16.5 × 8.3 → 8.3 × 8.3 in',
        material: '300 GSM Art Card + Soft Touch',
        bleed: '3 mm Bleed · Twin Front Flaps',
        useCase: 'Launch reveals & premium menus',
      },
    ],
  },
  {
    productId: 'dangler',
    structureType: 'Double-Sided Die-Cut POS Dangler + PVC Strip',
    dimensionFormat: 'W × H (3 mm Top Punch)',
    artworkFormat: 'Front & Back PDF + Cut Contour Path',
    standardSizes: [
      {
        id: 'round-150',
        label: 'Round Shelf Wobbler',
        mm: 'Ø 150 mm',
        inches: 'Ø 5.9 in',
        material: '350 GSM Art Card + PVC Strip',
        bleed: '3 mm Bleed · Clear Hanging Strip',
        useCase: 'Grocery & pharmacy shelf talkers',
      },
      {
        id: 'square-180',
        label: 'Square POS Dangler',
        mm: '180 × 180 mm',
        inches: '7.1 × 7.1 in',
        material: '350 GSM Duplex Both-Side Print',
        bleed: '3 mm Bleed · 6 mm Margin',
        useCase: 'Retail counter offers & new launches',
      },
      {
        id: 'a5-vertical',
        label: 'A5 Vertical Drop',
        mm: '148 × 210 mm',
        inches: '5.8 × 8.3 in',
        material: '400 GSM Laminated + Eyelet',
        bleed: '3 mm Bleed · Nylon Thread',
        useCase: 'Ceiling drops & aisle markers',
      },
      {
        id: 'a4-aisle',
        label: 'Large Aisle Dangler',
        mm: '210 × 297 mm',
        inches: '8.3 × 11.7 in',
        material: '3 mm Sunboard / 400 GSM Card',
        bleed: '4 mm Bleed · Double-Sided',
        useCase: 'Supermarket & showroom overhead drops',
      },
    ],
  },
  {
    productId: 'bunting',
    structureType: 'Stitched Ribbon String of Die-Cut Promo Pennants',
    dimensionFormat: 'Flag W × H (10–15 Flags / String)',
    artworkFormat: 'Single Flag Artwork + 15 mm Top Stitch Band',
    standardSizes: [
      {
        id: 'triangle-std',
        label: 'Triangular Pennant',
        mm: '150 × 210 mm',
        inches: '5.9 × 8.3 in',
        material: '300 GSM Art Card (3 m String)',
        bleed: '3 mm Bleed · 15 mm Top Tape',
        useCase: 'Store openings & festive retail',
      },
      {
        id: 'rect-flag',
        label: 'Rectangular Flag',
        mm: '140 × 200 mm',
        inches: '5.5 × 7.9 in',
        material: '300 GSM Gloss Laminated Card',
        bleed: '3 mm Bleed · Double-Sided',
        useCase: 'Pharmacy, FMCG & showroom aisles',
      },
      {
        id: 'large-promo',
        label: 'Large Promo Pennant',
        mm: '200 × 280 mm',
        inches: '7.9 × 11.0 in',
        material: '350 GSM Card (5 m Satin Tape)',
        bleed: '4 mm Bleed · Weather Varnish',
        useCase: 'Outdoor canopies & dealer meets',
      },
      {
        id: 'shield-cut',
        label: 'Shield Die-Cut Flag',
        mm: '175 × 240 mm',
        inches: '6.9 × 9.4 in',
        material: '250 Micron Tear-Proof Synthetic',
        bleed: '3 mm Bleed · Custom Contour',
        useCase: 'Long-term outdoor dealer branding',
      },
    ],
  },
  {
    productId: 'tent-card',
    structureType: '3-Panel Creased & Interlocked Counter Tent',
    dimensionFormat: 'Face W × H (Base Flap Folded)',
    artworkFormat: 'Flat 3-Panel Sheet (Front + Back + Base)',
    standardSizes: [
      {
        id: 'cafe-compact',
        label: 'Compact Table Tent',
        mm: '100 × 150 mm',
        inches: '3.9 × 5.9 in',
        material: '350 GSM Art Card + Gloss Lam',
        bleed: '3 mm Bleed · 40 mm Base Lock',
        useCase: 'QR menus, cafés & reception desks',
      },
      {
        id: 'a5-counter',
        label: 'A5 Counter Tent',
        mm: '148 × 210 mm',
        inches: '5.8 × 8.3 in',
        material: '350 GSM Matte Laminated Board',
        bleed: '3 mm Bleed · Die-Cut Lock',
        useCase: 'Pharmacy POS offers & bank desks',
      },
      {
        id: 'slim-menu',
        label: 'Tall Slim Tent',
        mm: '105 × 210 mm',
        inches: '4.1 × 8.3 in',
        material: '400 GSM Art Card + Spot UV',
        bleed: '3 mm Bleed · Bottom Gusset',
        useCase: 'Drink specials & product specs',
      },
      {
        id: 'wide-counter',
        label: 'Wide Landscape Tent',
        mm: '210 × 148 mm',
        inches: '8.3 × 5.8 in',
        material: '350 GSM Interlocked Board',
        bleed: '3 mm Bleed · 50 mm Base Lock',
        useCase: 'Cash counters & hospitality suites',
      },
    ],
  },
  {
    productId: 'standee',
    structureType: 'Retractable Aluminium Roll-Up Cassette & Sunboard Cut-Out',
    dimensionFormat: 'Visual W × H (+ 150 mm Bottom Roll)',
    artworkFormat: 'CMYK Large-Format PDF (150 DPI at 1:1)',
    standardSizes: [
      {
        id: 'rollup-25x6',
        label: 'Standard Roll-Up (2.5 × 6 ft)',
        mm: '762 × 1829 mm',
        inches: '30 × 72 in',
        material: 'PP Matte Synthetic + Alu Base',
        bleed: '150 mm Bottom Cassette Tail',
        useCase: 'Trade shows, clinics & store entrances',
      },
      {
        id: 'rollup-3x6',
        label: 'Wide Roll-Up (3 × 6 ft)',
        mm: '914 × 1829 mm',
        inches: '36 × 72 in',
        material: 'Starflex / Grey-Back Vinyl',
        bleed: '150 mm Bottom Cassette Tail',
        useCase: 'Exhibitions, conferences & lobbies',
      },
      {
        id: 'rollup-tall',
        label: 'Tall Lobby Roll-Up (3 × 6.5 ft)',
        mm: '914 × 2000 mm',
        inches: '36 × 78.7 in',
        material: 'Heavy-Duty Broad Base Cassette',
        bleed: '150 mm Bottom Cassette Tail',
        useCase: 'Airports, malls & corporate foyers',
      },
      {
        id: 'sunboard-cutout',
        label: 'Sunboard Cut-Out (2 × 5 ft)',
        mm: '610 × 1524 mm',
        inches: '24 × 60 in',
        material: '5 mm Sunboard + Folding Easel',
        bleed: '5 mm Die-Cut Path Margin',
        useCase: 'Product-shaped retail floor cut-outs',
      },
    ],
  },
  {
    productId: 'table-top-standee',
    structureType: 'Desktop Mini Roll-Up Cassette / Kappa Easel Display',
    dimensionFormat: 'Visual W × H',
    artworkFormat: 'High-Res CMYK PDF (300 DPI + 50 mm Tail)',
    standardSizes: [
      {
        id: 'mini-a4',
        label: 'Mini Roll-Up (A4)',
        mm: '210 × 297 mm',
        inches: '8.3 × 11.7 in',
        material: 'Silver Mini Cassette + PP Film',
        bleed: '50 mm Bottom Roll Margin',
        useCase: 'Doctor clinics, reception & retail POS',
      },
      {
        id: 'mini-a3',
        label: 'Wide Mini Roll-Up (A3)',
        mm: '297 × 420 mm',
        inches: '11.7 × 16.5 in',
        material: 'Aluminium Mini Cassette + Matte',
        bleed: '50 mm Bottom Roll Margin',
        useCase: 'Exhibition desks & counter launches',
      },
      {
        id: 'kappa-a5',
        label: 'Kappa Easel (A5)',
        mm: '148 × 210 mm',
        inches: '5.8 × 8.3 in',
        material: '1200 GSM Kappa + Back Easel',
        bleed: '15 mm Wrap Turn-In',
        useCase: 'Billing counters & shelf promos',
      },
      {
        id: 'kappa-a4',
        label: 'Kappa Easel (A4)',
        mm: '210 × 297 mm',
        inches: '8.3 × 11.7 in',
        material: '1400 GSM Kappa + Laminated Face',
        bleed: '15 mm Wrap Turn-In',
        useCase: 'Showroom desks & seasonal offers',
      },
    ],
  },
  {
    productId: 'table-calendar',
    structureType: 'Wiro-Bound Desk Calendar on Rigid Triangular Stand',
    dimensionFormat: 'Leaf W × H (+ Base Branding Strip)',
    artworkFormat: '13-Leaf PDF (20 mm Top Wiro Punch Margin)',
    standardSizes: [
      {
        id: 'compact-land',
        label: 'Compact Landscape',
        mm: '210 × 140 mm',
        inches: '8.3 × 5.5 in',
        material: '250 GSM Art + Kappa Tent Stand',
        bleed: '3 mm Bleed · 18 mm Wiro Zone',
        useCase: 'Standard office desks & gifting',
      },
      {
        id: 'exec-wiro',
        label: 'Executive Wiro',
        mm: '230 × 165 mm',
        inches: '9.1 × 6.5 in',
        material: '300 GSM Matte + 30 mm Base Strip',
        bleed: '3 mm Bleed · 18 mm Wiro Zone',
        useCase: 'Corporate client year-end gifting',
      },
      {
        id: 'square-desk',
        label: 'Square Modern Desk',
        mm: '180 × 180 mm',
        inches: '7.1 × 7.1 in',
        material: '300 GSM Texture + Foil Accent',
        bleed: '3 mm Bleed · 18 mm Wiro Zone',
        useCase: 'Design studios & executive desks',
      },
      {
        id: 'portrait-tent',
        label: 'Portrait A5 Desk',
        mm: '148 × 210 mm',
        inches: '5.8 × 8.3 in',
        material: '250 GSM Art + Hardboard Stand',
        bleed: '3 mm Bleed · 18 mm Wiro Zone',
        useCase: 'Pharma physician desks & clinics',
      },
    ],
  },
  {
    productId: 'wall-calendar',
    structureType: 'Single / 6-Sheet / 12-Sheet Metal Rim or Wiro Calendar',
    dimensionFormat: 'W × H',
    artworkFormat: 'CMYK Sheet PDF (15 mm Top Rim / Hanger Zone)',
    standardSizes: [
      {
        id: 'wall-12x18',
        label: 'Compact Wall (12 × 18 in)',
        mm: '305 × 457 mm',
        inches: '12.0 × 18.0 in',
        material: '170 GSM Art Paper + Wiro Hanger',
        bleed: '3 mm Bleed · 15 mm Top Loop',
        useCase: 'Clinic walls & compact offices',
      },
      {
        id: 'wall-15x20',
        label: 'Standard Corporate (15 × 20 in)',
        mm: '381 × 508 mm',
        inches: '15.0 × 20.0 in',
        material: '170 GSM Gloss Art (6 / 12 Sheets)',
        bleed: '3 mm Bleed · Tin Rim / Wiro',
        useCase: 'Distributor & dealer branding',
      },
      {
        id: 'wall-18x23',
        label: 'Executive Wall (18 × 23 in)',
        mm: '457 × 584 mm',
        inches: '18.0 × 23.0 in',
        material: '210 GSM Matte Art + Eyelet Loop',
        bleed: '4 mm Bleed · Heavy Tin Rim',
        useCase: 'Showrooms, warehouses & banks',
      },
      {
        id: 'wall-20x30',
        label: 'Poster Calendar (20 × 30 in)',
        mm: '508 × 762 mm',
        inches: '20.0 × 30.0 in',
        material: '170 GSM Single Sheet + Metal Rim',
        bleed: '4 mm Bleed · 18 mm Rim',
        useCase: 'Trade partners & mass distribution',
      },
    ],
  },
  {
    productId: 'diary',
    structureType: 'Hardbound Casebound Diary with Foil / Blind Deboss',
    dimensionFormat: 'W × H × Spine',
    artworkFormat: 'Cover Spread PDF + 80×50 mm Logo Foil Vector',
    standardSizes: [
      {
        id: 'pocket-diary',
        label: 'Pocket Executive',
        mm: '110 × 165 × 16 mm',
        inches: '4.3 × 6.5 × 0.6 in',
        material: '80 GSM Cream Maplitho + PU Cover',
        bleed: '15 mm Hardcover Wrap',
        useCase: 'Field sales teams & pocket notes',
      },
      {
        id: 'a5-exec',
        label: 'A5 Executive Standard',
        mm: '148 × 210 × 22 mm',
        inches: '5.8 × 8.3 × 0.9 in',
        material: 'PU Leather / Linen + Ribbon Marker',
        bleed: '15 mm Hardcover Wrap',
        useCase: 'Most popular corporate gifting size',
      },
      {
        id: 'b5-manager',
        label: 'B5 Manager Edition',
        mm: '176 × 250 × 24 mm',
        inches: '6.9 × 9.8 × 0.9 in',
        material: '368 Dated Pages + Foil Deboss',
        bleed: '18 mm Hardcover Wrap',
        useCase: 'Leadership planners & board kits',
      },
      {
        id: 'a4-planner',
        label: 'A4 Conference Journal',
        mm: '210 × 297 × 22 mm',
        inches: '8.3 × 11.7 × 0.9 in',
        material: '90 GSM Uncoated + Rigid Linen Board',
        bleed: '18 mm Hardcover Wrap',
        useCase: 'Medical conferences & training logs',
      },
    ],
  },
  {
    productId: 'gum-writing-pad',
    structureType: 'Top-Gummed Tear-Off Notepad with Rigid Backing Board',
    dimensionFormat: 'W × H (50 / 100 Sheets)',
    artworkFormat: 'Single Leaf PDF (12 mm Top Gum Margin)',
    standardSizes: [
      {
        id: 'a6-memo',
        label: 'A6 Pocket Memo',
        mm: '105 × 148 mm',
        inches: '4.1 × 5.8 in',
        material: '80 GSM Maplitho (50 Sheets)',
        bleed: '3 mm Bleed · 10 mm Header Safe',
        useCase: 'Hospital bedside & reception slips',
      },
      {
        id: 'a5-hotel',
        label: 'A5 Desk / Hotel Pad',
        mm: '148 × 210 mm',
        inches: '5.8 × 8.3 in',
        material: '90 GSM Uncoated + 350 GSM Back',
        bleed: '3 mm Bleed · 12 mm Top Gum',
        useCase: 'Hotel rooms, clinics & doctor pads',
      },
      {
        id: 'b5-seminar',
        label: 'B5 Seminar Pad',
        mm: '176 × 250 mm',
        inches: '6.9 × 9.8 in',
        material: '100 GSM Maplitho (100 Sheets)',
        bleed: '3 mm Bleed · 12 mm Top Gum',
        useCase: 'Workshops & corporate welcome kits',
      },
      {
        id: 'a4-conference',
        label: 'A4 Conference Pad',
        mm: '210 × 297 mm',
        inches: '8.3 × 11.7 in',
        material: '90 GSM Uncoated + 400 GSM Back',
        bleed: '3 mm Bleed · 15 mm Top Gum',
        useCase: 'Boardrooms & legal/executive desks',
      },
    ],
  },
  {
    productId: 'pen',
    structureType: 'Promotional Click / Twist Pen Imprint Zones',
    dimensionFormat: 'Print Area W × H',
    artworkFormat: '100% Vector EPS / AI / PDF (Outlined Text)',
    standardSizes: [
      {
        id: 'plastic-barrel',
        label: 'Plastic Click Barrel',
        mm: '45 × 7 mm',
        inches: '1.8 × 0.28 in',
        material: 'ABS Plastic · Screen / UV Print',
        bleed: '0.3 mm Min Stroke Weight',
        useCase: 'Trade shows, clinics & mass branding',
      },
      {
        id: 'metal-laser',
        label: 'Metal Executive Barrel',
        mm: '40 × 6 mm',
        inches: '1.6 × 0.24 in',
        material: 'Anodized Brass / Matte Metal · Laser',
        bleed: '0.25 mm Min Stroke Weight',
        useCase: 'Corporate gift sets with diaries',
      },
      {
        id: 'clip-zone',
        label: 'Wide Clip Print Zone',
        mm: '25 × 4 mm',
        inches: '1.0 × 0.16 in',
        material: 'Pad Print / Full-Colour UV',
        bleed: 'Centered Icon / Short Wordmark',
        useCase: 'Pocket-visible brand logo placement',
      },
      {
        id: 'wrap-360',
        label: '360° Full-Wrap Barrel',
        mm: '80 × 28 mm',
        inches: '3.1 × 1.1 in',
        material: 'Rotary CMYK + White UV Print',
        bleed: '2 mm Seam Margin',
        useCase: 'Full-colour brand patterns & campaigns',
      },
    ],
  },
];

export function getMockupByProductId(
  productId: string,
): ProductMockupSpec | undefined {
  return PRODUCT_MOCKUPS.find((spec) => spec.productId === productId);
}

export function formatMockupDimensions(
  size: StandardSizeOption,
  unit: SizeUnit,
): string {
  return unit === 'mm' ? size.mm : size.inches;
}

export function buildDielineSvg(
  productName: string,
  spec: ProductMockupSpec,
  size: StandardSizeOption,
  unit: SizeUnit,
): string {
  const dimText = formatMockupDimensions(size, unit);
  const safeName = productName.replace(/[<>&"']/g, '');
  const safeSizeLabel = size.label.replace(/[<>&"']/g, '');
  const safeDim = dimText.replace(/[<>&"']/g, '');
  const safeMaterial = size.material.replace(/[<>&"']/g, '');
  const safeBleed = size.bleed.replace(/[<>&"']/g, '');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560" width="800" height="560">
  <rect width="800" height="560" fill="#FAF8F4" />
  <rect x="24" y="24" width="752" height="512" fill="none" stroke="#111318" stroke-width="1.5" />
  <!-- CMYK Color Bars -->
  <rect x="24" y="24" width="40" height="6" fill="#00A8E8" />
  <rect x="64" y="24" width="40" height="6" fill="#D8006C" />
  <rect x="104" y="24" width="40" height="6" fill="#F7D117" />
  <rect x="144" y="24" width="40" height="6" fill="#111318" />

  <!-- Header Spec Block -->
  <text x="44" y="64" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="#111318">${safeName.toUpperCase()} — STANDARD DIELINE MOCKUP</text>
  <text x="44" y="88" font-family="monospace" font-size="13" fill="#D8006C">${safeSizeLabel} (${safeDim}) | ${safeMaterial}</text>

  <!-- Bleed / Cut / Fold Blueprint Frame -->
  <rect x="130" y="130" width="540" height="300" fill="#FFFFFF" stroke="#D8006C" stroke-width="1.5" stroke-dasharray="6 4" />
  <rect x="150" y="150" width="500" height="260" fill="none" stroke="#111318" stroke-width="2.5" />
  <rect x="170" y="170" width="460" height="220" fill="none" stroke="#00A8E8" stroke-width="1.5" stroke-dasharray="4 4" />

  <!-- Crosshair Guides -->
  <line x1="400" y1="120" x2="400" y2="440" stroke="#111318" stroke-opacity="0.2" stroke-width="1" stroke-dasharray="3 3" />
  <line x1="120" y1="280" x2="680" y2="280" stroke="#111318" stroke-opacity="0.2" stroke-width="1" stroke-dasharray="3 3" />

  <!-- Dimension Label -->
  <text x="400" y="274" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#111318">${safeDim}</text>
  <text x="400" y="298" text-anchor="middle" font-family="monospace" font-size="12" fill="#4B5563">${spec.dimensionFormat} · ${safeBleed}</text>

  <!-- Legend & Footer -->
  <line x1="44" y1="478" x2="72" y2="478" stroke="#111318" stroke-width="2.5" />
  <text x="80" y="482" font-family="monospace" font-size="11" fill="#111318">CUT LINE</text>
  <line x1="168" y1="478" x2="196" y2="478" stroke="#00A8E8" stroke-width="1.5" stroke-dasharray="4 4" />
  <text x="204" y="482" font-family="monospace" font-size="11" fill="#111318">FOLD / SAFE</text>
  <line x1="306" y1="478" x2="334" y2="478" stroke="#D8006C" stroke-width="1.5" stroke-dasharray="6 4" />
  <text x="342" y="482" font-family="monospace" font-size="11" fill="#111318">BLEED</text>

  <text x="756" y="514" text-anchor="end" font-family="monospace" font-size="11" fill="#525866">Excel Print and Packs Pvt. Ltd. · ${spec.artworkFormat}</text>
</svg>`;
}
```

### File: `src/pages/ClientsPage.tsx`

```tsx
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
```

### File: `src/pages/ContactPage.tsx`

```tsx
import React, { useEffect, useState } from 'react';
import { Box, CheckCircle2, Clock, FileText } from 'lucide-react';
import {
  CONTACT_REASONS,
  ContactFormValues,
  validateContactForm,
} from '../data/catalog';

interface ContactPageProps {
  prefillMessage?: string;
}

const INITIAL_FORM: ContactFormValues = {
  name: '',
  company: '',
  email: '',
  phone: '',
  reason: '',
  message: '',
};

export function ContactPage({ prefillMessage = '' }: ContactPageProps) {
  const [values, setValues] = useState<ContactFormValues>({
    ...INITIAL_FORM,
    reason: prefillMessage ? 'Request a quote' : '',
    message: prefillMessage,
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormValues, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefillMessage) {
      setValues((prev) => ({
        ...prev,
        reason: prev.reason || 'Request a quote',
        message: prefillMessage,
      }));
    }
  }, [prefillMessage]);

  const handleChange = (
    field: keyof ContactFormValues,
    nextValue: string,
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateContactForm(values);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmitError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !payload?.ok) {
        setSubmitError(
          payload?.error ||
            'Unable to send your enquiry right now. Please try again shortly.',
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError(
        'Unable to reach the server right now. Please try again shortly.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_FORM);
    setErrors({});
    setSubmitError(null);
    setSubmitted(false);
  };

  return (
    <div>
      {/* Dotted Halftone Page Hero */}
      <section className="bg-halftone-dots border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-10 sm:py-20">
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.22em] text-[#D8006C]">
            Contact us
          </p>
          <h1 className="mt-3 sm:mt-4 font-display font-black text-3xl sm:text-6xl leading-[0.98] tracking-tight uppercase max-w-3xl text-[#111318] dark:text-[#FAF8F4] text-balance">
            Let&apos;s make something{' '}
            <span className="text-[#D8006C]">great.</span>
          </h1>
          <p className="mt-4 sm:mt-5 text-sm sm:text-lg leading-relaxed text-[#4B5563] dark:text-[#D1D5DB] max-w-xl">
            Tell us about your print or packaging requirement and our team will
            get back to you.
          </p>
        </div>
      </section>

      {/* Two-Column Contact Section */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 py-10 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
          {/* Left Column: What happens next */}
          <div className="lg:col-span-5">
            <h2 className="font-display font-black text-2xl sm:text-3xl tracking-tight uppercase text-[#111318] dark:text-[#FAF8F4]">
              What happens next
            </h2>

            <div className="mt-6 sm:mt-8 space-y-5 sm:space-y-7">
              <div className="flex items-start gap-3.5 sm:gap-4">
                <div
                  className="w-10 h-10 sm:w-11 sm:h-11 bg-[#F7D117] text-[#111318] flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-base uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4]">
                    Quick response
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                    Our team replies to every enquiry promptly.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 sm:gap-4">
                <div
                  className="w-10 h-10 sm:w-11 sm:h-11 bg-[#F7D117] text-[#111318] flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-base uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4]">
                    Clear quotes
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                    Detailed pricing based on size, stock and finish.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 sm:gap-4">
                <div
                  className="w-10 h-10 sm:w-11 sm:h-11 bg-[#F7D117] text-[#111318] flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Box className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-base uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4]">
                    Samples first
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                    Dummies and digital proofs before bulk production.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form Card with Signature Magenta Offset Shadow */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-[#181B22] border-2 border-[#111318] dark:border-[#FAF8F4]/30 shadow-[4px_4px_0px_#D8006C] sm:shadow-[6px_6px_0px_#D8006C] p-5 sm:p-10">
              {submitted ? (
                <div
                  role="status"
                  className="py-8 space-y-5"
                >
                  <div className="w-12 h-12 bg-[#F7D117] text-[#111318] flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4]">
                    Enquiry sent
                  </h3>
                  <p className="text-base leading-relaxed text-[#4B5563] dark:text-[#D1D5DB]">
                    Thank you, <strong>{values.name}</strong> ({values.company}
                    ). Your enquiry regarding <strong>{values.reason}</strong>{' '}
                    has been sent to our team and we will reply to{' '}
                    <strong>{values.email}</strong> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-6 py-3.5 bg-[#111318] hover:bg-black dark:bg-[#FAF8F4] dark:text-[#111318] text-white font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#FAF8F4]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Rahul Sharma"
                        className="mt-2 w-full px-3.5 py-2.5 bg-white dark:bg-[#111318] border border-[#111318]/25 dark:border-[#FAF8F4]/25 text-sm text-[#111318] dark:text-[#FAF8F4] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#D8006C]"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#D8006C] font-medium">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#FAF8F4]"
                      >
                        Company name
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={values.company}
                        onChange={(e) => handleChange('company', e.target.value)}
                        placeholder="Acme Foods Pvt. Ltd."
                        className="mt-2 w-full px-3.5 py-2.5 bg-white dark:bg-[#111318] border border-[#111318]/25 dark:border-[#FAF8F4]/25 text-sm text-[#111318] dark:text-[#FAF8F4] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#D8006C]"
                      />
                      {errors.company && (
                        <p className="mt-1.5 text-xs text-[#D8006C] font-medium">
                          {errors.company}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#FAF8F4]"
                      >
                        Email ID
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="rahul@example.com"
                        className="mt-2 w-full px-3.5 py-2.5 bg-white dark:bg-[#111318] border border-[#111318]/25 dark:border-[#FAF8F4]/25 text-sm text-[#111318] dark:text-[#FAF8F4] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#D8006C]"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#D8006C] font-medium">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#FAF8F4]"
                      >
                        Phone number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="+91 98765 43210"
                        className="mt-2 w-full px-3.5 py-2.5 bg-white dark:bg-[#111318] border border-[#111318]/25 dark:border-[#FAF8F4]/25 text-sm text-[#111318] dark:text-[#FAF8F4] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#D8006C]"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#D8006C] font-medium">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-reason"
                      className="block font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#FAF8F4]"
                    >
                      Reason for contacting
                    </label>
                    <select
                      id="contact-reason"
                      value={values.reason}
                      onChange={(e) => handleChange('reason', e.target.value)}
                      className="mt-2 w-full px-3.5 py-2.5 bg-white dark:bg-[#111318] border border-[#111318]/25 dark:border-[#FAF8F4]/25 text-sm text-[#111318] dark:text-[#FAF8F4] focus:outline-none focus:border-[#D8006C]"
                    >
                      <option value="">Select a reason</option>
                      {CONTACT_REASONS.map((reason) => (
                        <option key={reason} value={reason}>
                          {reason}
                        </option>
                      ))}
                    </select>
                    {errors.reason && (
                      <p className="mt-1.5 text-xs text-[#D8006C] font-medium">
                        {errors.reason}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#FAF8F4]"
                    >
                      Message{' '}
                      <span className="font-normal text-[#6B7280]">
                        (optional)
                      </span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Tell us about the product, quantity and timeline"
                      className="mt-2 w-full px-3.5 py-2.5 bg-white dark:bg-[#111318] border border-[#111318]/25 dark:border-[#FAF8F4]/25 text-sm text-[#111318] dark:text-[#FAF8F4] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#D8006C]"
                    />
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="p-4 border border-[#D8006C] bg-[#D8006C]/5"
                    >
                      <p className="text-xs leading-relaxed text-[#111318] dark:text-[#FAF8F4]">
                        {submitError}
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto px-8 py-4 bg-[#D8006C] hover:bg-[#B8005B] disabled:opacity-60 disabled:cursor-not-allowed text-white font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                  >
                    {submitting ? 'Sending enquiry...' : 'Send enquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
```

### File: `src/pages/HomePage.tsx`

```tsx
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CLIENTS, PRODUCTS, SERVICES } from '../data/catalog';
import { AppRoute } from '../components/Navbar';
import { CtaBanner } from '../components/CtaBanner';
import { ProductVisual } from '../components/ProductVisual';
import { ClientLogo } from '../components/ClientLogos';

interface HomePageProps {
  onNavigate: (path: AppRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredProducts = PRODUCTS.filter((p) => p.featured);

  return (
    <div>
      {/* Dotted Halftone Hero Split */}
      <section className="bg-halftone-dots">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="font-mono-tech text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#D8006C]">
                Printing • Packaging • Promotion
              </p>
              <h1 className="mt-4 sm:mt-5 font-display font-black text-[42px] sm:text-6xl xl:text-[68px] leading-[0.96] tracking-tight uppercase text-[#111318] dark:text-[#FAF8F4] text-balance">
                We Print.
                <br />
                We <span className="text-[#D8006C]">Pack.</span>
                <br />
                We{' '}
                <span className="inline-block bg-[#F7D117] text-[#111318] px-2.5 sm:px-3 py-0.5 mt-1">
                  Excel.
                </span>
              </h1>
              <p className="mt-5 sm:mt-7 text-sm sm:text-lg leading-relaxed text-[#4B5563] dark:text-[#D1D5DB] max-w-xl">
                Excel Print and Packs Pvt. Ltd. delivers sharp offset printing,
                premium monocartons, rigid boxes and corrugated packaging — plus
                every piece of marketing print your brand needs.
              </p>
              <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/products')}
                  className="inline-flex items-center gap-2.5 sm:gap-3 px-5 py-3.5 sm:px-6 sm:py-4 bg-[#111318] hover:bg-black dark:bg-[#FAF8F4] dark:hover:bg-white text-[#FAF8F4] dark:text-[#111318] font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <span>View Products</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center justify-center px-5 py-3.5 sm:px-6 sm:py-4 border-2 border-[#111318] dark:border-[#FAF8F4] text-[#111318] dark:text-[#FAF8F4] hover:bg-[#111318]/5 dark:hover:bg-[#FAF8F4]/10 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  Get a Quote
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#111318]/15 dark:border-[#FAF8F4]/15 bg-[#111318]">
                <img
                  src="/src/assets/images/hero_packaging_showcase_1797668491122.jpg"
                  alt="Curated custom printed monocartons, rigid gift box, carry bag, catalogue and Pantone swatches by Excel Print and Packs"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 bg-[#D8006C] text-white px-4 py-3 sm:px-6 sm:py-4">
                  <div className="font-display font-black text-xl sm:text-3xl leading-none">
                    Custom
                  </div>
                  <div className="mt-1 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-white/90">
                    Print &amp; Packaging
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark KPI Strip */}
      <section className="bg-[#111318] text-[#FAF8F4] border-y border-white/10">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/12">
          <div className="py-5 sm:py-8 lg:py-9 pr-3 md:pr-5">
            <div className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#D8006C] tabular-nums">
              21+
            </div>
            <div className="mt-1.5 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] lg:tracking-[0.18em] text-[#9CA3AF]">
              Product Types
            </div>
          </div>
          <div className="py-5 sm:py-8 lg:py-9 pl-3 md:px-5 lg:px-6">
            <div className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#D8006C] tabular-nums">
              6
            </div>
            <div className="mt-1.5 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] lg:tracking-[0.18em] text-[#9CA3AF]">
              Core Services
            </div>
          </div>
          <div className="py-5 sm:py-8 lg:py-9 pr-3 md:px-5 lg:px-6">
            <div className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#D8006C]">
              CMYK+
            </div>
            <div className="mt-1.5 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] lg:tracking-[0.18em] text-[#9CA3AF]">
              Spot &amp; Pantone
            </div>
          </div>
          <div className="py-5 sm:py-8 lg:py-9 pl-3 md:pl-5 lg:pl-6">
            <div className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#D8006C] tabular-nums">
              1
            </div>
            <div className="mt-1.5 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] lg:tracking-[0.18em] text-[#9CA3AF]">
              Roof, End to End
            </div>
          </div>
        </div>
        <div className="border-t border-white/12 bg-[#171A21]">
          <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3.5 sm:py-4 flex flex-wrap items-center justify-center sm:justify-between gap-2.5 sm:gap-3">
            <span className="inline-block bg-[#F7D117] text-[#111318] font-mono-tech text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] px-2.5 py-1">
              Scale &amp; Speed
            </span>
            <p className="font-display font-bold text-sm sm:text-lg tracking-wide text-[#FAF8F4] text-center sm:text-left">
              Production Capacity: 5 Lakh Monocarton Boxes/Day
            </p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 sm:pb-8 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
          <h2 className="font-display font-black text-[28px] sm:text-5xl tracking-tight uppercase leading-[1.02] text-balance">
            Packaging that
            <br />
            <span className="text-[#D8006C]">sells itself.</span>
          </h2>
          <a
            href="/products"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/products');
            }}
            className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C] transition-colors whitespace-nowrap shrink-0"
          >
            <span>All 21 Products</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {featuredProducts.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => onNavigate('/products')}
              className="group text-left bg-white dark:bg-[#181B22] border border-[#111318]/12 dark:border-[#FAF8F4]/12 hover:border-[#D8006C] transition-colors cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFECE4] dark:bg-[#1E222B]">
                <span className="absolute top-0 left-0 z-10 bg-[#111318] text-white font-mono-tech text-xs font-semibold px-2.5 py-1">
                  {product.number}
                </span>
                <ProductVisual product={product} />
              </div>
              <div className="p-4 sm:p-5 flex-1 flex flex-col">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#D8006C]">
                  {product.category}
                </span>
                <h3 className="mt-1.5 font-display font-black text-lg sm:text-xl uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4]">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                  {product.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Our Services Preview */}
      <section className="border-t border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-white dark:bg-[#15181F]">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 sm:pb-8 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
            <div>
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#D8006C]">
                Our Services
              </p>
              <h2 className="mt-2 font-display font-black text-[28px] sm:text-5xl tracking-tight uppercase">
                Built in-house.
              </h2>
            </div>
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services');
              }}
              className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="divide-y divide-[#111318]/12 dark:divide-[#FAF8F4]/12">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/services');
                }}
                className="group py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-2.5 sm:gap-4 items-center hover:bg-[#FAF8F4] dark:hover:bg-[#1B1F28] px-2 -mx-2 sm:px-3 sm:-mx-3 transition-colors"
              >
                <div className="md:col-span-1 font-mono-tech text-sm font-bold text-[#D8006C]">
                  {service.number}
                </div>
                <div className="md:col-span-4 font-display font-black text-lg sm:text-xl uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4] group-hover:text-[#D8006C] transition-colors">
                  {service.title}
                </div>
                <div className="md:col-span-6 text-sm sm:text-base text-[#4B5563] dark:text-[#9CA3AF]">
                  {service.summary}
                </div>
                <div className="md:col-span-1 flex md:justify-end text-[#111318] dark:text-[#FAF8F4] group-hover:text-[#D8006C] transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Clients Preview */}
      <section className="border-t border-[#111318]/12 dark:border-[#FAF8F4]/12">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 sm:pb-8 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
            <div>
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#D8006C]">
                Our Clients
              </p>
              <h2 className="mt-2 font-display font-black text-[28px] sm:text-4xl tracking-tight uppercase">
                Trusted by leading brands.
              </h2>
            </div>
            <a
              href="/clients"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/clients');
              }}
              className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Client Roster</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {CLIENTS.map((client) => (
              <a
                key={client.id}
                href="/clients"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/clients');
                }}
                className="group bg-white dark:bg-[#181B22] border border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C] flex flex-col overflow-hidden transition-colors"
              >
                <div className="h-28 sm:h-32 w-full bg-white px-6 py-4 flex items-center justify-center border-b border-[#111318]/10 dark:border-[#FAF8F4]/10">
                  <ClientLogo clientId={client.id} size="lg" />
                </div>
                <div className="p-4 sm:p-5 text-center flex-1 flex flex-col justify-center">
                  <div className="font-display font-black text-base sm:text-lg uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4] group-hover:text-[#D8006C] transition-colors">
                    {client.name}
                  </div>
                  <div className="mt-0.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#525866] dark:text-[#9CA3AF]">
                    {client.sector}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner onNavigate={onNavigate} />
    </div>
  );
}
```

### File: `src/pages/MockupsPage.tsx`

```tsx
import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Box,
  Download,
  Image as ImageIcon,
  Layers,
  Maximize2,
  Ruler,
  X,
} from 'lucide-react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  ProductCategory,
  ProductItem,
  filterProductsByCategory,
  getCategoryCounts,
} from '../data/catalog';
import {
  SizeUnit,
  buildDielineSvg,
  formatMockupDimensions,
  getMockupByProductId,
} from '../data/mockups';
import { AppRoute } from '../components/Navbar';
import { CtaBanner } from '../components/CtaBanner';
import { MockupVisual } from '../components/MockupVisual';
import { Mockup3DStudio } from '../components/Mockup3DStudio';

interface MockupsPageProps {
  onNavigate: (path: AppRoute, prefill?: string) => void;
}

function triggerSvgDownload(filename: string, svgMarkup: string) {
  const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function MockupsPage({ onNavigate }: MockupsPageProps) {
  const [studioMode, setStudioMode] = useState<'2d' | '3d'>('2d');
  const [studioProductId, setStudioProductId] = useState<string>(PRODUCTS[0].id);
  const [selectedCategory, setSelectedCategory] = useState<
    ProductCategory | 'All'
  >('All');
  const [unit, setUnit] = useState<SizeUnit>('mm');
  const [globalViewMode, setGlobalViewMode] = useState<'blueprint' | 'photo'>(
    'blueprint',
  );
  const [cardViewOverrides, setCardViewOverrides] = useState<
    Record<string, 'blueprint' | 'photo'>
  >({});
  const [selectedSizeByProduct, setSelectedSizeByProduct] = useState<
    Record<string, string>
  >({});
  const [modalProduct, setModalProduct] = useState<ProductItem | null>(null);

  const openProductIn3D = (productId: string, sizeId?: string) => {
    setStudioProductId(productId);
    if (sizeId) {
      setSelectedSizeByProduct((prev) => ({ ...prev, [productId]: sizeId }));
    }
    setStudioMode('3d');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const counts = getCategoryCounts(PRODUCTS);

  useEffect(() => {
    if (!modalProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalProduct(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalProduct]);

  const categoriesToRender =
    selectedCategory === 'All'
      ? PRODUCT_CATEGORIES
      : [selectedCategory];

  const getSelectedSize = (productId: string) => {
    const spec = getMockupByProductId(productId);
    if (!spec) return null;
    const chosenId = selectedSizeByProduct[productId];
    return (
      spec.standardSizes.find((s) => s.id === chosenId) ??
      spec.standardSizes[0]
    );
  };

  const getCardViewMode = (productId: string) =>
    cardViewOverrides[productId] ?? globalViewMode;

  const toggleCardView = (productId: string) => {
    const current = getCardViewMode(productId);
    setCardViewOverrides((prev) => ({
      ...prev,
      [productId]: current === 'blueprint' ? 'photo' : 'blueprint',
    }));
  };

  const modalSpec = modalProduct ? getMockupByProductId(modalProduct.id) : null;
  const modalSelectedSize = modalProduct
    ? getSelectedSize(modalProduct.id)
    : null;

  return (
    <div>
      {/* Dotted Halftone Page Hero (compact in 3D mode so studio sits above the fold) */}
      <section className="bg-halftone-dots border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
        <div
          className={`max-w-[1600px] mx-auto px-4 sm:px-6 ${
            studioMode === '3d'
              ? 'py-5 sm:py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4'
              : 'py-10 sm:py-16 lg:py-20'
          }`}
        >
          <div>
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.22em] text-[#D8006C]">
              {PRODUCTS.length} Products · Standard Dielines &amp; Interactive 3D
            </p>
            <h1
              className={`mt-2 font-display font-black uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4] text-balance ${
                studioMode === '3d'
                  ? 'text-2xl sm:text-4xl leading-tight'
                  : 'text-3xl sm:text-5xl lg:text-6xl leading-[0.98] max-w-4xl'
              }`}
            >
              Mockups &amp; <span className="text-[#D8006C]">3D box preview</span>{' '}
              for every product.
            </h1>
            {studioMode === '2d' && (
              <p className="mt-4 sm:mt-5 text-sm sm:text-lg leading-relaxed text-[#4B5563] dark:text-[#D1D5DB] max-w-2xl">
                Compare industry-standard dimensions across all 21 products, download
                SVG dieline templates, or upload your photos into our interactive 3D
                Mockup Studio to inspect how your packaging looks in real time.
              </p>
            )}
          </div>

          <div
            className={`flex flex-wrap items-center gap-3 ${
              studioMode === '3d' ? 'shrink-0' : 'mt-6'
            }`}
          >
            <button
              type="button"
              onClick={() => setStudioMode('3d')}
              className={`inline-flex items-center gap-2.5 px-5 py-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                studioMode === '3d'
                  ? 'bg-[#111318] text-white dark:bg-[#FAF8F4] dark:text-[#111318]'
                  : 'bg-[#D8006C] hover:bg-[#B8005B] text-white'
              }`}
            >
              <Box className="w-4 h-4" />
              <span>3D Mockup Studio (Add Photos)</span>
            </button>
            <button
              type="button"
              onClick={() => setStudioMode('2d')}
              className={`inline-flex items-center gap-2.5 px-5 py-3 border-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                studioMode === '2d'
                  ? 'border-[#111318] bg-[#111318] text-white dark:border-[#FAF8F4] dark:bg-[#FAF8F4] dark:text-[#111318]'
                  : 'border-[#111318]/25 dark:border-[#FAF8F4]/25 text-[#111318] dark:text-[#FAF8F4] hover:border-[#D8006C]'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>2D Dielines &amp; Sizes</span>
            </button>
          </div>
        </div>
      </section>

      {/* Mode Content: 3D Mockup Studio OR 2D Dieline Grid */}
      {studioMode === '3d' ? (
        <section className="max-w-[1600px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <Mockup3DStudio
            selectedProductId={studioProductId}
            selectedSizeId={getSelectedSize(studioProductId)?.id ?? ''}
            unit={unit}
            onSelectProduct={(nextPid, defaultSizeId) => {
              setStudioProductId(nextPid);
              setSelectedSizeByProduct((prev) => ({
                ...prev,
                [nextPid]: defaultSizeId,
              }));
            }}
            onSelectSize={(pid, sid) =>
              setSelectedSizeByProduct((prev) => ({ ...prev, [pid]: sid }))
            }
            onChangeUnit={setUnit}
            onNavigate={onNavigate}
          />
        </section>
      ) : (
        <>
          {/* Filter & Controls Toolbar */}
          <section className="border-b border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-white/80 dark:bg-[#15181F]">
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3.5 sm:py-4 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
              {/* Category Filters */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('All')}
                  className={`px-3 py-1.5 sm:px-4 sm:py-2 font-mono-tech text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    selectedCategory === 'All'
                      ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                      : 'bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/20 dark:border-[#FAF8F4]/20 hover:border-[#D8006C]'
                  }`}
                >
                  All ({PRODUCTS.length})
                </button>
                {PRODUCT_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3 py-1.5 sm:px-4 sm:py-2 font-mono-tech text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                          : 'bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/20 dark:border-[#FAF8F4]/20 hover:border-[#D8006C]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {/* Unit & Preview Mode Switchers */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <div
                  className="inline-flex border border-[#111318]/20 dark:border-[#FAF8F4]/20 bg-white dark:bg-[#181B22]"
                  role="group"
                  aria-label="Measurement unit"
                >
                  <button
                    type="button"
                    onClick={() => setUnit('mm')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      unit === 'mm'
                        ? 'bg-[#D8006C] text-white'
                        : 'text-[#111318] dark:text-[#FAF8F4] hover:bg-[#111318]/5 dark:hover:bg-[#FAF8F4]/10'
                    }`}
                  >
                    <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>mm</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnit('in')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      unit === 'in'
                        ? 'bg-[#D8006C] text-white'
                        : 'text-[#111318] dark:text-[#FAF8F4] hover:bg-[#111318]/5 dark:hover:bg-[#FAF8F4]/10'
                    }`}
                  >
                    <span>inches</span>
                  </button>
                </div>

                <div
                  className="inline-flex border border-[#111318]/20 dark:border-[#FAF8F4]/20 bg-white dark:bg-[#181B22]"
                  role="group"
                  aria-label="Mockup view mode"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setGlobalViewMode('blueprint');
                      setCardViewOverrides({});
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      globalViewMode === 'blueprint'
                        ? 'bg-[#111318] text-white dark:bg-[#FAF8F4] dark:text-[#111318]'
                        : 'text-[#111318] dark:text-[#FAF8F4] hover:bg-[#111318]/5 dark:hover:bg-[#FAF8F4]/10'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Dieline</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setGlobalViewMode('photo');
                      setCardViewOverrides({});
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      globalViewMode === 'photo'
                        ? 'bg-[#111318] text-white dark:bg-[#FAF8F4] dark:text-[#111318]'
                        : 'text-[#111318] dark:text-[#FAF8F4] hover:bg-[#111318]/5 dark:hover:bg-[#FAF8F4]/10'
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Photo</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Categorised Mockup Cards */}
          <section className="max-w-[1600px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-12 sm:space-y-16">
        {categoriesToRender.map((category) => {
          const items = filterProductsByCategory(PRODUCTS, category);
          const itemCount = String(counts[category]).padStart(2, '0');
          return (
            <div key={category}>
              <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
                <h2 className="font-display font-black text-xl sm:text-4xl tracking-tight uppercase text-[#111318] dark:text-[#FAF8F4]">
                  {category}
                </h2>
                <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#525866] dark:text-[#9CA3AF] shrink-0 tabular-nums">
                  {itemCount} mockups
                </span>
              </div>

              <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                {items.map((product) => {
                  const spec = getMockupByProductId(product.id);
                  const selectedSize = getSelectedSize(product.id);
                  if (!spec || !selectedSize) return null;

                  const viewMode = getCardViewMode(product.id);
                  const activeDimensions = formatMockupDimensions(
                    selectedSize,
                    unit,
                  );

                  return (
                    <article
                      key={product.id}
                      data-testid={`mockup-card-${product.id}`}
                      className="bg-white dark:bg-[#181B22] border border-[#111318]/12 dark:border-[#FAF8F4]/12 hover:border-[#D8006C] transition-colors flex flex-col"
                    >
                      {/* Top Visual Stage: Structural Dieline or Photo */}
                      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
                        <span className="absolute top-0 left-0 z-20 bg-[#111318] text-white font-mono-tech text-xs font-semibold px-3 py-1.5 tabular-nums">
                          {product.number}
                        </span>

                        <div className="absolute top-2.5 right-2.5 z-20 flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openProductIn3D(product.id, selectedSize.id)}
                            aria-label={`Open ${product.name} in 3D Studio`}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#D8006C] hover:bg-[#B8005B] text-white font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer"
                          >
                            <Box className="w-3.5 h-3.5" />
                            <span>3D View</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleCardView(product.id)}
                            aria-label={
                              viewMode === 'blueprint'
                                ? `Show product photo for ${product.name}`
                                : `Show dieline mockup for ${product.name}`
                            }
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white/95 dark:bg-[#111318]/90 text-[#111318] dark:text-[#FAF8F4] border border-[#111318]/20 dark:border-[#FAF8F4]/25 hover:border-[#D8006C] hover:text-[#D8006C] font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer"
                          >
                            {viewMode === 'blueprint' ? (
                              <>
                                <ImageIcon className="w-3.5 h-3.5" />
                                <span>Photo</span>
                              </>
                            ) : (
                              <>
                                <Layers className="w-3.5 h-3.5" />
                                <span>Dieline</span>
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => setModalProduct(product)}
                            aria-label={`Open full size chart for ${product.name}`}
                            className="inline-flex items-center justify-center w-8 h-8 bg-white/95 dark:bg-[#111318]/90 text-[#111318] dark:text-[#FAF8F4] border border-[#111318]/20 dark:border-[#FAF8F4]/25 hover:border-[#D8006C] hover:text-[#D8006C] transition-colors cursor-pointer"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <MockupVisual
                          product={product}
                          spec={spec}
                          selectedSize={selectedSize}
                          unit={unit}
                          viewMode={viewMode}
                        />
                      </div>

                      {/* Details & Interactive Standard Size Presets */}
                      <div className="p-4 sm:p-6 flex-1 flex flex-col">
                        <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF]">
                          <span className="text-[#D8006C] font-semibold">
                            {product.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{spec.dimensionFormat}</span>
                        </div>

                        <h3 className="mt-1.5 font-display font-black text-xl sm:text-2xl uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4]">
                          {product.name}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-[#4B5563] dark:text-[#9CA3AF]">
                          {spec.structureType}
                        </p>

                        {/* 4 Standard Size Options */}
                        <div className="mt-4">
                          <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#525866] dark:text-[#9CA3AF] mb-2">
                            Standard Sizes
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {spec.standardSizes.map((size) => {
                              const isSelected = size.id === selectedSize.id;
                              return (
                                <button
                                  key={size.id}
                                  type="button"
                                  onClick={() =>
                                    setSelectedSizeByProduct((prev) => ({
                                      ...prev,
                                      [product.id]: size.id,
                                    }))
                                  }
                                  className={`text-left px-3 py-2.5 border transition-colors cursor-pointer ${
                                    isSelected
                                      ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                                      : 'bg-[#FAF8F4] dark:bg-[#14171E] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/15 dark:border-[#FAF8F4]/15 hover:border-[#D8006C]'
                                  }`}
                                >
                                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] opacity-80 truncate">
                                    {size.label}
                                  </div>
                                  <div className="mt-0.5 font-mono-tech text-xs font-bold tabular-nums truncate">
                                    {formatMockupDimensions(size, unit)}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Selected Size Technical Specs */}
                        <dl className="mt-4 pt-3.5 border-t border-[#111318]/10 dark:border-[#FAF8F4]/10 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs">
                          <div>
                            <dt className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF]">
                              Material / Stock
                            </dt>
                            <dd className="mt-0.5 font-medium text-[#111318] dark:text-[#FAF8F4]">
                              {selectedSize.material}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF]">
                              Bleed &amp; Margin
                            </dt>
                            <dd className="mt-0.5 font-medium text-[#111318] dark:text-[#FAF8F4]">
                              {selectedSize.bleed}
                            </dd>
                          </div>
                          <div className="sm:col-span-2">
                            <dt className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF]">
                              Typical Application
                            </dt>
                            <dd className="mt-0.5 text-[#4B5563] dark:text-[#D1D5DB]">
                              {selectedSize.useCase}
                            </dd>
                          </div>
                        </dl>

                        {/* Action Footer */}
                        <div className="mt-4 pt-3.5 border-t border-[#111318]/10 dark:border-[#FAF8F4]/10 flex flex-wrap items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              const svg = buildDielineSvg(
                                product.name,
                                spec,
                                selectedSize,
                                unit,
                              );
                              triggerSvgDownload(
                                `${product.id}-${selectedSize.id}-mockup.svg`,
                                svg,
                              );
                            }}
                            className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Download SVG</span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              onNavigate(
                                '/contact',
                                `Mockup / Sample request for ${product.name} — ${selectedSize.label} (${activeDimensions}, ${selectedSize.material})`,
                              )
                            }
                            className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D8006C] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>Order Dummy / Quote</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          );
        })}

        <div className="pt-2 sm:pt-4 flex flex-wrap items-center gap-4">
          <a
            href="/products"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/products');
            }}
            className="inline-flex items-center gap-3 px-5 py-3.5 sm:px-6 sm:py-4 border-2 border-[#111318] dark:border-[#FAF8F4] font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#FAF8F4] hover:bg-[#111318] hover:text-white dark:hover:bg-[#FAF8F4] dark:hover:text-[#111318] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Browse Full Product Catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
        </>
      )}

      {/* Enlarged Size Chart & Mockup Modal */}
      {modalProduct && modalSpec && modalSelectedSize && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${modalProduct.name} mockup specification`}
          onClick={() => setModalProduct(null)}
          className="fixed inset-0 z-50 bg-[#111318]/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-white dark:bg-[#181B22] border border-[#111318]/20 dark:border-[#FAF8F4]/20"
          >
            <div className="flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
              <div className="flex items-center gap-3 min-w-0">
                <span className="bg-[#111318] text-white font-mono-tech text-xs font-semibold px-2.5 py-1 shrink-0 tabular-nums">
                  {modalProduct.number}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display font-black text-lg sm:text-xl uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4] truncate">
                    {modalProduct.name} Mockup &amp; Sizes
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalProduct(null)}
                aria-label="Close mockup specification"
                className="p-1.5 text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
              <div className="aspect-[4/3] w-full border-b md:border-b-0 md:border-r border-[#111318]/12 dark:border-[#FAF8F4]/12">
                <MockupVisual
                  product={modalProduct}
                  spec={modalSpec}
                  selectedSize={modalSelectedSize}
                  unit={unit}
                  viewMode="blueprint"
                />
              </div>
              <div className="aspect-[4/3] w-full bg-[#F4F2EC] dark:bg-[#14171E] flex items-center justify-center">
                <MockupVisual
                  product={modalProduct}
                  spec={modalSpec}
                  selectedSize={modalSelectedSize}
                  unit={unit}
                  viewMode="photo"
                  photoFit="contain"
                />
              </div>
            </div>

            <div className="p-4 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tech uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF]">
                <span>{modalSpec.structureType}</span>
                <span className="text-[#D8006C]">{modalSpec.artworkFormat}</span>
              </div>

              <div className="overflow-x-auto border border-[#111318]/12 dark:border-[#FAF8F4]/12">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#FAF8F4] dark:bg-[#14171E] border-b border-[#111318]/12 dark:border-[#FAF8F4]/12 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#525866] dark:text-[#9CA3AF]">
                      <th className="py-2.5 px-3">Size Option</th>
                      <th className="py-2.5 px-3">Metric (mm)</th>
                      <th className="py-2.5 px-3">Imperial (in)</th>
                      <th className="py-2.5 px-3">Material / Stock</th>
                      <th className="py-2.5 px-3">Bleed / Margin</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#111318]/10 dark:divide-[#FAF8F4]/10">
                    {modalSpec.standardSizes.map((row) => {
                      const active = row.id === modalSelectedSize.id;
                      return (
                        <tr
                          key={row.id}
                          onClick={() =>
                            setSelectedSizeByProduct((prev) => ({
                              ...prev,
                              [modalProduct.id]: row.id,
                            }))
                          }
                          className={`cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#D8006C]/10 dark:bg-[#D8006C]/20'
                              : 'hover:bg-[#FAF8F4] dark:hover:bg-[#14171E]'
                          }`}
                        >
                          <td className="py-2.5 px-3 font-semibold text-[#111318] dark:text-[#FAF8F4]">
                            {row.label}
                          </td>
                          <td className="py-2.5 px-3 font-mono-tech text-xs tabular-nums text-[#111318] dark:text-[#FAF8F4]">
                            {row.mm}
                          </td>
                          <td className="py-2.5 px-3 font-mono-tech text-xs tabular-nums text-[#525866] dark:text-[#9CA3AF]">
                            {row.inches}
                          </td>
                          <td className="py-2.5 px-3 text-[#4B5563] dark:text-[#D1D5DB]">
                            {row.material}
                          </td>
                          <td className="py-2.5 px-3 text-[#4B5563] dark:text-[#D1D5DB]">
                            {row.bleed}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      const pid = modalProduct.id;
                      const sid = modalSelectedSize.id;
                      setModalProduct(null);
                      openProductIn3D(pid, sid);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-3 bg-[#111318] dark:bg-[#FAF8F4] text-white dark:text-[#111318] hover:opacity-90 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-opacity cursor-pointer"
                  >
                    <Box className="w-4 h-4" />
                    <span>Customize in 3D</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const svg = buildDielineSvg(
                        modalProduct.name,
                        modalSpec,
                        modalSelectedSize,
                        unit,
                      );
                      triggerSvgDownload(
                        `${modalProduct.id}-${modalSelectedSize.id}-mockup.svg`,
                        svg,
                      );
                    }}
                    className="inline-flex items-center gap-2.5 px-5 py-3 border-2 border-[#111318] dark:border-[#FAF8F4] text-[#111318] dark:text-[#FAF8F4] hover:bg-[#111318] hover:text-white dark:hover:bg-[#FAF8F4] dark:hover:text-[#111318] font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download SVG ({modalSelectedSize.label})</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const targetProduct = modalProduct;
                    const targetSize = modalSelectedSize;
                    const dim = formatMockupDimensions(targetSize, unit);
                    setModalProduct(null);
                    onNavigate(
                      '/contact',
                      `Mockup / Sample request for ${targetProduct.name} — ${targetSize.label} (${dim}, ${targetSize.material})`,
                    );
                  }}
                  className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#D8006C] hover:bg-[#B8005B] text-white font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <span>Request Sample / Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <CtaBanner onNavigate={onNavigate} />
    </div>
  );
}
```

### File: `src/pages/ProductsPage.tsx`

```tsx
import React, { useEffect, useState } from 'react';
import { ArrowRight, Maximize2, X } from 'lucide-react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  ProductCategory,
  ProductItem,
  filterProductsByCategory,
  getCategoryCounts,
} from '../data/catalog';
import { AppRoute } from '../components/Navbar';
import { CtaBanner } from '../components/CtaBanner';
import { ProductVisual } from '../components/ProductVisual';

interface ProductsPageProps {
  onNavigate: (path: AppRoute, prefill?: string) => void;
}

export function ProductsPage({ onNavigate }: ProductsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    ProductCategory | 'All'
  >('All');
  const [zoomedProduct, setZoomedProduct] = useState<ProductItem | null>(null);
  const counts = getCategoryCounts(PRODUCTS);

  useEffect(() => {
    if (!zoomedProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomedProduct(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedProduct]);

  const categoriesToRender =
    selectedCategory === 'All'
      ? PRODUCT_CATEGORIES
      : [selectedCategory];

  return (
    <div>
      {/* Dotted Halftone Page Hero */}
      <section className="bg-halftone-dots border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-10 sm:py-20">
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.22em] text-[#D8006C]">
            21 Products / 3 Categories
          </p>
          <h1 className="mt-3 sm:mt-4 font-display font-black text-3xl sm:text-6xl leading-[0.98] tracking-tight uppercase max-w-3xl text-[#111318] dark:text-[#FAF8F4] text-balance">
            Everything you need,{' '}
            <span className="text-[#D8006C]">printed</span> &amp; packed.
          </h1>
          <p className="mt-4 sm:mt-5 text-sm sm:text-lg leading-relaxed text-[#4B5563] dark:text-[#D1D5DB] max-w-xl">
            From luxury rigid boxes to everyday corrugated shippers, from
            point-of-sale displays to corporate diaries — explore our full
            range.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-[#111318]/12 dark:border-[#FAF8F4]/12 bg-white/70 dark:bg-[#15181F]">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3.5 sm:py-4 flex flex-wrap items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`px-3 py-1.5 sm:px-4 sm:py-2 font-mono-tech text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                : 'bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/20 dark:border-[#FAF8F4]/20 hover:border-[#D8006C]'
            }`}
          >
            All ({PRODUCTS.length})
          </button>
          {PRODUCT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 sm:px-4 sm:py-2 font-mono-tech text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111318] text-white border-[#111318] dark:bg-[#FAF8F4] dark:text-[#111318] dark:border-[#FAF8F4]'
                    : 'bg-white dark:bg-[#181B22] text-[#111318] dark:text-[#FAF8F4] border-[#111318]/20 dark:border-[#FAF8F4]/20 hover:border-[#D8006C]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Categorised Product Grids */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-12 sm:space-y-16">
        {categoriesToRender.map((category) => {
          const items = filterProductsByCategory(PRODUCTS, category);
          const itemCount = String(counts[category]).padStart(2, '0');
          return (
            <div key={category}>
              <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
                <h2 className="font-display font-black text-xl sm:text-4xl tracking-tight uppercase text-[#111318] dark:text-[#FAF8F4]">
                  {category}
                </h2>
                <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#525866] dark:text-[#9CA3AF] shrink-0">
                  {itemCount} items
                </span>
              </div>

              <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {items.map((product) => (
                  <article
                    key={product.id}
                    className="group bg-white dark:bg-[#181B22] border border-[#111318]/12 dark:border-[#FAF8F4]/12 hover:border-[#D8006C] transition-colors flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => setZoomedProduct(product)}
                      aria-label={`View larger photo of ${product.name}`}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFECE4] dark:bg-[#1E222B] cursor-zoom-in block text-left"
                    >
                      <span className="absolute top-0 left-0 z-10 bg-[#111318] text-white font-mono-tech text-xs font-semibold px-3 py-1.5">
                        {product.number}
                      </span>
                      <span
                        className="absolute bottom-3 right-3 z-10 inline-flex items-center justify-center w-9 h-9 bg-white/95 dark:bg-[#111318]/90 text-[#111318] dark:text-[#FAF8F4] border border-[#111318]/20 dark:border-[#FAF8F4]/25 opacity-90 group-hover:opacity-100 group-hover:border-[#D8006C] group-hover:text-[#D8006C] transition-all"
                        aria-hidden="true"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </span>
                      <ProductVisual product={product} />
                    </button>
                    <div className="p-4 sm:p-6 flex-1 flex flex-col">
                      <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#D8006C]">
                        {product.category}
                      </span>
                      <h3 className="mt-1.5 font-display font-black text-lg sm:text-xl uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4]">
                        {product.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF] flex-1">
                        {product.description}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate(
                            '/contact',
                            `Enquiry for ${product.name} (${product.specLabel})`,
                          )
                        }
                        className="mt-4 pt-3 border-t border-[#111318]/10 dark:border-[#FAF8F4]/10 inline-flex items-center justify-between font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C] transition-colors cursor-pointer"
                      >
                        <span>Enquire</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          );
        })}

        <div className="pt-2 sm:pt-4 flex flex-wrap items-center gap-3 sm:gap-4">
          <a
            href="/mockups"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/mockups');
            }}
            className="inline-flex items-center gap-3 px-5 py-3.5 sm:px-6 sm:py-4 bg-[#111318] dark:bg-[#FAF8F4] font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-white dark:text-[#111318] hover:bg-[#D8006C] dark:hover:bg-[#D8006C] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Mockups &amp; Standard Sizes</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/services');
            }}
            className="inline-flex items-center gap-3 px-5 py-3.5 sm:px-6 sm:py-4 border-2 border-[#111318] dark:border-[#FAF8F4] font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#FAF8F4] hover:bg-[#111318] hover:text-white dark:hover:bg-[#FAF8F4] dark:hover:text-[#111318] transition-colors whitespace-nowrap shrink-0"
          >
            <span>See how we make them</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {zoomedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedProduct.name}
          onClick={() => setZoomedProduct(null)}
          className="fixed inset-0 z-50 bg-[#111318]/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-white dark:bg-[#181B22] border border-[#111318]/20 dark:border-[#FAF8F4]/20"
          >
            <div className="flex items-center justify-between px-4 py-3 sm:px-5 sm:py-3.5 border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
              <div className="flex items-center gap-3 min-w-0">
                <span className="bg-[#111318] text-white font-mono-tech text-xs font-semibold px-2.5 py-1 shrink-0">
                  {zoomedProduct.number}
                </span>
                <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#D8006C] truncate">
                  {zoomedProduct.category}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setZoomedProduct(null)}
                aria-label="Close product preview"
                className="p-1.5 text-[#111318] dark:text-[#FAF8F4] hover:text-[#D8006C] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-[4/3] w-full bg-[#F4F2EC] dark:bg-[#14171E] p-3 sm:p-5 flex items-center justify-center">
              <img
                src={zoomedProduct.image}
                alt={zoomedProduct.name}
                className="w-full h-full object-contain contrast-[1.06] saturate-[1.08]"
              />
            </div>
            <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#111318]/12 dark:border-[#FAF8F4]/12">
              <div>
                <h3 className="font-display font-black text-xl sm:text-2xl uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4]">
                  {zoomedProduct.name}
                </h3>
                <p className="mt-1 text-sm text-[#4B5563] dark:text-[#9CA3AF]">
                  {zoomedProduct.description}
                </p>
                <p className="mt-1.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#525866] dark:text-[#9CA3AF]">
                  {zoomedProduct.specLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const target = zoomedProduct;
                  setZoomedProduct(null);
                  onNavigate(
                    '/contact',
                    `Enquiry for ${target.name} (${target.specLabel})`,
                  );
                }}
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-[#111318] hover:bg-[#D8006C] dark:bg-[#FAF8F4] dark:text-[#111318] dark:hover:bg-[#D8006C] dark:hover:text-white text-white font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <span>Enquire</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      <CtaBanner onNavigate={onNavigate} />
    </div>
  );
}
```

### File: `src/pages/ServicesPage.tsx`

```tsx
import React from 'react';
import { Check } from 'lucide-react';
import { SERVICES } from '../data/catalog';
import { AppRoute } from '../components/Navbar';
import { CtaBanner } from '../components/CtaBanner';

interface ServicesPageProps {
  onNavigate: (path: AppRoute) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div>
      {/* Dotted Halftone Page Hero */}
      <section className="bg-halftone-dots border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-10 sm:py-20">
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.22em] text-[#D8006C]">
            What we do
          </p>
          <h1 className="mt-3 sm:mt-4 font-display font-black text-3xl sm:text-6xl leading-[0.98] tracking-tight uppercase max-w-3xl text-[#111318] dark:text-[#FAF8F4] text-balance">
            From first <span className="text-[#D8006C]">sample</span>
            <br />
            to final shipment.
          </h1>
          <p className="mt-4 sm:mt-5 text-sm sm:text-lg leading-relaxed text-[#4B5563] dark:text-[#D1D5DB] max-w-xl">
            Six core capabilities under one roof — so your print and packaging
            stays consistent, on time and on budget.
          </p>
          <p className="mt-5 inline-block bg-[#111318] dark:bg-[#FAF8F4] text-[#F7D117] dark:text-[#111318] font-mono-tech text-[11px] sm:text-sm font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] px-3 py-2 sm:px-4 sm:py-2.5">
            Production Capacity: 5 Lakh Monocarton Boxes/Day
          </p>
        </div>
      </section>

      {/* 5 Numbered Alternating Service Sections */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 divide-y divide-[#111318]/12 dark:divide-[#FAF8F4]/12">
        {SERVICES.map((service, index) => {
          const imageFirst = index % 2 === 0;
          return (
            <article
              key={service.id}
              className="py-10 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
            >
              {/* Image with Signature Magenta Offset Frame */}
              <div
                className={`lg:col-span-6 ${
                  imageFirst ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <div className="relative pr-2 pb-2 sm:pr-3 sm:pb-3">
                  <div
                    className="absolute inset-0 translate-x-2 translate-y-2 sm:translate-x-3 sm:translate-y-3 border-2 border-[#D8006C] pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#111318] border border-[#111318]/15 dark:border-[#FAF8F4]/15">
                    <img
                      src={service.image}
                      alt={service.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Capability Details */}
              <div
                className={`lg:col-span-6 ${
                  imageFirst ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div className="font-display font-black text-4xl sm:text-6xl leading-none text-[#D8006C]/25 dark:text-[#D8006C]/45 select-none">
                  {service.number}
                </div>
                <h2 className="mt-2 sm:mt-3 font-display font-black text-2xl sm:text-4xl tracking-tight uppercase text-[#111318] dark:text-[#FAF8F4]">
                  {service.title}
                </h2>
                <p className="mt-3 sm:mt-4 text-sm sm:text-lg leading-relaxed text-[#4B5563] dark:text-[#D1D5DB] max-w-lg">
                  {service.summary}
                </p>

                <ul className="mt-6 space-y-3">
                  {service.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-3.5 text-sm sm:text-base text-[#111318] dark:text-[#FAF8F4]"
                    >
                      <span
                        className="w-5 h-5 bg-[#F7D117] text-[#111318] flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </section>

      <CtaBanner onNavigate={onNavigate} />
    </div>
  );
}
```

### File: `src/utils/calendar2026.ts`

```ts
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
```

### File: `src/utils/mockupAutoWrap.ts`

```ts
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
```

