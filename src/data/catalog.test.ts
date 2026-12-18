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
