-- Create the table
create table messages (
  id uuid default gen_random_uuid() primary key,
  address text not null,
  message text not null,
  tx_hash text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table messages enable row level security;

-- Policy: Everyone can read
create policy "Public messages are viewable by everyone."
  on messages for select
  using ( true );

-- Policy: Everyone can insert (since we verify on-chain or just allow open guestbook for workshop simplicity)
-- Ideally, you'd use an Edge Function to verify the signature/tx on-chain before inserting.
-- For this workshop crash course, we'll allow public inserts but frontend will only call this after tx success.
create policy "Public interaction allowed for workshop."
  on messages for insert
  with check ( true );
