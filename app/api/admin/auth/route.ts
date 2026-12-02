import { NextRequest, NextResponse } from 'next/server';
import {
  claimFirstRunPasscode,
  getAuthMode,
  issueAdminToken,
  verifyAdminToken,
  verifyPasscode,
} from '@/lib/admin-auth';

export async function GET(req: NextRequest) {
  const mode = getAuthMode();
  const authHeader = req.headers.get('authorization');
  const token = authHeader?.startsWith('Bearer ')
    ? authHeader.slice(7).trim()
    : null;
  const authenticated = verifyAdminToken(token);

  return NextResponse.json({
    mode,
    authenticated,
  });
}

export async function POST(req: NextRequest) {
  let body: { action?: string; password?: string };
  try {
    body = (await req.json()) as { action?: string; password?: string };
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body.' },
      { status: 400 }
    );
  }

  const password = typeof body.password === 'string' ? body.password.trim() : '';
  const action = body.action === 'claim' ? 'claim' : 'login';
  const mode = getAuthMode();

  if (action === 'claim') {
    if (mode !== 'unclaimed') {
      return NextResponse.json(
        { error: 'Admin passcode is already configured. Please sign in.' },
        { status: 409 }
      );
    }
    if (password.length < 6 || password.length > 64) {
      return NextResponse.json(
        { error: 'Choose an admin passcode between 6 and 64 characters.' },
        { status: 400 }
      );
    }
    const claimed = claimFirstRunPasscode(password);
    if (!claimed) {
      return NextResponse.json(
        { error: 'Admin passcode was already claimed.' },
        { status: 409 }
      );
    }
    const token = issueAdminToken();
    return NextResponse.json({
      authenticated: true,
      mode: 'claimed',
      token,
    });
  }

  if (mode === 'unclaimed') {
    return NextResponse.json(
      { error: 'Admin passcode is not set yet. Complete initial setup first.' },
      { status: 403 }
    );
  }

  if (!verifyPasscode(password)) {
    return NextResponse.json(
      { error: 'Incorrect admin passcode. Please try again.' },
      { status: 401 }
    );
  }

  const token = issueAdminToken();
  return NextResponse.json({
    authenticated: true,
    mode,
    token,
  });
}
