-- ============================================================
-- MediTrack – Supabase PostgreSQL Schema & Row Level Security
-- Run this entire script ONCE inside:
--   Supabase Dashboard → SQL Editor → New query → Run
-- ============================================================

-- 1. PROFILES (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  first_name text not null default '',
  email text not null default '',
  phone text not null default '',
  date_of_birth text not null default '',
  blood_group text not null default 'O+',
  allergies text[] not null default '{}',
  primary_physician text not null default 'Dr. Kavita Rao',
  emergency_contact_name text not null default '',
  emergency_contact_relation text not null default '',
  emergency_contact_phone text not null default '',
  preferences jsonb not null default '{
    "doseReminders": true,
    "refillAlerts": true,
    "appointmentAlerts": true,
    "quietHoursEnabled": false,
    "soundEnabled": true,
    "unitSystem": "metric"
  }'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. MEDICINES
create table if not exists public.medicines (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  generic_name text,
  dosage text not null,
  form text not null default 'tablet' check (form in ('tablet', 'capsule', 'syrup', 'injection', 'drops')),
  category text not null default 'prescription' check (category in ('prescription', 'supplement', 'vitamin', 'pain_relief')),
  frequency_label text not null default 'Once daily',
  times text[] not null default '{}',
  time_slot text not null default 'morning' check (time_slot in ('morning', 'afternoon', 'evening', 'night')),
  meal_instruction text not null default 'after_meal' check (meal_instruction in ('before_meal', 'with_meal', 'after_meal', 'anytime')),
  stock_remaining integer not null default 30,
  refill_threshold integer not null default 7,
  prescribed_by text not null default 'Added manually',
  instructions text not null default '',
  start_date text not null default 'Today',
  status text not null default 'active' check (status in ('active', 'paused', 'completed')),
  today_dose_status text not null default 'upcoming' check (today_dose_status in ('taken', 'upcoming', 'missed', 'skipped')),
  accent_color text not null default '#1A2266',
  created_at timestamptz not null default now()
);

-- 3. DAILY DOSES
create table if not exists public.daily_doses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  medicine_id uuid references public.medicines (id) on delete cascade,
  medicine_name text not null,
  dosage text not null,
  scheduled_time text not null,
  time_slot text not null default 'morning' check (time_slot in ('morning', 'afternoon', 'evening', 'night')),
  meal_instruction text not null default 'after_meal' check (meal_instruction in ('before_meal', 'with_meal', 'after_meal', 'anytime')),
  dose_date date not null default current_date,
  status text not null default 'upcoming' check (status in ('taken', 'upcoming', 'missed', 'skipped')),
  taken_at text,
  notes text,
  created_at timestamptz not null default now()
);

-- 4. REMINDERS
create table if not exists public.reminders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  medicine_id uuid references public.medicines (id) on delete cascade,
  medicine_name text not null,
  dosage text not null,
  time text not null,
  time_slot text not null default 'morning' check (time_slot in ('morning', 'afternoon', 'evening', 'night')),
  repeat text not null default 'Daily' check (repeat in ('Daily', 'Weekdays', 'Mon, Wed, Fri', 'Weekly')),
  meal_instruction text not null default 'after_meal' check (meal_instruction in ('before_meal', 'with_meal', 'after_meal', 'anytime')),
  enabled boolean not null default true,
  sound_label text not null default 'Calm Chime',
  snooze_minutes integer not null default 10,
  next_trigger_label text not null default 'Today',
  created_at timestamptz not null default now()
);

-- 5. VITALS
create table if not exists public.vitals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  type text not null check (type in ('blood_pressure', 'heart_rate', 'blood_glucose', 'weight')),
  label text not null,
  value text not null,
  unit text not null,
  numeric_value numeric not null default 0,
  status text not null default 'normal' check (status in ('normal', 'elevated', 'low')),
  measured_at text not null default 'Just now',
  trend text not null default 'stable' check (trend in ('up', 'down', 'stable')),
  trend_label text not null default 'Steady',
  normal_range text not null default '',
  history numeric[] not null default '{}',
  updated_at timestamptz not null default now(),
  unique (user_id, type)
);

-- 6. DOCTOR APPOINTMENTS
create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  doctor_name text not null,
  specialty text not null,
  clinic text not null,
  date_label text not null,
  time_label text not null,
  type text not null default 'in_person' check (type in ('in_person', 'video')),
  status text not null default 'confirmed' check (status in ('confirmed', 'pending', 'completed')),
  notes text,
  created_at timestamptz not null default now()
);

-- ============================================================
-- ROW LEVEL SECURITY (every user sees ONLY their own data)
-- ============================================================
alter table public.profiles enable row level security;
alter table public.medicines enable row level security;
alter table public.daily_doses enable row level security;
alter table public.reminders enable row level security;
alter table public.vitals enable row level security;
alter table public.appointments enable row level security;

-- Profiles policies
drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile" on public.profiles
  for select using (auth.uid() = id);
drop policy if exists "Users insert own profile" on public.profiles;
create policy "Users insert own profile" on public.profiles
  for insert with check (auth.uid() = id);
drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile" on public.profiles
  for update using (auth.uid() = id);

-- Generic user_id ownership policies
do $$
declare
  tbl text;
begin
  foreach tbl in array array['medicines', 'daily_doses', 'reminders', 'vitals', 'appointments']
  loop
    execute format('drop policy if exists "Users select own %I" on public.%I', tbl, tbl);
    execute format('create policy "Users select own %I" on public.%I for select using (auth.uid() = user_id)', tbl, tbl);

    execute format('drop policy if exists "Users insert own %I" on public.%I', tbl, tbl);
    execute format('create policy "Users insert own %I" on public.%I for insert with check (auth.uid() = user_id)', tbl, tbl);

    execute format('drop policy if exists "Users update own %I" on public.%I', tbl, tbl);
    execute format('create policy "Users update own %I" on public.%I for update using (auth.uid() = user_id)', tbl, tbl);

    execute format('drop policy if exists "Users delete own %I" on public.%I', tbl, tbl);
    execute format('create policy "Users delete own %I" on public.%I for delete using (auth.uid() = user_id)', tbl, tbl);
  end loop;
end $$;

-- ============================================================
-- AUTO-CREATE PROFILE ON SIGNUP
-- ============================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  raw_name text;
  clean_first text;
begin
  raw_name := coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(new.email, '@', 1));
  clean_first := coalesce(nullif(split_part(raw_name, ' ', 1), ''), 'User');

  insert into public.profiles (id, full_name, first_name, email)
  values (new.id, raw_name, clean_first, coalesce(new.email, ''))
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
