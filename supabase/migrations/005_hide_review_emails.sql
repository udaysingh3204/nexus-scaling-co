-- ============================================================
-- KLENTEC — Stop exposing reviewer emails to the public
--
-- Why: public.reviews has a "Anyone can view reviews" SELECT policy
-- (needed for the testimonials pages), and the anon role had
-- table-wide SELECT, so anyone holding the public anon key could read
-- every reviewer's email address straight from the API.
--
-- Fix: anonymous visitors may read only the columns the site shows.
-- Signed-in admins (authenticated role) keep full access, so the
-- admin Reviews page still sees emails. Inserts are unaffected —
-- the review form only needs INSERT, and it now returns just the id.
-- ============================================================

revoke select on public.reviews from anon;
grant select (id, name, rating, review_text, created_at) on public.reviews to anon;
