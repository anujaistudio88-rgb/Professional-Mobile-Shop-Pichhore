CREATE TABLE "banners" (
	"id" text PRIMARY KEY,
	"position" serial,
	"title" text NOT NULL,
	"subtitle" text DEFAULT '' NOT NULL,
	"tag" text DEFAULT '' NOT NULL,
	"image_key" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "chat_qa" (
	"id" serial PRIMARY KEY,
	"question" text NOT NULL,
	"answer" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "owner_account" (
	"id" integer PRIMARY KEY,
	"username" text NOT NULL,
	"password_hash" text,
	"env_password_hash" text
);
--> statement-breakpoint
CREATE TABLE "owner_sessions" (
	"token_hash" text PRIMARY KEY,
	"expires_at" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "products" (
	"id" text PRIMARY KEY,
	"position" serial,
	"name" text NOT NULL,
	"brand" text NOT NULL,
	"category" text NOT NULL,
	"sub" text DEFAULT '' NOT NULL,
	"price" integer NOT NULL,
	"mrp" integer NOT NULL,
	"ram" text DEFAULT '' NOT NULL,
	"storage" text DEFAULT '' NOT NULL,
	"battery" text DEFAULT '' NOT NULL,
	"badge" text DEFAULT '' NOT NULL,
	"image_key" text NOT NULL,
	"details" text DEFAULT '' NOT NULL,
	"video_url" text DEFAULT '' NOT NULL,
	"gallery_keys" jsonb DEFAULT '[]' NOT NULL,
	"review_photo_keys" jsonb DEFAULT '[]' NOT NULL,
	"review_video_urls" jsonb DEFAULT '[]' NOT NULL,
	"specs" jsonb DEFAULT '[]' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "rate_events" (
	"id" serial PRIMARY KEY,
	"key" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "repair_offers" (
	"id" serial PRIMARY KEY,
	"title" text NOT NULL,
	"detail" text DEFAULT '' NOT NULL,
	"price" text DEFAULT '' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "repairs" (
	"id" serial PRIMARY KEY,
	"name" text NOT NULL,
	"phone" text NOT NULL,
	"model" text NOT NULL,
	"details" text NOT NULL,
	"problem" text NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "reviews" (
	"id" serial PRIMARY KEY,
	"name" text NOT NULL,
	"rating" integer NOT NULL,
	"product" text NOT NULL,
	"text" text NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "shop_settings" (
	"id" integer PRIMARY KEY,
	"shop_name" text NOT NULL,
	"owner_name" text NOT NULL,
	"about" text DEFAULT '' NOT NULL,
	"location" text DEFAULT '' NOT NULL,
	"phone" text DEFAULT '' NOT NULL,
	"logo_key" text DEFAULT 'purple' NOT NULL,
	"logo_size" integer DEFAULT 46 NOT NULL,
	"logo_offset_x" integer DEFAULT 0 NOT NULL,
	"logo_offset_y" integer DEFAULT 0 NOT NULL,
	"owner_photo_key" text DEFAULT 'businessman' NOT NULL,
	"instagram_url" text DEFAULT '' NOT NULL,
	"youtube_url" text DEFAULT '' NOT NULL
);
--> statement-breakpoint
CREATE INDEX "rate_events_key_created_at_idx" ON "rate_events" ("key","created_at");