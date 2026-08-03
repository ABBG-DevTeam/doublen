-- 로컬 Supabase(`supabase start`/`db reset`) 전용 시드다. 프로덕션에는 손대지
-- 않는다 — `supabase/config.toml`의 `[db.seed]`가 `db reset`에서만 이 파일을
-- 읽는다.
--
-- **테스트 관리자 계정 하나를 만든다.** `double-n-admin`의 Playwright e2e가
-- 이 계정으로 실제 로그인해 인증 플로우를 검증한다(decisions.md [2026-09-09]
-- E2E 항목 — "시드 데이터를 리포에 커밋하면 e2e가 결정론적으로 돈다").
-- 비밀번호를 그대로 커밋해도 되는 이유: 이 계정은 `supabase start`가 띄우는
-- 휘발성 로컬 Docker Postgres에만 존재하고, 프로덕션 Supabase 프로젝트와는
-- 완전히 분리돼 있다.
--
-- auth.users에 직접 INSERT하는 것은 Supabase 로컬 개발에서 흔히 쓰는 패턴이다
-- (Admin API를 쓰려면 service role key로 별도 스크립트가 필요한데, 이 프로젝트는
-- 앱 코드에서 SUPABASE_SERVICE_ROLE_KEY를 쓰지 않기로 했다 — CLAUDE.md §4 DENY.
-- 여기 SQL은 앱 코드가 아니라 시드 스크립트이므로 그 규칙과 무관하지만, 굳이
-- service role 키를 어디에도 등장시키지 않는 이 방식을 택했다).
insert into auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at,
  confirmation_token,
  email_change,
  email_change_token_new,
  recovery_token
) values (
  '00000000-0000-0000-0000-000000000000',
  '11111111-1111-1111-1111-111111111111',
  'authenticated',
  'authenticated',
  'e2e-admin@double-n.test',
  crypt('e2e-test-password-only', gen_salt('bf')),
  now(),
  '{"provider":"email","providers":["email"]}',
  '{}',
  now(),
  now(),
  '',
  '',
  '',
  ''
)
on conflict (id) do nothing;

insert into auth.identities (
  id,
  user_id,
  provider_id,
  identity_data,
  provider,
  last_sign_in_at,
  created_at,
  updated_at
) values (
  '11111111-1111-1111-1111-111111111111',
  '11111111-1111-1111-1111-111111111111',
  '11111111-1111-1111-1111-111111111111',
  format(
    '{"sub":"%s","email":"%s"}',
    '11111111-1111-1111-1111-111111111111',
    'e2e-admin@double-n.test'
  )::jsonb,
  'email',
  now(),
  now(),
  now()
)
on conflict (provider, provider_id) do nothing;

insert into public.admins (user_id, note)
values ('11111111-1111-1111-1111-111111111111', 'e2e 테스트 계정 (로컬 전용)')
on conflict (user_id) do nothing;

-- ─────────────────────────────────────────────────────────────────────────
-- 홈페이지(double-n) e2e용 발행 콘텐츠 픽스처
-- ─────────────────────────────────────────────────────────────────────────
-- **관리자와 홈페이지가 같은 로컬 Supabase 인스턴스를 본다** — 프로덕션에서
-- 관리자가 쓰고 홈페이지가 읽는 관계를 로컬 e2e에서도 그대로 재현한다
-- (2026-09-10, plan.md A-10). 관리자의 CRUD e2e(`announcements.spec.ts` 등)는
-- `E2E test announcement ${Date.now()}` 형태의 동적 제목으로 행을 만들고
-- 테스트 끝에 지우므로, 아래 고정 픽스처(`E2E Fixture ...` 접두사)와 겹치지
-- 않는다 — 두 스위트를 각자 돌려도, 같이 돌려도 안전하다.
insert into public.announcements (id, title, excerpt, body_html, published, published_at)
values
  (
    '22222222-2222-2222-2222-222222222221',
    'E2E Fixture Announcement — Newest',
    'A short excerpt for the newest fixture announcement.',
    '<p>Body of the newest fixture announcement.</p>',
    true,
    '2026-06-02T00:00:00Z'
  ),
  (
    '22222222-2222-2222-2222-222222222222',
    'E2E Fixture Announcement — Older',
    null,
    '<p>Body of the older fixture announcement, with no excerpt.</p>',
    true,
    '2026-06-01T00:00:00Z'
  )
on conflict (id) do nothing;

insert into public.faqs (id, question, answer_html, sort_order, published)
values
  (
    '33333333-3333-3333-3333-333333333331',
    'E2E Fixture FAQ — First',
    '<p>Answer to the first fixture FAQ.</p>',
    0,
    true
  ),
  (
    '33333333-3333-3333-3333-333333333332',
    'E2E Fixture FAQ — Second',
    '<p>Answer to the second fixture FAQ.</p>',
    1,
    true
  )
on conflict (id) do nothing;

insert into public.popups (id, title, body_html, link_url, link_label, published)
values (
  '44444444-4444-4444-4444-444444444441',
  'E2E Fixture Popup',
  '<p>Body of the fixture popup.</p>',
  '/partnership',
  'Learn more',
  true
)
on conflict (id) do nothing;

insert into public.privacy_versions (id, effective_date, body_html, published)
values (
  '55555555-5555-5555-5555-555555555551',
  '2026-06-01',
  '<p>This is the fixture privacy notice body.</p>',
  true
)
on conflict (id) do nothing;
