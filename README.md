# E-commerce storefront

An Express storefront with account registration, a product catalog and a shopping cart. Owners can upload product images. EJS renders the pages and MongoDB stores account and product records.

## Run locally

Start MongoDB locally. The app connects to the `scratch` database.

```sh
npm ci
cp .env.example .env
```

Set `JWT_KEY` and `EXPRESS_SESSION_SECRET` in `.env` to separate random values. Run `openssl rand -hex 32` once for each value.

Start the server with `node app.js` and open [localhost:3000](http://localhost:3000).
