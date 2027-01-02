-- Run this once in the SQL Editor of the Supabase project used by the site.
-- It repairs the inventory write path without granting direct table writes to browser users.
begin;

do $$
begin
  if to_regclass('public.inventory') is null then
    raise exception 'public.inventory is missing; run supabase-setup.sql first';
  end if;
  if to_regprocedure('public.is_sova_admin()') is null then
    raise exception 'public.is_sova_admin() is missing; run supabase-setup.sql first';
  end if;
end
$$;

alter table public.inventory add column if not exists quantity integer not null default 0;
alter table public.inventory add column if not exists reserved integer not null default 0;
alter table public.inventory add column if not exists available_quantity integer generated always as (quantity - reserved) stored;
alter table public.inventory add column if not exists updated_at timestamptz not null default now();
alter table public.inventory enable row level security;

drop policy if exists "Admin manages inventory" on public.inventory;
create policy "Admin manages inventory" on public.inventory for all to authenticated
  using (public.is_sova_admin()) with check (public.is_sova_admin());

drop policy if exists "Public reads published inventory availability" on public.inventory;
create policy "Public reads published inventory availability" on public.inventory for select to anon, authenticated
  using (exists (
    select 1 from public.products as p
    where p.id = product_id and p.active and p.status = 'published'
  ));

grant usage on schema public to anon, authenticated;
grant execute on function public.is_sova_admin() to authenticated;
grant select (product_id, quantity, available_quantity) on public.inventory to anon, authenticated;
revoke insert, update, delete on public.inventory from public, anon, authenticated;
grant select, insert, update on public.inventory to service_role;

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

revoke all on function public.admin_set_inventory_quantity(text, integer) from public, anon, authenticated;
grant execute on function public.admin_set_inventory_quantity(text, integer) to authenticated;

notify pgrst, 'reload schema';
commit;

select
  has_function_privilege('authenticated', 'public.admin_set_inventory_quantity(text,integer)', 'EXECUTE') as admin_rpc_is_available,
  has_column_privilege('authenticated', 'public.inventory', 'quantity', 'SELECT') as inventory_quantity_is_readable,
  has_column_privilege('authenticated', 'public.inventory', 'available_quantity', 'SELECT') as available_quantity_is_readable;
