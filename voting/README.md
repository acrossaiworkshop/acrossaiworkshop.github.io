# Conversation Lab voting

GitHub Pages continues to serve the website. The vote API runs in a Cloudflare Worker and stores votes in D1. The lab shows aggregate counts before and after a visitor votes. A random ID in browser storage lets the same browser replace its vote for each scenario. The database stores scenario IDs, choices, and these random IDs. The lab does not ask for names or email addresses. This is an informal poll. Clearing browser storage or switching browsers allows another vote.

## Enable voting

From the voting directory, sign in to the Cloudflare account that will own the poll and create its database.

```sh
npx wrangler login
npx wrangler d1 create acrossai-lab-votes
```

Copy the returned database ID into `wrangler.toml`. Keep `SITE_ORIGIN` set to the site's exact origin, without a trailing slash. Then apply the schema and deploy the Worker.

```sh
npx wrangler d1 migrations apply DB --remote
npx wrangler deploy
```

Set `data-votes-endpoint` on the voting section in `index.html` to the deployed Worker's HTTPS URL ending in `/votes`. Publish the updated site through the existing GitHub Pages workflow. A blank endpoint hides the voting controls. The public Worker URL is configuration and requires no key in the website.
