---
id: account
title: Account Setup
sidebar_position: 1
---

# Account Setup

## Creating your account

1. Go to your TradeFlow URL and click **Sign up**
2. Enter your name, email, and password
3. Complete the onboarding wizard:
   - **Company name** — shown on invoices and emails
   - **Job types** — the categories of work you do (e.g. Interior, Exterior, Commercial)
   - **Brand color** — used to style your invoices and customer emails
   - **Logo** — upload a company logo (shown on invoices and the customer portal)

---

## Setting up email (Resend)

TradeFlow sends emails via [Resend](https://resend.com) (free tier: 3,000 emails/month).

**For testing:** Emails are pre-configured to use `onboarding@resend.dev` and can only be delivered to the account owner's email address.

**For production (sending to real customers):**

1. Sign in to [resend.com](https://resend.com)
2. Go to **Domains** → **Add Domain**
3. Follow the DNS verification steps for your domain (e.g. `yourcompany.com`)
4. Once verified, set the environment variable:
   ```
   RESEND_FROM_EMAIL=noreply@yourcompany.com
   ```
5. Add this to your Vercel environment variables (Settings → Environment Variables)
6. Redeploy

---

## Environment variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase public/anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server-side only) |
| `RESEND_API_KEY` | Your Resend API key |
| `RESEND_FROM_EMAIL` | From address for outgoing emails |
| `CRON_SECRET` | Secret string to authenticate cron job requests |
| `NEXT_PUBLIC_APP_URL` | Your app's public URL |

---

## Changing your password

Go to your profile settings (click your avatar or initials in the top right) → **Change Password**.
