-- 파트너십 문의 저장 테이블
--
-- 실행 방법: Supabase 대시보드 > SQL Editor에 이 파일 내용을 붙여넣고 실행한다.
-- **실행은 사람만 한다** (CLAUDE.md §4 — DB 마이그레이션은 ASK 대상).
--
-- 컬럼은 `features/partnership/api/actions.ts`의 insert와 1:1로 맞춰져 있고,
-- 길이 제약은 `features/partnership/schema.ts`의 Zod 스키마와 같은 값이다.
-- **둘 중 한쪽만 바꾸면 안 된다** — 앱이 통과시킨 값을 DB가 거절하면 파트너
-- 문의가 "Something went wrong"만 보고 그대로 유실된다. Zod 쪽은
-- `features/partnership/schema.test.ts`가 지킨다.

create table if not exists public.partnership_inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),

  -- 폼의 Target market 선택값. `TARGET_REGIONS`(상수)에서 오지만 **CHECK로
  -- 값을 열거하지 않는다** — 나중에 지역을 하나 추가하면 코드는 배포되는데
  -- insert만 조용히 실패해서 리드를 잃는다. 이 테이블은 사람이 읽는
  -- 문의함이지 정규화된 마스터 데이터가 아니다.
  market text not null check (char_length(market) between 1 and 120),

  -- 형식 검증은 Zod가 한다. DB에는 길이 상한만 둔다 — 정규식을 두 곳에서
  -- 관리하면 멀쩡한 주소를 DB가 거절하는 사고가 난다. 254는 RFC 5321 상한.
  email text not null check (char_length(email) between 1 and 254),

  -- 선택 입력. 빈 문자열이 아니라 NULL로 들어온다 (actions.ts에서 `|| null`).
  company text check (char_length(company) <= 120),
  message text check (char_length(message) <= 1000)
);

-- RLS: 이 사이트에는 로그인이 없고, 이 테이블은 **공개 폼이 쓰기만 하는**
-- 데이터다.
alter table public.partnership_inquiries enable row level security;

grant insert on public.partnership_inquiries to anon, authenticated;

-- INSERT만 허용한다. authenticated까지 포함한 이유는 나중에 인증이 붙어도
-- 폼이 조용히 죽지 않게 하기 위해서다 — anon이 이미 더 넓은 권한이라
-- 보안상 잃는 것이 없다.
create policy "Anyone can submit a partnership inquiry"
  on public.partnership_inquiries
  for insert
  to anon, authenticated
  with check (true);

-- **SELECT / UPDATE / DELETE 정책은 일부러 만들지 않는다.**
-- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`는 브라우저 번들에 그대로 들어가는
-- 공개 키다. SELECT를 열면 누구나 다른 파트너들의 이메일·회사·문의 내용을
-- 전부 조회할 수 있다. RLS가 켜져 있고 정책이 없으면 anon/authenticated
-- 에게는 거부된다.
--
-- 문의를 읽는 방법: Supabase 대시보드(Table Editor / SQL Editor)는 service
-- role로 동작하므로 RLS를 우회한다. 즉 **본사는 대시보드에서 그냥 보면 되고,
-- 사이트에서는 아무도 못 읽는다** — 의도된 상태다.
--
-- 앱 코드에서 조회가 필요해지면 SELECT 정책을 여는 대신, 서버 전용 코드에서
-- SUPABASE_SERVICE_ROLE_KEY로 별도 클라이언트를 만들어 쓴다 (CLAUDE.md §18).

-- 인덱스는 아직 만들지 않는다. 문의는 월 단위로 수십 건 규모라
-- 순차 스캔으로 충분하고, 실제로 느려진 뒤에 추가하는 편이 낫다.

-- ─────────────────────────────────────────────────────────────────────────
-- 결정: 스팸 대응 — 지금은 막지 않고 관찰한다 (2026-09-04, 사용자 결정)
-- ─────────────────────────────────────────────────────────────────────────
-- INSERT를 anon에 열어둔 이상, 폼 엔드포인트를 알아낸 봇이 이 테이블을
-- 채울 수 있다. **지금은 막는 장치가 없고, 그게 의도된 상태다.**
--
-- 검토한 선택지:
--   1) Cloudflare Turnstile / hCaptcha — 가장 확실하지만 폼에 마찰이 생기고
--      외부 스크립트가 하나 늘어난다.
--   2) 레이트 리밋 — Server Action 앞에 Route Handler를 두고 IP 기준으로
--      제한한다. IP를 기록하려면 개인정보처리방침에 그 사실을 써야 한다.
--   3) **[채택]** 그대로 두고 관찰 — 문의량이 적고 대시보드에서 사람이
--      직접 읽으므로, 실제로 스팸이 들어오기 시작한 뒤에 대응한다.
--
-- 채택 이유: 사이트에 아직 트래픽이 없고 문의는 월 수십 건 규모로 예상된다.
-- 증거 없이 미리 방어를 짓는 것보다 들어온 뒤에 맞는 대응을 고르는 편이
-- 낫다 (CLAUDE.md §4 하단의 "관찰한 뒤에 도입한다" 원칙과 같은 판단).
--
-- **재검토 조건**: 대시보드에서 명백한 봇 문의가 보이기 시작하면 그때
-- 1번/2번 중에서 고른다. 2번(레이트 리밋)을 고르려면 IP 수집 고지가
-- 필요하므로 **개인정보처리방침 페이지가 선행돼야 한다** (plan.md 참고).
-- 이 결정을 뒤집을 때는 이 주석도 함께 갱신한다.
