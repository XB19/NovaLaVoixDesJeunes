-- =====================================================
-- NOVA La Voix des Jeunes — Schéma Supabase
-- À exécuter dans : Supabase Dashboard -> SQL Editor
-- =====================================================

create table if not exists public.demandes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nom_complet text not null,
  age integer not null check (age between 10 and 35),
  telephone text not null,
  email text,
  ville text not null,
  membre_cdej boolean not null default false,
  cdej text,
  categorie text not null,
  description text not null,
  lien text,
  motivation text,
  statut text not null default 'nouvelle'
    check (statut in ('nouvelle', 'en_cours', 'retenue', 'refusee', 'filmee'))
);

-- Sécurité : les visiteurs peuvent uniquement ENVOYER une demande.
-- Personne ne peut lire les demandes depuis le site public
-- (l'équipe NOVA les consulte dans le tableau Supabase).
alter table public.demandes enable row level security;

create policy "Tout le monde peut soumettre une demande"
  on public.demandes
  for insert
  to anon
  with check (true);
