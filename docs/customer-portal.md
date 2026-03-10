---
id: customer-portal
title: Customer Portal
sidebar_position: 12
---

# Customer Portal

Give customers a private, read-only view of their own jobs and invoices — no account creation required. They log in via a magic link sent to their email.

---

## Sending a portal link

1. Go to **Customers** → open a customer's detail page
2. Tap **Send Portal Link**
3. The customer receives an email with a secure login link

The link is single-use and expires after a short period. Clicking it logs them directly into their portal.

---

## What customers can see

The portal is a clean, minimal view — no clutter, just their data:

- **Jobs** — list of all jobs linked to their account (status, scheduled date, job type)
- **Job detail** — status, address, notes
- **Invoices** — all invoices for their jobs, with amounts and due dates
- **Invoice detail** — line items and a PDF download link

Customers cannot edit anything — the portal is read-only.

---

## Portal URL

The portal lives at `/portal` on your TradeFlow domain. Customers only see data tied to their own account — other customers' data is never visible.

---

## Re-sending the link

Magic links can be re-sent at any time from the customer detail page. If a customer says the link expired, just tap **Send Portal Link** again.

---

## Requirements

- The customer must have an **email address** saved in their record
- The customer record must be linked to their jobs (jobs created with the customer attached)
