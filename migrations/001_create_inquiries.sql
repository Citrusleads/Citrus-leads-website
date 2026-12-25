create table if not exists inquiries (
  id integer generated always as identity primary key,
  name text not null,
  company_name text not null,
  phone text not null,
  email text not null,
  service_area text not null,
  monthly_lead_goal integer not null,
  created_at timestamptz not null default now()
);

create index if not exists inquiries_created_at_idx on inquiries (created_at desc);
