const enc = new TextEncoder();

async function sign(msg: string) {
  const key = await crypto.subtle.importKey('raw', enc.encode(process.env.ADMIN_SESSION_SECRET!),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(msg));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export const COOKIE = 'admin_session';

export async function makeToken() {
  const exp = Date.now() + 7 * 24 * 3600 * 1000;
  return `${exp}.${await sign(String(exp))}`;
}

export async function verifyToken(token?: string) {
  if (!token) return false;
  const [exp, sig] = token.split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return sig === (await sign(exp));
}
