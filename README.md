# Best Mobile Shop Pichhore

Mobile-first shop website: phones and accessories, cart and wishlist with WhatsApp ordering, repair requests,
customer reviews, a question-and-answer chatbot, and an owner dashboard behind a username and password login.

## Technology

- React 18 + Vite, Tailwind CSS 3
- Netlify Functions for the API (`/api/*`)
- Netlify Database (Postgres) with Drizzle ORM

## Owner login

- The first username is `Anuj`. The first password is the `OWNER_PASSWORD` environment variable.
- Both can be changed on the site: Profile → Username / Password Change.
- Forgotten password: set `OWNER_PASSWORD` to a new value and redeploy. It replaces the password chosen on the site.

## Run locally

```bash
npm install
OWNER_PASSWORD=choose-one npx netlify dev
# in a second terminal, once, to create and fill the local database
env -u NETLIFY_DB_URL npx netlify db migrations apply
```

## Ideas for later

- Photo upload for products, the shop logo and repair requests (the site currently uses built-in designs)
