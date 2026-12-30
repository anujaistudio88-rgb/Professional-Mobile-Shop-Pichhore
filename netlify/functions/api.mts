import type { Config, Context } from '@netlify/functions';
import * as auth from '../../server/auth.js';
import { ApiError } from '../../server/errors.js';
import { type Input, secret, text } from '../../server/input.js';
import { clearRate, limitRate } from '../../server/rate-limit.js';
import * as shop from '../../server/shop.js';

type Action = {
  method: 'GET' | 'POST';
  access: 'public' | 'owner';
  run: (input: Input, context: Context, req: Request) => unknown;
};

const read = (access: Action['access'], run: Action['run']): Action => ({ method: 'GET', access, run });
const publicWrite = (run: Action['run']): Action => ({ method: 'POST', access: 'public', run });
const ownerWrite = (run: Action['run']): Action => ({ method: 'POST', access: 'owner', run });

const customerWrite = (run: (input: Input) => unknown) =>
  publicWrite(async (input, context) => {
    await limitRate(`submit:${context.ip}`, 20, 60);
    await run(input);
  });

const actions: Record<string, Action> = {
  getState: read('public', async (_input, context) => {
    const [state, isOwner] = await Promise.all([shop.getShop(), auth.isOwner(context)]);
    return { ...state, isOwner, ownerUsername: isOwner ? (await auth.getAccount()).username : '' };
  }),
  listPendingReviews: read('owner', shop.listPendingReviews),
  listRepairs: read('owner', shop.listRepairs),

  login: publicWrite(async (input, context, req) => {
    const username = text(input, 'username', 80, { required: true });
    const password = secret(input, 'password');
    const rateKey = `login:${context.ip}`;
    await limitRate(rateKey, 8, 15);
    await auth.login(context, req, username, password);
    await clearRate(rateKey);
  }),
  logout: publicWrite((_input, context) => auth.logout(context)),
  changeUsername: ownerWrite((input) => auth.changeUsername(text(input, 'username', 80, { required: true }))),
  changePassword: ownerWrite(async (input, context) => {
    const currentPassword = secret(input, 'currentPassword');
    const newPassword = secret(input, 'newPassword');
    if (newPassword.length < auth.MIN_PASSWORD_LENGTH) {
      throw new ApiError(
        'weak_password',
        400,
        `Naya Password kam se kam ${auth.MIN_PASSWORD_LENGTH} akshar ka rakho.`,
      );
    }
    const rateKey = `password:${context.ip}`;
    await limitRate(rateKey, 8, 15);
    await auth.changePassword(context, currentPassword, newPassword);
    await clearRate(rateKey);
  }),

  submitReview: customerWrite(shop.submitReview),
  submitRepair: customerWrite(shop.submitRepair),

  decideReview: ownerWrite(shop.decideReview),
  decideRepair: ownerWrite(shop.decideRepair),
  saveSettings: ownerWrite(shop.saveSettings),
  saveProduct: ownerWrite(shop.saveProduct),
  deleteProduct: ownerWrite(shop.deleteProduct),
  saveBanner: ownerWrite(shop.saveBanner),
  deleteBanner: ownerWrite(shop.deleteBanner),
  addChatQa: ownerWrite(shop.addChatQa),
  deleteChatQa: ownerWrite(shop.deleteChatQa),
  saveRepairOffer: ownerWrite(shop.saveRepairOffer),
  deleteRepairOffer: ownerWrite(shop.deleteRepairOffer),
};

const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { 'cache-control': 'no-store' } });
const fail = (error: ApiError) => json({ error: { code: error.code, message: error.message } }, error.status);

async function readInput(req: Request): Promise<Input> {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new ApiError('invalid_input', 400, 'Jankari sahi se nahi pahunchi — phir try karo.');
  }
  return body as Input;
}

export default async (req: Request, context: Context) => {
  try {
    const name = context.params.action;
    const action = Object.hasOwn(actions, name) ? actions[name] : undefined;
    if (!action) throw new ApiError('not_found', 404, 'Ye page nahi mila.');
    if (req.method !== action.method)
      throw new ApiError('method_not_allowed', 405, 'Ye tarika sahi nahi hai.');
    if (action.access === 'owner' && !(await auth.isOwner(context))) {
      throw new ApiError('unauthorized', 401, 'Pehle Owner Login karo.');
    }
    const input = action.method === 'POST' ? await readInput(req) : {};
    return json((await action.run(input, context, req)) ?? { ok: true });
  } catch (error) {
    if (error instanceof ApiError) return fail(error);
    console.error(error);
    return fail(new ApiError('internal', 500, 'Kuch gadbad ho gayi — thodi der baad phir try karo.'));
  }
};

export const config: Config = { path: '/api/:action' };
