create extension if not exists pgcrypto;

create table if not exists public.user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('admin')),
  created_at timestamptz not null default now()
);
alter table public.user_roles enable row level security;
revoke all on public.user_roles from anon, authenticated;

insert into public.user_roles (user_id, role)
select u.id, 'admin'
from auth.users as u
where lower(u.email) = 'zaheerrachakula@gmail.com'
  and u.email_confirmed_at is not null
on conflict (user_id) do nothing;

delete from public.user_roles as role_assignment
using auth.users as u
where role_assignment.user_id = u.id
  and lower(u.email) = 'zaheerachakula@gmail.com';

create or replace function public.is_sova_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.user_roles as role_assignment
    where role_assignment.user_id = auth.uid()
      and role_assignment.role = 'admin'
  )
$$;

create table if not exists public.team_staff (
  email text primary key,
  department text not null unique check (department in ('technical', 'finance', 'management', 'outreach')),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

insert into public.team_staff (email, department) values
  ('technicalheadsova@gmail.com', 'technical'),
  ('financeheadsova@gmail.com', 'finance'),
  ('managementheadsova@gmail.com', 'management'),
  ('outreachheadsova@gmail.com', 'outreach')
on conflict (email) do update set department = excluded.department;

create or replace function public.is_sova_team_role(p_department text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from auth.users as auth_user
    join public.team_staff as staff
      on lower(staff.email) = lower(auth_user.email)
    where auth_user.id = auth.uid()
      and auth_user.email_confirmed_at is not null
      and auth_user.raw_app_meta_data ->> 'provider' = 'google'
      and staff.department = p_department
      and staff.active
  )
$$;

create or replace function public.team_current_role()
returns table (email text, department text)
language sql
stable
security definer
set search_path = ''
as $$
  select lower(staff.email), staff.department
  from auth.users as auth_user
  join public.team_staff as staff
    on lower(staff.email) = lower(auth_user.email)
  where auth_user.id = auth.uid()
    and auth_user.email_confirmed_at is not null
    and auth_user.raw_app_meta_data ->> 'provider' = 'google'
    and staff.active
$$;

create table if not exists public.categories (
  name text primary key,
  image_url text,
  sort_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.categories add column if not exists published boolean not null default true;

create table if not exists public.products (
  id text primary key,
  title text not null,
  brand text not null default '',
  category text not null references public.categories(name) on update cascade,
  price numeric(12,2) not null check (price > 0),
  original numeric(12,2) not null check (original >= price),
  tax_rate numeric(5,2) not null default 0 check (tax_rate >= 0 and tax_rate <= 100),
  admin_rating numeric(2,1),
  image text not null,
  images text[] not null default '{}',
  video_urls text[] not null default '{}',
  tag text not null default '',
  description text not null default '',
  features text[] not null default '{}',
  specs jsonb not null default '{}'::jsonb,
  active boolean not null default true,
  sku text unique,
  status text not null default 'published' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.products add column if not exists brand text not null default '';
alter table public.products add column if not exists specs jsonb not null default '{}'::jsonb;
alter table public.products add column if not exists sku text;
alter table public.products add column if not exists status text not null default 'published';
alter table public.products add column if not exists tax_rate numeric(5,2) not null default 0;
alter table public.products add column if not exists admin_rating numeric(2,1);
alter table public.products add column if not exists video_urls text[] not null default '{}';
alter table public.products drop constraint if exists products_status_check;
alter table public.products add constraint products_status_check check (status in ('draft', 'published'));
alter table public.products drop constraint if exists products_admin_rating_check;
alter table public.products add constraint products_admin_rating_check check (admin_rating is null or admin_rating between 4.5 and 5);

create table if not exists public.product_costs (
  product_id text primary key references public.products(id) on delete cascade,
  unit_cost numeric(12,2) not null check (unit_cost >= 0),
  updated_at timestamptz not null default now()
);
do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'products' and column_name = 'cost_price'
  ) then
    execute 'insert into public.product_costs (product_id, unit_cost) select id, cost_price from public.products where cost_price is not null on conflict (product_id) do update set unit_cost = excluded.unit_cost';
    execute 'alter table public.products drop column cost_price';
  end if;
end
$$;

create table if not exists public.user_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  phone text,
  alternate_phone text,
  account_status text not null default 'active' check (account_status in ('active', 'suspended')),
  status_reason text,
  suspended_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.user_profiles add column if not exists email text not null default '';
alter table public.user_profiles add column if not exists alternate_phone text;
alter table public.user_profiles add column if not exists account_status text not null default 'active';
alter table public.user_profiles add column if not exists status_reason text;
alter table public.user_profiles add column if not exists suspended_at timestamptz;
alter table public.user_profiles drop constraint if exists user_profiles_account_status_check;
alter table public.user_profiles add constraint user_profiles_account_status_check check (account_status in ('active', 'suspended'));

create or replace function public.is_customer_account_active(target_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((
    select p.account_status = 'active'
    from public.user_profiles as p
    where p.id = target_user_id
  ), true)
$$;
revoke all on function public.is_customer_account_active(uuid) from public, anon;

create table if not exists public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  receiver_name text not null,
  phone text not null,
  alternate_phone text,
  house_street text not null,
  landmark text,
  city text not null,
  district text not null,
  state text not null,
  pin_code text not null check (pin_code ~ '^[0-9]{6}$'),
  address_type text not null default 'Home',
  delivery_instructions text,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.addresses add column if not exists address_type text not null default 'Home';
alter table public.addresses add column if not exists delivery_instructions text;
alter table public.addresses add column if not exists is_default boolean not null default false;

create table if not exists public.orders (
  id text primary key,
  user_id uuid not null references auth.users(id),
  status text not null default 'Processing' check (status in ('Processing', 'In transit', 'Delivered', 'Delayed', 'Cancelled')),
  items jsonb not null,
  total numeric(12,2) not null check (total >= 0),
  address_snapshot jsonb not null,
  payment_status text not null default 'Pending',
  payment_method text,
  carrier text,
  tracking_number text,
  tracking_url text,
  dispatched_at timestamptz,
  estimated_delivery date,
  delivered_at timestamptz,
  cancelled_at timestamptz,
  returned_at timestamptz,
  subtotal numeric(12,2) not null default 0 check (subtotal >= 0),
  discount_total numeric(12,2) not null default 0 check (discount_total >= 0),
  shipping_fee numeric(12,2) not null default 0 check (shipping_fee >= 0),
  tax_total numeric(12,2) not null default 0 check (tax_total >= 0),
  gateway_fee numeric(12,2) not null default 0 check (gateway_fee >= 0),
  gateway_tax numeric(12,2) not null default 0 check (gateway_tax >= 0),
  shipping_cost numeric(12,2) check (shipping_cost is null or shipping_cost >= 0),
  refund_total numeric(12,2) not null default 0 check (refund_total >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.orders add column if not exists tracking_url text;
alter table public.orders add column if not exists dispatched_at timestamptz;
alter table public.orders add column if not exists delivered_at timestamptz;
alter table public.orders add column if not exists cancelled_at timestamptz;
alter table public.orders add column if not exists returned_at timestamptz;
alter table public.orders add column if not exists subtotal numeric(12,2) not null default 0;
alter table public.orders add column if not exists discount_total numeric(12,2) not null default 0;
alter table public.orders add column if not exists shipping_fee numeric(12,2) not null default 0;
alter table public.orders add column if not exists tax_total numeric(12,2) not null default 0;
alter table public.orders add column if not exists gateway_fee numeric(12,2) not null default 0;
alter table public.orders add column if not exists gateway_tax numeric(12,2) not null default 0;
alter table public.orders add column if not exists shipping_cost numeric(12,2);
alter table public.orders add column if not exists refund_total numeric(12,2) not null default 0;
alter table public.orders drop constraint if exists orders_status_check;
alter table public.orders add constraint orders_status_check
  check (status in ('Processing', 'Packed', 'Dispatched', 'Shipped', 'In transit', 'Delivered', 'Cancelled', 'Returned', 'Refunded', 'Delayed', 'Failed'));

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  reviewer_name text not null,
  rating integer not null check (rating between 1 and 5),
  body text not null,
  photo_url text,
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.coupons (
  code text primary key,
  name text not null default '',
  description text not null default '',
  discount_percent integer not null check (discount_percent between 1 and 100),
  minimum_purchase numeric(12,2) not null default 0 check (minimum_purchase >= 0),
  active boolean not null default true,
  starts_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.coupons add column if not exists name text not null default '';
alter table public.coupons add column if not exists minimum_purchase numeric(12,2) not null default 0;
alter table public.coupons drop constraint if exists coupons_minimum_purchase_check;
alter table public.coupons add constraint coupons_minimum_purchase_check check (minimum_purchase >= 0);

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products(id) on delete cascade,
  image_url text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products(id) on delete cascade,
  sku text unique,
  size text,
  colour text,
  attributes jsonb not null default '{}'::jsonb,
  price_adjustment numeric(12,2) not null default 0,
  quantity integer check (quantity is null or quantity >= 0),
  reserved integer not null default 0,
  available_quantity integer generated always as (
    case when quantity is null then null else quantity - reserved end
  ) stored,
  constraint product_variants_stock_reservation_check check (
    (quantity is null and reserved = 0) or
    (quantity is not null and reserved >= 0 and reserved <= quantity)
  ),
  active boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.product_variants add column if not exists quantity integer check (quantity is null or quantity >= 0);
alter table public.product_variants add column if not exists reserved integer not null default 0;
alter table public.product_variants add column if not exists available_quantity integer generated always as (
  case when quantity is null then null else quantity - reserved end
) stored;
do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.product_variants'::regclass
      and conname = 'product_variants_stock_reservation_check'
  ) then
    alter table public.product_variants
      add constraint product_variants_stock_reservation_check check (
        (quantity is null and reserved = 0) or
        (quantity is not null and reserved >= 0 and reserved <= quantity)
      );
  end if;
end
$$;

create table if not exists public.product_categories (
  product_id text not null references public.products(id) on delete cascade,
  category_name text not null references public.categories(name) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (product_id, category_name)
);

create table if not exists public.inventory (
  product_id text primary key references public.products(id) on delete cascade,
  quantity integer not null default 0 check (quantity >= 0),
  reserved integer not null default 0 check (reserved >= 0 and reserved <= quantity),
  available_quantity integer generated always as (quantity - reserved) stored,
  updated_at timestamptz not null default now()
);
alter table public.inventory add column if not exists reserved integer not null default 0;
alter table public.inventory add column if not exists available_quantity integer generated always as (quantity - reserved) stored;

create or replace function public.admin_set_inventory_quantity(
  p_product_id text,
  p_quantity integer
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_quantity integer;
  v_available_quantity integer;
begin
  if not public.is_sova_admin() then
    raise exception 'Admin access required to update inventory' using errcode = '42501';
  end if;
  if p_product_id is null or btrim(p_product_id) = '' or p_quantity is null or p_quantity < 0 then
    raise exception 'A product ID and non-negative stock quantity are required' using errcode = '22023';
  end if;

  insert into public.inventory as stock (product_id, quantity, updated_at)
  values (p_product_id, p_quantity, now())
  on conflict (product_id) do update
    set quantity = excluded.quantity,
        updated_at = now()
    where stock.reserved <= excluded.quantity
  returning stock.quantity, stock.available_quantity
  into v_quantity, v_available_quantity;

  if not found then
    raise exception 'Stock cannot be lower than units reserved for pending orders' using errcode = '23514';
  end if;

  return jsonb_build_object('quantity', v_quantity, 'available_quantity', v_available_quantity);
end
$$;

create table if not exists public.carts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  updated_at timestamptz not null default now()
);

create table if not exists public.cart_items (
  id uuid primary key default gen_random_uuid(),
  cart_id uuid not null references public.carts(id) on delete cascade,
  product_id text not null references public.products(id) on delete cascade,
  variant_id uuid references public.product_variants(id) on delete set null,
  quantity integer not null check (quantity > 0),
  created_at timestamptz not null default now(),
  unique (cart_id, product_id, variant_id)
);

create or replace function public.admin_remove_product_variants(
  p_product_id text,
  p_variant_ids uuid[]
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_variant_count integer;
  v_selected_count integer;
  v_remaining_quantity integer;
  v_quantity integer;
  v_available_quantity integer;
begin
  if not public.is_sova_admin() then
    raise exception 'Admin access required to remove products or variants' using errcode = '42501';
  end if;
  if p_product_id is null or btrim(p_product_id) = '' or p_variant_ids is null then
    raise exception 'A product ID and explicit variant selection are required' using errcode = '22023';
  end if;

  perform 1 from public.products where id = p_product_id for update;
  if not found then
    raise exception 'Product not found' using errcode = 'P0002';
  end if;
  perform 1 from public.product_variants where product_id = p_product_id for update;

  select count(*) into v_variant_count
  from public.product_variants
  where product_id = p_product_id;
  select count(*) into v_selected_count
  from public.product_variants
  where product_id = p_product_id and id = any(p_variant_ids);

  if v_selected_count <> cardinality(p_variant_ids) then
    raise exception 'The selected variant list changed. Refresh and try again' using errcode = '22023';
  end if;
  if v_variant_count > 0 and v_selected_count = 0 then
    raise exception 'Select at least one variant to remove' using errcode = '22023';
  end if;
  if exists (
    select 1 from public.product_variants
    where product_id = p_product_id and id = any(p_variant_ids) and reserved > 0
  ) then
    raise exception 'A selected variant is reserved for a pending order' using errcode = '23514';
  end if;

  if v_selected_count = v_variant_count then
    if exists (
      select 1 from public.inventory
      where product_id = p_product_id and reserved > 0
    ) then
      raise exception 'This product has stock reserved for a pending order' using errcode = '23514';
    end if;
    delete from public.products where id = p_product_id;
    return jsonb_build_object('product_deleted', true, 'deleted_count', v_variant_count);
  end if;

  if exists (
    select 1 from public.product_variants
    where product_id = p_product_id and not (id = any(p_variant_ids))
      and quantity is null
  ) then
    raise exception 'Assign stock quantities to all remaining variants before removing only some variants' using errcode = '23514';
  end if;

  select coalesce(sum(quantity), 0)::integer into v_remaining_quantity
  from public.product_variants
  where product_id = p_product_id and not (id = any(p_variant_ids));

  insert into public.inventory as stock (product_id, quantity, updated_at)
  values (p_product_id, v_remaining_quantity, now())
  on conflict (product_id) do update
    set quantity = excluded.quantity,
        updated_at = now()
    where stock.reserved <= excluded.quantity
  returning stock.quantity, stock.available_quantity
  into v_quantity, v_available_quantity;
  if not found then
    raise exception 'Stock cannot be lower than units reserved for pending orders' using errcode = '23514';
  end if;

  delete from public.cart_items
  where product_id = p_product_id and variant_id = any(p_variant_ids);
  delete from public.product_variants
  where product_id = p_product_id and id = any(p_variant_ids);
  return jsonb_build_object(
    'product_deleted', false,
    'deleted_count', v_selected_count,
    'quantity', v_quantity,
    'available_quantity', v_available_quantity
  );
end
$$;

create table if not exists public.wishlists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.wishlist_items (
  wishlist_id uuid not null references public.wishlists(id) on delete cascade,
  product_id text not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (wishlist_id, product_id)
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id text not null references public.orders(id) on delete cascade,
  product_id text references public.products(id) on delete set null,
  product_title text not null,
  category_snapshot text,
  sku text,
  variant_snapshot jsonb not null default '{}'::jsonb,
  quantity integer not null check (quantity > 0),
  original_unit_price numeric(12,2) not null check (original_unit_price >= 0),
  selling_unit_price numeric(12,2) not null check (selling_unit_price >= 0),
  discount_total numeric(12,2) not null default 0 check (discount_total >= 0),
  tax_total numeric(12,2) not null default 0 check (tax_total >= 0),
  created_at timestamptz not null default now()
);
alter table public.order_items add column if not exists category_snapshot text;
alter table public.reviews add column if not exists order_item_id uuid references public.order_items(id) on delete set null;
alter table public.reviews add column if not exists media_urls text[] not null default '{}';
create unique index if not exists reviews_order_item_unique_idx
  on public.reviews (order_item_id)
  where order_item_id is not null;

create table if not exists public.order_item_costs (
  order_item_id uuid primary key references public.order_items(id) on delete cascade,
  unit_cost numeric(12,2) not null check (unit_cost >= 0)
);
alter table public.order_items drop column if exists cost_unit_price;

create or replace function public.strip_private_order_costs()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if jsonb_typeof(new.items) = 'array' then
    select coalesce(jsonb_agg(line - 'cost_price' - 'cost_unit_price'), '[]'::jsonb)
      into new.items
      from jsonb_array_elements(new.items) as line;
  end if;
  return new;
end
$$;
drop trigger if exists strip_private_order_costs_trigger on public.orders;
create trigger strip_private_order_costs_trigger
  before insert or update of items on public.orders
  for each row execute function public.strip_private_order_costs();
revoke all on function public.strip_private_order_costs() from public, anon, authenticated;
update public.orders o
set items = coalesce((
  select jsonb_agg(line - 'cost_price' - 'cost_unit_price')
  from jsonb_array_elements(o.items) as line
), '[]'::jsonb)
where jsonb_typeof(o.items) = 'array'
  and exists (
    select 1 from jsonb_array_elements(o.items) as line
    where line ? 'cost_price' or line ? 'cost_unit_price'
  );

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id text not null references public.orders(id) on delete cascade,
  provider text not null default 'razorpay',
  provider_order_id text unique,
  provider_payment_id text unique,
  amount numeric(12,2) not null check (amount >= 0),
  currency text not null default 'INR',
  status text not null default 'created' check (status in ('created', 'authorized', 'captured', 'failed', 'refunded', 'partially_refunded')),
  signature_verified boolean not null default false,
  gateway_fee numeric(12,2) not null default 0,
  gateway_tax numeric(12,2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.payments add column if not exists gateway_fee numeric(12,2) not null default 0;
alter table public.payments add column if not exists gateway_tax numeric(12,2) not null default 0;
alter table public.payments add column if not exists provider_qr_code_id text;
create unique index if not exists payments_provider_qr_code_id_unique_idx
  on public.payments (provider_qr_code_id)
  where provider_qr_code_id is not null;

create table if not exists public.shipments (
  id uuid primary key default gen_random_uuid(),
  order_id text not null unique references public.orders(id) on delete cascade,
  courier text,
  awb_number text unique,
  tracking_url text,
  estimated_delivery date,
  dispatched_at timestamptz,
  delivered_at timestamptz,
  status text not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.shipment_events (
  id uuid primary key default gen_random_uuid(),
  shipment_id uuid not null references public.shipments(id) on delete cascade,
  event_code text,
  description text not null,
  location text,
  occurred_at timestamptz not null,
  source text not null default 'manual' check (source in ('manual', 'carrier_webhook', 'carrier_api')),
  created_at timestamptz not null default now()
);
alter table public.shipment_events add column if not exists provider_event_id text;
alter table public.shipment_events drop constraint if exists shipment_events_source_check;
alter table public.shipment_events add constraint shipment_events_source_check
  check (source in ('manual', 'carrier_webhook', 'carrier_api'));
create unique index if not exists shipment_events_provider_event_unique_idx
  on public.shipment_events (shipment_id, provider_event_id);

create table if not exists public.order_status_history (
  id uuid primary key default gen_random_uuid(),
  order_id text not null references public.orders(id) on delete cascade,
  from_status text,
  to_status text not null,
  changed_by uuid references auth.users(id) on delete set null,
  note text,
  changed_at timestamptz not null default now()
);

create table if not exists public.refunds (
  id uuid primary key default gen_random_uuid(),
  order_id text not null references public.orders(id) on delete cascade,
  payment_id uuid references public.payments(id) on delete set null,
  provider_refund_id text unique,
  amount numeric(12,2) not null check (amount > 0),
  reason text,
  status text not null default 'requested' check (status in ('requested', 'processed', 'failed')),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.promotions (
  id uuid primary key default gen_random_uuid(),
  festival_name text not null,
  image_url text,
  sticker_url text,
  offer_text text not null default '',
  discount_code text references public.coupons(code) on update cascade on delete set null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  enabled boolean not null default false,
  marquee_text text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_at > starts_at)
);

create table if not exists public.home_carousel (
  id uuid primary key default gen_random_uuid(),
  image_url text not null check (image_url ~ '^https?://'),
  link_url text,
  alt_text text not null default '',
  note text not null default '',
  sort_order integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.home_carousel add column if not exists link_url text;

create table if not exists public.admin_audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  before_data jsonb,
  after_data jsonb,
  created_at timestamptz not null default now()
);

alter table public.coupons add column if not exists allowed_email text;

create table if not exists public.team_activity (
  id uuid primary key default gen_random_uuid(),
  department text not null check (department in ('technical', 'finance', 'management', 'outreach')),
  actor_id uuid references auth.users(id) on delete set null,
  actor_email text,
  action text not null,
  entity_type text not null,
  entity_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.team_work_items (
  id uuid primary key default gen_random_uuid(),
  department text not null check (department in ('technical', 'finance', 'management', 'outreach')),
  category text not null,
  title text not null check (length(trim(title)) between 2 and 160),
  details text not null default '' check (length(details) <= 5000),
  status text not null default 'open' check (status in ('open', 'in_progress', 'blocked', 'done')),
  priority text not null default 'normal' check (priority in ('low', 'normal', 'high', 'urgent')),
  reference text,
  amount numeric(12,2) check (amount is null or amount >= 0),
  created_by uuid not null default auth.uid() references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.support_inbox (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (length(trim(customer_name)) between 1 and 120),
  customer_email text not null check (length(trim(customer_email)) between 3 and 254),
  subject text not null check (length(trim(subject)) between 2 and 160),
  message text not null check (length(trim(message)) between 2 and 5000),
  status text not null default 'open' check (status in ('open', 'in_progress', 'forwarded', 'resolved')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.team_rewards (
  id uuid primary key default gen_random_uuid(),
  department text not null check (department in ('technical', 'finance', 'management', 'outreach')),
  staff_email text not null references public.team_staff(email),
  sales_count integer not null default 0 check (sales_count >= 0),
  sales_target integer not null check (sales_target > 0),
  coupon_code text unique,
  discount_percent integer not null default 50 check (discount_percent = 50),
  status text not null default 'locked' check (status in ('locked', 'issued')),
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((status = 'issued') = (coupon_code is not null))
);

create or replace function public.log_team_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  row_data jsonb;
  row_department text;
begin
  row_data := case when tg_op = 'DELETE' then to_jsonb(old) else to_jsonb(new) end;
  row_department := coalesce(row_data ->> 'department', 'management');
  insert into public.team_activity (
    department, actor_id, actor_email, action, entity_type, entity_id, details
  ) values (
    row_department,
    auth.uid(),
    (select lower(email) from auth.users where id = auth.uid()),
    lower(tg_op),
    tg_table_name,
    coalesce(row_data ->> 'id', row_data ->> 'email'),
    row_data - 'message' - 'details'
  );
  if tg_op = 'DELETE' then
    return old;
  end if;
  return new;
end
$$;
revoke all on function public.log_team_change() from public, anon, authenticated;

create or replace function public.log_team_login()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  staff record;
begin
  select * into staff from public.team_current_role();
  if not found then
    raise exception 'An active, approved Sova team account is required';
  end if;
  insert into public.team_activity (department, actor_id, actor_email, action, entity_type, details)
  values (staff.department, auth.uid(), staff.email, 'sign_in', 'team_session', '{}'::jsonb);
end
$$;

create or replace function public.create_team_reward(
  p_department text,
  p_sales_count integer,
  p_sales_target integer
)
returns public.team_rewards
language plpgsql
security definer
set search_path = ''
as $$
declare
  staff_email text;
  reward public.team_rewards%rowtype;
begin
  if not public.is_sova_admin() then
    raise exception 'Administrator access is required';
  end if;
  if p_department not in ('technical', 'finance', 'management', 'outreach')
    or p_sales_count < 0 or p_sales_target < 1 then
    raise exception 'Invalid department or sales target';
  end if;
  select email into staff_email from public.team_staff
  where department = p_department and active;
  if not found then
    raise exception 'No active staff member is assigned to that department';
  end if;
  insert into public.team_rewards (
    department, staff_email, sales_count, sales_target, created_by
  ) values (p_department, staff_email, p_sales_count, p_sales_target, auth.uid())
  returning * into reward;
  if p_sales_count >= p_sales_target then
    reward.coupon_code := 'SOVA50-' || upper(left(replace(gen_random_uuid()::text, '-', ''), 12));
    reward.status := 'issued';
    insert into public.coupons (
      code, name, description, discount_percent, minimum_purchase, allowed_email, expires_at
    ) values (
      reward.coupon_code, 'Sova team 50% reward',
      'A team reward unlocked by meeting the sales target.',
      50, 0, staff_email, now() + interval '90 days'
    );
    update public.team_rewards
      set coupon_code = reward.coupon_code, status = reward.status, updated_at = now()
      where id = reward.id
      returning * into reward;
  end if;
  return reward;
end
$$;

create or replace function public.record_team_reward_sales(p_reward_id uuid, p_sales_count integer)
returns public.team_rewards
language plpgsql
security definer
set search_path = ''
as $$
declare
  reward public.team_rewards%rowtype;
begin
  if not public.is_sova_admin() then
    raise exception 'Administrator access is required';
  end if;
  if p_sales_count < 0 then
    raise exception 'Sales count cannot be negative';
  end if;
  select * into reward from public.team_rewards where id = p_reward_id for update;
  if not found then
    raise exception 'Reward record was not found';
  end if;
  if reward.status = 'locked' and p_sales_count >= reward.sales_target then
    reward.coupon_code := 'SOVA50-' || upper(left(replace(gen_random_uuid()::text, '-', ''), 12));
    reward.status := 'issued';
    insert into public.coupons (
      code, name, description, discount_percent, minimum_purchase, allowed_email, expires_at
    ) values (
      reward.coupon_code, 'Sova team 50% reward',
      'A team reward unlocked by meeting the sales target.',
      50, 0, reward.staff_email, now() + interval '90 days'
    );
  end if;
  update public.team_rewards
    set sales_count = p_sales_count, coupon_code = reward.coupon_code,
        status = reward.status, updated_at = now()
    where id = reward.id
    returning * into reward;
  return reward;
end
$$;

create or replace function public.team_finance_metrics()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_sova_admin() and not public.is_sova_team_role('finance') then
    raise exception 'Finance team access is required';
  end if;
  return (
    select jsonb_build_object(
      'paid_orders', count(*) filter (where lower(payment_status) = 'paid'),
      'revenue', coalesce(sum(total) filter (where lower(payment_status) = 'paid'), 0),
      'gateway_fees', coalesce(sum(gateway_fee), 0),
      'gateway_tax', coalesce(sum(gateway_tax), 0),
      'tax_collected', coalesce(sum(tax_total), 0),
      'refunds', coalesce(sum(refund_total), 0),
      'payments', coalesce((
        select jsonb_agg(jsonb_build_object('method', method, 'count', method_count))
        from (
          select coalesce(payment_method, 'Unknown') as method, count(*) as method_count
          from public.orders
          where lower(payment_status) = 'paid'
            and created_at >= now() - interval '30 days'
          group by payment_method
          order by method_count desc
        ) as by_method
      ), '[]'::jsonb)
    )
    from public.orders
    where created_at >= now() - interval '30 days'
  );
end
$$;

create or replace function public.team_outreach_metrics()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_sova_admin() and not public.is_sova_team_role('outreach') then
    raise exception 'Outreach team access is required';
  end if;
  return (
    select jsonb_build_object(
      'paid_orders', count(*) filter (where lower(payment_status) = 'paid'),
      'customers', count(distinct user_id) filter (where lower(payment_status) = 'paid'),
      'revenue', coalesce(sum(total) filter (where lower(payment_status) = 'paid'), 0),
      'top_products', coalesce((
        select jsonb_agg(jsonb_build_object(
          'title', product_title, 'category', category, 'units', units, 'revenue', revenue
        ))
        from (
          select item ->> 'title' as product_title,
            item ->> 'category' as category,
            sum(coalesce((item ->> 'quantity')::integer, 0)) as units,
            sum(coalesce((item ->> 'unit_price')::numeric, 0)
              * coalesce((item ->> 'quantity')::integer, 0)) as revenue
          from public.orders as sales
          cross join lateral jsonb_array_elements(sales.items) as item
          where lower(sales.payment_status) = 'paid'
            and sales.created_at >= now() - interval '30 days'
          group by item ->> 'title', item ->> 'category'
          order by units desc
          limit 5
        ) as product_summary
      ), '[]'::jsonb)
    )
    from public.orders
    where created_at >= now() - interval '30 days'
  );
end
$$;

drop trigger if exists team_work_items_activity on public.team_work_items;
create trigger team_work_items_activity
  after insert or update or delete on public.team_work_items
  for each row execute function public.log_team_change();
drop trigger if exists support_inbox_activity on public.support_inbox;
create trigger support_inbox_activity
  after insert or update on public.support_inbox
  for each row execute function public.log_team_change();
drop trigger if exists team_rewards_activity on public.team_rewards;
create trigger team_rewards_activity
  after insert or update on public.team_rewards
  for each row execute function public.log_team_change();
drop trigger if exists team_staff_activity on public.team_staff;
create trigger team_staff_activity
  after update on public.team_staff
  for each row execute function public.log_team_change();

create index if not exists team_work_items_department_created_idx
  on public.team_work_items (department, created_at desc);
create index if not exists team_activity_created_idx
  on public.team_activity (created_at desc);
create index if not exists support_inbox_created_idx
  on public.support_inbox (status, created_at desc);
create index if not exists team_rewards_staff_created_idx
  on public.team_rewards (staff_email, created_at desc);

create index if not exists orders_user_created_idx on public.orders (user_id, created_at desc);
create index if not exists orders_status_created_idx on public.orders (status, created_at desc);
create index if not exists addresses_user_idx on public.addresses (user_id);
create index if not exists order_items_order_idx on public.order_items (order_id);
create index if not exists shipment_events_shipment_time_idx on public.shipment_events (shipment_id, occurred_at desc);
create index if not exists reviews_product_approved_idx on public.reviews (product_id, approved, created_at desc);
create index if not exists promotions_schedule_idx on public.promotions (enabled, starts_at, ends_at);
create index if not exists home_carousel_active_order_idx on public.home_carousel (active, sort_order, created_at);
create unique index if not exists products_sku_unique_idx on public.products (sku) where sku is not null;
with ranked_defaults as (
  select id, row_number() over (partition by user_id order by created_at desc, id) as position
  from public.addresses where is_default
)
update public.addresses a set is_default = false
from ranked_defaults r where a.id = r.id and r.position > 1;
create unique index if not exists addresses_default_unique_idx on public.addresses (user_id) where is_default;

create or replace function public.set_default_address(target_address_id uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or not public.is_customer_account_active(auth.uid()) then
    raise exception 'An active signed-in account is required';
  end if;
  if not exists (
    select 1 from public.addresses
    where id = target_address_id and user_id = auth.uid()
  ) then
    raise exception 'Address not found for this account';
  end if;
  update public.addresses set is_default = false
  where user_id = auth.uid() and is_default;
  update public.addresses set is_default = true
  where id = target_address_id and user_id = auth.uid();
  return true;
end
$$;
revoke all on function public.set_default_address(uuid) from public, anon;
grant execute on function public.set_default_address(uuid) to authenticated;

create or replace function public.create_pending_checkout_order(
  p_user_id uuid,
  p_address_id uuid,
  p_lines jsonb,
  p_coupon_code text,
  p_shipping_fee numeric,
  p_free_shipping_threshold numeric
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_order_id text := 'SOVA-' || upper(left(replace(gen_random_uuid()::text, '-', ''), 12));
  v_address jsonb;
  v_line jsonb;
  v_product public.products%rowtype;
  v_variant public.product_variants%rowtype;
  v_quantity integer;
  v_unit_price numeric(12,2);
  v_original_unit_price numeric(12,2);
  v_coupon_rate integer := 0;
  v_coupon_minimum numeric(12,2) := 0;
  v_subtotal numeric(12,2) := 0;
  v_discount numeric(12,2) := 0;
  v_tax numeric(12,2) := 0;
  v_shipping numeric(12,2) := 0;
  v_total numeric(12,2);
  v_line_discount numeric(12,2);
  v_line_tax numeric(12,2);
  v_items jsonb := '[]'::jsonb;
  v_item_id uuid;
  v_unit_cost numeric(12,2);
  v_expired record;
  v_inventory record;
begin
  if auth.role() <> 'service_role' then
    raise exception 'Checkout order creation requires the trusted server';
  end if;
  if jsonb_typeof(p_lines) <> 'array' or jsonb_array_length(p_lines) = 0 or jsonb_array_length(p_lines) > 50 then
    raise exception 'Invalid cart items';
  end if;
  if p_shipping_fee < 0 or p_free_shipping_threshold < 0 then
    raise exception 'Invalid shipping configuration';
  end if;
  if not public.is_customer_account_active(p_user_id) then
    raise exception 'This customer account is suspended';
  end if;
  select to_jsonb(a) into v_address
  from public.addresses as a where a.id = p_address_id and a.user_id = p_user_id;
  if v_address is null then
    raise exception 'Select a saved delivery address';
  end if;
  if nullif(trim(p_coupon_code), '') is not null then
    select c.discount_percent, c.minimum_purchase into v_coupon_rate, v_coupon_minimum
    from public.coupons as c
    where upper(c.code) = upper(trim(p_coupon_code))
      and c.active
      and (c.starts_at is null or c.starts_at <= now())
      and (c.expires_at is null or c.expires_at > now())
      and (
        c.allowed_email is null
        or (
          lower(c.allowed_email) = (
            select lower(email) from auth.users where id = p_user_id
          )
          and exists (
            select 1
            from auth.users as staff_user
            join public.team_staff as staff
              on lower(staff.email) = lower(staff_user.email)
            where staff_user.id = p_user_id
              and staff_user.email_confirmed_at is not null
              and staff_user.raw_app_meta_data ->> 'provider' = 'google'
              and staff.active
          )
        )
      );
    if not found then
      raise exception 'Coupon is invalid or expired';
    end if;
  end if;

  for v_expired in
    select o.id from public.orders as o
    where o.payment_status = 'Pending'
      and o.status = 'Processing'
      and o.created_at < now() - interval '20 minutes'
    for update
  loop
    for v_inventory in
      select (oi.variant_snapshot ->> 'variant_id')::uuid as variant_id,
             sum(oi.quantity)::integer as quantity
      from public.order_items as oi
      where oi.order_id = v_expired.id
        and oi.variant_snapshot ->> 'stock_managed' = 'true'
      group by (oi.variant_snapshot ->> 'variant_id')::uuid
    loop
      update public.product_variants
      set reserved = greatest(0, reserved - v_inventory.quantity)
      where id = v_inventory.variant_id;
    end loop;
    for v_inventory in
      select oi.product_id, sum(oi.quantity)::integer as quantity
      from public.order_items as oi
      where oi.order_id = v_expired.id and oi.product_id is not null
      group by oi.product_id
    loop
      update public.inventory
      set reserved = greatest(0, reserved - v_inventory.quantity), updated_at = now()
      where product_id = v_inventory.product_id;
    end loop;
    update public.orders set status = 'Cancelled', payment_status = 'Expired', updated_at = now()
    where id = v_expired.id and payment_status = 'Pending';
  end loop;

  for v_line in select value from jsonb_array_elements(p_lines)
  loop
    v_quantity := (v_line ->> 'quantity')::integer;
    if v_quantity < 1 or v_quantity > 20 then
      raise exception 'Invalid product quantity';
    end if;
    select p.* into v_product
    from public.products as p
    where p.id = v_line ->> 'product_id'
      and p.active and p.status = 'published'
    for share;
    if not found then
      raise exception 'A product is no longer available';
    end if;
    v_unit_price := v_product.price;
    v_original_unit_price := v_product.original;
    if nullif(v_line ->> 'variant_id', '') is not null then
      select v.* into v_variant from public.product_variants as v
      where v.id = (v_line ->> 'variant_id')::uuid
        and v.product_id = v_product.id and v.active
      for share;
      if not found then
        raise exception 'A product variant is no longer available';
      end if;
      v_unit_price := v_product.price + v_variant.price_adjustment;
      v_original_unit_price := greatest(v_product.original, v_unit_price);
      if v_unit_price <= 0 then
        raise exception 'A product variant has an invalid price';
      end if;
    end if;
    update public.inventory
    set reserved = reserved + v_quantity, updated_at = now()
    where product_id = v_product.id and quantity - reserved >= v_quantity;
    if not found then
      raise exception 'Insufficient stock for %', v_product.title;
    end if;
    if nullif(v_line ->> 'variant_id', '') is not null and v_variant.quantity is not null then
      update public.product_variants
      set reserved = reserved + v_quantity
      where id = v_variant.id and quantity - reserved >= v_quantity;
      if not found then
        raise exception 'Insufficient stock for % in % / %', v_product.title,
          coalesce(v_variant.size, 'one size'), coalesce(v_variant.colour, 'standard');
      end if;
    end if;
    v_line_discount := round(v_unit_price * v_quantity * v_coupon_rate / 100.0, 2);
    v_line_tax := case when v_product.tax_rate > 0
      then round((v_unit_price * v_quantity - v_line_discount) * v_product.tax_rate / (100 + v_product.tax_rate), 2)
      else 0 end;
    v_subtotal := v_subtotal + v_unit_price * v_quantity;
    v_discount := v_discount + v_line_discount;
    v_tax := v_tax + v_line_tax;
    v_items := v_items || jsonb_build_array(jsonb_build_object(
      'product_id', v_product.id,
      'title', v_product.title,
      'category', v_product.category,
      'sku', v_product.sku,
      'quantity', v_quantity,
      'unit_price', v_unit_price,
      'original_unit_price', v_original_unit_price,
      'discount_total', v_line_discount,
      'tax_total', v_line_tax,
      'variant_id', nullif(v_line ->> 'variant_id', ''),
      'variant_snapshot', case when nullif(v_line ->> 'variant_id', '') is null then '{}'::jsonb else
        jsonb_build_object(
          'variant_id', v_variant.id, 'size', v_variant.size, 'colour', v_variant.colour,
          'attributes', v_variant.attributes, 'stock_managed', v_variant.quantity is not null
        )
      end
    ));
  end loop;
  if v_coupon_rate > 0 and v_subtotal < v_coupon_minimum then
    raise exception 'Minimum purchase of ₹% is required to apply this coupon', to_char(v_coupon_minimum, 'FM999999990.00');
  end if;
  v_shipping := case when v_subtotal - v_discount >= p_free_shipping_threshold then 0 else p_shipping_fee end;
  v_total := v_subtotal - v_discount + v_shipping;
  if v_total <= 0 then
    raise exception 'Order total must be greater than zero';
  end if;
  insert into public.orders (
    id, user_id, status, items, total, subtotal, discount_total, shipping_fee, tax_total,
    address_snapshot, payment_status, payment_method
  ) values (
    v_order_id, p_user_id, 'Processing', v_items, v_total, v_subtotal, v_discount, v_shipping, v_tax,
    v_address, 'Pending', 'Razorpay'
  );

  for v_line in select value from jsonb_array_elements(v_items)
  loop
    insert into public.order_items (
      order_id, product_id, product_title, category_snapshot, sku, variant_snapshot, quantity,
      original_unit_price, selling_unit_price, discount_total, tax_total
    ) values (
      v_order_id, v_line ->> 'product_id', v_line ->> 'title', v_line ->> 'category', v_line ->> 'sku',
      coalesce(v_line -> 'variant_snapshot', '{}'::jsonb), (v_line ->> 'quantity')::integer,
      (v_line ->> 'original_unit_price')::numeric, (v_line ->> 'unit_price')::numeric,
      (v_line ->> 'discount_total')::numeric, (v_line ->> 'tax_total')::numeric
    ) returning id into v_item_id;
    select pc.unit_cost into v_unit_cost
    from public.product_costs as pc where pc.product_id = v_line ->> 'product_id';
    if found then
      insert into public.order_item_costs (order_item_id, unit_cost) values (v_item_id, v_unit_cost);
    end if;
  end loop;
  return jsonb_build_object('order_id', v_order_id, 'amount', v_total, 'currency', 'INR');
end
$$;

create or replace function public.release_pending_checkout_order(p_order_id text, p_payment_status text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_order public.orders%rowtype;
  v_inventory record;
begin
  if auth.role() <> 'service_role' then
    raise exception 'Checkout order release requires the trusted server';
  end if;
  if p_payment_status not in ('Failed', 'Expired') then
    raise exception 'Invalid payment status';
  end if;
  select * into v_order from public.orders where id = p_order_id for update;
  if not found or v_order.payment_status <> 'Pending' then
    return false;
  end if;
  for v_inventory in
    select (oi.variant_snapshot ->> 'variant_id')::uuid as variant_id,
           sum(oi.quantity)::integer as quantity
    from public.order_items as oi
    where oi.order_id = p_order_id
      and oi.variant_snapshot ->> 'stock_managed' = 'true'
    group by (oi.variant_snapshot ->> 'variant_id')::uuid
  loop
    update public.product_variants
    set reserved = greatest(0, reserved - v_inventory.quantity)
    where id = v_inventory.variant_id;
  end loop;
  for v_inventory in
    select oi.product_id, sum(oi.quantity)::integer as quantity
    from public.order_items as oi
    where oi.order_id = p_order_id and oi.product_id is not null
    group by oi.product_id
  loop
    update public.inventory
    set reserved = greatest(0, reserved - v_inventory.quantity), updated_at = now()
    where product_id = v_inventory.product_id;
  end loop;
  update public.orders
  set status = 'Cancelled', payment_status = p_payment_status, updated_at = now()
  where id = p_order_id;
  update public.payments set status = 'failed', updated_at = now() where order_id = p_order_id and status = 'created';
  return true;
end
$$;

drop function if exists public.complete_checkout_payment(text, text);
create or replace function public.complete_checkout_payment(
  p_order_id text,
  p_provider_payment_id text,
  p_gateway_fee numeric,
  p_gateway_tax numeric
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_order public.orders%rowtype;
  v_item record;
begin
  if auth.role() <> 'service_role' then
    raise exception 'Payment completion requires the trusted server';
  end if;
  select * into v_order from public.orders where id = p_order_id for update;
  if not found then
    raise exception 'Order not found';
  end if;
  if v_order.payment_status = 'Paid' then
    return true;
  end if;
  if v_order.payment_status <> 'Pending' then
    return false;
  end if;
  for v_item in
    select (oi.variant_snapshot ->> 'variant_id')::uuid as variant_id,
           sum(oi.quantity)::integer as quantity
    from public.order_items as oi
    where oi.order_id = p_order_id
      and oi.variant_snapshot ->> 'stock_managed' = 'true'
    group by (oi.variant_snapshot ->> 'variant_id')::uuid
  loop
    update public.product_variants
    set quantity = quantity - v_item.quantity,
        reserved = reserved - v_item.quantity
    where id = v_item.variant_id
      and quantity >= v_item.quantity
      and reserved >= v_item.quantity;
    if not found then
      raise exception 'Reserved variant stock is no longer available; refund required';
    end if;
  end loop;
  for v_item in
    select oi.product_id, sum(oi.quantity)::integer as quantity
    from public.order_items as oi
    where oi.order_id = p_order_id and oi.product_id is not null
    group by oi.product_id
  loop
    update public.inventory
    set quantity = quantity - v_item.quantity,
        reserved = reserved - v_item.quantity,
        updated_at = now()
    where product_id = v_item.product_id
      and quantity >= v_item.quantity
      and reserved >= v_item.quantity;
    if not found then
      raise exception 'Reserved stock is no longer available; refund required';
    end if;
  end loop;
  update public.payments
  set provider_payment_id = p_provider_payment_id,
      status = 'captured', signature_verified = true,
      gateway_fee = greatest(0, p_gateway_fee), gateway_tax = greatest(0, p_gateway_tax),
      updated_at = now()
  where order_id = p_order_id and status in ('created', 'authorized');
  if not found then
    raise exception 'Verified payment record not found';
  end if;
  update public.orders
  set payment_status = 'Paid',
      gateway_fee = greatest(0, p_gateway_fee),
      gateway_tax = greatest(0, p_gateway_tax),
      updated_at = now()
  where id = p_order_id;
  return true;
end
$$;
revoke all on function public.create_pending_checkout_order(uuid, uuid, jsonb, text, numeric, numeric) from public, anon, authenticated;
revoke all on function public.release_pending_checkout_order(text, text) from public, anon, authenticated;
revoke all on function public.complete_checkout_payment(text, text, numeric, numeric) from public, anon, authenticated;

create or replace function public.record_order_status_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if old.status is distinct from new.status then
    insert into public.order_status_history (order_id, from_status, to_status, changed_by)
    values (new.id, old.status, new.status, auth.uid());
    insert into public.admin_audit_logs (actor_id, action, entity_type, entity_id, before_data, after_data)
    values (
      auth.uid(), 'status_changed', 'order', new.id,
      jsonb_build_object('status', old.status),
      jsonb_build_object('status', new.status, 'updated_at', new.updated_at)
    );
  end if;
  return new;
end
$$;
drop trigger if exists orders_status_history_trigger on public.orders;
create trigger orders_status_history_trigger
  after update of status on public.orders
  for each row execute function public.record_order_status_change();

create or replace function public.record_admin_row_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  before_row jsonb;
  after_row jsonb;
  entity_id_value text;
begin
  before_row := case when tg_op = 'INSERT' then null else to_jsonb(old) end;
  after_row := case when tg_op = 'DELETE' then null else to_jsonb(new) end;
  entity_id_value := coalesce(
    after_row ->> 'id', before_row ->> 'id',
    after_row ->> 'name', before_row ->> 'name',
    after_row ->> 'code', before_row ->> 'code',
    after_row ->> 'product_id', before_row ->> 'product_id',
    after_row ->> 'order_item_id', before_row ->> 'order_item_id'
  );
  if public.is_sova_admin() then
    insert into public.admin_audit_logs (actor_id, action, entity_type, entity_id, before_data, after_data)
    values (auth.uid(), lower(tg_op), tg_table_name, entity_id_value, before_row, after_row);
  end if;
  if tg_op = 'DELETE' then
    return old;
  end if;
  return new;
end
$$;

create or replace function public.set_customer_account_status(target_user_id uuid, new_status text, reason text default null)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  old_profile jsonb;
  updated_profile jsonb;
begin
  if not public.is_sova_admin() then
    raise exception 'Administrator access required';
  end if;
  if new_status not in ('active', 'suspended') then
    raise exception 'Invalid customer account status';
  end if;
  select jsonb_build_object('account_status', p.account_status, 'status_reason', p.status_reason, 'suspended_at', p.suspended_at)
    into old_profile from public.user_profiles as p where p.id = target_user_id;
  if old_profile is null then
    raise exception 'Customer profile not found';
  end if;
  update public.user_profiles
  set account_status = new_status,
      status_reason = case when new_status = 'suspended' then nullif(trim(reason), '') else null end,
      suspended_at = case when new_status = 'suspended' then now() else null end,
      updated_at = now()
  where id = target_user_id;
  select jsonb_build_object('account_status', p.account_status, 'status_reason', p.status_reason, 'suspended_at', p.suspended_at)
    into updated_profile from public.user_profiles as p where p.id = target_user_id;
  insert into public.admin_audit_logs (actor_id, action, entity_type, entity_id, before_data, after_data)
  values (auth.uid(), 'account_' || new_status, 'customer', target_user_id::text, old_profile, updated_profile);
end
$$;
revoke all on function public.record_order_status_change() from public, anon, authenticated;
revoke all on function public.record_admin_row_change() from public, anon, authenticated;
revoke all on function public.set_customer_account_status(uuid, text, text) from public, anon;

alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_costs enable row level security;
alter table public.product_images enable row level security;
alter table public.product_variants enable row level security;
alter table public.product_categories enable row level security;
alter table public.inventory enable row level security;
alter table public.user_profiles enable row level security;
alter table public.addresses enable row level security;
alter table public.carts enable row level security;
alter table public.cart_items enable row level security;
alter table public.wishlists enable row level security;
alter table public.wishlist_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;
alter table public.shipments enable row level security;
alter table public.shipment_events enable row level security;
alter table public.order_status_history enable row level security;
alter table public.reviews enable row level security;
alter table public.coupons enable row level security;
alter table public.promotions enable row level security;
alter table public.home_carousel enable row level security;
alter table public.refunds enable row level security;
alter table public.admin_audit_logs enable row level security;
alter table public.order_item_costs enable row level security;
alter table public.team_staff enable row level security;
alter table public.team_activity enable row level security;
alter table public.team_work_items enable row level security;
alter table public.support_inbox enable row level security;
alter table public.team_rewards enable row level security;

do $$
declare
  existing_policy record;
begin
  for existing_policy in
    select policyname, tablename
    from pg_policies
    where schemaname = 'public'
      and tablename = any (array[
        'user_profiles', 'addresses', 'carts', 'cart_items', 'wishlists',
        'wishlist_items', 'orders', 'order_items', 'payments', 'shipments',
        'shipment_events', 'order_status_history', 'refunds'
      ])
  loop
    execute format('drop policy %I on public.%I', existing_policy.policyname, existing_policy.tablename);
  end loop;
end
$$;

drop policy if exists "Public can read categories" on public.categories;
create policy "Public can read categories" on public.categories for select
  using (published or public.is_sova_admin());
drop policy if exists "Admin manages categories" on public.categories;
create policy "Admin manages categories" on public.categories for all to authenticated
  using (public.is_sova_admin()) with check (public.is_sova_admin());

drop policy if exists "Public reads active products" on public.products;
create policy "Public reads active products" on public.products for select
  using ((active and status = 'published') or public.is_sova_admin());
drop policy if exists "Admin manages products" on public.products;
create policy "Admin manages products" on public.products for all to authenticated
  using (public.is_sova_admin()) with check (public.is_sova_admin());

drop policy if exists "Users read own profile" on public.user_profiles;
create policy "Users read own profile" on public.user_profiles for select to authenticated
  using ((id = auth.uid() and public.is_customer_account_active(id)) or public.is_sova_admin());
drop policy if exists "Users insert own profile" on public.user_profiles;
create policy "Users insert own profile" on public.user_profiles for insert to authenticated
  with check (id = auth.uid() and account_status = 'active' and suspended_at is null);
drop policy if exists "Users update own profile" on public.user_profiles;
create policy "Users update own profile" on public.user_profiles for update to authenticated
  using ((id = auth.uid() and public.is_customer_account_active(id)) or public.is_sova_admin())
  with check ((id = auth.uid() and public.is_customer_account_active(id)) or public.is_sova_admin());

drop policy if exists "Users manage own addresses" on public.addresses;
create policy "Users manage own addresses" on public.addresses for all to authenticated
  using ((user_id = auth.uid() and public.is_customer_account_active(user_id)) or public.is_sova_admin())
  with check ((user_id = auth.uid() and public.is_customer_account_active(user_id)) or public.is_sova_admin());

drop policy if exists "Customers and admin read orders" on public.orders;
create policy "Customers and admin read orders" on public.orders for select to authenticated
  using ((user_id = auth.uid() and public.is_customer_account_active(user_id)) or public.is_sova_admin());
drop policy if exists "Admin updates orders" on public.orders;
create policy "Admin updates orders" on public.orders for update to authenticated
  using (public.is_sova_admin()) with check (public.is_sova_admin());

drop policy if exists "Public reads approved reviews" on public.reviews;
create policy "Public reads approved reviews" on public.reviews for select
  using (approved or user_id = auth.uid() or public.is_sova_admin());
drop policy if exists "Signed-in customers submit reviews" on public.reviews;
create policy "Signed-in customers submit reviews" on public.reviews for insert to authenticated
  with check (
    user_id = auth.uid()
    and approved = false
    and order_item_id is not null
    and cardinality(media_urls) <= 5
    and not exists (
      select 1
      from unnest(media_urls) as media_path(path)
      where path not like auth.uid()::text || '/' || order_item_id::text || '/%'
    )
    and exists (
      select 1
      from public.order_items as oi
      join public.orders as o on o.id = oi.order_id
      where oi.id = reviews.order_item_id
        and oi.product_id = reviews.product_id
        and o.user_id = auth.uid()
        and lower(o.status) = 'delivered'
        and lower(o.payment_status) in ('paid', 'captured')
    )
  );
drop policy if exists "Admin manages reviews" on public.reviews;
create policy "Admin manages reviews" on public.reviews for all to authenticated
  using (public.is_sova_admin()) with check (public.is_sova_admin());

drop policy if exists "Public reads active coupons" on public.coupons;
create policy "Public reads active coupons" on public.coupons for select
  using (
    public.is_sova_admin()
    or (
      active
      and (starts_at is null or starts_at <= now())
      and (expires_at is null or expires_at > now())
      and (
        allowed_email is null
        or (
          lower(allowed_email) = lower(auth.jwt() ->> 'email')
          and exists (
            select 1 from public.team_staff as staff
            where lower(staff.email) = lower(allowed_email)
              and staff.active
              and public.is_sova_team_role(staff.department)
          )
        )
      )
    )
  );
drop policy if exists "Admin manages coupons" on public.coupons;
create policy "Admin manages coupons" on public.coupons for all to authenticated
  using (public.is_sova_admin()) with check (public.is_sova_admin());
drop policy if exists "Staff read eligible coupons" on public.coupons;
create policy "Staff read eligible coupons" on public.coupons for select to authenticated
  using (
    active
    and (starts_at is null or starts_at <= now())
    and (expires_at is null or expires_at > now())
    and allowed_email is not null
    and lower(allowed_email) = lower(auth.jwt() ->> 'email')
    and exists (
      select 1 from public.team_staff as staff
      where lower(staff.email) = lower(allowed_email)
        and staff.active
        and public.is_sova_team_role(staff.department)
    )
  );

drop policy if exists "Admin manages team staff" on public.team_staff;
create policy "Admin manages team staff" on public.team_staff for all to authenticated
  using (public.is_sova_admin()) with check (public.is_sova_admin());
drop policy if exists "Team reads permitted activity" on public.team_activity;
create policy "Team reads permitted activity" on public.team_activity for select to authenticated
  using (public.is_sova_admin() or public.is_sova_team_role(department));
drop policy if exists "Admin and team read work items" on public.team_work_items;
create policy "Admin and team read work items" on public.team_work_items for select to authenticated
  using (public.is_sova_admin() or public.is_sova_team_role(department));
drop policy if exists "Team creates own or forwarded items" on public.team_work_items;
create policy "Team creates own or forwarded items" on public.team_work_items for insert to authenticated
  with check (
    public.is_sova_admin()
    or public.is_sova_team_role(department)
    or (department = 'technical' and category = 'forwarded' and public.is_sova_team_role('management'))
  );
drop policy if exists "Team updates own work items" on public.team_work_items;
create policy "Team updates own work items" on public.team_work_items for update to authenticated
  using (public.is_sova_admin() or public.is_sova_team_role(department))
  with check (public.is_sova_admin() or public.is_sova_team_role(department));
drop policy if exists "Team removes own work items" on public.team_work_items;
create policy "Team removes own work items" on public.team_work_items for delete to authenticated
  using (public.is_sova_admin() or public.is_sova_team_role(department));
drop policy if exists "Customers submit support requests" on public.support_inbox;
create policy "Customers submit support requests" on public.support_inbox for insert to anon, authenticated
  with check (true);
drop policy if exists "Management reads support requests" on public.support_inbox;
create policy "Management reads support requests" on public.support_inbox for select to authenticated
  using (public.is_sova_admin() or public.is_sova_team_role('management'));
drop policy if exists "Management updates support requests" on public.support_inbox;
create policy "Management updates support requests" on public.support_inbox for update to authenticated
  using (public.is_sova_admin() or public.is_sova_team_role('management'))
  with check (public.is_sova_admin() or public.is_sova_team_role('management'));
drop policy if exists "Team reads own rewards" on public.team_rewards;
create policy "Team reads own rewards" on public.team_rewards for select to authenticated
  using (
    public.is_sova_admin()
    or (lower(staff_email) = lower(auth.jwt() ->> 'email') and public.is_sova_team_role(department))
  );
drop policy if exists "Admin manages team rewards" on public.team_rewards;
create policy "Admin manages team rewards" on public.team_rewards for all to authenticated
  using (public.is_sova_admin()) with check (public.is_sova_admin());

drop policy if exists "Admin manages private product costs" on public.product_costs;
create policy "Admin manages private product costs" on public.product_costs for all to authenticated
  using (public.is_sova_admin()) with check (public.is_sova_admin());
drop policy if exists "Admin manages private order costs" on public.order_item_costs;
create policy "Admin manages private order costs" on public.order_item_costs for all to authenticated
  using (public.is_sova_admin()) with check (public.is_sova_admin());

drop policy if exists "Public reads published product images" on public.product_images;
create policy "Public reads published product images" on public.product_images for select
  using (exists (select 1 from public.products p where p.id = product_id and p.active and p.status = 'published'));
drop policy if exists "Admin manages product images" on public.product_images;
create policy "Admin manages product images" on public.product_images for all to authenticated
  using (public.is_sova_admin()) with check (public.is_sova_admin());

drop policy if exists "Public reads active variants" on public.product_variants;
create policy "Public reads active variants" on public.product_variants for select
  using (active and exists (select 1 from public.products p where p.id = product_id and p.active and p.status = 'published'));
drop policy if exists "Admin manages variants" on public.product_variants;
create policy "Admin manages variants" on public.product_variants for all to authenticated
  using (public.is_sova_admin()) with check (public.is_sova_admin());

drop policy if exists "Public reads published product categories" on public.product_categories;
create policy "Public reads published product categories" on public.product_categories for select
  using (
    exists (select 1 from public.categories c where c.name = category_name and c.published)
    and exists (select 1 from public.products p where p.id = product_id and p.active and p.status = 'published')
  );
drop policy if exists "Admin manages product categories" on public.product_categories;
create policy "Admin manages product categories" on public.product_categories for all to authenticated
  using (public.is_sova_admin()) with check (public.is_sova_admin());

drop policy if exists "Admin manages inventory" on public.inventory;
create policy "Admin manages inventory" on public.inventory for all to authenticated
  using (public.is_sova_admin()) with check (public.is_sova_admin());
drop policy if exists "Public reads published inventory availability" on public.inventory;
create policy "Public reads published inventory availability" on public.inventory for select to anon, authenticated
  using (exists (
    select 1 from public.products as p
    where p.id = product_id and p.active and p.status = 'published'
  ));

drop policy if exists "Users manage own carts" on public.carts;
create policy "Users manage own carts" on public.carts for all to authenticated
  using ((user_id = auth.uid() and public.is_customer_account_active(user_id)) or public.is_sova_admin())
  with check ((user_id = auth.uid() and public.is_customer_account_active(user_id)) or public.is_sova_admin());
drop policy if exists "Users manage own cart items" on public.cart_items;
create policy "Users manage own cart items" on public.cart_items for all to authenticated
  using (exists (
    select 1 from public.carts c
    where c.id = cart_id
      and ((c.user_id = auth.uid() and public.is_customer_account_active(c.user_id)) or public.is_sova_admin())
  ))
  with check (exists (
    select 1 from public.carts c
    where c.id = cart_id
      and ((c.user_id = auth.uid() and public.is_customer_account_active(c.user_id)) or public.is_sova_admin())
  ));

drop policy if exists "Users manage own wishlists" on public.wishlists;
create policy "Users manage own wishlists" on public.wishlists for all to authenticated
  using ((user_id = auth.uid() and public.is_customer_account_active(user_id)) or public.is_sova_admin())
  with check ((user_id = auth.uid() and public.is_customer_account_active(user_id)) or public.is_sova_admin());
drop policy if exists "Users manage own wishlist items" on public.wishlist_items;
create policy "Users manage own wishlist items" on public.wishlist_items for all to authenticated
  using (exists (
    select 1 from public.wishlists w
    where w.id = wishlist_id
      and ((w.user_id = auth.uid() and public.is_customer_account_active(w.user_id)) or public.is_sova_admin())
  ))
  with check (exists (
    select 1 from public.wishlists w
    where w.id = wishlist_id
      and ((w.user_id = auth.uid() and public.is_customer_account_active(w.user_id)) or public.is_sova_admin())
  ));

drop policy if exists "Customers and admin read order items" on public.order_items;
create policy "Customers and admin read order items" on public.order_items for select to authenticated
  using (exists (
    select 1 from public.orders o
    where o.id = order_id
      and ((o.user_id = auth.uid() and public.is_customer_account_active(o.user_id)) or public.is_sova_admin())
  ));
drop policy if exists "Admin manages order items" on public.order_items;
create policy "Admin manages order items" on public.order_items for all to authenticated
  using (public.is_sova_admin()) with check (public.is_sova_admin());

drop policy if exists "Customers and admin read payments" on public.payments;
create policy "Customers and admin read payments" on public.payments for select to authenticated
  using (exists (
    select 1 from public.orders o
    where o.id = order_id
      and ((o.user_id = auth.uid() and public.is_customer_account_active(o.user_id)) or public.is_sova_admin())
  ));

drop policy if exists "Customers and admin read shipments" on public.shipments;
create policy "Customers and admin read shipments" on public.shipments for select to authenticated
  using (exists (
    select 1 from public.orders o
    where o.id = order_id
      and ((o.user_id = auth.uid() and public.is_customer_account_active(o.user_id)) or public.is_sova_admin())
  ));
drop policy if exists "Admin manages shipments" on public.shipments;
create policy "Admin manages shipments" on public.shipments for all to authenticated
  using (public.is_sova_admin()) with check (public.is_sova_admin());

drop policy if exists "Customers and admin read shipment events" on public.shipment_events;
create policy "Customers and admin read shipment events" on public.shipment_events for select to authenticated
  using (exists (
    select 1 from public.shipments s join public.orders o on o.id = s.order_id
    where s.id = shipment_id
      and ((o.user_id = auth.uid() and public.is_customer_account_active(o.user_id)) or public.is_sova_admin())
  ));
drop policy if exists "Admin manages shipment events" on public.shipment_events;
create policy "Admin manages shipment events" on public.shipment_events for all to authenticated
  using (public.is_sova_admin()) with check (public.is_sova_admin());

drop policy if exists "Customers and admin read order status history" on public.order_status_history;
create policy "Customers and admin read order status history" on public.order_status_history for select to authenticated
  using (exists (
    select 1 from public.orders o
    where o.id = order_id
      and ((o.user_id = auth.uid() and public.is_customer_account_active(o.user_id)) or public.is_sova_admin())
  ));

drop policy if exists "Customers and admin read refunds" on public.refunds;
create policy "Customers and admin read refunds" on public.refunds for select to authenticated
  using (exists (
    select 1 from public.orders o
    where o.id = order_id
      and ((o.user_id = auth.uid() and public.is_customer_account_active(o.user_id)) or public.is_sova_admin())
  ));

drop policy if exists "Public reads active promotions" on public.promotions;
create policy "Public reads active promotions" on public.promotions for select
  using (enabled and starts_at <= now() and ends_at > now());
drop policy if exists "Admin manages promotions" on public.promotions;
create policy "Admin manages promotions" on public.promotions for all to authenticated
  using (public.is_sova_admin()) with check (public.is_sova_admin());

drop policy if exists "Public reads active home carousel" on public.home_carousel;
create policy "Public reads active home carousel" on public.home_carousel for select
  using (active or public.is_sova_admin());
drop policy if exists "Admin manages home carousel" on public.home_carousel;
create policy "Admin manages home carousel" on public.home_carousel for all to authenticated
  using (public.is_sova_admin()) with check (public.is_sova_admin());

drop policy if exists "Admins read audit logs" on public.admin_audit_logs;
create policy "Admins read audit logs" on public.admin_audit_logs for select to authenticated
  using (public.is_sova_admin());

drop trigger if exists audit_categories_changes on public.categories;
create trigger audit_categories_changes after insert or update or delete on public.categories
  for each row execute function public.record_admin_row_change();
drop trigger if exists audit_products_changes on public.products;
create trigger audit_products_changes after insert or update or delete on public.products
  for each row execute function public.record_admin_row_change();
drop trigger if exists audit_promotions_changes on public.promotions;
create trigger audit_promotions_changes after insert or update or delete on public.promotions
  for each row execute function public.record_admin_row_change();
drop trigger if exists audit_home_carousel_changes on public.home_carousel;
create trigger audit_home_carousel_changes after insert or update or delete on public.home_carousel
  for each row execute function public.record_admin_row_change();
drop trigger if exists audit_reviews_changes on public.reviews;
create trigger audit_reviews_changes after insert or update or delete on public.reviews
  for each row execute function public.record_admin_row_change();
drop trigger if exists audit_inventory_changes on public.inventory;
create trigger audit_inventory_changes after insert or update or delete on public.inventory
  for each row execute function public.record_admin_row_change();
drop trigger if exists audit_product_cost_changes on public.product_costs;
create trigger audit_product_cost_changes after insert or update or delete on public.product_costs
  for each row execute function public.record_admin_row_change();
drop trigger if exists audit_variant_changes on public.product_variants;
create trigger audit_variant_changes after insert or update or delete on public.product_variants
  for each row execute function public.record_admin_row_change();
drop trigger if exists audit_coupons_changes on public.coupons;
create trigger audit_coupons_changes after insert or update or delete on public.coupons
  for each row execute function public.record_admin_row_change();
drop trigger if exists audit_product_images_changes on public.product_images;
create trigger audit_product_images_changes after insert or update or delete on public.product_images
  for each row execute function public.record_admin_row_change();
drop trigger if exists audit_product_categories_changes on public.product_categories;
create trigger audit_product_categories_changes after insert or update or delete on public.product_categories
  for each row execute function public.record_admin_row_change();
drop trigger if exists audit_shipments_changes on public.shipments;
create trigger audit_shipments_changes after insert or update or delete on public.shipments
  for each row execute function public.record_admin_row_change();
drop trigger if exists audit_shipment_events_changes on public.shipment_events;
create trigger audit_shipment_events_changes after insert or update or delete on public.shipment_events
  for each row execute function public.record_admin_row_change();

insert into public.categories (name, image_url, sort_order) values
  ('Bags', 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=650&q=80', 1),
  ('Shoes', 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=650&q=80', 2),
  ('Watches', 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=650&q=80', 3),
  ('Accessories', 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=650&q=80', 4),
  ('Clothing', 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=650&q=80', 5),
  ('Pants', 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=650&q=80', 6),
  ('Shirts', 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=650&q=80', 7),
  ('Jackets', 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=650&q=80', 8),
  ('Topwear', 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=650&q=80', 9)
on conflict (name) do update set image_url = coalesce(categories.image_url, excluded.image_url);

insert into public.home_carousel (id, image_url, alt_text, note, sort_order) values
  ('00000000-0000-4000-8000-000000000001', 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1500&q=90', 'A thoughtful everyday fashion edit', 'THE LITTLE THINGS, WELL CHOSEN', 0),
  ('00000000-0000-4000-8000-000000000002', 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1500&q=90', 'A considered clothing collection', 'A LITTLE MORE YOU', 1),
  ('00000000-0000-4000-8000-000000000003', 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1500&q=90', 'Bags selected for everyday', 'MADE FOR THE MOMENTS THAT MATTER', 2),
  ('00000000-0000-4000-8000-000000000004', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1500&q=90', 'A timeless watch detail', 'THOUGHTFUL DESIGN, EVERY DAY', 3)
on conflict (id) do nothing;

insert into public.products (id, title, category, price, original, image, images, tag) values
  ('sv-101', 'The Sunday Carryall', 'Bags', 4290, 5990, 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85', array['https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85'], 'Best seller'),
  ('sv-102', 'Mira Everyday Flats', 'Shoes', 2890, 3790, 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85', array['https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85'], 'Made to move'),
  ('sv-103', 'Solstice Gold Watch', 'Watches', 5490, 7490, 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=85', array['https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=85'], 'A little golden'),
  ('sv-104', 'The Sunday Sunnies', 'Accessories', 1990, 2690, 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85', array['https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85'], 'The Sova edit'),
  ('sv-105', 'Isla Soft-Form Tote', 'Bags', 3690, 4890, 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85', array['https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85'], 'Just for you'),
  ('sv-106', 'Leena Weekend Heels', 'Shoes', 3290, 4490, 'https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=900&q=85', array['https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=900&q=85'], 'Easy elegance'),
  ('sv-107', 'Petal Dial Watch', 'Watches', 4890, 6490, 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=85', array['https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=85'], 'A thoughtful gift'),
  ('sv-108', 'Everyday Mini Crossbody', 'Bags', 2490, 3290, 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=900&q=85', array['https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=900&q=85'], 'Your new plus-one'),
  ('sv-109', 'Sunday Linen Shirt', 'Clothing', 2790, 3790, 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85', array['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85', 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85'], 'Just arrived'),
  ('sv-110', 'Petal Cotton Day Dress', 'Clothing', 3190, 4490, 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85', array['https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85', 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85'], 'Just arrived'),
  ('sv-111', 'Saffron City Satchel', 'Bags', 3890, 5290, 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85', array['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85'], 'Just arrived'),
  ('sv-112', 'Olive Weekender', 'Bags', 4590, 6290, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85', array['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85', 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85'], 'Just arrived'),
  ('sv-113', 'Weekend Court Sneakers', 'Shoes', 2790, 3690, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85', array['https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85', 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85'], 'Just arrived'),
  ('sv-114', 'Petal Strap Sandals', 'Shoes', 2390, 3290, 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85', array['https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85', 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85'], 'Just arrived'),
  ('sv-115', 'Aurelia Everyday Hoops', 'Accessories', 1490, 1990, 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85', array['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85', 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85'], 'Just arrived'),
  ('sv-116', 'Soft Square Sunglasses', 'Accessories', 1790, 2390, 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=900&q=85', array['https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=900&q=85', 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85'], 'Just arrived'),
  ('sv-117', 'Terra Minimal Watch', 'Watches', 4790, 6490, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85', array['https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85', 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=85'], 'Just arrived'),
  ('sv-118', 'The Easy Layer Overshirt', 'Clothing', 3490, 4790, 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85', array['https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85', 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85'], 'Just arrived')
on conflict (id) do nothing;

insert into public.coupons (code, name, description, discount_percent, minimum_purchase)
values ('FIRSTSOVA', 'First Sova order', 'Welcome offer for your first order', 10, 0)
on conflict (code) do nothing;

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-videos', 'product-videos', true, 52428800, array['video/mp4', 'video/webm', 'video/quicktime'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('review-media', 'review-media', false, 52428800, array['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm', 'video/quicktime'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
insert into storage.buckets (id, name, public)
values ('category-images', 'category-images', true), ('promotion-images', 'promotion-images', true), ('home-carousel-images', 'home-carousel-images', true)
on conflict (id) do nothing;

drop policy if exists "Public reads product images" on storage.objects;
create policy "Public reads product images" on storage.objects for select
  using (bucket_id = 'product-images');
drop policy if exists "Admin manages product images" on storage.objects;
create policy "Admin manages product images" on storage.objects for all to authenticated
  using (bucket_id = 'product-images' and public.is_sova_admin())
  with check (bucket_id = 'product-images' and public.is_sova_admin());
drop policy if exists "Public reads product videos" on storage.objects;
create policy "Public reads product videos" on storage.objects for select
  using (bucket_id = 'product-videos');
drop policy if exists "Admin manages product videos" on storage.objects;
create policy "Admin manages product videos" on storage.objects for all to authenticated
  using (bucket_id = 'product-videos' and public.is_sova_admin())
  with check (bucket_id = 'product-videos' and public.is_sova_admin());
drop policy if exists "Read approved review media and own uploads" on storage.objects;
create policy "Read approved review media and own uploads" on storage.objects for select to anon, authenticated
  using (
    bucket_id = 'review-media'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_sova_admin()
      or exists (
        select 1
        from public.reviews as r
        where r.approved
          and name = any(r.media_urls)
      )
    )
  );
drop policy if exists "Verified customers upload review media" on storage.objects;
create policy "Verified customers upload review media" on storage.objects for insert to authenticated
  with check (
    bucket_id = 'review-media'
    and (storage.foldername(name))[1] = auth.uid()::text
    and exists (
      select 1
      from public.order_items as oi
      join public.orders as o on o.id = oi.order_id
      where oi.id::text = (storage.foldername(name))[2]
        and oi.product_id is not null
        and o.user_id = auth.uid()
        and lower(o.status) = 'delivered'
        and lower(o.payment_status) in ('paid', 'captured')
    )
  );
drop policy if exists "Customers delete own review media" on storage.objects;
create policy "Customers delete own review media" on storage.objects for delete to authenticated
  using (
    bucket_id = 'review-media'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
drop policy if exists "Admins delete review media" on storage.objects;
create policy "Admins delete review media" on storage.objects for delete to authenticated
  using (bucket_id = 'review-media' and public.is_sova_admin());
drop policy if exists "Public reads category and promotion images" on storage.objects;
create policy "Public reads category and promotion images" on storage.objects for select
  using (bucket_id in ('category-images', 'promotion-images', 'home-carousel-images'));
drop policy if exists "Admin manages category and promotion images" on storage.objects;
create policy "Admin manages category and promotion images" on storage.objects for all to authenticated
  using (bucket_id in ('category-images', 'promotion-images', 'home-carousel-images') and public.is_sova_admin())
  with check (bucket_id in ('category-images', 'promotion-images', 'home-carousel-images') and public.is_sova_admin());

do $$
begin
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'products') then
    alter publication supabase_realtime add table public.products;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'categories') then
    alter publication supabase_realtime add table public.categories;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'home_carousel') then
    alter publication supabase_realtime add table public.home_carousel;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'reviews') then
    alter publication supabase_realtime add table public.reviews;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'orders') then
    alter publication supabase_realtime add table public.orders;
  end if;
end
$$;

grant usage on schema public to anon, authenticated;
grant select on public.categories, public.products, public.product_images, public.product_categories, public.reviews, public.coupons, public.promotions, public.home_carousel to anon, authenticated;
revoke select on public.product_variants from anon, authenticated;
grant select (id, product_id, sku, size, colour, attributes, price_adjustment, quantity, available_quantity, active, created_at)
  on public.product_variants to anon, authenticated;
grant insert, update, delete on public.categories, public.products, public.product_images, public.product_variants, public.product_categories, public.reviews, public.coupons, public.promotions, public.home_carousel to authenticated;
grant insert, update, delete on public.product_costs, public.order_item_costs to authenticated;
grant select, insert on public.user_profiles to authenticated;
revoke update on public.user_profiles from authenticated;
grant update (full_name, email, phone, alternate_phone, updated_at) on public.user_profiles to authenticated;
grant select, insert, update, delete on public.addresses, public.carts, public.cart_items, public.wishlists, public.wishlist_items to authenticated;
grant select, insert, update on public.orders, public.order_items, public.inventory, public.payments to service_role;
grant select, insert, update on public.shipments, public.shipment_events to service_role;
grant select on public.user_roles to service_role;
grant select, insert, update on public.refunds to service_role;
grant insert on public.admin_audit_logs to service_role;
grant select on public.product_costs, public.order_items, public.order_item_costs, public.payments, public.shipments, public.shipment_events, public.order_status_history, public.refunds, public.admin_audit_logs to authenticated;
revoke select on public.inventory from anon, authenticated;
grant select (product_id, quantity, available_quantity) on public.inventory to anon, authenticated;
revoke insert, update, delete on public.inventory from public, anon, authenticated;
grant insert, update, delete on public.order_items, public.shipments, public.shipment_events to authenticated;
grant select, update on public.orders to authenticated;
grant select, insert, update, delete on public.team_work_items to authenticated;
grant select, insert, update on public.support_inbox to authenticated;
grant insert on public.support_inbox to anon;
grant select on public.team_staff, public.team_activity, public.team_rewards to authenticated;
grant update on public.team_staff to authenticated;
grant execute on function public.is_sova_admin() to anon, authenticated;
revoke all on function public.admin_set_inventory_quantity(text, integer) from public, anon, authenticated;
grant execute on function public.admin_set_inventory_quantity(text, integer) to authenticated;
revoke all on function public.admin_remove_product_variants(text, uuid[]) from public, anon, authenticated;
grant execute on function public.admin_remove_product_variants(text, uuid[]) to authenticated;
revoke all on function public.is_sova_team_role(text) from public, anon;
grant execute on function public.is_sova_team_role(text) to authenticated;
revoke all on function public.team_current_role() from public, anon;
grant execute on function public.team_current_role() to authenticated;
revoke all on function public.log_team_login() from public, anon;
grant execute on function public.log_team_login() to authenticated;
revoke all on function public.create_team_reward(text, integer, integer) from public, anon;
grant execute on function public.create_team_reward(text, integer, integer) to authenticated;
revoke all on function public.record_team_reward_sales(uuid, integer) from public, anon;
grant execute on function public.record_team_reward_sales(uuid, integer) to authenticated;
revoke all on function public.team_finance_metrics() from public, anon;
grant execute on function public.team_finance_metrics() to authenticated;
revoke all on function public.team_outreach_metrics() from public, anon;
grant execute on function public.team_outreach_metrics() to authenticated;
grant execute on function public.is_customer_account_active(uuid) to authenticated;
grant execute on function public.set_customer_account_status(uuid, text, text) to authenticated;
grant execute on function public.create_pending_checkout_order(uuid, uuid, jsonb, text, numeric, numeric) to service_role;
grant execute on function public.release_pending_checkout_order(text, text) to service_role;
grant execute on function public.complete_checkout_payment(text, text, numeric, numeric) to service_role;
grant select on storage.objects to anon, authenticated;
grant insert, update, delete on storage.objects to authenticated;
