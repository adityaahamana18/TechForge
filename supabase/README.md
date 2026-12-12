# Supabase setup

## 1. Create a Supabase project

Use your existing Supabase project, or create one in the Supabase dashboard. Copy its Project URL and public anon/publishable key from **Project Settings → API**.

## 2. Configure the local app

From the project root, copy `.env.example` to `.env.local` and fill in:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-key
```

Restart `npm run dev` after changing environment variables. Only use the public anon/publishable key in this frontend. Never put a service-role key in a `VITE_` variable or commit it.

## 3. Create and seed the database

In the Supabase SQL Editor, run these files in order:

1. `migrations/20261210000000_initial_schema.sql`
2. `seed.sql`
3. `migrations/20261213000002_site_cms.sql`

The initial migration creates the application, event, project, team, role, and RLS foundations. The CMS migration adds editable site copy, domains, impact metrics, and milestones, with starter content. Public visitors can read published content and submit an application; only assigned admins can manage content or read applications.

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

Run the app with `npm run dev`, submit a test membership application, then sign in at `/admin`. The dashboard can review applications and create, edit, publish, unpublish, and delete events, projects, team members, site copy, domains, impact metrics, and milestones. Published content is used by the public pages; drafts remain available only in the dashboard.

## 6. Deploy the public site to GitHub Pages

The `Deploy to GitHub Pages` workflow publishes the site when changes reach the `main` branch. In repository settings, open **Pages** and set the build source to **GitHub Actions**. The project site URL is `https://adityaahamana18.github.io/TechForge/`.

To enable Supabase-backed admin sign-in on the hosted site, add repository **Actions variables** named `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under **Settings → Secrets and variables → Actions → Variables**, then rerun the deployment. These are public frontend values; never add a service-role key. In Supabase **Authentication → URL Configuration**, add `https://adityaahamana18.github.io/TechForge/` to the allowed redirect URLs.
