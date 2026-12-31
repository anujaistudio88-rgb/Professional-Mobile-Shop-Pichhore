import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
export type Context = {
  ip: string;
  cookies: {
    get: (name: string) => string | undefined;
    set: (cookie: any) => void;
    delete: (cookie: any) => void;
  };
};
import { and, eq, gt, lt, ne } from 'drizzle-orm';
import { db } from '../db/index.js';
import { ownerAccount, ownerSessions } from '../db/schema.js';
import { ApiError } from './errors.js';

const SESSION_COOKIE = 'owner_session';
const SESSION_DAYS = 30;
const ACCOUNT_ID = 1;
export const MIN_PASSWORD_LENGTH = 8;

const sha256 = (value: string) => createHash('sha256').update(value).digest('hex');

const derive = (password: string, salt: Buffer) =>
  new Promise<Buffer>((resolve, reject) =>
    scrypt(password, salt, 64, (error, key) => (error ? reject(error) : resolve(key))),
  );

async function hashPassword(password: string) {
  const salt = randomBytes(16);
  return `${salt.toString('hex')}:${(await derive(password, salt)).toString('hex')}`;
}

async function matchesHash(password: string, stored: string) {
  const [salt, key] = stored.split(':');
  return timingSafeEqual(await derive(password, Buffer.from(salt, 'hex')), Buffer.from(key, 'hex'));
}

const sameText = (a: string, b: string) =>
  timingSafeEqual(Buffer.from(sha256(a), 'hex'), Buffer.from(sha256(b), 'hex'));

export const normalizeUsername = (value: string) => value.trim().toLowerCase();

export async function getAccount() {
  const [account] = await db.select().from(ownerAccount).where(eq(ownerAccount.id, ACCOUNT_ID));
  if (!account) throw new Error('owner_account row is missing');
  return account;
}
type Account = Awaited<ReturnType<typeof getAccount>>;

/**
 * A password changed in the app wins over OWNER_PASSWORD, unless OWNER_PASSWORD
 * has been replaced since that change: that is how a forgotten password is reset.
 */
async function checkPassword(account: Account, password: string) {
  const envPassword = process.env.OWNER_PASSWORD;
  if (!account.passwordHash) {
    if (!envPassword) {
      throw new ApiError('not_configured', 503, 'Owner ka password abhi set nahi hua hai.');
    }
    return { ok: sameText(password, envPassword), isReset: false };
  }
  const envReplaced =
    !!envPassword && !(account.envPasswordHash && (await matchesHash(envPassword, account.envPasswordHash)));
  if (envReplaced) return { ok: sameText(password, envPassword), isReset: true };
  return { ok: await matchesHash(password, account.passwordHash), isReset: false };
}

export async function login(context: Context, req: Request, username: string, password: string) {
  const account = await getAccount();
  const { ok, isReset } = await checkPassword(account, password);
  if (!ok || !sameText(normalizeUsername(username), normalizeUsername(account.username))) {
    throw new ApiError('bad_credentials', 401, 'Username ya Password galat hai — dekh kar phir se daalo.');
  }
  if (isReset) {
    await db
      .update(ownerAccount)
      .set({ passwordHash: null, envPasswordHash: null })
      .where(eq(ownerAccount.id, ACCOUNT_ID));
    await db.delete(ownerSessions);
  }
  const token = randomBytes(32).toString('base64url');
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await db.delete(ownerSessions).where(lt(ownerSessions.expiresAt, new Date()));
  await db.insert(ownerSessions).values({ tokenHash: sha256(token), expiresAt });
  context.cookies.set({
    name: SESSION_COOKIE,
    value: token,
    path: '/',
    httpOnly: true,
    secure: new URL(req.url).protocol === 'https:',
    sameSite: 'Lax',
    expires: expiresAt,
  });
}

export async function isOwner(context: Context) {
  const token = context.cookies.get(SESSION_COOKIE);
  if (!token) return false;
  const [session] = await db
    .select({ tokenHash: ownerSessions.tokenHash })
    .from(ownerSessions)
    .where(and(eq(ownerSessions.tokenHash, sha256(token)), gt(ownerSessions.expiresAt, new Date())));
  return !!session;
}

export async function logout(context: Context) {
  const token = context.cookies.get(SESSION_COOKIE);
  if (token) await db.delete(ownerSessions).where(eq(ownerSessions.tokenHash, sha256(token)));
  context.cookies.delete({ name: SESSION_COOKIE, path: '/' });
}

export async function changeUsername(username: string) {
  await db.update(ownerAccount).set({ username: username.trim() }).where(eq(ownerAccount.id, ACCOUNT_ID));
}

/** Changes the password and signs out every other device. */
export async function changePassword(context: Context, currentPassword: string, newPassword: string) {
  const { ok } = await checkPassword(await getAccount(), currentPassword);
  if (!ok) throw new ApiError('bad_credentials', 401, 'Abhi ka Password galat hai.');
  const envPassword = process.env.OWNER_PASSWORD;
  await db
    .update(ownerAccount)
    .set({
      passwordHash: await hashPassword(newPassword),
      envPasswordHash: envPassword ? await hashPassword(envPassword) : null,
    })
    .where(eq(ownerAccount.id, ACCOUNT_ID));
  await db
    .delete(ownerSessions)
    .where(ne(ownerSessions.tokenHash, sha256(context.cookies.get(SESSION_COOKIE) ?? '')));
}
