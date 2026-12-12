-- Supabase → SQL Editor ga qo'yib, Run bosing (bir marta).
create table public.transactions (
    id bigint generated always as identity primary key,
    user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
    izoh text not null,
    turi text not null check (turi in ('Daromad', 'Xarajat')),
    kategoriya text not null,
    sana text not null,
    summa bigint not null check (summa > 0)
);
alter table public.transactions enable row level security;
create policy "faqat o'zining yozuvlari" on public.transactions
    for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
