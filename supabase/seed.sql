insert into public.events
  (title, event_date, status, category, description, venue, registration_url, is_placeholder, banner_tone, is_published, sort_order)
values
  ('Git & GitHub Workshop', 'Date not specified', 'past', 'Workshop',
   'A workshop on Git and GitHub.',
   'MITS Gwalior', null, false, 'cyan', true, 10);

insert into public.projects
  (code, title, subtitle, description, domain, cover_image, stack, github_url, live_url, architecture_note, is_template, is_published, sort_order)
select
  'PROJECT 01', 'MITS Examination Seat Finder', 'E-Sitting Management System',
  'Developed solely by TechForge, Centre for CST, for MITS Gwalior. Students can enter their enrollment number, exam date, and time slot to find their examination seat.',
  'Campus Utility', '/images/project-esitting.svg', array['Student Portal', 'Seat Finder', 'MITS Gwalior'], null,
  'https://mcq.esitting.mitsgwalior.in/',
  'Built solely by TechForge, Centre for CST, for Madhav Institute of Technology & Science, Gwalior.',
  false, true, 0
where not exists (
  select 1
  from public.projects
  where live_url = 'https://mcq.esitting.mitsgwalior.in/'
     or title = 'MITS Examination Seat Finder'
);

insert into public.projects
  (code, title, subtitle, description, domain, cover_image, stack, github_url, live_url, architecture_note, is_template, is_published, sort_order)
values
  ('PROJECT 02', 'ForgeCloud Telemetry Console', 'Cloud & Infrastructure Blueprint',
   'Reference showcase architecture for a unified student-project deployment dashboard tracking container health, build pipelines, and service latency in real time.',
   'Cloud & DevOps', '/images/project-cloud.jpg', array['TypeScript', 'React', 'Docker', 'Go', 'Prometheus'], null, null,
   'Reference showcase template — official MITS Gwalior student repository and live deployment URL will be linked upon publication.', true, true, 10),
  ('PROJECT 03', 'NeuralGraph Knowledge Engine', 'Applied AI & Retrieval Blueprint',
   'Reference AI architecture exploring semantic indexing, citation-grounded Q&A, and interactive concept graphs for engineering coursework and labs.',
   'AI & Machine Learning', '/images/project-ai.jpg', array['Python', 'PyTorch', 'FastAPI', 'pgvector', 'Next.js'], null, null,
   'Reference showcase template — link your student AI team repository and hosted endpoint once released.', true, true, 20),
  ('PROJECT 04', 'AegisSec Audit Mesh', 'Application Security Blueprint',
   'Reference cybersecurity toolkit designed to inspect student web deployments for misconfigurations, exposed secrets, and TLS hygiene.',
   'Cybersecurity', '/images/project-security.jpg', array['Rust', 'Node.js', 'OWASP', 'Docker', 'Tailwind CSS'], null, null,
   'Reference showcase template — connect club security audit tooling and documentation when published.', true, true, 30),
  ('PROJECT 05', 'CampusPulse Companion', 'Cross-Platform Mobile Blueprint',
   'Reference mobile-first application concept connecting club members with workshop schedules, project teams, and real-time campus notices.',
   'App Development', '/images/project-mobile.jpg', array['React Native', 'TypeScript', 'Expo', 'PostgreSQL', 'Motion'], null, null,
   'Reference showcase template — attach official student mobile builds and release artifacts when ready.', true, true, 40);

insert into public.team_members
  (name, initials, role, domain, category, image_url, linkedin_url, github_url, is_placeholder, is_published, sort_order)
values
  ('Faculty Coordinator — TBA', 'FC', 'Faculty Coordinator', 'Institutional Guidance • MITS Gwalior', 'Faculty Coordinator', null, null, null, true, true, 10),
  ('Club Lead — TBA', 'CL', 'Club Lead', 'Strategy & Community Operations', 'Club Leadership', null, null, null, true, true, 20),
  ('Co-Lead — TBA', 'VL', 'Co-Lead', 'Programs & Cross-Domain Execution', 'Club Leadership', null, null, null, true, true, 30),
  ('Technical Lead — TBA', 'TL', 'Technical Lead', 'Systems Architecture & Engineering', 'Technical Leads', null, null, null, true, true, 40),
  ('Infrastructure Lead — TBA', 'IL', 'Open Source & Infra Lead', 'Cloud, CI/CD & Code Standards', 'Technical Leads', null, null, null, true, true, 50),
  ('Web Domain Lead — TBA', 'WD', 'Domain Lead', 'Web Development', 'Domain Leads', null, null, null, true, true, 60),
  ('AI/ML Domain Lead — TBA', 'AI', 'Domain Lead', 'AI & Machine Learning', 'Domain Leads', null, null, null, true, true, 70),
  ('Design & UX Lead — TBA', 'UX', 'Domain Lead', 'UI/UX & Product Systems', 'Domain Leads', null, null, null, true, true, 80),
  ('Core Member 01 — TBA', '01', 'Core Team Member', 'App Development & Integrations', 'Core Team', null, null, null, true, true, 90),
  ('Core Member 02 — TBA', '02', 'Core Team Member', 'Competitive Programming & DSA', 'Core Team', null, null, null, true, true, 100);
