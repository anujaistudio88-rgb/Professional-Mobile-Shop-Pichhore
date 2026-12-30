import { formatPrice } from './format.js';

export function getChatReply(message, shop) {
  let text = message.toLowerCase();
  for (let u of shop.chatQa) {
    let o = u.question
        .toLowerCase()
        .replace(/[?.,!]/g, '')
        .split(/\s+/)
        .filter((c) => c.length > 2),
      a = o.filter((c) => text.includes(c)).length;
    if (
      text.includes(u.question.toLowerCase().replace(/[?]/g, '').trim()) ||
      (o.length > 0 && a >= Math.max(2, Math.ceil(o.length * 0.6)))
    )
      return u.answer;
  }
  let matchedProduct = shop.products.find(
      (u) =>
        text.split(/\s+/).some((o) => o.length > 2 && u.name.toLowerCase().includes(o)) ||
        u.name
          .toLowerCase()
          .split(/\s+/)
          .filter((o) => o.length > 2)
          .every((o) => text.includes(o)),
    ),
    phones = shop.products.filter((u) => u.category === 'Mobiles' || u.category === 'Second Hand');
  if (/(price|rate|kitne|kitna|daam|cost)/.test(text) && matchedProduct)
    return `${matchedProduct.name} ka rate ${formatPrice(matchedProduct.price)} hai. ${matchedProduct.ram ? `${matchedProduct.ram} RAM, ${matchedProduct.storage} storage, ${matchedProduct.battery} battery. ` : ''}EMI sirf ${formatPrice(Math.round(matchedProduct.price / 12))}/mahina se shuru hai.`;
  if (/(emi|kist|installment)/.test(text))
    return `EMI available hai, No Cost EMI bhi! Jaise ${phones[1]?.name ?? 'mobile'} ${phones[1] ? formatPrice(phones[1].price) : ''} ka hai, EMI ${phones[1] ? formatPrice(Math.round(phones[1].price / 12)) : ''}/mahina × 12. Dukaan par aakar plan banwa lo, Aadhaar + bank detail lagega.`;
  if (/(exchange|purana|badl)/.test(text))
    return 'Exchange offer chal raha hai — purana phone lao, naye par ₹2,000 tak ka exchange bonus pao. Purane phone ki condition dekh kar rate lagega, dukaan par le aao.';
  if (/(recharge|jio|airtel|vi |bsnl|plan)/.test(text))
    return 'Recharge dukaan se ho jayega! Profile tab se WhatsApp par operator (Jio/Airtel/Vi/BSNL), apna number aur plan (Rs 199 / 299 / 479 / 666) bhej do.';
  if (/(repair|toot|screen|battery kharab|theek|fix)/.test(text))
    return `Repair service hai — 30 min me kaam, expert technicians.${shop.repairOffers.length ? ` Abhi offers: ${shop.repairOffers.map((u) => `${u.title}${u.price ? ` (${u.price})` : ''}`).join(', ')}.` : ''} Neeche Repair tab me apna naam, number aur model bhar kar request bhej do, dukaan se call aayega.`;
  if (/(kahan|location|address|dukaan kahan|pata)/.test(text))
    return `Dukaan yahan hai: ${shop.settings.location} — ${shop.settings.shopName}.`;
  if (/(time|kab khul|timing|band)/.test(text))
    return 'Dukaan roz subah se raat tak khuli rehti hai. Pakka time jaanne ke liye WhatsApp ya call kar lo, Profile tab me button hai.';
  if (/(second hand|purana mobile|used)/.test(text)) {
    let u = shop.products.filter((o) => o.category === 'Second Hand');
    return u.length
      ? `Second hand me abhi: ${u.map((o) => `${o.name} ${formatPrice(o.price)}`).join(', ')}. Condition check karke dete hain, dukaan par aakar dekho.`
      : 'Second hand stock aata-jata rehta hai, dukaan par aakar pata karo.';
  }
  if (/(warranty|guarantee)/.test(text))
    return 'Naye mobile par 1 saal ki company warranty milti hai. 7-day easy exchange bhi hai agar koi dikkat aaye.';
  if (/(delivery|ghar|bhej)/.test(text))
    return `${shop.settings.shopName} se free delivery hai! Cart me add karke WhatsApp par order bhej do.`;
  if (/(brand|samsung|vivo|oppo|realme|iphone|apple)/.test(text)) {
    let u = phones.filter(
      (o) => text.includes(o.brand.toLowerCase()) || text.includes(o.name.toLowerCase().split(' ')[0]),
    );
    if (u.length)
      return `Ye rahe: ${u.map((o) => `${o.name} — ${formatPrice(o.price)}`).join(' • ')}. Shop tab me sab photo ke saath dikhenge.`;
    return 'Samsung, Vivo, Oppo, Realme aur Second Hand — sab brand milte hain. Shop tab me dekho.';
  }
  if (/(earbud|charger|watch|speaker|accessor|cover)/.test(text))
    return `Accessories me: ${shop.products
      .filter((o) => !['Mobiles', 'Second Hand'].includes(o.category))
      .map((o) => `${o.name} ${formatPrice(o.price)}`)
      .join(', ')}. Sab original, best price.`;
  if (/(sasta|cheap|budget|kam rate|under)/.test(text)) {
    let u = [...phones].sort((o, a) => o.price - a.price)[0];
    return u
      ? `Sabse sasta abhi ${u.name} hai — ${formatPrice(u.price)} (${u.ram} RAM, ${u.storage}). EMI bhi ho jayegi ${formatPrice(Math.round(u.price / 12))}/mahina.`
      : 'Shop tab me saare rate dikh rahe hain.';
  }
  if (/(namaste|hello|hi |hey|ram ram)/.test(text))
    return `Namaste! 🙏 Main ${shop.settings.shopName} ka chatbot hoon. Mobile ka rate, EMI, exchange, recharge ya repair — kuch bhi pucho!`;
  if (matchedProduct)
    return `${matchedProduct.name} — ${formatPrice(matchedProduct.price)}. ${matchedProduct.sub}. ${matchedProduct.ram ? `${matchedProduct.ram} RAM, ${matchedProduct.storage} storage, ${matchedProduct.battery} battery.` : ''}`;
  return 'Ye wala sawal mujhe samajh nahi aaya 😅 Mobile ka naam ya rate/EMI/exchange/recharge/repair puch kar dekho. Ya Profile tab se WhatsApp par seedha dukaan se puch lo.';
}
