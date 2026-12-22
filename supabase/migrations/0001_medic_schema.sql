-- Medic schema + RLS. Apply to a NEW Supabase project (never Mirsad's).
create type user_role as enum ('patient','doctor','admin');
create table profiles(id uuid primary key references auth.users, role user_role not null, full_name text, area text, created_at timestamptz default now());
create table areas(id serial primary key, governorate text, city text, district text, unique(city,district));
create table doctors(id uuid primary key references profiles, specialty text not null, city text not null, district text, fee int not null, bio text, phone text, verified boolean default false, rating numeric default 0, reviews_count int default 0);
create table doctor_schedules(id uuid primary key default gen_random_uuid(), doctor_id uuid references doctors, weekday int, start_time time, end_time time);
create table appointments(id uuid primary key default gen_random_uuid(), patient_id uuid references profiles, doctor_id uuid references doctors, appt_date date not null, appt_time time not null, status text default 'pending', created_at timestamptz default now(), unique(doctor_id, appt_date, appt_time));
create table reports(id uuid primary key default gen_random_uuid(), appointment_id uuid references appointments, patient_id uuid, doctor_id uuid, body text, prescription text, follow_up date, created_at timestamptz default now());
create table reviews(id uuid primary key default gen_random_uuid(), appointment_id uuid unique references appointments, patient_id uuid, doctor_id uuid, stars int check(stars between 1 and 5), body text);
alter table profiles enable row level security; alter table doctors enable row level security;
alter table appointments enable row level security; alter table reports enable row level security; alter table reviews enable row level security;
create policy "public reads verified doctors" on doctors for select using (verified);
create policy "patient own appointments" on appointments for all using (patient_id=auth.uid()) with check (patient_id=auth.uid());
create policy "doctor own appointments" on appointments for select using (doctor_id=auth.uid());
create policy "patient reads own reports" on reports for select using (patient_id=auth.uid());
create policy "doctor writes own reports" on reports for insert with check (doctor_id=auth.uid());
create policy "own profile" on profiles for all using (id=auth.uid()) with check (id=auth.uid());
