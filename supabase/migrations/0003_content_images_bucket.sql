-- 관리자 에디터의 이미지 첨부용 Storage 버킷 + RLS
--
-- 실행 방법: Supabase 대시보드 > SQL Editor에 이 파일 내용을 붙여넣고 실행한다.
-- **실행은 사람만 한다** (CLAUDE.md §4 — DB 스키마/RLS 변경은 ASK 대상).
-- 0001·0002와 같은 프로젝트에 올린다.
--
-- 관리자가 공지·FAQ·팝업·개인정보처리방침 본문에 이미지를 넣을 수 있게
-- 한다(double-n-admin B-6 후속, 5세션 사용자 요청). 버킷은 **공개
-- 읽기**다 — 파트너가 보는 공개 페이지에 그대로 렌더되는 이미지라 숨길
-- 것이 없고, 숨기면 사이트에서 이미지가 안 보인다.

-- ─────────────────────────────────────────────────────────────────────────
-- 1. 버킷
-- ─────────────────────────────────────────────────────────────────────────
-- 5MB 제한 + 이미지 mime 타입만 허용한다. 둘 다 버킷 설정에서 강제되므로
-- 앱 코드가 실수로 다른 파일을 올려도 여기서 막힌다.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'content-images',
  'content-images',
  true,
  5242880, -- 5MB
  array['image/png', 'image/jpeg', 'image/webp', 'image/gif']
)
on conflict (id) do nothing;

-- ─────────────────────────────────────────────────────────────────────────
-- 2. RLS — 읽기는 전체 공개, 쓰기·삭제는 admins만
-- ─────────────────────────────────────────────────────────────────────────
-- `0002_admin_content.sql`의 콘텐츠 테이블과 같은 이중 방어 패턴이다 —
-- `admins` 화이트리스트 + 여기 정책. `storage.objects`는 Supabase가
-- 관리하는 테이블이라 이 프로젝트의 실행 역할이 소유자가 아니고,
-- `alter table ... enable row level security`를 시도하면 "must be owner"
-- 에러가 난다(로컬 `supabase db reset`으로 실제로 겪음) — 이미 RLS가
-- 켜져 있는 상태로 제공되므로 여기서 다시 켤 필요도 없다.
create policy "Anyone can view content images"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'content-images');

create policy "Admins can upload content images"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'content-images'
    and exists (select 1 from public.admins a where a.user_id = (select auth.uid()))
  );

create policy "Admins can delete content images"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'content-images'
    and exists (select 1 from public.admins a where a.user_id = (select auth.uid()))
  );

-- UPDATE 정책은 두지 않는다 — 이미지 교체는 새로 올리고 옛 파일을 지우는
-- 방식으로 충분하고, 같은 경로에 다른 내용을 덮어쓰게 하면 URL은 그대로인데
-- 내용만 바뀌는 캐시 문제(브라우저·CDN이 옛 이미지를 계속 보여줌)가 생긴다.
