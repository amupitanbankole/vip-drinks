-- VIP Drinks CMS: run this in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  carton_quantity text not null default '6',
  carton_price numeric(14,2) not null default 0,
  description text not null default '',
  image_url text,
  source_note text,
  verify_price boolean not null default false,
  seo_title text,
  seo_description text,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.products enable row level security;

-- Product names are used as the safe one-time import upsert key.
create unique index if not exists products_name_unique on public.products (name);

create or replace function public.is_vip_admin()
returns boolean language sql stable security definer
set search_path = public
as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid());
$$;

drop policy if exists "Published products are public" on public.products;
create policy "Published products are public" on public.products
for select using (is_published = true or public.is_vip_admin());

drop policy if exists "Only VIP admin can insert products" on public.products;
create policy "Only VIP admin can insert products" on public.products
for insert with check (public.is_vip_admin());

drop policy if exists "Only VIP admin can update products" on public.products;
create policy "Only VIP admin can update products" on public.products
for update using (public.is_vip_admin()) with check (public.is_vip_admin());

drop policy if exists "Only VIP admin can delete products" on public.products;
create policy "Only VIP admin can delete products" on public.products
for delete using (public.is_vip_admin());

drop policy if exists "Only VIP admin can read admin list" on public.admin_users;
create policy "Only VIP admin can read admin list" on public.admin_users
for select using (public.is_vip_admin());

-- Create a private admin account in Supabase Auth first, then add its UUID:
-- insert into public.admin_users (user_id) values ('YOUR_AUTH_USER_UUID');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('vip-product-images', 'vip-product-images', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

drop policy if exists "Product images are publicly readable" on storage.objects;
create policy "Product images are publicly readable" on storage.objects
for select using (bucket_id = 'vip-product-images');

drop policy if exists "VIP admin can upload product images" on storage.objects;
create policy "VIP admin can upload product images" on storage.objects
for insert with check (bucket_id = 'vip-product-images' and public.is_vip_admin());

drop policy if exists "VIP admin can update product images" on storage.objects;
create policy "VIP admin can update product images" on storage.objects
for update using (bucket_id = 'vip-product-images' and public.is_vip_admin())
with check (bucket_id = 'vip-product-images' and public.is_vip_admin());

drop policy if exists "VIP admin can delete product images" on storage.objects;
create policy "VIP admin can delete product images" on storage.objects
for delete using (bucket_id = 'vip-product-images' and public.is_vip_admin());
