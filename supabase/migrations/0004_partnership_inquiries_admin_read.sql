-- 관리자에게 파트너십 문의 읽기 권한을 연다
--
-- 실행 방법: Supabase 대시보드 > SQL Editor에 이 파일 내용을 붙여넣고 실행한다.
-- **실행은 사람만 한다** (CLAUDE.md §4 — DB 마이그레이션은 ASK 대상).
--
-- `0001_partnership_inquiries.sql`은 "SELECT 정책을 일부러 만들지 않는다"고
-- 적었다 — 그때는 `to authenticated`만으로 정책을 걸면 **아무나 가입해서**
-- 브라우저의 publishable key로 다른 파트너의 이메일·회사명·문의 내용을
-- 전부 읽을 수 있었기 때문이다(Supabase Auth 기본값은 이메일 signup이
-- 열려 있음). 그 문서의 "뒤집을 때 반드시 함께 해야 하는 것"은 **가입 차단
-- + `admins` 화이트리스트**였다 — `0002_admin_content.sql`에서 관리자
-- 공지·FAQ·팝업·개인정보처리방침에 이미 그 이중 방어를 적용해뒀으므로,
-- 여기서는 같은 조건을 그대로 재사용한다(사용자 결정, 2026-09-11 —
-- 관리자 페이지에서 문의를 읽을 수 있어야 한다).
--
-- **`SUPABASE_SERVICE_ROLE_KEY`로 우회하는 대신 이 방식을 쓴다.** 그 방식도
-- 후보였지만(0001의 주석 참고), `double-n-admin/CLAUDE.md` §18이 이 프로젝트는
-- service role key를 아예 쓰지 않기로 못 박아뒀다 — 관리자 권한은 전부
-- `admins` 화이트리스트 + RLS로 해결한다는 원칙과 같은 결을 유지한다.
--
-- INSERT 정책(`Anyone can submit a partnership inquiry`)은 그대로 둔다 —
-- 홈페이지 공개 폼은 지금처럼 로그인 없이 계속 문의를 쓸 수 있어야 한다.
-- UPDATE/DELETE 정책은 여전히 만들지 않는다 — 관리자 화면도 읽기 전용이다.

-- `0001`이 `grant insert ... to anon, authenticated`만 줬다 — SELECT는
-- 테이블 권한(GRANT) 자체가 없어서, RLS 정책만 추가하면 정책 평가 전에
-- "permission denied for table"로 막힌다. 여기서 SELECT 권한을 추가로 준다.
grant select on public.partnership_inquiries to authenticated;

create policy "Admins can read all partnership inquiries"
  on public.partnership_inquiries for select to authenticated
  using (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));
