-- Planned Lovable Cloud schema mirroring src/lib/store.ts repos.
create type product_category as enum ('women','men','unisex');
create type product_status as enum ('in_stock','out_of_stock','new');
create type order_status as enum ('new','confirmed','shipped','done','cancelled');

create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null, brand_ref text not null, category product_category not null,
  family text not null, volumes jsonb not null default '[]', -- [{ml, price}]
  short text, description text, notes jsonb, -- {top, heart, base}
  image_url text, status product_status not null default 'in_stock',
  created_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  number text unique not null, type text not null check (type in ('cart','callback')),
  name text not null, phone text not null, city text, branch text, payment text,
  comment text, wish text, items jsonb, total integer,
  status order_status not null default 'new', created_at timestamptz not null default now()
);

create table public.store_settings (
  id int primary key default 1 check (id = 1),
  phone text, city text, address text, hours text, delivery text, payment text, requisites text
);
-- Storage: public bucket "product-images". Admin access via auth + user_roles table.
-- RLS: products/settings readable by anon; orders insert-only for anon; full access for admins.
