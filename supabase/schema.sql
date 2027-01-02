-- Jalankan di Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.spin_entries (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 spin_date date not null default (now() at time zone 'Asia/Jakarta')::date,
 full_name text not null check (char_length(full_name) between 2 and 60),
 phone text not null,
 amount integer not null check (amount in (500,1000,2000,3000,4000,5000)),
 code text not null unique,
 status text not null default 'pending' check (status in ('pending','approved','rejected')),
 approved_at timestamptz
);
create index if not exists spin_entries_phone_date_idx on public.spin_entries(phone,spin_date);

alter table public.spin_entries enable row level security;
-- Tidak ada akses langsung anon/authenticated ke tabel. Semua spin lewat fungsi SECURITY DEFINER.
revoke all on public.spin_entries from anon, authenticated;

create or replace function public.spin_discount(p_name text,p_phone text)
returns table(amount integer,code text)
language plpgsql security definer
set search_path=public,pg_temp
as $$
declare v_amount integer; v_code text; v_phone text;
begin
 if length(trim(p_name))<2 or length(trim(p_name))>60 then raise exception 'invalid_name'; end if;
 v_phone := regexp_replace(coalesce(p_phone,''),'[^0-9+]','','g');
 if length(regexp_replace(v_phone,'[^0-9]','','g'))<9 or length(v_phone)>18 then raise exception 'invalid_phone'; end if;
 -- Lock advisory mencegah dua request bersamaan dari nomor yang sama.
 perform pg_advisory_xact_lock(hashtext(v_phone));
 if exists(select 1 from public.spin_entries s where s.phone=v_phone and s.spin_date=(now() at time zone 'Asia/Jakarta')::date) then
   raise exception 'already_spun';
 end if;
 v_amount := (array[500,1000,2000,3000,4000,5000])[floor(random()*6)::int+1];
 v_code := 'CA-'||upper(substr(replace(gen_random_uuid()::text,'-',''),1,8));
 insert into public.spin_entries(full_name,phone,amount,code)
 values(trim(p_name),v_phone,v_amount,v_code);
 return query select v_amount,v_code;
end $$;
revoke all on function public.spin_discount(text,text) from public;
grant execute on function public.spin_discount(text,text) to anon,authenticated;

-- Admin sebaiknya melihat dan mengonfirmasi data lewat Supabase Dashboard (Table Editor).
-- Jangan membuat policy SELECT publik untuk data nama/nomor WhatsApp.
