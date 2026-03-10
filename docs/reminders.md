---
id: reminders
title: Payment Reminders
sidebar_position: 9
---

# Payment Reminders

TradeFlow automatically emails customers when invoices go unpaid. You can also send a one-off reminder manually at any time. The invoice detail page shows a full log of every reminder sent.

---

## How automatic reminders work

Once an invoice is marked **Sent**, a daily background job checks all outstanding invoices and sends reminder emails at these intervals:

| Days relative to due date | Reminder sent |
|---|---|
| 3 days **before** due | "Payment due in 3 days" |
| On the due date | "Payment due today" |
| 3 days **after** due | "Payment overdue (3 days)" — invoice marked Overdue |
| 7 days after due | "Payment overdue (7 days)" |
| 14 days after due | "Payment overdue (14 days)" |
| Every 7 days after that | "Payment overdue (N weeks)" |

Reminders stop automatically when the invoice is marked **Paid**. Each reminder type is only sent once (except the weekly recurring ones, which increment each week).

:::info When does it run?
The automatic reminder job runs every day at **9:00 AM EST**. There's nothing you need to do — just make sure the invoice has a due date and the customer has an email address.
:::

---

## Sending a manual reminder

1. Open an invoice with status **Sent** or **Overdue**
2. Scroll to the **Payment Reminders** panel
3. Tap **Send Payment Reminder**
4. The customer receives an email immediately with the invoice amount and due date

You can send manual reminders as many times as you like — there's no limit.

---

## Reminder history log

The **Payment Reminders** panel on every invoice shows a complete log of all reminders sent:

- **Type** — e.g. "3 days overdue", "Manual reminder", "7 weeks overdue"
- **Sent to** — the customer's email address
- **Date and time** — exact timestamp of when it was sent

Use the **↻ refresh** button to pull the latest entries without reloading the page.

---

## Requirements for reminders

For reminders to work, the invoice must have:
- **Due date** set
- **Customer email** filled in
- Status of **Sent** or **Overdue** (Draft and Paid invoices are skipped)

---

## Email setup

Reminder emails are sent via [Resend](https://resend.com). To send to real customer emails in production, you'll need to verify your domain in the Resend dashboard and set the `RESEND_FROM_EMAIL` environment variable. See [Account Setup →](./setup/account) for details.
