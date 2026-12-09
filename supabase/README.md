# Supabase setup

## 1. Create a Supabase project

Create a project in the Supabase dashboard. Copy its Project URL and public anon/publishable key from **Project Settings → API**.

## 2. Configure the local app

From the project root, copy `.env.example` to `.env.local` and fill in:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-key
```

Restart `npm run dev` after changing environment variables. Only use the public anon/publishable key in this frontend. Never put a service-role key in a `VITE_` variable or commit it.

## 3. Create and seed the database

In the Supabase SQL Editor, run `migrations/20261210000000_initial_schema.sql`, then run `seed.sql`. The migration enables Row Level Security on every table. Public visitors can read published site content and submit an application; only assigned admins can manage content or read applications.

## 4. Create an admin account

In **Authentication → Users**, invite or create the administrator account. Disable public sign-ups in **Authentication → Settings**. Then run this statement in the SQL Editor, replacing the email:

```sql
insert into public.user_roles (user_id, role)
select id, 'admin'
from auth.users
where email = 'admin@example.com'
on conflict (user_id) do update set role = excluded.role;
```

Repeat for each administrator. There is no public admin sign-up. Admins sign in at `/admin`.

## 5. Verify

Run the app with `npm run dev`, submit a test membership application, then sign in at `/admin` to review it and manage events, projects, and team members. Content marked published appears on the public site; unpublished records remain in the admin dashboard.
