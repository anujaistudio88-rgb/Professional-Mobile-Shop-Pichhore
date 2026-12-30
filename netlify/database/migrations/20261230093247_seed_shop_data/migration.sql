INSERT INTO "shop_settings" ("id", "shop_name", "owner_name", "about", "location", "phone", "logo_key", "logo_size", "logo_offset_x", "logo_offset_y", "owner_photo_key", "instagram_url", "youtube_url") VALUES
  (1, 'Best Mobile Shop Pichhore', 'Anuj', 'Pichor ka apna bharosemand mobile shop. Original accessories, best price aur fast repair service — sab kuch ek hi jagah.', 'Main Market, Pichor', '918817017640', 'purple', 36, -2, -40, 'businessman', '', '');
--> statement-breakpoint
INSERT INTO "owner_account" ("id", "username") VALUES
  (1, 'Anuj');
--> statement-breakpoint
INSERT INTO "products" ("id", "name", "brand", "category", "sub", "price", "mrp", "ram", "storage", "battery", "badge", "image_key", "details", "video_url", "gallery_keys", "review_photo_keys", "review_video_urls", "specs") VALUES
  ('samsung-a35', 'Samsung Galaxy A35', 'Samsung', 'Mobiles', '5G • Awesome Navy • Dual SIM', 21999, 26999, '8GB', '128GB', '5000mAh', '', 'css-dark', '', '', '[]', '[]', '[]', '[]'),
  ('vivo-y200', 'Vivo Y200', 'Vivo', 'Mobiles', '5G • Ocean Blue • Dual SIM', 15999, 19999, '8GB', '128GB', '5000mAh', 'HOT', 'blue', '', '', '[]', '[]', '[]', '[]'),
  ('oppo-a79', 'Oppo A79', 'Oppo', 'Mobiles', '5G • Glowing Green • Dual SIM', 14999, 18999, '8GB', '128GB', '5000mAh', '', 'green', '', '', '[]', '[]', '[]', '[]'),
  ('realme-12', 'Realme 12', 'Realme', 'Mobiles', '5G • Pearl White • Dual SIM', 16999, 21999, '8GB', '256GB', '5000mAh', 'NEW', 'css-white', '', '', '[]', '[]', '[]', '[]'),
  ('oppo-f25', 'Oppo F25 Pro', 'Oppo', 'Mobiles', '5G • Wave Purple • Dual SIM', 23999, 29999, '8GB', '256GB', '5000mAh', '', 'purple', '', '', '[]', '[]', '[]', '[]'),
  ('iphone-13', 'Apple iPhone 13', 'Second Hand', 'Second Hand', '5G • Midnight • Second Hand', 32999, 49900, '4GB', '128GB', '3240mAh', 'HOT', 'black', '', '', '[]', '[]', '[]', '[]'),
  ('samsung-m35', 'Samsung Galaxy M35', 'Samsung', 'Mobiles', '5G • Moonlight Blue • Dual SIM', 17999, 22999, '6GB', '128GB', '6000mAh', '', 'css-light', '', '', '[]', '[]', '[]', '[]'),
  ('wireless-earbuds', 'Wireless Earbuds', 'Accessories', 'Earbuds', 'Deep Bass • 24 Hours', 999, 1799, '', '', '24 Hours', 'HOT', 'icon-earbuds', '', '', '[]', '[]', '[]', '[]'),
  ('bluetooth-speaker', 'Bluetooth Speaker', 'Accessories', 'Earbuds', '10 Hours • Portable', 1499, 1999, '', '', '10 Hours', 'NEW', 'icon-speaker', '', '', '[]', '[]', '[]', '[]'),
  ('smart-watch', 'Smart Watch', 'Accessories', 'Watches', 'Bluetooth Calling • AMOLED', 1999, 3999, '', '', '7 Days', 'NEW', 'icon-watch', '', '', '[]', '[]', '[]', '[]'),
  ('fast-charger', 'Fast Charger 33W', 'Accessories', 'Chargers', 'Type-C • Original', 499, 899, '', '', '33W', '', 'icon-charger', '', '', '[]', '[]', '[]', '[]'),
  ('p-1798558113901', 'Realme C 36', 'Realme', 'Mobiles', 'Phone kafi aachha hai', 11000, 11000, '6', '128', '5000', 'NEW', 'blue', 'बहुत ही अच्छा मोबाइल है आप लोग जरूर खरीदें बहुत-बहुत ज्यादा अच्छा है मैं चला कर देख लिया है', '', '["green", "purple"]', '["css-dark", "black", "blue"]', '[]', '[{"label": "RAM", "value": "6"}, {"label": "ROM / Storage", "value": "128"}, {"label": "Battery", "value": "5000"}, {"label": "Display", "value": "6.7"}, {"label": "Camera", "value": "50"}]');
--> statement-breakpoint
INSERT INTO "banners" ("id", "title", "subtitle", "tag", "image_key") VALUES
  ('banner-mobiles', 'Anuj ai', 'Original Mobile • EMI Available • Best Exchange Offer', 'NEW MOBILES', 'banner1'),
  ('banner-accessories', 'Accessories Par Badi Sale', 'Earbuds • Charger • Smart Watch — sab original, best price', 'ACCESSORIES', 'banner2'),
  ('banner-exchange', 'Exchange Bonus up to ₹2,000*', 'Purana phone lao, naya phone le jao — EMI bhi available', 'FESTIVE OFFER', 'gradient'),
  ('b-1798299715926', 'Realme C 35 Offer', 'Realme ke phone pe milega 10% ka off', 'Best NEW OFFER', 'auto-phones');
--> statement-breakpoint
INSERT INTO "reviews" ("name", "rating", "product", "text", "created_at", "status") VALUES
  ('Anuj', 5, 'Dukaan / General', 'Best h', '2026-12-26T14:58:43Z', 'approved');
--> statement-breakpoint
INSERT INTO "repair_offers" ("title", "detail", "price") VALUES
  ('Screen / Display Change', 'Tooti screen ka kaam — rate model ke hisab se', ''),
  ('Battery Change', 'Battery jaldi khatam hoti hai to nayi battery lagwao', ''),
  ('Free Checkup', 'Problem samajh na aaye to pehle check karwa lo', 'FREE');
--> statement-breakpoint
INSERT INTO "chat_qa" ("question", "answer") VALUES
  ('Anuj kon h', 'Boss hai anuj 😎');
