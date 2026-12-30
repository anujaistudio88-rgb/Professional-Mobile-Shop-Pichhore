import { index, integer, jsonb, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

const createdAt = () => timestamp('created_at', { withTimezone: true }).notNull().defaultNow();

/** Single row (id = 1): everything the owner edits about the shop itself. */
export const shopSettings = pgTable('shop_settings', {
  id: integer().primaryKey(),
  shopName: text('shop_name').notNull(),
  ownerName: text('owner_name').notNull(),
  about: text().notNull().default(''),
  location: text().notNull().default(''),
  phone: text().notNull().default(''),
  logoKey: text('logo_key').notNull().default('purple'),
  logoSize: integer('logo_size').notNull().default(46),
  logoOffsetX: integer('logo_offset_x').notNull().default(0),
  logoOffsetY: integer('logo_offset_y').notNull().default(0),
  ownerPhotoKey: text('owner_photo_key').notNull().default('businessman'),
  instagramUrl: text('instagram_url').notNull().default(''),
  youtubeUrl: text('youtube_url').notNull().default(''),
});

export const products = pgTable('products', {
  id: text().primaryKey(),
  position: serial().notNull(),
  name: text().notNull(),
  brand: text().notNull(),
  category: text().notNull(),
  sub: text().notNull().default(''),
  price: integer().notNull(),
  mrp: integer().notNull(),
  ram: text().notNull().default(''),
  storage: text().notNull().default(''),
  battery: text().notNull().default(''),
  badge: text().notNull().default(''),
  imageKey: text('image_key').notNull(),
  details: text().notNull().default(''),
  videoUrl: text('video_url').notNull().default(''),
  galleryKeys: jsonb('gallery_keys').$type<string[]>().notNull().default([]),
  reviewPhotoKeys: jsonb('review_photo_keys').$type<string[]>().notNull().default([]),
  reviewVideoUrls: jsonb('review_video_urls').$type<string[]>().notNull().default([]),
  specs: jsonb().$type<{ label: string; value: string }[]>().notNull().default([]),
});

export const banners = pgTable('banners', {
  id: text().primaryKey(),
  position: serial().notNull(),
  title: text().notNull(),
  subtitle: text().notNull().default(''),
  tag: text().notNull().default(''),
  imageKey: text('image_key').notNull(),
});

/** status: pending | approved | denied */
export const reviews = pgTable('reviews', {
  id: serial().primaryKey(),
  name: text().notNull(),
  rating: integer().notNull(),
  product: text().notNull(),
  text: text().notNull(),
  status: text().notNull().default('pending'),
  createdAt: createdAt(),
});

/** status: pending | accepted | denied */
export const repairs = pgTable('repairs', {
  id: serial().primaryKey(),
  name: text().notNull(),
  phone: text().notNull(),
  model: text().notNull(),
  details: text().notNull(),
  problem: text().notNull(),
  status: text().notNull().default('pending'),
  createdAt: createdAt(),
});

export const repairOffers = pgTable('repair_offers', {
  id: serial().primaryKey(),
  title: text().notNull(),
  detail: text().notNull().default(''),
  price: text().notNull().default(''),
});

export const chatQa = pgTable('chat_qa', {
  id: serial().primaryKey(),
  question: text().notNull(),
  answer: text().notNull(),
});

/**
 * Single row (id = 1): the owner's login. passwordHash stays null until the
 * owner changes the password in the app; until then OWNER_PASSWORD is used.
 * envPasswordHash records which OWNER_PASSWORD was in force at that change, so
 * setting a different OWNER_PASSWORD later works as a password reset.
 */
export const ownerAccount = pgTable('owner_account', {
  id: integer().primaryKey(),
  username: text().notNull(),
  passwordHash: text('password_hash'),
  envPasswordHash: text('env_password_hash'),
});

/** Only the SHA-256 of a session token is stored; the token lives in the cookie. */
export const ownerSessions = pgTable('owner_sessions', {
  tokenHash: text('token_hash').primaryKey(),
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
});

export const rateEvents = pgTable(
  'rate_events',
  {
    id: serial().primaryKey(),
    key: text().notNull(),
    createdAt: createdAt(),
  },
  (table) => [index('rate_events_key_created_at_idx').on(table.key, table.createdAt)],
);
