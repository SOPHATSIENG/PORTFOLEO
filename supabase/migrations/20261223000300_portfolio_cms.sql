-- Run this file once in the Supabase SQL Editor. Existing collections are preserved.
begin;

do $setup$
begin
if to_regclass('public.portfolio_items') is null then
create schema if not exists private;
create table private.portfolio_admins (
 user_id uuid primary key references auth.users(id) on delete cascade
);
revoke all on private.portfolio_admins from public, anon, authenticated;
alter table private.portfolio_admins enable row level security;

create function public.is_portfolio_admin() returns boolean
language sql stable security definer set search_path = ''
as $$
 select exists(select 1 from private.portfolio_admins where user_id = auth.uid());
$$;
revoke all on function public.is_portfolio_admin() from public, anon;
grant execute on function public.is_portfolio_admin() to authenticated;

create table public.portfolio_items (
 id integer generated always as identity primary key,
 kind text not null check (kind in ('project','certificate','award','photo')),
 title text not null check (length(trim(title)) between 1 and 150),
 description text not null default '',
 category text not null default '',
 tags text[] not null default '{}',
 image text not null default '' check (image = '' or image ~ '^(/[^/[:space:]\\]|https://[^/[:space:]])'),
 link text not null default '' check (link = '' or link ~ '^https://[^/[:space:]]'),
 "demoLink" text not null default '' check ("demoLink" = '' or "demoLink" ~ '^https://[^/[:space:]]'),
 position integer not null check (position > 0),
 published boolean not null default false,
 check (kind = 'project' or image <> ''),
 check (kind <> 'photo' or position <= 9)
);
create unique index photo_slot on public.portfolio_items(position) where kind='photo';
alter table public.portfolio_items enable row level security;
revoke all on public.portfolio_items from public, anon, authenticated;
grant select on public.portfolio_items to anon, authenticated;
grant insert, update, delete on public.portfolio_items to authenticated;
create policy published_read on public.portfolio_items for select to anon, authenticated using (published);
create policy admin_manage on public.portfolio_items for all to authenticated
 using ((select public.is_portfolio_admin())) with check ((select public.is_portfolio_admin()));

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('portfolio-media','portfolio-media',true,524288,array['image/jpeg','image/png','image/webp']);

insert into public.portfolio_items(kind,title,position,image,description,category,tags,link,"demoLink",published) values
('project','Nissaet',1,'/nissaet__.webp','A Cambodian internship platform with matching, notifications and separate dashboards for students and companies.','fullstack',array['React','Node.js','MySQL','Express'],'https://github.com/SOPHATSIENG/Nissaet__FInd__Internship.git','https://vc1-nissaet.vercel.app/',true),
('project','E-commerce platform',2,'/P1.jpg','A Vue storefront paired with a Laravel backend for a full-stack e-commerce project.','fullstack',array['Vue.js','Laravel','MySQL','Postman'],'https://github.com/SOPHATSIENG/Laravel-backend-fanal-laravel.git','',true),
('project','Weather dashboard',3,'','A team weather app with interactive charts and locally saved preferences.','frontend',array['HTML & CSS','JavaScript','bootstrap 5'],'https://github.com/sreyroth1/Weather-Project-C8.git','https://mapweather.vercel.app/',true),
('project','Inventory manager',4,'','A Flask inventory tracker built independently in two weeks.','fullstack',array['Python','Flask APIs','HTML5 & CSS','MySQL'],'https://github.com/SOPHATSIENG/Inventory-Management-System.git','',true),
('project','Online storefront',5,'/e-commerce.webp','A responsive storefront built with Sass and Bootstrap for a four-week design assignment.','frontend',array['HTML5 & CSS','bootstrap 5','SASS'],'https://github.com/SOPHATSIENG/PROJECT-WEB-PHAT.git','https://project-web-phat-h9hy.vercel.app/',true),
('project','Learning platform',6,'/1.webp','A course interface with video lessons, quizzes and progress tracking.','frontend',array['HTML5 & CSS','bootstrap 5'],'https://github.com/SOPHATSIENG/SOPHAT-WEB-0.5.git','https://sophat-web-0-5.vercel.app/',true),
('project','Figma prototype',7,'/2.webp','A four-week interface prototyping project with a team of three.','design',array['Figma'],'','https://www.figma.com/design/weTgDWDJUDiN1AOrUdt8FZ/Untitled?node-id=39-34&p=f',true);

insert into public.portfolio_items(kind,title,position,image,published) values
('photo','Landscape 1',1,'/examples/10.jpg',true),
('photo','Landscape 2',2,'/examples/15.jpg',true),
('photo','Landscape 3',3,'/examples/29.jpg',true),
('photo','Landscape 4',4,'/examples/49.jpg',true),
('photo','Landscape 5',5,'/examples/57.jpg',true),
('photo','Landscape 6',6,'/examples/1015.jpg',true),
('photo','Landscape 7',7,'/examples/1018.jpg',true),
('photo','Landscape 8',8,'/examples/1036.jpg',true),
('photo','Landscape 9',9,'/examples/1043.jpg',true);
end if;

if to_regclass('public.portfolio_hero') is null then
create table public.portfolio_hero (
  id integer primary key default 1 check (id = 1),
  badge text not null check (length(trim(badge)) between 1 and 60),
  name text not null check (length(trim(name)) between 1 and 32),
  highlight text not null check (length(highlight) <= 32),
  role text not null check (length(trim(role)) between 1 and 80),
  location text not null check (length(location) <= 60)
);

insert into public.portfolio_hero (badge, name, highlight, role, location)
values ('Available for internships', 'Sieng', 'Sophat', 'Full-stack developer', 'in Cambodia');

alter table public.portfolio_hero enable row level security;
revoke all on public.portfolio_hero from public, anon, authenticated;
grant select on public.portfolio_hero to anon, authenticated;
grant update (badge, name, highlight, role, location) on public.portfolio_hero to authenticated;
create policy hero_read on public.portfolio_hero for select to anon, authenticated using (true);
create policy hero_edit on public.portfolio_hero for update to authenticated
  using ((select public.is_portfolio_admin()))
  with check ((select public.is_portfolio_admin()));
end if;
end
$setup$;

alter table public.portfolio_hero add column if not exists cv_file text
  check (cv_file ~ '^[0-9a-f-]{36}[.]pdf$');
alter table public.portfolio_hero add column if not exists cv_version uuid;
grant update (cv_file,cv_version) on public.portfolio_hero to authenticated;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('portfolio-cv','portfolio-cv',true,2097152,array['application/pdf'])
on conflict (id) do nothing;

-- Keep existing files intact when upgrading earlier installations.
update storage.buckets set file_size_limit = 524288 where id = 'portfolio-media';
update storage.buckets set file_size_limit = 2097152 where id = 'portfolio-cv';

-- Count all versions, including uploads no longer referenced by a row.
create or replace function private.can_upload_portfolio(target text)
returns boolean language plpgsql stable security definer set search_path = ''
as $$
declare
  max_files integer := case target when 'portfolio-media' then 1000 else 0 end;
begin
  if max_files = 0 or not public.is_portfolio_admin() then return false; end if;
  return (select count(*) from storage.objects where bucket_id = target) < max_files;
end;
$$;
revoke all on function private.can_upload_portfolio(text) from public, anon;
grant execute on function private.can_upload_portfolio(text) to authenticated;

drop policy if exists portfolio_upload on storage.objects;
drop policy if exists portfolio_cv_upload on storage.objects;
create policy portfolio_upload on storage.objects for insert to authenticated
  with check (bucket_id = 'portfolio-media'
              and private.can_upload_portfolio(bucket_id));

-- Reuse the active UUID, including on installations with an existing CV.
create or replace function private.current_cv_path()
returns text language sql stable security definer set search_path = ''
as $$
  select coalesce(cv_file, '00000000-0000-4000-8000-000000000001.pdf')
  from public.portfolio_hero where id=1;
$$;
revoke all on function private.current_cv_path() from public, anon;
grant execute on function private.current_cv_path() to authenticated;
drop policy if exists cv_read on storage.objects;
drop policy if exists cv_replace on storage.objects;
drop policy if exists cv_cleanup on storage.objects;
create policy cv_read on storage.objects for select to authenticated
  using (bucket_id='portfolio-cv' and (select public.is_portfolio_admin()));
create policy portfolio_cv_upload on storage.objects for insert to authenticated
  with check (bucket_id='portfolio-cv' and name=private.current_cv_path()
              and (select public.is_portfolio_admin()));
create policy cv_replace on storage.objects for update to authenticated
  using (bucket_id='portfolio-cv' and name=private.current_cv_path()
         and (select public.is_portfolio_admin()))
  with check (bucket_id='portfolio-cv' and name=private.current_cv_path()
              and (select public.is_portfolio_admin()));
create policy cv_cleanup on storage.objects for delete to authenticated
  using (bucket_id='portfolio-cv' and name<>private.current_cv_path()
         and name ~ '^[0-9a-f-]{36}[.]pdf$' and (select public.is_portfolio_admin()));

commit;
