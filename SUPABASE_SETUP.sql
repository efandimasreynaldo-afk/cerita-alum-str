-- CERITA ALUM STR V2 — jalankan sekali di Supabase SQL Editor
create extension if not exists pgcrypto;
create table if not exists public.admin_users(user_id uuid primary key references auth.users(id) on delete cascade);
create table if not exists public.orders(
 id uuid primary key default gen_random_uuid(), product_id text not null check(product_id in ('member-ai','skill-10')),
 buyer_name text not null check(length(buyer_name) between 1 and 80), buyer_email text not null,
 buyer_phone text not null, amount integer not null default 0,
 payment_method text not null default 'unselected' check(payment_method in ('unselected','sociabuzz','dana')),
 status text not null default 'pending' check(status in ('pending','paid','needs_review','rejected','delivered')),
 delivery_url text, created_at timestamptz not null default now()
);
create or replace function public.set_order_amount() returns trigger language plpgsql as $$
begin new.amount := case new.product_id when 'member-ai' then 15000 when 'skill-10' then 9000 end; new.status := 'pending'; new.delivery_url := null; return new; end; $$;
drop trigger if exists order_amount_before_insert on public.orders;
create trigger order_amount_before_insert before insert on public.orders for each row execute function public.set_order_amount();
alter table public.admin_users enable row level security; alter table public.orders enable row level security;
drop policy if exists "admins read own membership" on public.admin_users;
create policy "admins read own membership" on public.admin_users for select to authenticated using (user_id = auth.uid());
drop policy if exists "public create pending orders" on public.orders;
create policy "public create pending orders" on public.orders for insert to anon,authenticated with check(status='pending' and delivery_url is null);
drop policy if exists "admins read orders" on public.orders;
create policy "admins read orders" on public.orders for select to authenticated using (exists(select 1 from public.admin_users a where a.user_id=auth.uid()));
drop policy if exists "admins update orders" on public.orders;
create policy "admins update orders" on public.orders for update to authenticated using (exists(select 1 from public.admin_users a where a.user_id=auth.uid())) with check (exists(select 1 from public.admin_users a where a.user_id=auth.uid()));
-- Setelah membuat user admin di Authentication > Users, ambil UUID user itu lalu jalankan:
-- insert into public.admin_users(user_id) values ('UUID_USER_ADMIN');
