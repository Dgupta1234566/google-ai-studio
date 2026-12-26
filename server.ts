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
  'atulgupta.excel@gmail.com',
  'aarushmangla2003@gmail.com',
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
        signal: AbortSignal.timeout(15000),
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
      signal: AbortSignal.timeout(15000),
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
