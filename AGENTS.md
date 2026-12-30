# Project guide

Shop website for a mobile phone store. The UI text is Hinglish (Hindi in Latin script); keep new text in that style.

## Layout

- `src/App.jsx` — tabs, home and shop screens, cart/wishlist state, header; owns `reload()` and the shop state
- `src/pages/` — Profile (login, reviews), OwnerDashboard, ProductPage, RepairPage
- `src/components/LoginForm.jsx` — the only login form; Profile, the notification bell, review approval and the
  credentials dialog all render it
- `src/lib/api.js` — browser client; `src/lib/catalog.js` — categories, brands and photo choices
- `netlify/functions/api.mts` — single function for `/api/:action`; the action table states method and access
- `server/` — auth, input validation, rate limits, shop queries
- `db/schema.ts` — tables; after a change run `npx drizzle-kit generate --name <verb_phrase>`

## Decisions worth knowing

- The front end was recovered from a compiled bundle, so many local variables in older components still have short
  names. Rename them when you work on a component.
- `isOwner` from `/api/getState` is the only login state in the UI. One login opens every owner area.
- Access is enforced in the action table: use `ownerWrite` or `read('owner', …)` for anything private.
- Login is custom, not Netlify Identity, because the owner asked for a username and Identity needs an email.
- The login username lives in `owner_account` and is separate from the public owner name in `shop_settings`.
- Passwords are stored as scrypt hashes. `OWNER_PASSWORD` applies until the password is changed on the site, and again
  if the variable is later given a different value.
- `imageKey` values are names of built-in designs, not files. Real photos exist only for the products in
  `PHONE_PHOTOS` (`src/components/ProductImage.jsx`).
- The second migration fills in the shop's starting data. Never edit applied migrations.
