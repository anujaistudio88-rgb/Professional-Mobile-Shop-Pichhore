import handler from '../netlify/functions/api.mts';

function parseCookies(req: Request) {
  const header = req.headers.get('cookie') || '';
  const map = new Map<string, string>();
  for (const part of header.split(';')) {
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

export default async function (req: Request) {
  const cookiesIn = parseCookies(req);
  const setCookies: string[] = [];
  const action = new URL(req.url).pathname.split('/').filter(Boolean).pop() || '';
  const context: any = {
    ip: req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown',
    params: { action },
    cookies: {
      get: (name: string) => cookiesIn.get(name),
      set: (cookie: any) => { setCookies.push(serialize(cookie)); },
      delete: (cookie: any) => {
        setCookies.push(serialize({ ...cookie, value: '', expires: new Date(0) }));
      },
    },
  };
  const res: Response = await (handler as any)(req, context);
  if (!setCookies.length) return res;
  const headers = new Headers(res.headers);
  for (const c of setCookies) headers.append('set-cookie', c);
  return new Response(res.body, { status: res.status, headers });
}
