-- 관리자에게 파트너십 문의 삭제 권한과 계정별 읽음 추적을 추가한다
--
-- 실행 방법: Supabase 대시보드 > SQL Editor에 이 파일 내용을 붙여넣고 실행한다.
-- **실행은 사람만 한다** (CLAUDE.md §4 — DB 마이그레이션은 ASK 대상).
--
-- `0004_partnership_inquiries_admin_read.sql`은 "UPDATE/DELETE 정책은 여전히
-- 만들지 않는다 — 관리자 화면도 읽기 전용이다"라고 적어뒀다. 그 방침을
-- 여기서 뒤집는다(사용자 결정, 2026-09-11 — 관리자가 문의를 삭제할 수 있어야
-- 하고, 계정별로 읽음/안읽음을 관리할 수 있어야 한다).

-- ── 삭제 권한 ──────────────────────────────────────────────────────────
-- `0002_admin_content.sql`의 콘텐츠 테이블들은 insert/update/delete를
-- `for all` 정책 하나로 묶었지만, 이 테이블은 admin이 insert/update할 일이
-- 없으므로(공개 폼만 insert한다) delete 단독 정책을 쓴다 — 같은 스타일이
-- `0003_content_images_bucket.sql`의 storage 삭제 정책에 이미 있다.
grant delete on public.partnership_inquiries to authenticated;

create policy "Admins can delete partnership inquiries"
  on public.partnership_inquiries for delete to authenticated
  using (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));

-- ── 계정별 읽음 상태 ───────────────────────────────────────────────────
-- `auth.users(id)`를 직접 참조하지 않고 `public.admins(user_id)`를 참조한다 —
-- 관리자 화이트리스트에서 빠지면 그 사람의 읽음 기록도 같이 정리되는 편이
-- 맞고, 이 스키마의 다른 모든 권한 판정이 admins를 거쳐가는 것과도 일관된다.
create table if not exists public.partnership_inquiry_reads (
  inquiry_id uuid not null references public.partnership_inquiries (id) on delete cascade,
  user_id uuid not null references public.admins (user_id) on delete cascade,
  read_at timestamptz not null default now(),
  primary key (inquiry_id, user_id)
);

alter table public.partnership_inquiry_reads enable row level security;

grant select, insert, delete on public.partnership_inquiry_reads to authenticated;

-- 각 관리자는 자기 읽음 기록만 보고/쓰고/지울 수 있다. update 정책은 만들지
-- 않는다 — "읽음"은 이 테이블에 행을 insert하는 것으로, "안읽음으로 표시"는
-- 그 행을 delete하는 것으로 표현하면 update가 필요 없어진다.
create policy "Admins manage their own inquiry read state"
  on public.partnership_inquiry_reads for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
