alter table public.membership_applications
  add column if not exists roll_number text check (roll_number is null or char_length(roll_number) <= 40);
