create table public.membership_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  email text not null check (char_length(email) <= 254),
  branch_year text not null check (char_length(branch_year) between 2 and 80),
  domain text not null check (char_length(domain) between 2 and 100),
  status text not null default 'pending'
    check (status in ('pending', 'reviewed', 'accepted', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  event_date text not null,
  status text not null check (status in ('upcoming', 'past')),
  category text not null
    check (category in ('Hackathon', 'Workshop', 'Competition', 'Community Session')),
  description text not null,
  venue text not null,
  registration_url text,
  is_placeholder boolean not null default false,
  banner_tone text not null default 'blue'
    check (banner_tone in ('blue', 'violet', 'cyan', 'indigo')),
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  code text not null,
  title text not null,
  subtitle text not null,
  description text not null,
  domain text not null,
  cover_image text not null,
  stack text[] not null default '{}',
  github_url text,
  live_url text,
  architecture_note text not null default '',
  is_template boolean not null default false,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  initials text not null,
  role text not null,
  domain text not null,
  category text not null
    check (category in ('Faculty Coordinator', 'Club Leadership', 'Technical Leads', 'Domain Leads', 'Core Team')),
  image_url text,
  linkedin_url text,
  github_url text,
  is_placeholder boolean not null default false,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_roles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null check (role = 'admin'),
  created_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger membership_applications_set_updated_at
  before update on public.membership_applications
  for each row execute function public.set_updated_at();
create trigger events_set_updated_at
  before update on public.events
  for each row execute function public.set_updated_at();
create trigger projects_set_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();
create trigger team_members_set_updated_at
  before update on public.team_members
  for each row execute function public.set_updated_at();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = (select auth.uid())
      and role = 'admin'
  );
$$;

grant execute on function public.is_admin() to anon, authenticated;

alter table public.membership_applications enable row level security;
alter table public.events enable row level security;
alter table public.projects enable row level security;
alter table public.team_members enable row level security;
alter table public.user_roles enable row level security;

create policy "Anyone can submit an application"
  on public.membership_applications for insert to anon, authenticated
  with check (status = 'pending');
create policy "Admins can read applications"
  on public.membership_applications for select to authenticated
  using (public.is_admin());
create policy "Admins can update applications"
  on public.membership_applications for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());
create policy "Admins can delete applications"
  on public.membership_applications for delete to authenticated
  using (public.is_admin());

create policy "Published events are public"
  on public.events for select to anon, authenticated
  using (is_published or public.is_admin());
create policy "Admins can manage events"
  on public.events for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Published projects are public"
  on public.projects for select to anon, authenticated
  using (is_published or public.is_admin());
create policy "Admins can manage projects"
  on public.projects for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Published team members are public"
  on public.team_members for select to anon, authenticated
  using (is_published or public.is_admin());
create policy "Admins can manage team members"
  on public.team_members for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Users can read their own role"
  on public.user_roles for select to authenticated
  using (user_id = (select auth.uid()));

grant select on public.events, public.projects, public.team_members to anon, authenticated;
grant insert, update, delete on public.events, public.projects, public.team_members to authenticated;
grant insert on public.membership_applications to anon, authenticated;
grant select, update, delete on public.membership_applications to authenticated;
grant select on public.user_roles to authenticated;
