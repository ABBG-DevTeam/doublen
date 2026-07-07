# Plan — Double N Corporation 글로벌 사이트

## 페이지별 모션 개선 (2026-09-14)

- [x] 전체 공개 페이지 구성과 기존 상승 전용 리빌 확인
- [x] 제목·사진·연혁·절차·FAQ·CTA별 연출 적용
- [x] 모션 감소·JS 비활성·모바일·키보드 동작 확인
- [x] 첫 화면의 사진 마스크 교차 판정 보완과 회귀 검사 추가
- 검증 결과·기존 Privacy E2E 실패는 HANDOFF.md 참고
- 사용자 승인: dev 커밋·push와 main 대상 PR 생성. 다음 단계는 PR 검토

## 챗봇 작업 상태 (2026-09-14)

- 최신 UI 수정: 페이지 이동·새로고침 후 열림 상태 유지. 배경 어둡게 처리·스크롤 잠금·Tab 가두기 제거.

- 공개용 영문 지식 문서 5개 작성: `docs/chatbot/knowledge/`.
- 출처·제외 항목·등록 대상·후속 단계: `docs/chatbot/README.md`.
- 대화 방식: 언어 선택 없이 영어로 시작하고 방문자가 사용한 언어로 이어간다.
- 등록 스크립트 준비 완료: `scripts/upload-chatbot-knowledge.mjs`. 기본은 dry run,
  `--upload`로 새 저장소에 5개만 등록하고 활성 문서 수를 확인한 뒤 저장소 ID 출력.
- 사용자 문서 등록·환경변수 설정 완료. Google 조회로 활성 문서 5개 확인.
- `/api/chat`과 전역 채팅 UI 구현 완료. 영어 시작·다국어 답변·관련 페이지·재시도·비모달 패널.
- 다음 작업: 승인된 챗봇·하네스를 dev→main PR 하나로 게시. 병합 후 배포 환경 실호출 확인은 별도 단계.
- 서버 변수: `GEMINI_API_KEY`, `GEMINI_FILE_SEARCH_STORE` (`.env.example`에 빈 항목 추가).
- 대화 유지 수정: 내부 Link·sessionStorage로 이동·새로고침·뒤로 가기 후 복원, New chat에서 삭제.
- 회사 관련 질문 사전 판별 추가. 무관한 요청은 검색·본문 생성 전에 차단, 판별 오류도 차단.
- 검증: 단위 테스트 185개, 채팅 E2E 4개 통과. 실제 영어·한국어 응답 및 무관한 질문 거절 확인.
- 전체 E2E 125개 중 초기 123개 통과. 챗봇 Tab 경계 수정 후 chat E2E 2/2 통과.
  남은 기존 privacy 테스트는 공유 로컬 DB의 최신 데이터와 seed 기대값 충돌이며 데이터를 보존했다.
- 자세한 구현·운영 제한은 `docs/chatbot/README.md`. 프로세스별 요청 제한은 분산 비용 상한이 아니다.

마지막 갱신: 2026-09-10 (A-0~A-11 전부 완료 — 관리자 콘텐츠 4종을
읽어 렌더하는 /news·/faq·팝업·/privacy DB 전환 + revalidate 엔드포인트

- e2e를 관리자와 같은 로컬 Supabase 실데이터로 전환. **이 리포의 A
  로드맵 소진.**)

이 파일은 CLAUDE.md §6 상태 파일 규칙에 따른 것이다. 다음 세션은 이 파일과
`DESIGN.md`("알려진 공백", "디자인 결정 로그")만 읽으면 이어갈 수 있어야 한다.

## 완료

- [x] Next.js 16 + Supabase 프로젝트 초기 셋업, 하네스 배치
- [x] Uber 기반 디자인 시스템 확정 (`DESIGN.md`)
- [x] 글로벌 사이트 골격 + 홈 화면
- [x] `/partnership` — 히어로 문의 카드, Server Action 실제 연결(Supabase
      미설정 시 이메일 폴백)
- [x] `/about` — 히어로, `StatBand` 재사용, 성장 철학 3개, 연혁 4단계,
      회사 정보 + CTA(검정 밴드 마감)
- [x] `/brands` — 히어로, 간판(signboard) 단독 노출, 메뉴(dish-hero 큰
      이미지 + dish-01~03 갤러리), 인테리어(매장 스트립 재사용), 마감 CTA
- [x] `/system` — 입지 선정 원칙, 트레이닝/슈퍼바이징(2열), 메뉴R&D/상생
      모델(2열), 마감 CTA
- [x] `StatBand` 숫자에 count-up 애니메이션
      (`shared/components/count-up.tsx`) — IntersectionObserver 1회 재생,
      `prefers-reduced-motion` 대응. **카운트업은 "쌓이는 수량"(22 / 13)에만
      켠다** — `KEY_STATS`의 `countUp` opt-in 플래그. "0%"(목표값이 0)와
      "2021"(연도)은 중간값이 거짓이 되므로 제외 (이유: `DESIGN.md` 결정 로그)
- [x] `.claude/launch.json` 추가 — 미리보기 서버, 포트 3216
- [x] `/contact` — 정보형 페이지(문의 폼 없음). 히어로 → 문의 경로 3개
      → 본사 정보 → 마감 CTA. 폼을 넣지 않은 이유는 `DESIGN.md` 결정 로그
- [x] News 링크 정리 — 페이지가 없어 헤더·푸터에서 404였던 `/news`를
      `NAV_ITEMS`에서 제거(`ROUTES.news` 상수는 유지), 푸터에 Contact 추가
- [x] 프로덕션 배포 (2026-09-03) — https://double-n-psi.vercel.app
      (배포 방식은 아래 "배포" 절 참고)
- [x] 모션 — 스크롤 리빌(`Reveal`, 24개 섹션 + 매장 스트립 스태거)과 사진
      호버 확대. 라이브러리 없이 CSS transition + IntersectionObserver.
      `prefers-reduced-motion` 대응, JS 없으면 noscript로 전부 노출.
      규칙과 토큰은 `DESIGN.md` "Motion"
- [x] E2E 확대 — 라우트 6개 + 404 + robots/sitemap(`smoke`), 헤더 내비·
      햄버거·죽은 링크 검사(`navigation`), 문의 폼 검증·제출 플로우
      (`partnership-inquiry`). **총 18개.** `"use server"` 파일에 객체를
      export해 3개가 실제로 실패하는 것까지 확인했다(빌드·타입체크·린트는
      전부 통과하는 부류다). `playwright-report/`·`test-results/`를
      gitignore에 추가
- [x] 메타 description에서 "data-driven site selection system" 문구 교체 —
      §7이 배제한 AI 상권분석 서사와 결이 닿아 있었고, `/system` 본문이
      실제로 말하는 것과 맞췄다
- [x] 배포 후 점검에서 나온 누락분 정리: - 파비콘 — `create-next-app` 기본 Next 로고가 라이브에 나가 있었다.
      `app/icon.tsx`(next/og 타입 기반 마크)로 교체, `favicon.ico` 삭제 - OG/트위터 태그 — 프로덕션에 `og:*`가 **0개**여서 링크 미리보기가
      빈 박스였다. `metadataBase`(= `SITE_URL`) + openGraph/twitter 명시 +
      `app/opengraph-image.tsx` 생성 - `robots.txt` / `sitemap.xml` — 둘 다 404였다. `app/robots.ts`,
      `app/sitemap.ts` 추가(사이트맵 경로는 `SITEMAP_ROUTES` 단일 소스,
      `routes.test.ts`가 페이지 존재를 검사) - `not-found.tsx` / `error.tsx` — Next 기본 화면이 노출됐다. 디자인
      시스템에 맞춰 구현 - 문의 폼에 데이터 사용 안내 한 줄 추가 (수집 목적만 명시)
- [x] `src/shared/constants/routes.test.ts` 센서 추가 — 노출되는 링크
      (`NAV_ITEMS` + contact CTA)에 실제 `page.tsx`가 있는지 검사한다.
      lint/typecheck/build는 이 404를 못 잡는다 (실패하는 것을 확인함)
- [x] **[2026-09-04] Supabase 실연결 완료** — SQL Editor에서 마이그레이션
      실행, `.env.local` 설정, 폼 제출 → `partnership_inquiries`에 행이
      들어오는 것까지 확인했다(`company`/`message`가 빈 문자열이 아니라
      NULL로 저장되는 것도 확인). 이때는 코드가 아직 옛 `ANON_KEY` 이름을
      읽고 있어 대시보드 안내와 어긋나 있었다 — 같은 날 아래 항목에서
      `PUBLISHABLE_KEY`로 통일했다
- [x] **[2026-09-04] E2E를 프로덕션 문의함과 격리** — 키가 생긴 뒤로
      e2e가 실행마다 진짜 `partnership_inquiries`에 가짜 리드를 쓰게 됐다.
      e2e는 이제 dev 서버가 아니라 **Supabase 환경변수를 빈 값으로 덮어
      빌드한 프로덕션 서버**(`.next-e2e`, 포트 3217)에 붙는다. Next 16은
      같은 프로젝트에서 두 번째 `next dev`를 포트와 무관하게 거부하므로
      dev 서버를 띄운 채로도 돌리려면 이 방법뿐이었다. 격리가 깨지면
      `partnership-inquiry.spec.ts`가 폴백 메시지 단언에서 실패한다
- [x] **[2026-09-04] `env.ts` 검증 구멍 2건 수정** — 테스트를 쓰다가 발견:
      ① 빈 문자열을 "값 있음"으로 봐서 `.url()`에 걸려 throw했다(Vercel에
      환경변수를 만들고 값을 비워두면 사이트 전체가 죽는다) ② `z.url()`이
      WHATWG 파서라 `htp:/oops` 같은 오타를 통과시켜, 오타 난 주소가
      "설정됨"으로 인식됐다. 둘 다 `env.test.ts`가 고정한다
- [x] **[2026-09-04] Supabase 마이그레이션 파일 작성** —
      `supabase/migrations/0001_partnership_inquiries.sql`. RLS 켜고 anon에
      INSERT만 허용(SELECT 정책 없음 — `.insert()`에 `.select()`가 없어서
      실제로 불필요한 것을 코드로 확인함). 문의 조회는 대시보드(service
      role)로 한다. 앱↔DB 길이 상한 드리프트를 잡는 센서 추가 —
      `features/partnership/schema.test.ts`가 **SQL 파일에서 상한을 읽어와**
      Zod와 대조한다(SQL만 바꾸고 Zod를 안 고치면 실패하는 것을 확인함).
      Zod에 없던 `market`/`email` 상한도 DB와 맞춰 추가
- [x] **[2026-09-04] "Founded" 카운트업 버그 수정** — 연도를 0부터 세느라
      `528`, `1901`, `2017` 같은 없는 창립연도가 라이브에 잠깐 노출되던
      문제. `KEY_STATS`에 `countUp` opt-in 플래그를 두고(기본값 꺼짐)
      수량(22/13)에만 켰다. 센서 2겹 추가 —
      `constants/company.test.ts`(연도형·0 값에 켜져 있으면 실패),
      `e2e/motion.spec.ts`(MutationObserver로 중간 프레임 전부 기록).
      **둘 다 고의로 되돌려 실패하는 것을 확인했다**
- [x] **[2026-09-04] 환경변수 `ANON_KEY` → `PUBLISHABLE_KEY` 이름 통일** —
      Supabase 대시보드가 이제 이 이름으로 안내하는 것과 맞췄다. 고친 곳:
      `env.ts`, `env.test.ts`, `.env.example`, `shared/lib/supabase/`의
      `client.ts`·`server.ts`·`middleware.ts`, `playwright.config.ts`,
      CLAUDE.md §22. lint/typecheck/test(43)/build 전부 재확인함.
      **`.env.local`은 비밀값이라 도구가 접근을 거부해 못 고쳤다 — 사용자가
      직접 키 이름만 바꿔야 한다**(값 `sb_publishable_...`는 그대로).
      값을 안 바꾸면 `isSupabaseConfigured`가 조용히 `false`로 떨어져
      이메일 폴백으로 돈다(에러 없음). **Vercel 프로덕션 환경변수도 배포
      전에 같은 이름으로 넣어야 한다** — "남은 것" 1번 참고.

- [x] **[2026-09-04] 프로덕션에 Supabase 연결 완료** — Vercel 환경변수에
      `NEXT_PUBLIC_SUPABASE_URL`/`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`를
      넣고 재배포했다. 라이브 폼(https://double-n-psi.vercel.app/partnership)
      에서 실제 제출 → "Thank you." 성공 상태 확인(이메일 폴백이면 다른
      문구가 나온다). 검증용 테스트 행 2개는 대시보드에서 삭제 완료.

- [x] **[2026-09-07] 확장 지도(`WorldMap`) 추가** — "시각적으로 빈약하다"는
      피드백에서 나왔다. 검정 밴드 위 도트 세계 지도 + 서울에서 뻗는 호,
      홈과 `/partnership` 두 곳에서 재사용한다.
  - 지형: Natural Earth 110m(`world-atlas`) → `scripts/generate-world-dots.mjs`
    (`npm run generate:map`)가 3° 격자로 1,659점을 뽑아
    `src/shared/constants/world-dots.generated.ts`에 커밋한다.
    **d3-geo/topojson-client/world-atlas는 devDependency이고 브라우저 번들에
    들어가지 않는다** (의존성 추가는 사용자 승인을 받았다).
  - 투영·호 계산: `src/shared/constants/world-geo.ts` (중앙 경선 160°E,
    이음매는 대서양). 마커 좌표는 `company.ts`의 `MARKETS[].point`와
    `PARTNER_REGION_POINTS`가 단일 소스.
  - 센서: `world-geo.test.ts`(27개 — 도시가 육지에 있는지, 바다에 육지가
    없는지, 이음매가 바다인지, 호가 위로 볼록한지, 권역 좌표 누락),
    `e2e/world-map.spec.ts`(4개 — 호가 끊기지 않는지, 범례·텍스트 대체).
    둘 다 고의로 버그를 넣어 실제로 실패하는 것을 확인했다.
  - 사용자 리뷰에서 잡힌 것 2건 수정: ① ember 호가 중간에 끊겨 보인 것
    (`non-scaling-stroke` × `pathLength` 충돌 — CLAUDE.md §25에 기록)
    ② 본사 라벨이 "Seoul"이라 베트남 라벨(국가명)과 층위가 어긋난 것 →
    국가명으로 통일하고 도시는 범례로 내림.

- [x] **[2026-09-07] `/about`·`/system`·`/contact` 시각 밀도 보강** — 이 세
      페이지에 이미지가 0장이었다. 에셋 실측 결과 큰 사진이 물리적으로 불가능해
      (매장 493×249, 음식 320×290) **그래픽을 주력, 실사진을 적정 크기로** 썼다.
  - `/about`: StatBand 뒤 2열 에디토리얼(매장 사진 16:9, 528×297) 추가,
    연혁을 `MilestoneTimeline`(레일+노드, done/current/planned 구분)으로 교체
  - `/system`: 입지 선정 기준 3개를 산문에서 번호 목록으로 꺼내고 매장 사진
    추가, 운영 2개에 번호 부여, 성장 섹션에 `dish-hero`를 4:5 프레임으로 추가
  - `/contact`: 마감 검정 밴드에 간판(856×263) 추가
  - 타임라인 레일 정렬은 브라우저에서 실측해 맞췄다(데스크톱 노드 4개가 모두
    레일 위 y=2237, 모바일 연결선은 노드 사이만 잇는다)

- [x] **[2026-09-07] 헤더 현재 페이지 표시(`nav-link-active`)** — 어느 페이지에
      있는지 헤더에서 알 수 없었다. DESIGN.md에 스펙을 먼저 넣고 구현했다
      (CLAUDE.md §19).
  - 데스크톱: 활성 링크가 `ink` + 라벨 아래 ember 2px 바 (실측 87×2px, 텍스트
    아래 4px). 비활성은 기존대로 `body` 회색.
  - 모바일 메뉴: 행 왼쪽에 매달리는 ember 2×24px 바 (화면 좌측 8px).
  - 양쪽 모두 `aria-current="page"`. Contact CTA는 검정 pill이라 시각 표시를
    넣지 않고 `aria-current`만 붙였다(1차 CTA 위계 유지).
  - **굵기는 바꾸지 않는다** — 활성 항목만 굵어지면 라벨 폭이 변해 페이지를
    옮길 때마다 네비가 흔들린다. E2E가 네비 링크 x좌표가 페이지 간 동일한지
    검사한다.
  - 판정은 `isNavItemActive`(`routes.ts`) 단독. 센서: 단위 6개(홈 접두사 함정,
    `/aboutus` 오탐, 동시 활성 금지) + E2E 6개. 버그를 주입해 실제로 실패하는
    것을 확인했다(홈 예외 제거 시 2개, 표시자 제거 시 4개 실패).

- [x] **[2026-09-07] `body-*-strong` 토큰 매핑 + 디자인 토큰 센서** —
      `DESIGN.md`가 500 weight로 정의하고 코드가 쓰던 `text-body-md-strong`이
      `@theme`에 없어 **사이트의 모든 버튼이 16px/400**으로 렌더되고 있었다.
  - `globals.css` `@theme`에 `body-md-strong`(16/500/20)·
    `body-sm-strong`(14/500/16)을 스펙대로 추가
  - **센서 `src/app/globals.test.ts`(5개)** — ① 코드의 `text-*`가 전부 실제
    토큰으로 해석되는가 ② DESIGN.md 타이포 토큰이 전부 매핑됐는가 ③ 값이
    일치하는가. 셋 다 버그를 주입해 실패 확인
  - 부작용 수정: 올바른 행간(20px)으로 헤더 CTA가 44→40px가 되어, DESIGN.md
    `button-primary` 스펙(`{spacing.md}` 12px)대로 `py-3`으로 고쳐 44px 회복.
    실측 확인(헤더 44 / 히어로 50 / 폼 48)

- [x] **[2026-09-07] CC0 스톡 사진 3장 도입 + 사용 규칙** — 고객사 고해상도
      사진이 없는 상태가 길어져, **주장을 하지 않는 자리**만 무료 이미지로 메웠다.
  - 검색은 Openverse(키 불필요, CC0/퍼블릭 도메인 필터). Unsplash는 봇 차단
    페이지, Pixabay는 403이라 쓰지 않았다.
  - 배치: 서울 스카이라인 → `/contact` 본사 섹션, 호치민 스카이라인 →
    홈 Global reach 밴드(캡션이 "No store here yet"이라고 직접 말한다),
    숯불 텍스처 → `/system` 마감 밴드 오른쪽(마스크로 텍스트 영역은 비움).
  - **매장·음식·직원 자리에는 넣지 않는다.** 그 자리에 남의 사진을 넣으면
    "폐업률 0%"의 근거를 위조하는 셈이다.
  - 실측으로 규칙이 하나 바뀌었다: 잉걸불 사진과 `ember` 토큰이 사실상 같은
    색이라 불투명도 0.10에서도 대비가 1.76:1이다. **ember 텍스트가 있는
    밴드(StatBand)에는 텍스처를 깔 수 없다.**
  - 센서: `assets.test.ts`(7개 — 라이선스·출처·용도 누락, alt의 소유 주장,
    고객사 자산과의 혼입) + `e2e/stock-imagery.spec.ts`(9개 — 텍스처 밴드의
    ember 금지, 불투명도 상한, 마스크 존재, 모바일 비활성, 캡션 문구).
    버그를 주입해 3가지 실패 모드를 확인했다.

- [x] **[2026-09-07] 지도 마커 사진 팝오버** — 호치민 사진이 지도 아래 스트립에
      뜬금없이 놓여 있던 것을, **마커에 호버·포커스·클릭하면 그 자리에 뜨도록**
      옮겼다. 한국 마커에는 실제 매장 사진, 베트남 마커에는 호치민 스톡 사진.
  - `MapMarkerPopover`(클라이언트 컴포넌트)만 분리했다 — `WorldMap`은 서버
    컴포넌트로 남아 도트 1,659개가 클라이언트 번들로 가지 않는다.
  - **클릭은 열기만 한다(토글이 아니다).** 토글로 두면 마우스 사용자가 라벨을
    누르는 순간 호버로 열려 있던 팝오버가 닫힌다. 닫기는 마우스 이탈 / 포커스
    이탈 / Esc / 바깥 클릭 네 경로이고, 마지막 것이 호버가 없는 터치를 받는다.
  - 사진과 캡션은 항상 함께 뜬다. 베트남은 스톡이라 "No store here yet"이
    없으면 진출 실적으로 읽힌다 — 단위·E2E 양쪽이 이걸 검사한다.

커밋 이력: `git log --oneline`으로 확인. 매 페이지/기능 완료 직후 커밋한다.

**PR #2(`dev` → `main`)가 2026-09-04에 머지됐다** — 파비콘·OG·SEO·에러
페이지·E2E·모션·Supabase·환경변수 이름 통일까지 전부 `main`에 반영됐다.
원격 push와 PR은 사람 확인을 받는다(CLAUDE.md §4).

- [x] **[2026-09-08 ②] 이미지 화질 결정 4건 구현 완료** — 이전 세션이 사용자
      결정만 받고 중단했던 항목이다.
  - 곱창 이미지 오른쪽·아래 정렬(`object-bottom-right`). **패딩을 지우지 않고
    반대쪽으로 옮겨**(`p-6` → `pt-12 pl-12`) 콘텐츠 박스 크기를 유지했다 —
    오른쪽·아래 패딩만 지우면 렌더 폭이 늘어 밀도가 떨어진다.
  - 점선 "More brands in development" 카드 제거. 문구는 섹션 리드 문장으로
    살렸다. 빈 슬롯 대신 사진 1열 + 설명 1열로 행 전체를 채웠다.
  - `/about`·`/system` 매장 사진 0.42x 해소. (뒤에 자산 배치를 다시 짜면서
    이 자리들 자체가 없어졌다.)
  - 파란 링크(`--link` #0000ee)를 검정 인라인 링크로. DESIGN.md에
    `link-editorial` 정의를 먼저 추가한 뒤 코드를 고쳤다. `/privacy` 2곳은
    규격에 맞으므로 그대로 뒀다.
- [x] **[2026-09-08 ②] 자산 재사용 정리** — 사용자가 "매장 4장이 세 페이지에
      다 나오고 곱창 팬이 두 페이지에 중복된다"고 지적했다. **사진 한 장은
      사이트 전체에서 한 자리에만** 쓰도록 배치를 다시 짜고, 자리가 빈 곳은
      사진을 돌려쓰지 않고 내용을 바꿨다.
  - `/about` 증거 섹션 → `StoreTally`(22칸 그래픽, 폐업 줄은 빈 레일) 신규
  - `/system` 입지 섹션 → 기준 목록을 오른쪽 열로 옮겨 사진 없이 2열을 채움
  - `/system` "How we grow" → 곱창 제거, 2열 `dl` 전체 폭
  - `/brands` → 간판 밴드를 "The room" 섹션에 합치고, "The dish"는 곱창 대신
    요리 3장을 오른쪽 열로 올림
  - `/contact` 마감 CTA → 간판 제거, 1열 텍스트
  - 배치표는 DESIGN.md "자산은 한 자리에서만 쓴다",
    센서는 `e2e/asset-reuse.spec.ts`(고의 위반으로 실패 확인)
- [x] **[2026-09-08 ②] AI 말투 카피 정리** — 사용자가 "AI 말투 냄새가 난다"고
      지적했다. em dash 삽입구 20군데, `X, not Y` 부정-정정 구문(`/system`
      한 페이지에만 6개), 한 문장 `the same` 3회를 페이지당 상한으로 규정하고
      전 페이지를 고쳤다. 규칙은 DESIGN.md "카피 톤 규칙 (AI 말투 금지)",
      센서는 `e2e/copy-voice.spec.ts`(렌더된 본문을 검사 / 고의 위반으로
      실패 확인). `/system` h1이 "A system, not a slogan." →
      "The same playbook, twenty-two times."로 바뀌었다(smoke 테스트 동기화함).
- [x] **[2026-09-08 ②] 이미지 밀도 최종** — 최악이 0.42x에서 **0.64x(간판)**
      하나로 줄었고 나머지는 전부 0.83x 이상이다. 표는 DESIGN.md
      "이미지 화질의 남은 상한". `npm run audit:images`로 재현한다.

- [x] **[2026-09-08 ②] 페이지 간 내용 중복 정리** — 사용자가 "랜딩·About·
      Global Partnership 내용이 중복된다, 세계 지도 UI도 여러 곳에 있다"고
      지적했다. 실측 후 **주장마다 소유 페이지**를 정했다(DESIGN.md
      "주장은 한 페이지가 소유한다"). 사용자 승인 4건:
  - 세계 지도 → **홈에만**. `/partnership`은 사실만 카드로 남기고 지도 제거
  - 전체 문의 폼 → **`/partnership`에만**. 홈은 `PartnershipInquiryCard`의
    `compact` 변형(시장 + 이메일 2필드). 회사·메시지는 스키마에서 이미
    선택값이라 홈 리드가 유실되지 않는다
  - StatBand → **홈에만**. `/about`은 `StoreTally`가 같은 수치를 맡는다
  - 시스템 방법론 → **`/system`에만**. `/about` 성장 철학 3개 삭제(요지는
    연혁 리드 한 줄로 흡수), `/partnership` 혜택 문구는 다시 씀
  - 센서: `e2e/content-overlap.spec.ts`

## 남은 것 — 다음에 이어갈 순서

> **[2026-09-09] 관리자는 별개 프로젝트로 분리했다.**
> 경로: `/Users/a111-04-2201-01/Desktop/project/double-n-admin`
> 관리자 범위: 공지사항 · FAQ · 팝업 · 개인정보처리방침 4개.
> **문의함은 넣지 않는다** — 지금처럼 Supabase 대시보드에서 읽는다.
> 결정 근거와 지불하기로 한 비용(revalidate 배선, 팝업 분할, 스키마 두 곳,
> 배포 2배)은 전부 [`decisions.md`](./decisions.md) [2026-09-09] 항목에 있다.
> **여기서 반복하지 않는다.**
>
> 아래 A는 **이 리포에서** 할 일이고, B는 관리자 리포에서 할 일이다.

### A. 이 리포(홈페이지)에서 할 일 — 관리자 분리에 따른 작업

관리자가 콘텐츠를 쓰고 이 사이트가 읽는 구조이므로, 읽기·렌더·재검증이
전부 이쪽 몫이다. **A-1을 먼저 한다** — 뒤 항목들이 전부 여기에 의존한다.

- [x] **A-1. Supabase 스키마 SQL 작성 완료** —
      `supabase/migrations/0002_admin_content.sql` (2026-09-09).
      `admins` + `announcements` · `faqs` · `popups` · `privacy_versions`.
      **아직 실행되지 않았다 — §4 ASK이므로 사람이 대시보드에서 실행한다.**
  - **임시 Postgres 17 컨테이너에서 실제로 실행해 검증했다**(`auth.users` ·
    `auth.uid()` 스텁만 만들고 그 위에 올렸다). 확인한 것:
    - 나쁜 입력 5종이 전부 거절된다 — 발행인데 `published_at` NULL, 팝업 링크
      URL만 있고 라벨 없음, 노출 기간 역순, 빈 본문, 제목 161자.
    - `updated_at` 트리거가 실제로 갱신한다.
    - RLS를 **세 관점**에서 확인: `anon`은 발행분만 보이고 쓰기 불가,
      가입만 한 `authenticated`도 발행분만 보이고 쓰기는 RLS 위반,
      `admins`에 있는 계정만 초안까지 보고 쓸 수 있다.
    - 관리자도 **다른 관리자를 추가할 수 없고**, `privacy_versions`를
      **수정·삭제할 수 없다**(insert-only가 정책으로 강제된다).
  - **`decisions.md`의 정책 표현식만으로는 동작하지 않는 것을 발견했다** —
    `admins`에 SELECT 정책이 없으면 정책 서브쿼리가 RLS에 걸려 관리자 쓰기가
    전부 막힌다. 정책을 지워 실제로 재현했고, `decisions.md` 인증 항목에
    보정을 적었다.
  - **실행 후 사람이 해야 하는 것이 SQL 파일 맨 아래에 4단계로 적혀 있다** —
    특히 **대시보드에서 이메일 signup 끄기**는 SQL로 할 수 없고, 빼먹으면
    이중 방어의 절반이 빈다.
  - 넣지 않은 것과 그 이유도 파일에 적었다: 공지 `slug`(상세 페이지가 실제로
    필요해질 때), FAQ 카테고리(20개 넘어갈 때), 팝업 "한 번에 하나만" 제약
    (노출 스펙이 DESIGN.md에 없어서 — A-5), 인덱스(0001과 같은 판단).
- [x] **A-1-b. 해소.** 대조할 Zod가 관리자 B-6에서 생겼고, 그 리포가
      `sql-limits.ts`(테스트 전용) + 리터럴 하드코딩(`validation.ts`)
      패턴으로 정했다 — 관리자 `plan.md` 6세션 참고.
- [x] **A-0. `tsconfig.json`에 `.next-e2e` exclude 추가 완료(2026-09-10).**
      관리자 리포가 겪은 것과 같은 패턴 — `exclude: ["node_modules", ".next-e2e"]`로 durable하게 막았다(`exclude`가 `include`보다 우선).
- [x] **A-2. 읽기 계층 완료(2026-09-10).** `features/{news,faq,site-popup,privacy}/api/queries.ts` — 조회 실패·Supabase 미설정 시 throw하지
      않고 빈 배열/`null`(`privacy`만 예외, A-8 참고). 팝업의 노출 창 판정은
      `pickActivePopups` 순수 함수로 뽑아 유닛 테스트로 시간창 경계를
      고정했다. > **2026-09-10 정정**: "한 번에 하나만" 제약을 같은 날 뒤집었다 — > 관리자가 팝업을 여러 개 발행하면 캐러셀로 전부 보여준다(실사용 > 피드백 "팝업 두 개 만드니까 마지막 것만 뜬다"). `pickActivePopup` > (단수, `find`)이 `pickActivePopups`(복수, `filter`)로 바뀌었고 > `getActivePopup`도 `getActivePopups`로 바뀌었다. DESIGN.md > `site-popup` 섹션에 캐러셀·고정 카드 크기 스펙을 반영했다.
- [x] **A-3. `/news` 완료(2026-09-10).** 상세 페이지 없이 목록에서 전체
      본문(`.rich-text`)까지 렌더. `NAV_ITEMS`·`SITEMAP_ROUTES`에 되살렸다.
- [x] **A-4. `/faq` 완료(2026-09-10).** `faq-row` 스펙대로 네이티브
      `<details>`/`<summary>` 아코디언. **네비 수용 한계를 실측했다** —
      News+FAQ로 6개가 됐을 때 1024px에서 두 줄로 접힐 거라는 우려와 달리
      한 줄을 유지했다(간격 29px, 최소 기준 24px는 넘는다). 둘 다
      `NAV_ITEMS`에 넣었고, `e2e/navigation.spec.ts`에 1024px 경계
      테스트를 추가해 이 여유를 계속 감시한다.
- [x] **A-5. 팝업 모달 완료(2026-09-10).** `useModalBehavior`(신규,
      `useNavDrawer`에서 Esc·포커스 진입복귀·Tab 가두기·스크롤 잠금 4종을
      추출)를 `SitePopup`이 재사용한다. 노출은 세션당 1회(팝업 id별,
      `sessionStorage`) — `useSyncExternalStore`로 초기값을 읽어 SSR/
      hydration mismatch 없이 처리했다(effect 안에서 setState하는 방식은
      `react-hooks/set-state-in-effect` 규칙에 걸려 포기했다).
      Testing Library로 열림/닫힘/세션 기억을 먼저 검증했고, A-10 완료
      후 `e2e/site-popup.spec.ts`로 실제 관리자 발행 데이터 기준의
      e2e도 추가했다.
- [x] **A-6. `rich-text` 정의 완료(2026-09-10).** DESIGN.md에 태그별
      매핑 표(p/h2/h3/ul/li/a/strong/em/img/br)를 admin `sanitize.ts`
      화이트리스트와 정확히 맞춰 넣고, `globals.css`에 `.rich-text`
      유틸리티로 구현했다.
- [x] **A-7. revalidate Route Handler 완료(2026-09-10).**
      `src/app/api/revalidate/route.ts` — 관리자 리포 계약(`POST` +
      `Authorization: Bearer {REVALIDATE_SECRET}` + `{ paths: string[] }`)을
      그대로 구현. 미설정 503 / 시크릿 불일치 401 / 잘못된 바디 400.
      **아직 남은 것**: `.env.local`/Vercel 양쪽에 `REVALIDATE_SECRET`을
      **같은 값**으로 채우고, 관리자 쪽 `REVALIDATE_ENDPOINT`도 이 사이트
      실제 주소로 채워야 실호출까지 검증된다 — 값 채우기는 사람이 한다.
- [x] **A-8. `/privacy` DB 전환 완료(2026-09-10).** 발행된 버전이 있으면
      그 본문을 `.rich-text`로, 없으면 기존 고정 문안(`DefaultPrivacyNotice`)
      으로 폴백한다(A-2 예외 — 법적 문서라 빈 화면일 수 없다). "Last
      updated"는 DB면 `effective_date`, 아니면 기존 고정 날짜.
- [x] **A-9. CLAUDE.md §7 문구 수정 완료(2026-09-10).** "Supabase 없이도
      떠야 한다" → "공개 페이지는 DB 조회가 실패해도 렌더된다"(`/privacy`
      예외 명시).
- [x] **A-10. E2E를 관리자와 같은 로컬 Supabase로 전환 완료(2026-09-10).**
      "Supabase 완전 미설정"을 e2e 기본 모드로 두는 것 자체를 그만뒀다 —
      사용자가 "관리자 페이지에서 바라보는 데이터와 홈페이지가 서로
      일치해야 한다"고 명확히 요구했다. `playwright.config.ts`를
      관리자와 완전히 같은 로컬 Supabase URL/키로 바꾸고,
      `supabase/seed.sql`에 `E2E Fixture ...` 접두사로 공지 2건·FAQ
      2건·팝업 1건·privacy 1건을 추가했다(관리자 CRUD e2e의 동적 제목과
      접두사가 달라 충돌하지 않는다). 미설정 폴백은 이미 유닛 테스트가
      고정하므로 e2e에서 따로 흉내 낼 필요가 없다고 판단해, "빈
      환경변수 빌드를 폴백 센서로 남긴다"는 기존 결정(decisions.md
      [2026-09-09])은 이 지점에서 뒤집었다 — 경위는 그 문서의
      [2026-09-10 후속] 항목에 자세히 남겼다.
  - 문의 폼 e2e도 이제 로컬 DB에 실제로 쓴다 — 이메일 폴백이 아니라
    성공 메시지가 정상 응답으로 뒤집혔다(프로덕션 문의함은 로컬이라
    여전히 안전).
  - 전역 팝업이 매 방문마다 뜨면서 다른 모든 스펙의 클릭·포커스 검증을
    가릴 뻔했다 — `e2e/fixtures/dismiss-popup.ts`(세션스토리지를
    `addInitScript`로 미리 채움)를 만들어 팝업을 테스트하는
    `site-popup.spec.ts` 외 전 스펙이 쓰게 했다.
  - `nav-drawer`의 스크림과 팝업 스크림이 같은 `.nav-scrim` 클래스를
    공유해 e2e 셀렉터가 충돌했다 — 드로어 쪽에 `mobile-nav-scrim` 식별
    클래스를 추가해 구분했다(스타일은 여전히 `.nav-scrim`이 공유).
  - `/news`·`/faq`·`/privacy`·팝업의 실데이터 e2e 스펙 4개 신규.
  - **최종 확인**: lint / typecheck / test 152 / build / **e2e 123개
    전부 통과**.
- [x] **A-11. 순회 센서의 `PAGES` 배열 단일화 완료(2026-09-10).**
      `e2e/fixtures/page-lists.ts`에 `STATIC_MARKETING_PAGES`(정적
      마케팅 카피)와 `ADMIN_CONTENT_PAGES`(관리자 자유 텍스트, `/news`·
      `/faq`·`/privacy`)로 나눠 단일화했다. `copy-voice`·`content-overlap`
      은 정적 페이지만, `contrast`는 둘 다 검사한다 — 콘텐츠 소유자가
      다르면 적용할 규칙도 다르다는 것을 목록 구조로 드러냈다.

### B. 관리자 리포(`double-n-admin`)에서 할 일

> **[2026-09-09] 프로젝트는 이미 만들어졌고 스캐폴딩이 끝났다.**
> `/Users/a111-04-2201-01/Desktop/project/double-n-admin`
> 진행 상황과 남은 단계는 **그쪽 `plan.md`가 단일 소스다** — 여기서 중복
> 관리하지 않는다. B-1(스캐폴딩)은 완료 상태이고, 전 센서가 초록불이다
> (lint / typecheck / test 6 / build / format:check / e2e 2).

- [ ] **B-1. 프로젝트 스캐폴딩.** `create-next-app` →
      `sh ~/Desktop/project/nextjs-supabase-harness/init.sh .` →
      센서 설치(vitest / playwright / prettier) → `package.json` scripts →
      훅·센서 동작 확인 → `CLAUDE.md`/`DESIGN.md` 채우기.
      **하네스 README의 "배치 후 할 일" 4단계를 그대로 따른다.**
- [ ] **B-2. 디자인 토큰 이식.** 이 리포 `DESIGN.md`의 색·타이포·spacing만
      가져가고 마케팅 전용 규칙(카피 톤 · 자산 1자리 · 이미지 화질 · 영어
      전용)은 가져가지 않는다. **레이아웃은 관리 화면 구조로 새로 만든다**
      (사이드바 + 콘텐츠). 토큰 원본은 이 리포다.
- [ ] **B-3. 인증.** Supabase Auth 이메일 로그인 + `admins` 화이트리스트.
      대시보드에서 **signup 비활성화**. `SUPABASE_SERVICE_ROLE_KEY`는 쓰지 않는다.
- [ ] **B-4. 에디터 + sanitize.** `@tiptap/react` `@tiptap/starter-kit`
      `@tiptap/pm` `sanitize-html` (+ `@types/sanitize-html`).
      **저장 시점 sanitize**, 허용 태그 화이트리스트, `<script>`가 통과하면
      실패하는 테스트를 **먼저** 쓴다.
- [ ] **B-5. 공개 필드 한글 차단.** 관리자 UI는 한글이지만 **사이트에
      렌더되는 필드**에 한글이 들어가면 §7 영어 전용 제약이 조용히 깨진다.
      Zod 스키마에서 한글 코드포인트를 거부한다(관리자 UI 라벨은 대상 아님).
- [ ] **B-6. CRUD 4개** — 공지 · FAQ · 팝업 · 개인정보처리방침.
      저장 후 A-7 엔드포인트 호출, 실패를 화면에 노출.

### C. 관리자와 무관한 기존 잔여 항목

0. **이미지 화질 — 남은 상한은 간판 0.64x 하나뿐이다.** 고객사 고해상도
   원본은 더 받을 수 없다고 확정됐고(2026-09-08), 표시 크기를 줄이는 수단은
   다 썼다. 간판(`/brands` "The room")은 그 페이지에서 유일한 큰 시각 요소라
   더 줄이면 화질을 얻고 존재감을 잃는다 — **그대로 두기로 했다.**
   원본 해상도가 올라오면 DESIGN.md "자산은 한 자리에서만 쓴다" 표에 자리를
   먼저 적고 프레임을 키운다. **AI 업스케일링은 쓰지 않기로 했다.**

1. **개인정보처리방침 구체화** — 페이지는 2026-09-04에 **공개했다**
   (`/privacy`, 푸터 + 문의 폼에서 링크). 고객사가 리스크를 지는 판단으로
   초안을 그대로 열었다. 다만 두 문단이 아직 일반론이라, 값을 받으면
   구체화하는 게 낫다:
   - [ ] **보관 기간** — 지금은 "논의 중 보관 + 요청 시 즉시 삭제"로만
         적혀 있다. 실제 개월 수가 정해지면 넣는다.
   - [ ] **Supabase 프로젝트 리전** — 지금은 "물어보면 알려준다"로 적혀
         있다. 대시보드에서 확인해 국외 이전 문단에 직접 명시하면 더 좋다.
         (브라우저 번들에 URL이 없어 외부에서는 확인할 수 없다.)
   - [ ] **EU/영국 대리인 지정 여부** — GDPR 제27조. 페이지에는 언급하지
         않았다(없는 것을 있다고 쓰지 않았다). 지정한다면 문단을 추가한다.
   - 스팸 대응으로 레이트 리밋(IP 기록)을 택하면 그 사실을 이 페이지에
     **추가로 고지해야 한다** — 아래 "결정 사항" 참고.
   - **[2026-09-09] 이 페이지는 관리자에서 편집하는 대상이 됐다** (위 A-8).
     위 세 항목은 그때 함께 채운다. 보관 기간은 문의함을 관리자에 넣지
     않기로 해서 긴급도가 내려갔다 — 처리 기록이 늘지 않는다.
2. ~~`/news` 보류~~ — **해제됐다.** 관리자에서 공지를 작성하게 되므로
   콘텐츠 공급 경로가 생겼다. 작업은 위 **A-3**으로 옮겼다.
3. 고해상도 매장/음식 사진, 로고 벡터 — 고객사 요청 대기 (`DESIGN.md`
   "알려진 공백").
4. 다크 모드 필요 여부 판단 (`DESIGN.md` "알려진 공백") — 우선순위 낮음.
   `ember` 대비 실측과 `mute` 대비 미달은 2026-09-08에 끝냈다.
5. ~~헤더 햄버거 버튼 높이~~ — 2026-09-08에 `pillButton("iconToggle")`로
   합쳐 **46×46 정원**으로 맞추고, 내용물을 텍스트 글리프에서 20×20 SVG로
   바꿨다. `e2e/pill-button.spec.ts`가 390px 뷰포트에서 치수와 아이콘 비율을
   함께 잰다.

## 결정 사항 (되돌리려면 근거가 필요한 것들)

- **스팸 대응 — 지금은 막지 않고 관찰한다** (2026-09-04). 문의 폼은
  anon INSERT를 열어둔 상태이고 캡차·레이트 리밋이 **없다. 의도된
  상태다.** 트래픽이 없는 시점에 증거 없이 방어를 짓지 않기로 했다.
  검토한 선택지 3개, 채택 이유, **재검토 조건**은
  `supabase/migrations/0001_partnership_inquiries.sql` 하단에 있다.
  다음 세션이 "스팸 방어가 없네" 하고 임의로 캡차를 붙이지 말 것 —
  대시보드에 실제 봇 문의가 보이기 시작하면 그때 고른다.

## 배포

- **프로덕션**: https://double-n-psi.vercel.app (Vercel 프로젝트 `abbg1/double-n`)
- **`double-n.vercel.app`은 못 쓴다.** 다른 Vercel 계정이 이미 선점한 주소라
  (열어보면 무관한 보라색 사이트가 뜬다) Vercel이 임의 접미사를 붙여
  `-psi`가 됐다. `*.vercel.app`은 전 세계에서 유일해야 하고, 프로젝트 이름
  충돌이 아니다. **고객사 실제 도메인을 붙일 예정이라 그대로 두기로 했다**
  (2026-09-03 결정) — 다음 세션이 "이름이 왜 이래?" 하고 고치려 들지 말 것.
- **[2026-09-10] GitHub 연결 완료.** 사용자가 Vercel 대시보드에서 직접
  연결했다 — 이전에 `vercel git connect`가 실패했던 조직 저장소 권한
  문제가 해소된 것으로 보인다. 이제 `main` push가 자동 배포를 트리거할
  수 있다(관리자 리포 `double-n-admin`이 겪은 "Git 연동 없는 프로젝트는
  `--prod` 없이 `npx vercel`만 해도 프로덕션으로 잡힌다"는 위험이 이
  리포에는 더 이상 해당하지 않는다 — 브랜치 기반 프리뷰/프로덕션 구분이
  정상 성립한다).
- **2026-09-08 밤 배포 완료.** PR #6(세계 지도~카피 톤)과 #7(접근성 대비·pill
  통일·모바일 드로어)을 머지하고 프로덕션에 올렸다. 그 전까지 프로덕션은
  9월 4일 상태였다.
- **[2026-09-10] PR #10(A-0·A-2~A-9) 배포 완료 + revalidate 실호출 검증.**
  사람이 `npx vercel --prod`로 재배포했다(당시엔 아직 Git 연동 전). 배포
  직후 `curl`로 `/api/revalidate`를 실제 호출해 확인했다:
  - 올바른 `REVALIDATE_SECRET`(관리자 리포와 Vercel 양쪽에 동일하게
    등록) + `{"paths":["/news"]}` → `200 {"revalidated":true,...}`
  - 틀린 시크릿 → `401 {"error":"인증 실패"}`
  - **관리자 리포의 `shared/lib/revalidate.ts` 계약이 처음부터 끝까지
    실제로 동작하는 것을 이걸로 확인했다** — A-7 구현 시점엔 호출할
    상대가 없어 미검증이었던 부분이다.
- **CLI 배포는 git이 아니라 로컬 파일을 올린다.** 브랜치·커밋 여부와 무관하게
  디스크에 있는 그대로 올라가므로, 배포 전에 `git status --short`가 비어 있는지
  확인한다. `npx vercel --prod`는 **사람만 실행**한다(CLAUDE.md §4 DENY).
- **`NEXT_PUBLIC_SITE_URL`** — OG 이미지·사이트맵의 절대 URL 기준값이다.
  비워두면 `shared/lib/env.ts`의 기본값(현재 Vercel 주소)을 쓴다. 실제
  도메인을 붙이면 **코드가 아니라 Vercel 환경변수**에 넣고 재배포한다.
- **Supabase 환경변수는 2026-09-04에 Vercel에 들어갔다**
  (`NEXT_PUBLIC_SUPABASE_URL`/`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`,
  All Environments). 재배포까지 마쳐서 **라이브 폼은 이제 DB에 저장한다** —
  실제 제출로 확인함. Vercel은 빌드 시점에 환경변수를 주입하므로 값을
  바꾸면 **반드시 재배포해야 반영된다.**

## 현재 상태 한 줄 요약

**작업 트리는 깨끗하고 전 센서가 초록불이다** (lint / typecheck / test 98 /
build / format:check / e2e 80). 반쯤 만들어 둔 코드가 없다.

**`main`·`dev`·프로덕션이 모두 같다** (2026-09-08 밤). PR #6·#7을 머지하고
사람이 `npx vercel --prod`를 실행했다. 배포 후 https://double-n-psi.vercel.app
에서 실측해 확인한 것: `mute` #6b6b6b / `ember-deep` #c43b16 적용, CTA 높이
전부 46px, 햄버거 46×46, 드로어 288px + 스크림 60% + 포커스 진입 + 스크롤
잠금 + Esc 복귀, 7개 페이지 AA 미달 0건.

**[2026-09-10] A-0~A-11 전부 완료, push·PR·재배포·실호출 검증까지 끝났다.**
PR #10(A-0·A-2~A-9)을 `main`에 병합하고 사람이 재배포했다. 그 직후
`/api/revalidate`를 `curl`로 직접 호출해 정상 시크릿 200 / 오답 시크릿
401을 실증했다(경위는 "배포" 절 참고). 이어서 A-10·A-11(e2e를 관리자와
같은 로컬 Supabase 실데이터로 전환)까지 마쳤다 — lint / typecheck /
test 152 / build / **e2e 123개 전부 통과**. A-10·A-11 커밋은 아직
push·PR 전이다. 자세한 것은 아래 "세션 기록" 참고.

## 다음 세션이 반드시 알아야 할 것

- **사업계획서(`../double-n-ref/`) 취급 주의.** 그 PDF는 "빅데이터 기반
  AI 상권분석 플랫폼"이라는 **별개의 정부지원사업(딥테크창업사관학교) 신청서**다.
  TAM/SAM/SOM, KPI 목표치, AI 정확도(99%), 사업비 구성, 월별 가맹문의
  추이 그래프 등은 이 글로벌 사이트에 **절대 옮기지 않는다.** 공개 가능한
  건 실적(22개점·폐업률 0%·13건 특허상표·2021 창립·CEO 김관우)과 브랜드
  스토리 수준뿐 (CLAUDE.md §7). `/system` 페이지의 "입지 선정 원칙" 문구는
  그 문서에 나온 수작업 노하우(야간 회식 동선·이면도로 저임대료 입지 등)를
  AI/SaaS 언급 없이 재서술한 것이다.
  - 매출 수치는 사이트에 안 넣었다 — PDF 내에서도 "5,700백만원"(표)과
    "60억원"(인포그래픽 요약)이 서로 어긋나서, 확정 숫자 없이 넣으면
    오히려 신뢰를 깎는다고 판단했다. `company.ts`의 `KEY_STATS`에는
    매출이 없다 — 넣으려면 먼저 정확한 수치를 확인해야 한다.
- **브라우저 프리뷰 도구가 이 세션 내내 불안정했다.** 스크롤 후
  스크린샷이 자주 깨졌고(다른 세션과 포트 3216 dev 서버를 공유해서
  생긴 문제로 추정), `window.innerWidth`가 0으로 나오는 등 이상 증상이
  있었다. 육안 확인이 안 통하면 `get_page_text` / `read_page`(접근성
  트리) / computed-style JS 점검, 또는 결정론적 vitest 테스트로
  대체했다 (예: `count-up.test.tsx`가 IntersectionObserver/rAF/
  matchMedia를 모킹해 애니메이션 로직을 검증).
- **포트는 3216으로 2곳 고정**: `package.json`의 `dev` 스크립트,
  `.claude/launch.json`. 하나만 바꾸면 나머지와 어긋난다.
- **E2E는 3216이 아니라 3217을 쓴다.** dev 서버와 공존시키기 위해서다
  (`package.json`의 `build:e2e`/`start:e2e`, `playwright.config.ts`).
  e2e는 dev 서버를 재사용하지 않고 매번 `.next-e2e`로 빌드해 띄운다 —
  Supabase 환경변수를 빈 값으로 덮어 **프로덕션 문의함에 쓰지 않기**
  위해서다. `.next-e2e`는 gitignore/eslint/prettier 무시 목록에 들어 있고,
  `tsconfig.json`의 include에 타입 경로가 미리 들어가 있다(안 넣으면 Next가
  매 빌드마다 tsconfig를 고쳐 작업 트리가 더러워진다).
- **브라우저 프리뷰 패널이 숨겨져 있으면 모션 검증이 불가능하다.** 패널이
  hidden이면 IntersectionObserver도 CSS transition도 아예 돌지 않아, 멀쩡한
  코드가 "리빌이 안 된다"처럼 보인다(이번 세션에서 한참 헤맸다). 모션은
  눈으로 보지 말고 **Playwright로 검증한다** — `e2e/motion.spec.ts`가 있고,
  스크린샷이 필요하면 프로젝트 루트에서 `@playwright/test`를 import하는
  스크립트를 돌린다(스크래치패드에 두면 모듈을 못 찾는다).
- **`npm run format:check`는 이제 통과한다.** 그동안 5개 파일이 Prettier
  기준과 어긋나 있어 다른 작업 중 `format`을 돌리면 관련 없는 diff가
  딸려왔는데, `style:` 커밋으로 한 번에 정리했다. 앞으로 포맷 diff가
  섞이면 그건 그 세션이 실제로 만든 변경이다.
- `DESIGN.md`의 "컴포넌트 매핑 표"와 "알려진 공백"은 페이지를 만들
  때마다 실제 진행 상황으로 갱신해왔다 — 다음 페이지를 만들기 전에
  먼저 그 두 섹션을 읽으면 무엇이 이미 있고 무엇이 비어 있는지 바로
  파악된다.

## 세션 기록 (2026-09-10 — A-0~A-11 전부 완료, 배포·재검증 실호출까지)

`double-n-admin` 세션에서 이어와, 그쪽 sql-limits 버그 수정·Vercel 첫
배포까지 마친 뒤 이 리포로 넘어와 A 항목을 전부 처리했다. 순서: A-0
(tsconfig 함정 선제 차단) → A-7(revalidate Route Handler, `useModalBehavior`
추출 전) → A-6(DESIGN.md에 `rich-text`·`site-popup` 스펙 먼저) → A-2(읽기
계층) → A-3·A-4(`/news`·`/faq`) → A-5(팝업 모달) → A-8(`/privacy` DB 전환)
→ A-9(CLAUDE.md §7 문구). 커밋 12개, 전부 개별 센서 재실행 확인 후 진행.

**실측으로 뒤집힌 가정 하나.** A-4 계획 당시 "FAQ까지 6개면 두 줄로 접힐
것"이라고 우려했는데(이 파일 예전 버전), 실제로 임시 spec으로 1024px에서
재보니 한 줄을 유지했다(간격 29px). 예상과 다르게 나온 실측 결과를 그대로
따라 FAQ도 상단 `NAV_ITEMS`에 넣었고, 그 여유가 계속 유지되는지 감시하는
e2e를 추가했다 — **plan.md에 적어둔 우려도 실측 전에는 확정된 사실이
아니다**는 사례로 남긴다.

**React 19 신규 lint 규칙과 부딪힌 것 하나.** 팝업의 세션당 1회 노출을
`useEffect` 안에서 `sessionStorage`를 읽어 `setState`하는 방식으로 처음
짰는데, `react-hooks/set-state-in-effect`가 이를 막았다. `useSyncExternalStore`
(+ `getServerSnapshot`으로 SSR 값 고정) + 로컬 `dismissed` state로 바꿔
해결했다 — client-only API를 mount 시 한 번 읽어 초기 상태를 정하는
패턴은 앞으로도 이 방식을 쓴다.

**PR #10으로 `main` 병합 → 사람이 재배포 → revalidate 실호출 검증.**
`REVALIDATE_SECRET`을 두 리포의 `.env.local`·Vercel 환경변수에 같은 값으로
채운 뒤(관리자 쪽은 Secret 타입, `REVALIDATE_ENDPOINT`는 Config 타입),
`curl`로 프로덕션 `/api/revalidate`를 직접 호출해 정상 시크릿 200 /
오답 시크릿 401을 확인했다 — A-7 구현 시점엔 호출할 상대가 없어
미검증이었던 부분이 이걸로 실증됐다. 그 과정에서 이 리포의 Vercel
GitHub 연동도 사용자가 완료했다(자세한 경위는 "배포" 절 참고).

**사용자가 "완전 미설정" e2e 모드 자체를 문제 삼았다.** "관리자에서
공지를 작성하면 홈페이지도 똑같은 걸 봐야 한다"는 지적을 받고 A-10·
A-11까지 이어서 처리했다 — 원래는 다음 세션으로 미룰 계획이었다.
`playwright.config.ts`를 관리자와 완전히 같은 로컬 Supabase로 바꾸고,
`supabase/seed.sql`에 `E2E Fixture ...` 픽스처(공지 2·FAQ 2·팝업 1·
privacy 1)를 추가했다.

- **전역 팝업이 이제 매 방문마다 실제로 뜨면서, 다른 모든 e2e의 클릭·
  포커스 검증을 가릴 뻔했다.** `e2e/fixtures/dismiss-popup.ts`로
  세션스토리지를 `addInitScript`로 미리 채워 해결 — 새 파일 16개의
  import를 일괄 치환했다(`site-popup.spec.ts`만 제외).
- **`nav-scrim` 클래스를 팝업과 드로어가 공유해 e2e 셀렉터가 두 개를
  동시에 집어 strict mode violation이 났다.** 드로어 쪽에
  `mobile-nav-scrim` 식별 클래스를 추가해 구분했다.
- **`copy-voice`(AI 말투 검사)를 `/news`·`/faq`에 적용했다가 관리자
  픽스처 제목의 em dash에서 오탐이 났다.** 정적 마케팅 카피 규칙을
  관리자 자유 텍스트에 적용하면 안 된다는 걸 이걸로 확정하고,
  `content-overlap.spec.ts`가 이미 하고 있던 것과 판단을 맞췄다 —
  그 김에 A-11(PAGES 배열 단일화)까지 `e2e/fixtures/page-lists.ts`로
  마무리했다.
- **문의 폼 e2e가 로컬 DB에 실제로 쓰게 되면서 단언이 뒤집혔다.**
  이메일 폴백이 아니라 성공 메시지("Thank you.")가 정상 응답이다.

**최종 확인**: lint / typecheck / test **152** / build(`/api/revalidate`가
`ƒ Dynamic`, 나머지 라우트는 정상 `○ Static`) / **e2e 123개 전부 통과**.
A-0~A-9는 `main`에 병합·배포·검증까지 끝났고, A-10·A-11 커밋은 아직
push 전이다 — 사용자 확인 후 진행한다.

## 세션 기록 (2026-09-08 밤, 계정 복귀 후)

**작업 트리는 깨끗하고 전 센서가 초록불이다**
(lint / typecheck / test 121 / build / format:check / e2e 111).

### 이 세션이 한 일

1. **세 세션째 밀려 있던 push·PR·배포를 끝냈다.** 커밋 18개를 push하고
   PR #6을 올려 머지했고, 이번 세션 작업 5커밋은 PR #7로 올려 머지했다.
   프로덕션 배포는 사람이 실행했다(CLAUDE.md §4 DENY). 배포 결과는 위
   "현재 상태 한 줄 요약"에 실측치로 적었다.
2. **보고만 돼 있던 접근성 미달 2건을 고쳤다.** `mute` #afafaf → `#6b6b6b`,
   `ember`를 표면별로 `ember` / `ember-deep`(#c43b16)으로 분리.
3. **pill CTA 클래스 복사본 10개를 `src/shared/ui/pill-button.ts` 하나로**
   합치고 세로 패딩을 스펙(12px)에 통일했다. 헤더 햄버거(42px)도 같은 박스에
   넣어 46px로 맞췄다 — `lg:hidden`이라 데스크톱 검사에는 안 잡히던 자리다.

근거·수치·되돌리려면 알아야 할 것은 전부 DESIGN.md "디자인 결정 로그"
[2026-09-08] 항목에 있다. 여기서 반복하지 않는다.

4. **모바일 메뉴를 헤더 아래 아코디언에서 오른쪽 드로어 + 스크림으로**
   바꿨다. 아코디언은 본문을 밀지도 덮지도 않아 "메뉴가 열렸다"가 아니라
   "내용이 추가됐다"로 읽혔다. 스크림을 까는 순간 모달이 되므로 Esc·포커스
   진입/복귀·Tab 가두기·스크롤 잠금·데스크톱 복귀를 한 묶음으로 구현했다
   (`useNavDrawer`).

### 추가한 센서 4개

전부 **고의로 어겨 실패하는 것을 확인**했다.

| 센서                       | 무엇을 막는가                                      |
| -------------------------- | -------------------------------------------------- |
| `src/app/contrast.test.ts` | 토큰 값 대비 미달, `text-ember`를 밝은 표면에 사용 |
| `e2e/contrast.spec.ts`     | 렌더된 7개 페이지의 AA 미달 텍스트                 |
| `e2e/pill-button.spec.ts`  | CTA 높이 드리프트, 44px 미만 터치 타깃             |
| `e2e/nav-drawer.spec.ts`   | 드로어 모달 계약 5종, 스크림·폭, CTA 바닥 고정     |

`e2e/contrast.spec.ts`는 **토큰 검사만으로는 못 잡는 것을 잡는다** — 값이
옳아도 어두운 표면용 토큰을 밝은 배경에 쓰면 화면에서 깨진다. 되돌려
확인했을 때 DESIGN.md에 적혀 있던 2.19:1을 그대로 재현했다.

### 다음 세션이 알아야 할 함정

- **브라우저 프리뷰 패널 스크린샷은 이번에도 흰 화면이었다**(세 세션 연속).
  `javascript_tool`로 computed style을 읽는 방식은 잘 동작한다. **실제
  스크린샷이 필요하면 Playwright를 직접 띄운다** — `reducedMotion: "reduce"`로
  컨텍스트를 만들면 리빌(`opacity: 0`)이 켜진 상태로 찍힌다. 스크래치
  디렉터리에서 실행할 때는 `@playwright/test`를 프로젝트 `node_modules`
  절대 경로로 import해야 한다.
- **CSS 색을 정규식으로 파싱하지 말 것** — CLAUDE.md §25 참고. 이것 때문에
  대비 감사를 두 번 짰다.
- **`npm run dev`가 이미 3216에서 돌고 있으면** `preview_start`가 포트 충돌로
  거절한다. `preview_start`에 `url: "http://localhost:3216"`을 주면 그 서버에
  그냥 붙는다(설정을 고칠 필요 없다).
- **전환이 걸린 요소는 `toBeVisible()` 직후에 재면 안 된다** — 미끄러지는
  중간 좌표가 잡힌다. `waitForFunction`으로 최종 `transform`을 기다린다.
- **`visibility`를 CSS 전환의 duration으로 다루면 포커스가 조용히 실패한다.**
  자세한 것은 CLAUDE.md §25. 이 부류는 마우스로 확인하면 절대 안 보인다.
- **공용 컴포넌트로 합치면 숨어 있던 차이가 드러난다.** pill을 합치자 2차
  CTA만 테두리 때문에 2px 높다는 것이 그제서야 보였다. 합치는 작업은 리팩터링
  같지만 실제로는 **버그를 찾는 작업**이다.

### 아직 사람이 결정해야 하는 것

- **"남은 것" 1번**(개인정보처리방침)의 값 3개: 보관 기간(개월), Supabase
  리전, EU/영국 대리인 지정 여부.
- **`/about`이 짧다.** 성장 철학 섹션을 지워 4개 섹션이다. 의도한 결과지만
  "빈약하다"고 보면 회사 고유 콘텐츠(창업 배경 등)를 **고객사에서 받아**
  채워야 한다 — 지어내지 않는다.

## 참고 — 세션 로그 위치

로그가 크므로 전체를 읽지 말고 user 메시지만 뽑아 흐름을 잡는다:
`python3 -c "import json;[print(json.loads(l).get('message',{}).get('content')) for l in open(PATH) if json.loads(l).get('type')=='user']"`

- **2026-09-08 세션(가장 최신, 이 핸드오프를 쓴 세션)**:
  `~/.claude/projects/-Users-a111-04-2201-01-Desktop-project-double-n/c173f46b-b722-4c41-8f73-1887e89804af.jsonl`
  — 스톡 사진 2장을 Wikimedia CC0 원본으로 교체(NoFoP 경고를 발견해 야경
  대신 송파구 사진으로 확정), blur 플레이스홀더 체계와 센서 2개 추가, 이미지
  밀도 측정 스크립트 작성·버그 수정. 마지막에 사용자가 화면을 보고 곱창
  이미지 잘림·점선 카드를 지적해 원인을 찾고 **결정 4건을 받은 상태에서
  토큰 한도로 중단**했다(구현은 다음 세션).
- **2026-09-07 세션 ②**:
  `~/.claude/projects/-Users-a111-04-2201-01-Desktop-project-double-n/7a223b30-6d47-41ed-9db9-9bb7ca114ebc.jsonl`
  — 세계 지도·시각 밀도 보강·헤더 활성 표시·타이포 토큰 매핑·CC0 스톡 사진·
  지도 마커 팝오버까지 커밋 6개. 토큰 한도로 중단.
- **2026-09-07 세션 ①**:
  `~/.claude/projects/-Users-a111-04-2201-01-Desktop-project-double-n/9bc15fe8-e92a-4113-8fe7-b4fa2a42fb00.jsonl`
  — 코드 작업 없음. 계정 전환 핸드오프 요청만 받고 상태 점검(git/PR/라이브
  사이트 확인)과 이 섹션 갱신만 했다.
- **2026-09-04 세션 ④**:
  `~/.claude/projects/-Users-a111-04-2201-01-Desktop-project-double-n/9b21f48c-b608-4302-adf2-1e4fd8eda7c6.jsonl`
  — 환경변수 `PUBLISHABLE_KEY` 통일 / 폼 실제 제출 테스트 / PR #2 머지·
  프로덕션 배포 / 검증용 테스트 행 삭제 / 스팸 대응 결정(관찰 후 대응) /
  개인정보처리방침 초안 작성(색인 차단) → PR #3 / **개인정보처리방침
  공개 결정**(고객사가 리스크 부담) 및 실제 공개 → PR #4. 이 세션이
  "남은 것" 1번의 배경이다.
- **2026-09-04 세션 ③**:
  `~/.claude/projects/-Users-a111-04-2201-01-Desktop-project-double-n/2a7904cd-e111-4c13-9b48-bb7831c606a0.jsonl`
  — `dev`가 `main`보다 앞서 있어 PR 생성만 한 짧은 세션.
- **2026-09-04 세션 ②**:
  `~/.claude/projects/-Users-a111-04-2201-01-Desktop-project-double-n/6fb2096a-a5fe-4ecf-844b-c7815150de83.jsonl`
  — About/Brands/System 페이지 / count-up 애니메이션과 연도 버그 수정 /
  Supabase 마이그레이션·실연결 / E2E 격리 / `env.ts` 검증 구멍 2건.
- **2026-09-04 세션 ①**:
  `~/.claude/projects/-Users-a111-04-2201-01-Desktop-project-double-n/30b1fe22-5f95-4f85-a652-e356ac530678.jsonl`
  — Contact 페이지 / News 링크 정리 / 포맷 정리 / PR #1 머지 / 프로덕션 배포 /
  파비콘·OG·SEO·에러 페이지 / E2E 확대 / 스크롤 리빌 모션.
- **2026-09-03 세션(최초)**:
  `~/.claude/projects/-Users-a111-04-2201-01-Desktop-project/8f05b213-90cb-4b82-a81a-dfac2a13f80b.jsonl`
  — cwd가 `double-n`이 아니라 상위 `project` 폴더로 기록돼 있어 이 프로젝트
  폴더 기준 세션 목록에는 안 뜬다. 계정을 또 바꾸게 되면 이 경로도 확인할 것.

## 2026-09-14 하네스 후속 갱신

- [x] dev의 기존 도입분과 제품 변경 백업·보존
- [x] 공통 pre-commit·Codex Stop·작동 도구 인벤토리 반영
- [x] 설정 명령 성공·실패·재시도 및 공통 Git 독립 차단 확인
- [ ] Codex 런타임에서 프로젝트·새 훅 정의 신뢰 후 실제 턴 게이트 확인

최종 검사 결과는 HANDOFF.md 참고. 사용자 승인 범위는 기존 챗봇 커밋과 하네스 변경의 dev push·main 대상 PR 하나다.
