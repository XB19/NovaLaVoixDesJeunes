-- =====================================================
-- NOVA — Accès ADMIN (à exécuter dans SQL Editor,
-- APRÈS schema.sql)
-- Donne aux membres de l'équipe CONNECTÉS le droit de
-- lire, modifier et supprimer les demandes.
-- =====================================================

create policy "Equipe connectee peut lire"
  on public.demandes
  for select
  to authenticated
  using (true);

create policy "Equipe connectee peut modifier"
  on public.demandes
  for update
  to authenticated
  using (true)
  with check (true);

create policy "Equipe connectee peut supprimer"
  on public.demandes
  for delete
  to authenticated
  using (true);

-- Permet aussi aux membres CONNECTÉS d'envoyer une demande
-- (sinon le formulaire échoue quand on est connecté en admin
-- dans le même navigateur)
create policy "Equipe connectee peut aussi soumettre"
  on public.demandes
  for insert
  to authenticated
  with check (true);

-- =====================================================
-- ENSUITE, 2 réglages dans le Dashboard Supabase :
--
-- 1) Créer les comptes de l'équipe :
--    Authentication -> Users -> Add user -> Create new user
--    (mets "Auto Confirm User" sur ON)
--
-- 2) IMPORTANT — Empêcher les inconnus de créer un compte :
--    Authentication -> Sign In / Up  (ou "Providers")
--    -> désactive "Allow new users to sign up"
-- =====================================================
