create table public.site_copy (
  key text primary key check (key ~ '^[a-z0-9._-]+$'),
  section text not null,
  label text not null,
  value text not null default '',
  value_type text not null default 'text'
    check (value_type in ('text', 'textarea', 'url', 'email', 'number')),
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.domains (
  id text primary key check (id ~ '^[a-z0-9-]+$'),
  code text not null unique,
  name text not null,
  short_desc text not null,
  overview text not null,
  accent text not null default 'blue' check (accent in ('blue', 'violet', 'cyan')),
  focus_areas text[] not null default '{}',
  stack text[] not null default '{}',
  deliverables text not null,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.impact_metrics (
  id text primary key check (id ~ '^[a-z0-9-]+$'),
  label text not null,
  value integer check (value is null or value >= 0),
  suffix text not null default '',
  placeholder_label text not null default 'TBA',
  caption text not null default '',
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.timeline_milestones (
  id text primary key check (id ~ '^[a-z0-9-]+$'),
  cycle text not null,
  title text not null,
  summary text not null,
  tag text not null,
  is_placeholder boolean not null default false,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger site_copy_set_updated_at
  before update on public.site_copy
  for each row execute function public.set_updated_at();
create trigger domains_set_updated_at
  before update on public.domains
  for each row execute function public.set_updated_at();
create trigger impact_metrics_set_updated_at
  before update on public.impact_metrics
  for each row execute function public.set_updated_at();
create trigger timeline_milestones_set_updated_at
  before update on public.timeline_milestones
  for each row execute function public.set_updated_at();

alter table public.site_copy enable row level security;
alter table public.domains enable row level security;
alter table public.impact_metrics enable row level security;
alter table public.timeline_milestones enable row level security;

create policy "Published site copy is public"
  on public.site_copy for select to anon, authenticated
  using (is_published or public.is_admin());
create policy "Admins can manage site copy"
  on public.site_copy for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Published domains are public"
  on public.domains for select to anon, authenticated
  using (is_published or public.is_admin());
create policy "Admins can manage domains"
  on public.domains for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Published impact metrics are public"
  on public.impact_metrics for select to anon, authenticated
  using (is_published or public.is_admin());
create policy "Admins can manage impact metrics"
  on public.impact_metrics for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Published milestones are public"
  on public.timeline_milestones for select to anon, authenticated
  using (is_published or public.is_admin());
create policy "Admins can manage milestones"
  on public.timeline_milestones for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

grant select on public.site_copy, public.domains, public.impact_metrics, public.timeline_milestones to anon, authenticated;
grant insert, update, delete on public.site_copy, public.domains, public.impact_metrics, public.timeline_milestones to authenticated;

insert into public.site_copy (key, section, label, value, value_type, sort_order) values
  ('global.name', 'Global', 'Club name', 'TECHFORGE', 'text', 10),
  ('global.institution', 'Global', 'Institution name', 'Madhav Institute of Technology & Science (MITS), Gwalior', 'text', 20),
  ('global.institution_short', 'Global', 'Short institution name', 'MITS Gwalior', 'text', 30),
  ('global.eyebrow', 'Global', 'Footer eyebrow', 'MITS GWALIOR • STUDENT TECH CLUB', 'text', 40),
  ('global.tagline', 'Global', 'Footer tagline', 'LEARN TOGETHER. BUILD SOMETHING REAL.', 'text', 50),
  ('global.email', 'Global', 'Contact email', '', 'email', 60),
  ('global.location', 'Global', 'Campus address', 'MITS Campus, Gola Ka Mandir, Gwalior, MP', 'text', 70),
  ('global.copyright_year', 'Global', 'Copyright year', '2026', 'number', 80),
  ('home.hero.eyebrow', 'Home / Hero', 'Eyebrow', 'MITS GWALIOR • STUDENT TECH CLUB', 'text', 10),
  ('home.hero.line_1', 'Home / Hero', 'Headline line 1', 'Build ideas into', 'text', 20),
  ('home.hero.line_2', 'Home / Hero', 'Headline line 2', 'working software.', 'text', 30),
  ('home.hero.highlight', 'Home / Hero', 'Highlighted word', 'software.', 'text', 40),
  ('home.hero.description', 'Home / Hero', 'Description', 'Learn web development, AI, mobile apps, security, and cloud tools by building projects with students at MITS Gwalior.', 'textarea', 50),
  ('home.hero.primary_label', 'Home / Hero', 'Primary button label', 'Join TechForge', 'text', 60),
  ('home.hero.primary_href', 'Home / Hero', 'Primary button link', '/join', 'url', 70),
  ('home.hero.secondary_label', 'Home / Hero', 'Secondary button label', 'Explore domains', 'text', 80),
  ('home.hero.secondary_href', 'Home / Hero', 'Secondary button link', '/domains', 'url', 90),
  ('home.features.heading', 'Home / Learning areas', 'Heading', 'Seven ways to start building', 'text', 10),
  ('home.features.description', 'Home / Learning areas', 'Description', 'Choose a subject, work through practical exercises, and ask other students for help.', 'textarea', 20),
  ('home.tools.description', 'Home / Tools', 'Description', 'The languages and tools change with each project.', 'text', 10),
  ('home.tools.stack', 'Home / Tools', 'Marquee items (comma separated)', 'TypeScript, React, Python, Node.js, Git, Linux, Figma, PostgreSQL', 'textarea', 20),
  ('home.about.heading', 'Home / About', 'Heading', 'Learn with people who build', 'text', 10),
  ('home.about.description', 'Home / About', 'Description', 'Join a project team, practise a skill, and review each other’s work. No prior experience is required.', 'textarea', 20),
  ('home.code.heading', 'Home / First project', 'Heading', 'Start with a small build', 'text', 10),
  ('home.code.description', 'Home / First project', 'Description', 'Clone a repository, make one change, and ask a teammate to review it.', 'textarea', 20),
  ('home.cta.heading', 'Home / Final call to action', 'Heading', 'Build your first project with us', 'text', 10),
  ('home.cta.description', 'Home / Final call to action', 'Description', 'Join a student team and learn by shipping small projects.', 'textarea', 20),
  ('about.eyebrow', 'About page', 'Eyebrow', 'ABOUT TECHFORGE', 'text', 10),
  ('about.heading', 'About page', 'Heading', 'A place to learn by building.', 'text', 20),
  ('about.story_lead', 'About page', 'Lead paragraph', 'TechForge is a student-led technology club at Madhav Institute of Technology & Science in Gwalior.', 'textarea', 30),
  ('about.story_body', 'About page', 'Description', 'You do not need to be an expert to join. Pick an area that interests you, learn alongside other students, and take part in building projects together.', 'textarea', 40),
  ('about.mission.title', 'About page', 'Mission title', 'What we do', 'text', 50),
  ('about.mission.description', 'About page', 'Mission description', 'Help students learn technology by sharing what they know and working together on practical projects.', 'textarea', 60),
  ('about.vision.title', 'About page', 'Who can join title', 'Who can join', 'text', 70),
  ('about.vision.description', 'About page', 'Who can join description', 'Anyone at MITS who is curious about technology and willing to learn with others.', 'textarea', 80),
  ('about.pillar.1.title', 'About page / Principles', 'Principle 1 title', 'Learn by doing', 'text', 90),
  ('about.pillar.1.detail', 'About page / Principles', 'Principle 1 description', 'Try new tools, make small things, and learn from the process as you go.', 'textarea', 100),
  ('about.pillar.2.title', 'About page / Principles', 'Principle 2 title', 'Work together', 'text', 110),
  ('about.pillar.2.detail', 'About page / Principles', 'Principle 2 description', 'Bring different interests and skills to the same project, and help each other make progress.', 'textarea', 120),
  ('about.pillar.3.title', 'About page / Principles', 'Principle 3 title', 'Share what you learn', 'text', 130),
  ('about.pillar.3.detail', 'About page / Principles', 'Principle 3 description', 'Ask questions, give feedback, and make it easier for the next student to get started.', 'textarea', 140),
  ('events.heading', 'Events page', 'Heading', 'Meet, learn and build together.', 'text', 10),
  ('events.description', 'Events page', 'Description', 'Workshops, meetups and other club events will be listed here once dates are confirmed.', 'textarea', 20),
  ('projects.heading', 'Projects page', 'Heading', 'Projects made by students.', 'text', 10),
  ('projects.description', 'Projects page', 'Description', 'Explore projects built by TechForge for students and the MITS community.', 'textarea', 20),
  ('impact.heading', 'Impact page', 'Heading', 'One step at a time.', 'text', 10),
  ('impact.description', 'Impact page', 'Description', 'We’ll share club stats and milestones here as they are confirmed.', 'textarea', 20),
  ('join.heading', 'Join page', 'Heading', 'Build with TechForge.', 'text', 10),
  ('join.description', 'Join page', 'Description', 'Join a student team and learn by shipping small projects.', 'textarea', 20),
  ('social.whatsapp.url', 'Social links', 'WhatsApp URL', '', 'url', 10),
  ('social.instagram.url', 'Social links', 'Instagram URL', '', 'url', 20),
  ('social.linkedin.url', 'Social links', 'LinkedIn URL', '', 'url', 30),
  ('social.github.url', 'Social links', 'GitHub URL', 'https://github.com/adityaahamana18/TechForge', 'url', 40)
on conflict (key) do nothing;

insert into public.domains
  (id, code, name, short_desc, overview, accent, focus_areas, stack, deliverables, sort_order)
values
  ('web', 'DOM-01', 'Web Development', 'Build websites and web apps, from the first screen to the database.', 'Learn how the interface, server, and database fit together. Make sites and apps that are useful and work well on different devices.', 'blue', array['Building pages and reusable components', 'Connecting an app to an API', 'Working with databases and sign-in', 'Making sites fast and accessible'], array['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS'], 'Websites, small apps, and tools for the campus community.', 10),
  ('aiml', 'DOM-02', 'Artificial Intelligence & Machine Learning', 'Explore machine learning and try practical AI projects.', 'Start with Python and the basics of machine learning, then explore areas like data analysis, computer vision, or language models.', 'violet', array['Python and machine learning basics', 'Working with data', 'Computer vision and language tools', 'Testing how well a model works'], array['Python', 'PyTorch', 'Transformers', 'Scikit-Learn', 'FastAPI', 'Vector DBs'], 'Small experiments and projects that explore AI and machine learning.', 20),
  ('app', 'DOM-03', 'App Development', 'Create mobile apps for Android and iOS, from sketch to prototype.', 'Learn how mobile apps are designed and built, and try tools for making apps that work across different devices.', 'cyan', array['Planning screens and navigation', 'Saving data on a device', 'Working with notifications and APIs', 'Testing on different screen sizes'], array['React Native', 'Flutter', 'Kotlin', 'Swift', 'Firebase', 'Expo'], 'Mobile app prototypes and tools for students.', 30),
  ('cp', 'DOM-04', 'Competitive Programming & DSA', 'Practice algorithms and solve coding problems together.', 'Work through programming problems, learn common data structures, and get ready for coding contests at your own pace.', 'blue', array['Data structures and algorithms', 'Breaking a problem into steps', 'Practising timed challenges', 'Reviewing different solutions'], array['C++', 'Python', 'Java', 'STL', 'Algorithms', 'Mathematics'], 'Practice sessions and friendly programming challenges.', 40),
  ('security', 'DOM-05', 'Cybersecurity', 'Learn the basics of keeping websites and apps secure.', 'Explore common security issues and practice responsible testing in safe, controlled environments.', 'cyan', array['Common website security issues', 'Understanding network traffic', 'Safer sign-in and data handling', 'Beginner-friendly security challenges'], array['Linux', 'Burp Suite', 'Wireshark', 'Python', 'OWASP', 'Docker'], 'Learning exercises and security checklists for student projects.', 50),
  ('cloud', 'DOM-06', 'Cloud & DevOps', 'Learn how apps are hosted, updated, and kept running.', 'Try the tools used to run apps online, automate updates, and understand what happens when something goes wrong.', 'violet', array['Running apps with containers', 'Automating tests and updates', 'Basic hosting and networking', 'Reading logs and fixing issues'], array['Docker', 'Kubernetes', 'GitHub Actions', 'Linux', 'Nginx', 'Terraform'], 'Simple deployment setups for student projects.', 60),
  ('design', 'DOM-07', 'UI/UX Design', 'Design clear, easy-to-use experiences for web and mobile.', 'Learn how to plan a user experience, sketch ideas, make prototypes, and improve a design with feedback.', 'blue', array['Sketching and prototyping ideas', 'Planning clear user journeys', 'Choosing type and colour', 'Making designs easier to use'], array['Figma', 'Design Tokens', 'Prototyping', 'Motion Systems', 'CSS Architecture'], 'Wireframes, prototypes, and visual design for projects.', 70)
on conflict (id) do nothing;

insert into public.site_copy (key, section, label, value, value_type, sort_order) values
  ('domains.heading', 'Domains page', 'Heading', 'Find your area.', 'text', 10),
  ('domains.description', 'Domains page', 'Description', 'Pick an area that interests you to see what you can learn and which tools you might use.', 'textarea', 20),
  ('team.eyebrow', 'Team page', 'Eyebrow', 'The team', 'text', 10),
  ('team.heading', 'Team page', 'Heading', 'Meet the people behind TechForge.', 'text', 20),
  ('team.description', 'Team page', 'Description', 'We’ll introduce our coordinators and team members here when their profiles are ready.', 'textarea', 30),
  ('join.eyebrow', 'Join page', 'Eyebrow', 'JOIN TECHFORGE', 'text', 5),
  ('social.whatsapp.label', 'Social links', 'WhatsApp label', 'WhatsApp Community', 'text', 50),
  ('social.whatsapp.handle', 'Social links', 'WhatsApp handle', 'Invite Link Pending', 'text', 60),
  ('social.whatsapp.description', 'Social links', 'WhatsApp description', 'Community announcement group for MITS Gwalior students.', 'textarea', 70),
  ('social.instagram.label', 'Social links', 'Instagram label', 'Instagram', 'text', 80),
  ('social.instagram.handle', 'Social links', 'Instagram handle', 'Official Handle Pending', 'text', 90),
  ('social.instagram.description', 'Social links', 'Instagram description', 'Event highlights, build recaps, and club announcements.', 'textarea', 100),
  ('social.linkedin.label', 'Social links', 'LinkedIn label', 'LinkedIn', 'text', 110),
  ('social.linkedin.handle', 'Social links', 'LinkedIn handle', 'Official Page Pending', 'text', 120),
  ('social.linkedin.description', 'Social links', 'LinkedIn description', 'Community milestones, collaborations, and member spotlights.', 'textarea', 130),
  ('social.github.label', 'Social links', 'GitHub label', 'GitHub', 'text', 140),
  ('social.github.handle', 'Social links', 'GitHub handle', 'Organization Pending', 'text', 150),
  ('social.github.description', 'Social links', 'GitHub description', 'Open-source repositories, starter kits, and club builds.', 'textarea', 160)
on conflict (key) do nothing;

insert into public.impact_metrics
  (id, label, value, suffix, placeholder_label, caption, sort_order)
values
  ('metric-members', 'Active Members', null, '+', 'TBA', 'Cross-disciplinary student builders', 10),
  ('metric-projects', 'Shipped Projects', null, '+', 'TBA', 'Open-source & campus builds', 20),
  ('metric-events', 'Technical Events', null, '+', 'TBA', 'Flagship sprints & tech showcases', 30),
  ('metric-workshops', 'Hands-On Workshops', null, '+', 'TBA', 'Peer-led engineering cohorts', 40),
  ('metric-hackathons', 'Hackathon Teams', null, '+', 'TBA', 'Campus & national participation', 50)
on conflict (id) do nothing;

insert into public.timeline_milestones
  (id, cycle, title, summary, tag, is_placeholder, sort_order)
values
  ('ms-01', 'FOUNDATION', 'Founding Charter & Domain Setup', 'Establishing TechForge’s core engineering tracks, leadership structure, and peer mentorship model at MITS Gwalior.', 'Charter', true, 10),
  ('ms-02', 'COHORTS', 'Technical Cohorts & Onboarding', 'Inaugural cycle of hands-on Git workflows, foundational stack labs, and cross-domain squad formation.', 'Workshops', true, 20),
  ('ms-03', 'PROJECTS', 'Production Builds & Open Source', 'Transitioning student pods into shipping public repositories, campus utilities, and documented architecture.', 'Releases', true, 30),
  ('ms-04', 'EVENTS', 'Flagship Sprints & Campus Impact', 'Hosting collaborative build sprints and representing MITS Gwalior across inter-collegiate hackathons.', 'Impact', true, 40)
on conflict (id) do nothing;
