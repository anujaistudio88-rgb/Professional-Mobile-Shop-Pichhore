export const formatPrice = (e) => '₹' + e.toLocaleString('en-IN');
export const whatsappLink = (e, n) => {
  let t = e.replace(/\D/g, '');
  return (
    'https://wa.me/91' +
    (t.length > 10 && t.startsWith('91') ? t.slice(2) : t).replace(/^0+/, '') +
    '?text=' +
    encodeURIComponent(n)
  );
};
export const socialLink = (e, n) => {
  let t = (e || '').trim();
  if (!t) return '';
  if (/^https?:\/\//i.test(t)) return t.replace(/^http:\/\//i, 'https://');
  if (/^www\./i.test(t)) return 'https://' + t;
  if (n === 'instagram') {
    if (/instagram\.com\//i.test(t)) return 'https://' + t.replace(/^\/+/, '');
    return 'https://instagram.com/' + t.replace(/^@/, '').replace(/^\/+|\/+$/g, '');
  }
  if (/(youtube\.com|youtu\.be)\//i.test(t)) return 'https://' + t.replace(/^\/+/, '');
  return 'https://www.youtube.com/' + (t.startsWith('@') ? t : '@' + t.replace(/^\/+|\/+$/g, ''));
};
export const scrollToSection = (e) =>
  window.setTimeout(
    () =>
      document.getElementById(e)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      }),
    80,
  );
export const scrollIntoViewOnce = (e) => {
  if (e && !e.dataset.scrolled)
    ((e.dataset.scrolled = '1'),
      window.setTimeout(
        () =>
          e.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          }),
        60,
      ));
};
