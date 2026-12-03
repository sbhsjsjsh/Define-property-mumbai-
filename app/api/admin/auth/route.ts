import { NextRequest, NextResponse } from 'next/server';
import {
  claimFirstRunPasscode,
  getAuthMode,
  issueAdminToken,
  verifyAdminToken,
  verifyPasscode,
} from '@/lib/admin-auth';

const MAX_FAILED_ATTEMPTS = 10;
const WINDOW_MS = 15 * 60 * 1000;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitGlobal = globalThis as unknown as {
  __definePropertyAuthAttempts?: Map<string, RateLimitEntry>;
};

function getRateLimitMap(): Map<string, RateLimitEntry> {
  if (!rateLimitGlobal.__definePropertyAuthAttempts) {
    rateLimitGlobal.__definePropertyAuthAttempts = new Map();
  }
  return rateLimitGlobal.__definePropertyAuthAttempts;
}

function getClientKey(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim().slice(0, 64) || 'unknown';
  }
  return req.headers.get('x-real-ip')?.trim().slice(0, 64) || 'unknown';
}

function isRateLimited(clientKey: string): boolean {
  const map = getRateLimitMap();
  const entry = map.get(clientKey);
  if (!entry) return false;
  if (Date.now() > entry.resetAt) {
    map.delete(clientKey);
    return false;
  }
  return entry.count >= MAX_FAILED_ATTEMPTS;
}

function recordFailedAttempt(clientKey: string): void {
  const map = getRateLimitMap();
  const now = Date.now();
  const existing = map.get(clientKey);
  if (!existing || now > existing.resetAt) {
    map.set(clientKey, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    existing.count += 1;
  }
}

function clearAttempts(clientKey: string): void {
  getRateLimitMap().delete(clientKey);
}

function jsonNoStore(payload: unknown, status = 200) {
  return NextResponse.json(payload, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });
}

export async function GET(req: NextRequest) {
  const mode = getAuthMode();
  const authHeader = req.headers.get('authorization');
  const token = authHeader?.startsWith('Bearer ')
    ? authHeader.slice(7).trim()
    : null;
  const authenticated = verifyAdminToken(token);

  return jsonNoStore({
    mode,
    authenticated,
  });
}

export async function POST(req: NextRequest) {
  const clientKey = getClientKey(req);
  if (isRateLimited(clientKey)) {
    return jsonNoStore(
      { error: 'Too many failed passcode attempts. Please wait 15 minutes and try again.' },
      429
    );
  }

  let body: { action?: string; password?: string };
  try {
    body = (await req.json()) as { action?: string; password?: string };
  } catch {
    return jsonNoStore({ error: 'Invalid request body.' }, 400);
  }

  const password = typeof body.password === 'string' ? body.password.trim() : '';
  const action = body.action === 'claim' ? 'claim' : 'login';
  const mode = getAuthMode();

  if (action === 'claim') {
    if (mode !== 'unclaimed') {
      return jsonNoStore(
        { error: 'Admin passcode is already locked on the server. Please sign in.' },
        409
      );
    }
    if (password.length < 6 || password.length > 64) {
      return jsonNoStore(
        { error: 'Choose an admin passcode between 6 and 64 characters.' },
        400
      );
    }
    const claimed = claimFirstRunPasscode(password);
    if (!claimed) {
      return jsonNoStore(
        { error: 'Admin passcode was already claimed.' },
        409
      );
    }
    clearAttempts(clientKey);
    const token = issueAdminToken();
    return jsonNoStore({
      authenticated: true,
      mode: 'claimed',
      token,
    });
  }

  if (mode === 'unclaimed') {
    return jsonNoStore(
      { error: 'Admin passcode is not set yet. Complete initial setup first.' },
      403
    );
  }

  if (!password || !verifyPasscode(password)) {
    recordFailedAttempt(clientKey);
    return jsonNoStore(
      { error: 'Incorrect admin passcode. Please try again.' },
      401
    );
  }

  clearAttempts(clientKey);
  const token = issueAdminToken();
  return jsonNoStore({
    authenticated: true,
    mode,
    token,
  });
}
