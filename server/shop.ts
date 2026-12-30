import { asc, count, desc, eq, ne } from 'drizzle-orm';
import { db } from '../db/index.js';
import { banners, chatQa, products, repairOffers, repairs, reviews, shopSettings } from '../db/schema.js';
import { ApiError } from './errors.js';
import { flag, type Input, integer, link, list, listLink, listText, phone, text } from './input.js';

const SETTINGS_ID = 1;

export async function getShop() {
  const [[settings], productRows, bannerRows, approvedReviews, qaRows, offerRows, [pending], [open]] =
    await Promise.all([
      db.select().from(shopSettings).where(eq(shopSettings.id, SETTINGS_ID)),
      db.select().from(products).orderBy(asc(products.position)),
      db.select().from(banners).orderBy(asc(banners.position)),
      db.select().from(reviews).where(eq(reviews.status, 'approved')).orderBy(desc(reviews.createdAt)),
      db.select().from(chatQa).orderBy(asc(chatQa.id)),
      db.select().from(repairOffers).orderBy(asc(repairOffers.id)),
      db.select({ n: count() }).from(reviews).where(eq(reviews.status, 'pending')),
      db.select({ n: count() }).from(repairs).where(eq(repairs.status, 'pending')),
    ]);
  return {
    settings,
    products: productRows,
    banners: bannerRows,
    approvedReviews,
    chatQa: qaRows,
    repairOffers: offerRows,
    pendingReviewCount: pending.n,
    repairCount: open.n,
  };
}

export const listPendingReviews = () =>
  db.select().from(reviews).where(eq(reviews.status, 'pending')).orderBy(desc(reviews.createdAt));

export const listRepairs = () =>
  db.select().from(repairs).where(ne(repairs.status, 'denied')).orderBy(desc(repairs.createdAt));

export async function submitReview(input: Input) {
  await db.insert(reviews).values({
    name: text(input, 'name', 80, { required: true }),
    rating: integer(input, 'rating', 1, 5),
    product: text(input, 'product', 120, { required: true }),
    text: text(input, 'text', 1000, { required: true }),
  });
}

export async function submitRepair(input: Input) {
  await db.insert(repairs).values({
    name: text(input, 'name', 80, { required: true }),
    phone: phone(input, 'phone'),
    model: text(input, 'model', 120, { required: true }),
    details: text(input, 'details', 300, { required: true }),
    problem: text(input, 'problem', 1000, { required: true }),
  });
}

const found = (rows: unknown[]) => {
  if (rows.length === 0) throw new ApiError('not_found', 404, 'Ye cheez ab nahi mili — page dobara kholo.');
};
const rowId = (input: Input) => integer(input, 'id', 1, 2_147_483_647);
const textId = (input: Input) => text(input, 'id', 80, { required: true });

export async function decideReview(input: Input) {
  const status = flag(input, 'approve') ? 'approved' : 'denied';
  found(
    await db
      .update(reviews)
      .set({ status })
      .where(eq(reviews.id, rowId(input)))
      .returning({ id: reviews.id }),
  );
}

export async function decideRepair(input: Input) {
  const status = flag(input, 'accept') ? 'accepted' : 'denied';
  found(
    await db
      .update(repairs)
      .set({ status })
      .where(eq(repairs.id, rowId(input)))
      .returning({ id: repairs.id }),
  );
}

export async function saveSettings(input: Input) {
  await db
    .update(shopSettings)
    .set({
      shopName: text(input, 'shopName', 80, { required: true }),
      ownerName: text(input, 'ownerName', 80, { required: true }),
      about: text(input, 'about', 1000),
      location: text(input, 'location', 300),
      phone: phone(input, 'phone'),
      logoKey: text(input, 'logoKey', 300000, { required: true }),
      logoSize: integer(input, 'logoSize', 10, 200),
      logoOffsetX: integer(input, 'logoOffsetX', -200, 200),
      logoOffsetY: integer(input, 'logoOffsetY', -200, 200),
      ownerPhotoKey: text(input, 'ownerPhotoKey', 300000, { required: true }),
      instagramUrl: link(input, 'instagramUrl'),
      youtubeUrl: link(input, 'youtubeUrl'),
    })
    .where(eq(shopSettings.id, SETTINGS_ID));
}

export async function saveProduct(input: Input) {
  const values = {
    name: text(input, 'name', 120, { required: true }),
    brand: text(input, 'brand', 80, { required: true }),
    category: text(input, 'category', 40, { required: true }),
    sub: text(input, 'sub', 300),
    price: integer(input, 'price', 0, 100_000_000),
    mrp: integer(input, 'mrp', 0, 100_000_000),
    ram: text(input, 'ram', 60),
    storage: text(input, 'storage', 60),
    battery: text(input, 'battery', 60),
    badge: text(input, 'badge', 30),
    imageKey: text(input, 'imageKey', 300000, { required: true }),
    details: text(input, 'details', 5000),
    videoUrl: link(input, 'videoUrl'),
    galleryKeys: list(input, 'galleryKeys', 20, listText('galleryKeys', 300000)),
    reviewPhotoKeys: list(input, 'reviewPhotoKeys', 20, listText('reviewPhotoKeys', 300000)),
    reviewVideoUrls: list(input, 'reviewVideoUrls', 20, listLink('reviewVideoUrls')),
    specs: list(input, 'specs', 30, (item) => ({
      label: text(item as Input, 'label', 60, { required: true }),
      value: text(item as Input, 'value', 200, { required: true }),
    })),
  };
  await db
    .insert(products)
    .values({ id: textId(input), ...values })
    .onConflictDoUpdate({ target: products.id, set: values });
}

export async function deleteProduct(input: Input) {
  await db.delete(products).where(eq(products.id, textId(input)));
}

export async function saveBanner(input: Input) {
  const values = {
    title: text(input, 'title', 120, { required: true }),
    subtitle: text(input, 'subtitle', 200),
    tag: text(input, 'tag', 40),
    imageKey: text(input, 'imageKey', 300000, { required: true }),
  };
  await db
    .insert(banners)
    .values({ id: textId(input), ...values })
    .onConflictDoUpdate({ target: banners.id, set: values });
}

export async function deleteBanner(input: Input) {
  await db.delete(banners).where(eq(banners.id, textId(input)));
}

export async function addChatQa(input: Input) {
  await db.insert(chatQa).values({
    question: text(input, 'question', 300, { required: true }),
    answer: text(input, 'answer', 1000, { required: true }),
  });
}

export async function deleteChatQa(input: Input) {
  await db.delete(chatQa).where(eq(chatQa.id, rowId(input)));
}

/** A new offer has no id yet (or 0); an existing one is updated in place. */
export async function saveRepairOffer(input: Input) {
  const values = {
    title: text(input, 'title', 120, { required: true }),
    detail: text(input, 'detail', 300),
    price: text(input, 'price', 40),
  };
  if (input.id) {
    found(
      await db
        .update(repairOffers)
        .set(values)
        .where(eq(repairOffers.id, rowId(input)))
        .returning({ id: repairOffers.id }),
    );
  } else {
    await db.insert(repairOffers).values(values);
  }
}

export async function deleteRepairOffer(input: Input) {
  await db.delete(repairOffers).where(eq(repairOffers.id, rowId(input)));
}
