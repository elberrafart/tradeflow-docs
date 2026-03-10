---
id: team
title: Team & Crew
sidebar_position: 2
---

# Team & Crew

Invite your painters, crew leads, and office staff so they can log in, see their schedule, clock in/out on jobs, and collaborate in real time.

---

## Adding a crew member

1. Go to **Crew** in the sidebar
2. Tap **+ Add Crew Member**
3. Enter their:
   - **Name**
   - **Email address**
   - **Role** — e.g. Painter, Lead, Admin
4. Tap **Invite**

An invitation email is sent to them via Supabase Auth. They click the link, set a password, and are added to your company automatically.

:::note
Inviting crew members uses Supabase's email confirmation flow. Make sure your Supabase project has email confirmations enabled (on by default).
:::

---

## Crew member access

All crew members share the same company data — they can see jobs, customers, schedule, and invoices. Role-based permissions (restricting what each role can edit) can be added as a future enhancement.

---

## Assigning crew to jobs

On any job detail page, scroll to the **Crew** section and tap **Add Crew Member** to assign team members to that job.

---

## Removing a crew member

Currently, crew members can be removed from jobs but full account deactivation is managed via the Supabase dashboard (Auth → Users).
