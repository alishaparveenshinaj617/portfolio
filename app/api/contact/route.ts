import { NextRequest, NextResponse } from 'next/server';
import { ContactFormInput, validateContactInput } from '@/lib/validation';

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return false;
}

export async function POST(request: NextRequest) {
  let body: ContactFormInput;
  try {
    body = (await request.json()) as ContactFormInput;
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  // Honeypot spam check
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, message: 'Submission rejected.' },
      { status: 400 }
    );
  }

  // Timing-based bot check (submitted faster than 1.2s after render)
  if (
    typeof body.formRenderedAt === 'number' &&
    Date.now() - body.formRenderedAt < 1200
  ) {
    return NextResponse.json(
      { ok: false, message: 'Please take a moment before submitting.' },
      { status: 429 }
    );
  }

  // Per-IP rate limiting
  const clientIp =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown';

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        message: 'Too many requests. Please wait a few minutes before trying again.',
      },
      { status: 429 }
    );
  }

  // Server-side validation & sanitization
  const validation = validateContactInput(body);
  if (!validation.valid) {
    return NextResponse.json(
      {
        ok: false,
        message: 'Please correct the highlighted form fields.',
        errors: validation.errors,
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const emailTo = process.env.CONTACT_EMAIL_TO?.trim();
  const emailFrom = process.env.CONTACT_EMAIL_FROM?.trim();

  if (!resendApiKey || !emailTo || !emailFrom) {
    return NextResponse.json(
      {
        ok: false,
        message:
          'Contact form email delivery is not configured yet. Set RESEND_API_KEY, CONTACT_EMAIL_TO, and CONTACT_EMAIL_FROM in your environment variables to enable live delivery.',
      },
      { status: 503 }
    );
  }

  try {
    const { name, email, subject, message } = validation.sanitized;

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: emailFrom,
        to: [emailTo],
        reply_to: email,
        subject: `[Portfolio Contact] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      }),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          message:
            'The email delivery provider rejected the request. Please verify your provider configuration.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: 'Thank you for reaching out. Your message has been sent.',
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: 'An unexpected error occurred while sending your message.',
      },
      { status: 500 }
    );
  }
}
