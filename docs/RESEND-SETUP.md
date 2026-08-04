# Resend Email Setup Guide

This guide walks through setting up Resend for the Jivish & Associates contact form.

## Prerequisites

- Resend account (free tier: 100 emails/day, 3,000/month)
- Access to jivishgy.com DNS settings (GoDaddy or current registrar)
- Node-capable hosting for deployment

## Step 1: Create Resend Account

1. Go to [resend.com](https://resend.com)
2. Sign up for a free account
3. Free tier includes 100 emails/day and 3,000 emails/month

## Step 2: Verify Your Domain

1. In Resend dashboard → **Domains** → **Add Domain**
2. Enter `jivishgy.com`
3. Resend provides DNS records (MX, SPF, DKIM)
4. Add these records in your domain registrar's DNS settings (GoDaddy)
5. Wait for verification (usually minutes to a few hours)
6. Resend will show "Verified" when DNS propagates

## Step 3: Create API Key

1. In Resend dashboard → **API Keys** → **Create API Key**
2. Name: `Jivish Production`
3. Permission: **Sending access**
4. Copy the key immediately — it starts with `re_` and is only shown once

## Step 4: Configure Environment Variables

Create a `.env` file in the project root (already gitignored — never commit this file):

```env
RESEND_API_KEY=re_your_copied_key_here
RESEND_FROM_EMAIL=Jivish & Associates <noreply@jivishgy.com>
RESEND_TO_EMAIL=jpsoffice@jivishgy.com
PUBLIC_WHATSAPP_NUMBER=5925027145
```

`.env.example` in the repo serves as a template — copy it and fill in real values.

## Step 5: Test Locally

```bash
pnpm dev
```

1. Go to `http://localhost:4321/contact`
2. Fill out the contact form
3. Submit
4. Check the inbox at `jpsoffice@jivishgy.com`

## Step 6: Deploy

The site now requires a Node-capable host (not static-only hosting like GitHub Pages).

### Option A: Railway / Render / Fly.io
```bash
pnpm build
node ./dist/server/entry.mjs
```

### Option B: Vercel / Netlify
Would require switching the SSR adapter. Contact the developer if using this option.

### Option C: VPS
```bash
pnpm build
node ./dist/server/entry.mjs
```
Run behind a reverse proxy like nginx.

## Security

- API key stays server-side only — never exposed to browser
- Origin header check blocks cross-site form abuse
- All form input validated server-side
- HTML escaping prevents email injection attacks

## Troubleshooting

- **Form doesn't send**: Check `RESEND_API_KEY` is set in `.env`
- **Emails go to spam**: Ensure domain is verified in Resend (SPF/DKIM records added)
- **"Unauthorized" error**: Origin check failed — ensure your deployment URL matches allowed origins in `src/pages/api/contact.ts`
- **404 on form submit**: Ensure host supports Node SSR (not static-only hosting)
