import crypto from 'crypto';

// Server-side in-memory fallback for preview mode before ADMIN_PASSWORD env var is set.
// Never persisted in plaintext; strictly scrypt-hashed with random salt and locked once claimed.
interface ClaimedCredential {
  salt: string;
  hash: string;
}

const globalStore = globalThis as unknown as {
  __definePropertyClaimedAdmin?: ClaimedCredential;
  __definePropertySessionSecret?: string;
};

function getSessionSecret(): string {
  const envSecret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return envSecret;
  }
  if (!globalStore.__definePropertySessionSecret) {
    globalStore.__definePropertySessionSecret = crypto
      .randomBytes(32)
      .toString('hex');
  }
  return globalStore.__definePropertySessionSecret;
}

export function getAuthMode(): 'env' | 'claimed' | 'unclaimed' {
  const envPass = process.env.ADMIN_PASSWORD?.trim();
  if (envPass && envPass.length > 0) {
    return 'env';
  }
  if (globalStore.__definePropertyClaimedAdmin) {
    return 'claimed';
  }
  return 'unclaimed';
}

export function claimFirstRunPasscode(passcode: string): boolean {
  if (getAuthMode() !== 'unclaimed') {
    return false;
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(passcode, salt, 64).toString('hex');
  globalStore.__definePropertyClaimedAdmin = { salt, hash };
  return true;
}

export function verifyPasscode(candidate: string): boolean {
  if (!candidate || typeof candidate !== 'string') {
    return false;
  }

  const envPass = process.env.ADMIN_PASSWORD?.trim();
  if (envPass && envPass.length > 0) {
    const a = crypto.createHash('sha256').update(candidate).digest();
    const b = crypto.createHash('sha256').update(envPass).digest();
    return crypto.timingSafeEqual(a, b);
  }

  const claimed = globalStore.__definePropertyClaimedAdmin;
  if (!claimed) {
    return false;
  }

  const derived = crypto.scryptSync(candidate, claimed.salt, 64);
  const stored = Buffer.from(claimed.hash, 'hex');
  if (derived.length !== stored.length) {
    return false;
  }
  return crypto.timingSafeEqual(derived, stored);
}

export function issueAdminToken(): string {
  const exp = Date.now() + 12 * 60 * 60 * 1000; // 12 hours
  const nonce = crypto.randomBytes(12).toString('hex');
  const payload = Buffer.from(JSON.stringify({ role: 'admin', exp, nonce })).toString(
    'base64url'
  );
  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyAdminToken(token: string | null | undefined): boolean {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8')
    ) as { role?: string; exp?: number };
    if (parsed.role !== 'admin') return false;
    if (typeof parsed.exp !== 'number' || parsed.exp < Date.now()) return false;
    return true;
  } catch {
    return false;
  }
}
