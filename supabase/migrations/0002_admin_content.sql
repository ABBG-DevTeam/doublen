-- 관리자(`double-n-admin`)가 쓰고 이 사이트가 읽는 콘텐츠 4종 + 관리자 화이트리스트
--
-- 실행 방법: Supabase 대시보드 > SQL Editor에 이 파일 내용을 붙여넣고 실행한다.
-- **실행은 사람만 한다** (CLAUDE.md §4 — DB 스키마/RLS 변경은 ASK 대상).
-- 0001과 같은 프로젝트에 올린다. 관리자 앱은 같은 Supabase 프로젝트를 공유한다.
--
-- 왜 SQL이 관리자 리포가 아니라 여기 있는가: `schema.test.ts`가 이 파일에서
-- 길이 상한을 읽어 Zod와 대조하는 센서 방식을 쓰기 때문이다
-- (decisions.md [2026-09-09] 분리 항목의 비용 3번).

-- ─────────────────────────────────────────────────────────────────────────
-- 0. 공통 — updated_at 자동 갱신
-- ─────────────────────────────────────────────────────────────────────────
-- 앱이 직접 `updated_at`을 넣게 두면 빠뜨린 경로에서 조용히 거짓이 된다.
-- 트리거로 두면 어느 경로로 들어와도 참이다.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ─────────────────────────────────────────────────────────────────────────
-- 1. admins — 관리자 화이트리스트
-- ─────────────────────────────────────────────────────────────────────────
-- 쓰기 권한의 단일 근거다. `to authenticated`로만 정책을 걸면 **아무나 가입해
-- 사이트 공지에 글을 올릴 수 있다** (decisions.md [2026-09-09] 인증 항목).
-- 이중 방어의 나머지 절반은 **대시보드에서 이메일 signup을 끄는 것**이고,
-- 그건 SQL로 할 수 없다. 이 파일을 실행할 때 같이 해야 한다.
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),

  -- 사람이 대시보드에서 "이게 누구지"를 알아보기 위한 메모. 이메일 사본을
  -- 두지 않은 이유는 auth.users의 값과 갈릴 수 있기 때문이다.
  note text check (char_length(note) <= 120)
);

alter table public.admins enable row level security;

grant select on public.admins to authenticated;

-- ⚠ 이 정책이 없으면 아래 콘텐츠 테이블의 쓰기가 **전부 막힌다.**
-- RLS는 정책 표현식 안의 서브쿼리에도 적용되므로, `admins`에 SELECT 정책이
-- 없으면 `exists (select 1 from admins ...)`가 관리자에게도 항상 false가 된다.
-- 증상이 "권한 오류"가 아니라 "저장 버튼이 아무 일도 하지 않음"으로 나타나서
-- 원인을 찾기 어렵다. decisions.md는 정책 표현식만 적어뒀고, 그것만으로는
-- 동작하지 않는다.
create policy "Admins can see their own whitelist row"
  on public.admins
  for select
  to authenticated
  using (user_id = (select auth.uid()));

-- **INSERT / UPDATE / DELETE 정책은 일부러 만들지 않는다.**
-- 관리자가 앱에서 다른 관리자를 추가할 수 없어야 한다 — 계정 하나가 털리면
-- 권한이 번식하는 경로가 된다. 관리자 추가는 대시보드에서 사람이 한다
-- (대시보드는 service role이라 RLS를 우회한다).

-- ─────────────────────────────────────────────────────────────────────────
-- 2. announcements — 공지사항 (사이트의 /news)
-- ─────────────────────────────────────────────────────────────────────────
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  -- 길이 상한은 관리자 앱의 Zod 스키마와 **같은 값**이어야 한다. 어긋나면
  -- 앱이 통과시킨 값을 DB가 거절해 작성자가 쓴 글이 사라진다.
  title text not null check (char_length(title) between 1 and 160),

  -- 목록에 쓰는 요약. 비어 있으면 NULL로 들어온다.
  excerpt text check (char_length(excerpt) <= 300),

  -- **sanitize-html을 통과한 HTML만 들어온다** (관리자 리포 §16).
  -- DB는 그 사실을 강제할 수 없다 — 유일한 유입 경로가 admins 쓰기 정책이라는
  -- 것이 보장의 근거다. 그래서 아래 쓰기 정책을 넓히면 안 된다.
  body_html text not null check (char_length(body_html) between 1 and 20000),

  published boolean not null default false,

  -- 발행 시점. 목록 정렬과 화면 표시에 쓴다. 발행할 때 앱이 채운다.
  -- created_at을 쓰지 않는 이유는 초안을 오래 두고 나중에 발행하는 경우
  -- 순서가 뒤집히기 때문이다.
  published_at timestamptz,

  -- 발행됐는데 발행 시점이 없는 상태를 DB가 거절한다. 목록 정렬 기준이
  -- NULL이면 그 글만 조용히 사라지거나 맨 끝으로 밀린다.
  constraint announcements_published_needs_date
    check (not published or published_at is not null)
);

create trigger announcements_set_updated_at
  before update on public.announcements
  for each row execute function public.set_updated_at();

-- slug(주소용 문자열)는 **넣지 않았다.** 지금 계획된 화면은 목록 페이지
-- (plan.md A-3)뿐이고, 상세 페이지가 실제로 필요해지면 0003에서 추가한다.
-- 쓰지 않는 컬럼은 관리자 폼에 빈 칸으로 남아 "뭘 넣어야 하지"를 만든다.

-- ─────────────────────────────────────────────────────────────────────────
-- 3. faqs
-- ─────────────────────────────────────────────────────────────────────────
create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  question text not null check (char_length(question) between 1 and 200),
  answer_html text not null check (char_length(answer_html) between 1 and 8000),

  -- FAQ는 시간순이 아니라 **사람이 정한 순서**로 읽힌다. 파트너가 가장 먼저
  -- 궁금해할 것을 위에 둔다. 같은 값이면 created_at으로 정렬한다.
  sort_order integer not null default 0,

  published boolean not null default false
);

create trigger faqs_set_updated_at
  before update on public.faqs
  for each row execute function public.set_updated_at();

-- 카테고리 분류는 넣지 않았다. FAQ가 20개를 넘어 한 목록으로 읽기 어려워지면
-- 그때 추가한다 — 지금 넣으면 항목마다 분류를 고르게 만들면서 얻는 게 없다.

-- ─────────────────────────────────────────────────────────────────────────
-- 4. popups — 사이트 전역 팝업 모달
-- ─────────────────────────────────────────────────────────────────────────
create table if not exists public.popups (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  title text not null check (char_length(title) between 1 and 120),
  body_html text not null check (char_length(body_html) between 1 and 4000),

  -- CTA. 둘 다 선택이지만 **하나만 있으면 반쪽 버튼이 된다** — 라벨 없는
  -- 링크는 그릴 수 없고, 링크 없는 라벨은 누를 데가 없다.
  link_url text check (char_length(link_url) <= 500),
  link_label text check (char_length(link_label) <= 60),
  constraint popups_link_needs_both
    check ((link_url is null) = (link_label is null)),

  -- 노출 기간. NULL이면 "제한 없음"이다.
  starts_at timestamptz,
  ends_at timestamptz,
  constraint popups_period_ordered
    check (starts_at is null or ends_at is null or starts_at < ends_at),

  published boolean not null default false
);

create trigger popups_set_updated_at
  before update on public.popups
  for each row execute function public.set_updated_at();

-- **"한 번에 하나만 노출"을 DB 제약으로 걸지 않았다.** 노출 규칙(세션당 1회
-- 등)의 스펙이 아직 DESIGN.md에 없다 (plan.md A-5). 규칙이 정해지기 전에
-- 제약을 걸면 스펙이 SQL에 숨는다. 지금은 사이트 쪽 조회가 "조건에 맞는 것
-- 중 최신 1건"을 고르는 방식으로 처리한다.

-- ─────────────────────────────────────────────────────────────────────────
-- 5. privacy_versions — 개인정보처리방침 (insert-only, 버전 누적)
-- ─────────────────────────────────────────────────────────────────────────
-- 다른 셋과 다르게 **덮어쓰지 않는다.** 코드에 있을 때는 git이 개정 이력을
-- 기록했고, DB로 옮기면서 그걸 잃으면 실제 손실이다 — 개인정보처리방침은
-- 개정 시점을 남겨야 하는 문서다 (decisions.md [2026-09-09] /privacy 항목).
create table if not exists public.privacy_versions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),

  -- 사이트에 "Last updated"로 표시하는 날짜. 작성 시점(created_at)과 다를 수
  -- 있어서 따로 둔다. **unique를 걸지 않았다** — insert-only라 오타가 난
  -- 날짜를 고칠 방법이 없고, 같은 날 두 번 고치는 것을 막을 이유도 없다.
  -- 최신 버전은 (effective_date desc, created_at desc) 첫 행이다.
  effective_date date not null,

  body_html text not null check (char_length(body_html) between 1 and 60000),

  published boolean not null default false
);

-- updated_at도, 갱신 트리거도 없다. 이 테이블의 행은 바뀌지 않는다.

-- ─────────────────────────────────────────────────────────────────────────
-- 6. RLS — 읽기는 발행된 것만 공개, 쓰기는 admins만
-- ─────────────────────────────────────────────────────────────────────────
alter table public.announcements enable row level security;
alter table public.faqs enable row level security;
alter table public.popups enable row level security;
alter table public.privacy_versions enable row level security;

grant select on public.announcements, public.faqs, public.popups,
               public.privacy_versions to anon, authenticated;
grant insert, update, delete on public.announcements, public.faqs,
               public.popups to authenticated;
grant insert on public.privacy_versions to authenticated;

-- 읽기: 발행된 것만. 초안(`published = false`)은 파트너에게 보이지 않는다.
-- `anon`을 포함하는 이유는 사이트에 로그인이 없어서다.
create policy "Anyone can read published announcements"
  on public.announcements for select to anon, authenticated
  using (published);

create policy "Anyone can read published faqs"
  on public.faqs for select to anon, authenticated
  using (published);

create policy "Anyone can read published popups"
  on public.popups for select to anon, authenticated
  using (published);

create policy "Anyone can read published privacy versions"
  on public.privacy_versions for select to anon, authenticated
  using (published);

-- 관리자 읽기: 초안까지 본다. 위 정책과 OR로 합쳐지므로 발행분도 보인다.
create policy "Admins can read all announcements"
  on public.announcements for select to authenticated
  using (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));

create policy "Admins can read all faqs"
  on public.faqs for select to authenticated
  using (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));

create policy "Admins can read all popups"
  on public.popups for select to authenticated
  using (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));

create policy "Admins can read all privacy versions"
  on public.privacy_versions for select to authenticated
  using (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));

-- 쓰기: admins 화이트리스트만. `with check`와 `using`을 **둘 다** 준다 —
-- `using`만 주면 관리자가 아닌 행을 못 고치는 것까지는 되지만, `with check`가
-- 없으면 UPDATE 후 상태 검사가 빠진다.
create policy "Admins can write announcements"
  on public.announcements for all to authenticated
  using (exists (select 1 from public.admins a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));

create policy "Admins can write faqs"
  on public.faqs for all to authenticated
  using (exists (select 1 from public.admins a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));

create policy "Admins can write popups"
  on public.popups for all to authenticated
  using (exists (select 1 from public.admins a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));

-- privacy_versions는 **INSERT만** 준다. UPDATE/DELETE 정책이 없으므로 관리자도
-- 과거 버전을 고치거나 지울 수 없다 — 그게 이 테이블의 존재 이유다.
create policy "Admins can add a privacy version"
  on public.privacy_versions for insert to authenticated
  with check (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));

-- 인덱스는 아직 만들지 않는다. 공지는 연 단위로 수십 건, FAQ·팝업은 한 화면
-- 분량이라 순차 스캔으로 충분하다. 0001과 같은 판단이다.

-- ─────────────────────────────────────────────────────────────────────────
-- 실행 후 사람이 해야 하는 것 (SQL로 할 수 없다)
-- ─────────────────────────────────────────────────────────────────────────
-- 1. Authentication > Providers > Email에서 **"Enable email signup"을 끈다.**
--    끄지 않으면 아무나 가입할 수 있고, 그 계정은 admins에 없어서 쓰기는 막히지만
--    이중 방어의 절반이 비어 있는 상태가 된다.
-- 2. Authentication > Users에서 본사 계정을 **직접 생성**한다.
-- 3. 그 계정의 user_id를 admins에 넣는다:
--      insert into public.admins (user_id, note) values ('<uuid>', '<담당자 메모>');
-- 4. 관리자 앱으로 로그인해 공지 초안을 하나 만들어 보고, 로그아웃 상태의
--    사이트에서 **그 초안이 보이지 않는지** 확인한다. 이 확인을 건너뛰면
--    published 필터가 뒤집혀 있어도 알 수 없다.
