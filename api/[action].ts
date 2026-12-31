import handler from '../netlify/functions/api.mts';

function parseCookies(raw: string) {
  const map = new Map<string, string>();
  for (const part of raw.split(';')) {
    const i = part.indexOf('=');
    if (i > 0) map.set(part.slice(0, i).trim(), decodeURIComponent(part.slice(i + 1).trim()));
  }
  return map;
}

function serialize(c: any) {
  let s = `${c.name}=${encodeURIComponent(c.value ?? '')}`;
  s += `; Path=${c.path || '/'}`;
  if (c.httpOnly) s += '; HttpOnly';
  if (c.secure) s += '; Secure';
  if (c.sameSite) s += `; SameSite=${c.sameSite}`;
  if (c.expires) s += `; Expires=${new Date(c.expires).toUTCString()}`;
  return s;
}

export default async function (req: any, res: any) {
  const cookiesIn = parseCookies(req.headers.cookie || '');
  const setCookies: string[] = [];
  const url = new URL(req.url, `https://${req.headers.host}`);
  const action = url.pathname.split('/').filter(Boolean).pop() || '';
  const context: any = {
    ip: String(req.headers['x-forwarded-for'] || '').split(',')[0].trim(),
    params: { action },
    cookies: {
      get: (name: string) => cookiesIn.get(name),
      set: (cookie: any) => { setCookies.push(serialize(cookie)); },
      delete: (cookie: any) => {
        setCookies.push(serialize({ ...cookie, value: '', expires: new Date(0) }));
      },
    },
  };

  let body: string | undefined;
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    const chunks: Buffer[] = [];
    for await (const chunk of req) chunks.push(chunk as Buffer);
    body = Buffer.concat(chunks).toString('utf8') || undefined;
  }

  const headers = new Headers();
  for (const [k, v] of Object.entries(req.headers)) {
    if (Array.isArray(v)) headers.set(k, v.join(', '));
    else if (v) headers.set(k, String(v));
  }

  const webReq = new Request(url.toString(), { method: req.method, headers, body });
  const webRes: Response = await (handler as any)(webReq, context);

  res.statusCode = webRes.status;
  webRes.headers.forEach((v, k) => { if (k !== 'set-cookie') res.setHeader(k, v); });
  if (setCookies.length) res.setHeader('set-cookie', setCookies);
  res.end(await webRes.text());
}
