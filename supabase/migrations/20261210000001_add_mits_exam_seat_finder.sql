insert into public.projects
  (code, title, subtitle, description, domain, cover_image, stack, github_url, live_url, architecture_note, is_template, is_published, sort_order)
select
  'PROJECT 01',
  'MITS Examination Seat Finder',
  'E-Sitting Management System',
  'Developed solely by TechForge, Centre for CST, for MITS Gwalior. Students can enter their enrollment number, exam date, and time slot to find their examination seat.',
  'Campus Utility',
  '/images/project-esitting.svg',
  array['Student Portal', 'Seat Finder', 'MITS Gwalior'],
  null,
  'https://mcq.esitting.mitsgwalior.in/',
  'Built solely by TechForge, Centre for CST, for Madhav Institute of Technology & Science, Gwalior.',
  false,
  true,
  0
where not exists (
  select 1
  from public.projects
  where live_url = 'https://mcq.esitting.mitsgwalior.in/'
     or title = 'MITS Examination Seat Finder'
);
