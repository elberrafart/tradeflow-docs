---
id: invoices
title: Invoices
sidebar_position: 5
---

# Invoices

TradeFlow lets you create professional invoices, track their payment status, record payments, and automatically follow up with customers who haven't paid.

---

## Creating an invoice

1. Go to **Invoices** → tap **+ New Invoice**
2. Fill in:
   - **Customer name and email** — email is required for sending reminders
   - **Due date**
   - **Line items** — description, quantity, unit price
   - **Tax rate** (optional)
   - **Notes** (optional, shown on the invoice)
3. Tap **Save**

You can also create an invoice directly from a job's detail page.

---

## Invoice statuses

| Status | Meaning |
|---|---|
| **Draft** | Not yet sent to the customer |
| **Sent** | Invoice has been sent, payment pending |
| **Overdue** | Past due date with no payment |
| **Paid** | Fully paid |

Change the status from the invoice detail page using the status buttons. Status also updates automatically — overdue is set by the daily reminder cron, and paid is set when you record a full payment.

---

## Downloading as PDF

Open an invoice → tap the **download icon** (top right). A professionally formatted PDF is generated with your company name, logo, line items, totals, and notes.

---

## Recording payments

See [Payments →](./payments) for full details on recording cash, check, card, or bank transfer payments against an invoice.

---

## Automatic payment reminders

Once an invoice is marked **Sent**, TradeFlow automatically emails the customer at these intervals:

| Trigger | Email sent |
|---|---|
| 3 days before due date | "Payment due in 3 days" |
| On the due date | "Payment due today" |
| 3 days overdue | "Payment overdue (3 days)" |
| 7 days overdue | "Payment overdue (7 days)" |
| 14 days overdue | "Payment overdue (14 days)" |
| Every 7 days after that | "Payment overdue (N weeks)" |

Reminders stop automatically when the invoice is marked **Paid**.

See [Payment Reminders →](./reminders) for details on manual reminders and the reminder history log.

---

## Deleting an invoice

Open the invoice → tap the trash icon → confirm. This cannot be undone.
