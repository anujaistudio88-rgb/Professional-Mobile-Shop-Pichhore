const MAX_QUERY_ATTEMPTS = 3;

export class ApiError extends Error {
  constructor(code, status, message) {
    super(message);
    this.code = code;
    this.status = status;
  }
}

async function request(name, method, input) {
  const response = await fetch(`/api/${name}`, {
    method,
    credentials: 'same-origin',
    ...(method === 'POST' && {
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(input ?? {}),
    }),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(
      body?.error?.code ?? 'internal',
      response.status,
      body?.error?.message ?? 'Kuch gadbad ho gayi — phir try karo.',
    );
  }
  return body;
}

// Reads are safe to repeat, so a dropped connection or a 5xx is retried.
const query = (name) => async () => {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await request(name, 'GET');
    } catch (error) {
      const retryable = !(error instanceof ApiError) || error.status >= 500;
      if (!retryable || attempt >= MAX_QUERY_ATTEMPTS) throw error;
      await new Promise((resolve) => setTimeout(resolve, 300 * attempt));
    }
  }
};
const mutation = (name) => (input) => request(name, 'POST', input);

export const api = {
  getState: query('getState'),
  listPendingReviews: query('listPendingReviews'),
  listRepairs: query('listRepairs'),
  login: mutation('login'),
  logout: mutation('logout'),
  changeUsername: mutation('changeUsername'),
  changePassword: mutation('changePassword'),
  submitReview: mutation('submitReview'),
  submitRepair: mutation('submitRepair'),
  decideReview: mutation('decideReview'),
  decideRepair: mutation('decideRepair'),
  saveSettings: mutation('saveSettings'),
  saveProduct: mutation('saveProduct'),
  deleteProduct: mutation('deleteProduct'),
  saveBanner: mutation('saveBanner'),
  deleteBanner: mutation('deleteBanner'),
  addChatQa: mutation('addChatQa'),
  deleteChatQa: mutation('deleteChatQa'),
  saveRepairOffer: mutation('saveRepairOffer'),
  deleteRepairOffer: mutation('deleteRepairOffer'),
};

/** Text to show under a form when an API call fails. */
export const errorText = (error) =>
  error instanceof ApiError ? error.message : 'Internet check karke phir try karo.';
