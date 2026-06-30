# 스택과 프로젝트 규칙

원문 보존: [이전 가이드](harness/LEGACY-GUIDE.md). 섹션 번호는 이관 전 번호다.
현재 계약은 [AGENTS.md](../AGENTS.md), 환경 변수 목록은 [설정 예시](../.env.example)가 우선한다.
원문의 초기 구축 상태와 예정 라이브러리는 현재 사용 여부를 보장하지 않는다.
챗봇은 영어로 시작하고 방문자가 사용하는 언어로 답변한다(2026-09-14 사용자 승인).
단, 한국어 질문에는 답하지 않고 영어 안내만 보낸다(2026-10-06 사용자 결정, decisions.md).

## 7. 서비스 개요

**Double N Corporation 글로벌 사이트** — 한국 F&B 프랜차이즈 본사가 해외 마스터
프랜차이즈 파트너에게 자사를 증명하는 영어 전용 기업 사이트다. 고객사 요구사항은
"글로벌 사이트를 만들어달라"는 한 문장이었고, 참고자료로 사업계획서와 기존
벽돌곱창 사이트를 받았다.

- **1차 목표는 해외 파트너 문의 유치**다. 기업 사이트 구조(About/Brands/System/
  Partnership/News)를 쓰되 Global Partnership에 가장 큰 비중을 준다. 브리프가
  모호할 때 "회사 소개가 없다"는 미스가 "파트너 페이지가 작다"보다 크기 때문이다.
- **핵심 설득 근거는 폐업률 0%다.** 27개점 전부 생존(2026년 기준). 규모(bhc 2,177개점)로는 못
  이기므로 생존율로 승부한다. 검정 stat 밴드에서 이 수치만 ember로 강조한다.
- **현재 브랜드는 벽돌곱창 1개.** 사업계획서에 다른 브랜드명은 없고 "신규 브랜드"가
  2027년 런칭 예정으로만 언급된다. 다브랜드 그룹 서사는 아직 쓸 수 없으므로
  브랜드 카드는 배열 구조로 두고 늘어날 때 추가한다.
- **영어 전용**이 하드 제약이다. 한국어·베트남어 금지 — 자세한 규칙과 예외(사진 속
  한글)는 [`DESIGN.md`](./DESIGN.md) "영어 전용 규칙" 참고.
- 베트남 진출은 파트너 토의 단계이므로 **"Now expanding"** 톤을 유지한다. 계약
  확정처럼 단정하지 않는다.
- Supabase는 파트너십 문의 저장, 그리고 관리자(double-n-admin)가 발행하는
  공지·FAQ·팝업·개인정보처리방침을 읽는 데 쓰인다(2026-09-10, A-2~A-5·A-8).
  **공개 페이지는 DB 조회가 실패해도 렌더된다** — throw하지 않고 빈 배열/
  `null`로 폴백한다(§25 참고). `/privacy`만 예외로, 조회 실패 시 빈 화면이
  아니라 코드에 박아둔 기본 문안을 보여준다(법적 문서라 빈 화면일 수 없다).

> 사업계획서(`../double-n-ref/`)는 정부지원사업 신청서다. 투자 유치 계획, 상장 계획,
> 사업비 구성, M&A 전략은 **대외 공개용이 아니므로 사이트에 옮기지 않는다.** 공개
> 가능한 것은 실적(매장 수·폐업률·매출)과 브랜드 스토리 수준이다.

## 9. 기술 스택

- Next.js (App Router, 최신 stable) + React 19 + TypeScript (strict)
- Supabase (Postgres + Auth + Storage) — 프로젝트 자체 도메인 데이터의 단일 백엔드
- Tailwind CSS v4
- shadcn/ui (Radix 기반 헤드리스 컴포넌트, 필요한 컴포넌트만 프로젝트에 복사해 사용)
- Zustand v5 — 브라우저 전용 클라이언트 상태(UI 토글, 폼 임시 값, 전역 모달 등)
- TanStack Query v5 — Client Component에서 발생하는 서버 상태 재조회/캐싱
  (검색, 필터, 무한 스크롤, 낙관적 업데이트 등)
- Zod — 스키마 정의 및 유효성 검증 (Server Action, 폼, 응답 파싱에 공통 사용)
- React Hook Form — 복잡한 폼 상태 관리 (Zod와 `@hookform/resolvers`로 연동)
- ESLint + Prettier
- Vitest + Testing Library — 단위/컴포넌트 테스트
- Playwright — E2E 테스트

> **데이터 페칭 기본값**: Server Component와 Server Action은 Next가 확장한 `fetch`를
> 사용한다. Client Component에서 서버 상태가 필요하면 TanStack Query의 `queryFn`
> 안에서도 `fetch`를 그대로 쓴다. Axios는 기본으로 포함하지 않는다. 인터셉터 기반의
> 복잡한 인증 흐름(예: 401 감지 후 토큰 갱신 → 원 요청 자동 재시도)이 실제로 필요해질
> 때만 `shared/api/http-client.ts`에 Axios(또는 `ky`)를 도입하고, 이 문서의
> "데이터베이스 & 인증" 섹션을 함께 갱신한다.

> **외부 API를 쓸 경우**: 인증키가 필요한 외부 API는 반드시 서버 사이드에서만
> 호출한다(`NEXT_PUBLIC_` 접두사 금지, Server Component 또는 Route Handler에서만
> 호출). 클라이언트 컴포넌트가 직접 fetch하지 않고, 필요하면 자체 Route Handler를
> 프록시로 둔다. 캐시 정책이 API 제공자 약관상 제한된다면(예: 실시간 호출 의무)
> 그 제약을 이 섹션에 명시한다.

## 10. 아키텍처 개요

데이터가 흐르는 기본 방향은 다음과 같다.

1. **최초 진입/SEO가 중요한 화면** → Server Component가 `fetch`로 데이터를 가져와
   서버에서 HTML을 완성한다. 이 단계에는 클라이언트 상태 관리 라이브러리가 개입하지
   않는다.
2. **사용자 상호작용 이후의 재조회** (검색어 변경, 필터, 페이지네이션, 폼 제출 후
   최신화) → Client Component + TanStack Query가 담당한다.
3. **서버 데이터를 변경하는 동작**(생성/수정/삭제) → Server Action이 담당하고,
   완료 후 `revalidatePath`/`revalidateTag`로 Server Component 쪽 캐시를 무효화한다.
4. **브라우저에만 존재하는 상태**(모달 열림 여부, 아코디언 펼침, 폼 초안 등) →
   Zustand로 관리하며 서버 상태와 절대 혼용하지 않는다.

기본 원칙은 "**서버에서 그릴 수 있는 것은 서버에서 그리고, 상호작용이 필요한
지점만 클라이언트로 내려보낸다**"이다.

## 11. 디렉터리 구조

```
src/
  app/                          # 라우팅 전용 레이어 (Next.js 예약 폴더)
    (marketing)/                # 라우트 그룹: URL에 영향 없는 논리적 묶음
      page.tsx
      layout.tsx
    (with-auth)/
      [보호된-라우트]/
        page.tsx
        loading.tsx
        error.tsx                # 반드시 "use client"
        _components/             # 이 라우트 전용 UI (다른 곳에서 재사용 안 함)
    api/
      webhooks/                  # Route Handler: 외부 콜백/웹훅 전용
    layout.tsx                   # 루트 레이아웃
    globals.css                  # Tailwind + 디자인 토큰(@theme)
    not-found.tsx

  proxy.ts                       # src 루트에 위치 (구 middleware.ts, 인증 세션 갱신 등)
                                  # Next.js 16 이전 버전은 middleware.ts 그대로 사용

  features/<feature>/            # 기능 단위 경계 (기본 작업 위치)
    api/
      queries.ts                 # Server Component/TanStack Query 공용 fetch 함수
      actions.ts                 # "use server" Server Action
    components/
    hooks/                       # Client Component 전용 오케스트레이션 훅
    store/                       # 기능 범위 Zustand 스토어 (필요한 경우만)
    schema.ts                    # Zod 스키마
    types.ts
    constants.ts

  shared/                        # 여러 feature가 공유하는 것만
    ui/                          # shadcn/ui로 생성된 프리미티브 컴포넌트
    components/                  # DESIGN.md에 정의된 공용 컴포넌트
    hooks/
    store/
    api/
      http-client.ts             # (선택) 인터셉터가 필요할 때만 생성
      query-client.ts            # TanStack Query 전역 설정
    constants/
      routes.ts                  # 경로 문자열 상수
    lib/
      env.ts                     # 환경 변수 zod 스키마 파싱/검증
      supabase/
        client.ts                # 브라우저(Client Component) 전용
        server.ts                # Server Component/Server Action 전용
        middleware.ts             # proxy.ts(또는 middleware.ts)에서 세션 갱신
    types.ts

  test/
    setup.ts
```

- `src/app`은 라우팅·레이아웃 조립만 담당한다. 비즈니스 로직, 상태 관리, 데이터
  가공 코드를 이 폴더에 직접 작성하지 않는다.
- 특정 라우트에서만 쓰이는 컴포넌트는 Next.js의 프라이빗 폴더 규칙(`_`로 시작)을
  활용해 해당 라우트 폴더 안에 `_components`로 두고, 두 개 이상의 라우트/기능에서
  재사용되기 시작하면 그때 `features` 또는 `shared`로 승격한다.
- `src/pages`, `src/routes` 같은 별도 라우팅/컨테이너 레이어는 만들지 않는다.
  App Router 자체가 그 역할을 한다.
- 배럴 export(`index.ts` 집계 파일)는 기본적으로 사용하지 않는다.

## 12. 라우팅 규칙

- 예약 파일명(`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`,
  `template.tsx`, `route.ts`, `default.tsx`)은 반드시 소문자로 유지한다.
- URL 구조를 바꾸지 않고 폴더만 논리적으로 묶고 싶을 때는 라우트 그룹
  `(groupName)`을 사용한다. 로그인이 필요한 라우트를 `(with-auth)` 같은 그룹으로
  분리하는 걸 고려한다.
- 동일 레이아웃을 유지한 채 특정 슬롯만 교체해야 하는 화면, 모달을 다른 URL처럼
  열고 싶을 때는 병렬 라우트(`@slot`)/인터셉팅 라우트(`(.)`, `(..)`)를 검토할 수
  있다. 두 기법 모두 복잡도가 높으므로 실제로 화면 요구사항이 이를 필요로 할 때만
  도입한다.
- 동적 라우트의 `params`, `searchParams`는 Promise 타입이므로 컴포넌트 내부에서
  `await`로 풀어 쓴다.
- `Route Handler`(`app/api/**/route.ts`)는 외부 웹훅 수신, 서드파티 OAuth 콜백,
  파일 스트리밍 응답, 서버 사이드 전용 외부 API 프록시 등 Server Action으로
  처리할 수 없는 경우에만 사용한다. 내부 폼 제출/데이터 변경은 Server Action이
  기본이다.

## 13. 데이터 페칭 & 캐싱 전략

- Server Component에서는 `fetch`의 두 번째 인자로 캐싱 전략을 명시한다.
  - 자주 바뀌지 않는 데이터: `{ next: { revalidate: <초> } }`
  - 절대 캐시하면 안 되는 데이터(로그인 사용자 개인화 정보 등): `{ cache: "no-store" }`
  - 특정 이벤트로만 갱신되는 데이터: `{ next: { tags: ["<resource>", `<resource>-${id}`] } }`
- 데이터 변경 후에는 관련 캐시를 정확한 단위로 무효화한다.
  - 특정 페이지만: `revalidatePath(path)`
  - 동일 레이아웃을 쓰는 모든 페이지: `revalidatePath(layoutPath, "layout")`
  - 태그 단위(가장 정밀함, 우선 사용 권장): `revalidateTag(tag)`
- 빌드 타임에 미리 생성할 동적 경로는 `generateStaticParams`로 명시하고, 목록에
  없는 경로 접근을 막고 싶다면 `dynamicParams = false`를 함께 선언한다.
- 페이지 전체를 강제로 정적/동적으로 고정해야 하는 특수한 경우에만 라우트 세그먼트
  옵션(`export const dynamic = "force-static" | "force-dynamic"`)을 사용한다.
  기본값(`auto`)을 임의로 덮어쓰지 않는다.
- Client Component에서의 서버 상태는 TanStack Query로 감싼다. `queryFn`은
  `features/<feature>/api/queries.ts`의 함수를 그대로 재사용해 Server Component와
  Client Component가 같은 페칭 함수를 공유하도록 한다.
- 목록 캐시를 낙관적으로 갱신해야 하는 뮤테이션은 `useMutation`의
  `onMutate`/`onError`/`onSettled`로 롤백 가능하게 구현한다.

## 14. 상태 관리 전략

| 상태 종류                     | 도구                          | 예시                                           |
| ----------------------------- | ----------------------------- | ---------------------------------------------- |
| 서버 데이터 (초기 렌더)       | Server Component + `fetch`    | 목록/상세 페이지                               |
| 서버 데이터 (재조회/뮤테이션) | TanStack Query                | 검색/필터, 무한 스크롤, 폼 제출 후 재조회      |
| 서버 데이터 변경(mutation)    | Server Action                 | 생성/수정/삭제                                 |
| 브라우저 전용 UI 상태         | Zustand                       | 모달 open/close, 사이드바 접힘, 다단계 폼 진행 |
| URL과 동기화되어야 하는 상태  | `useSearchParams`/`useRouter` | 검색어, 정렬, 페이지 번호, 지역 필터           |
| 폼 입력 상태                  | React Hook Form               | 로그인, 회원가입, 각종 입력 폼                 |

- 서버에서 가져온 데이터를 Zustand 전역 스토어에 복사해 두지 않는다. 서버 상태는
  항상 TanStack Query(또는 Server Component)가 단일 진실 공급원(SSOT)이다.
- URL로 표현 가능한 상태(검색어, 필터, 탭)는 별도 상태 대신 `searchParams`를
  우선 사용해 새로고침/공유 시에도 상태가 유지되게 한다.

## 15. 컴포넌트 설계 원칙

- **Server Component가 기본값**이다. `useState`/`useEffect`/이벤트 핸들러/브라우저
  전용 API/Zustand·TanStack Query 훅이 필요한 최소 범위에만 `"use client"`를
  선언한다. 페이지 전체를 클라이언트 컴포넌트로 만들지 않는다.
- Render-only Component + Orchestration Hook (Client Component 한정)
  - 컴포넌트(UI): 렌더링에만 집중하고, 상태/비즈니스 규칙/서버 호출/라우팅/토스트/
    로깅 같은 "결정"을 하지 않는다.
  - 오케스트레이션 훅: Zustand, TanStack Query, Router, 폼 검증, side effect를
    한 곳에서 조립하고, UI에 필요한 최소한의 ViewModel(값 + 핸들러 + 로딩/에러
    플래그)만 반환한다.
  - 커스텀 훅 작성 순서: `state` → `query/effect` → `derived state` →
    `event handler` → `return`
- Server Component는 훅을 쓸 수 없으므로, 컴포넌트 함수 본문에서 직접
  `await`로 데이터를 조립한다. 별도의 "서버용 훅"을 만들지 않는다.
- 클라이언트 컴포넌트 안에서 서버 컴포넌트를 직접 import할 수 없다. 반드시
  `children` prop으로 내려받는 구조를 사용한다.
- 서버 → 클라이언트로 넘기는 props는 직렬화 가능해야 한다(함수 전달 불가, 단
  Server Action 함수 자체는 예외).

## 16. Server Action / 폼 / 에러 처리

**Server Action**

- Server Action은 `features/<feature>/api/actions.ts`에 모아두고 파일 최상단에
  `"use server"`를 선언한다. 컴포넌트 내부에 인라인으로 정의하지 않는다.
- 입력값은 Zod 스키마로 파싱한 뒤 사용한다. `FormData`에서 꺼낸 값은 항상
  문자열/파일이므로 `schema.safeParse`로 타입과 필수값을 동시에 검증한다.
- 성공/실패 상태를 UI에 반영해야 하는 폼은 `useActionState` + `useFormStatus`를
  사용해 `isPending`, 에러 메시지를 표시한다.
- 데이터 변경 후에는 반드시 관련 `revalidatePath`/`revalidateTag`를 호출한다.
  호출을 빠뜨리면 재검증 전까지 사용자가 오래된 데이터를 본다.
- Server Action은 폼 제출 이외에도 버튼 클릭(`startTransition` + 직접 호출)으로
  호출할 수 있다. 이 경우 로딩 상태는 `useTransition`의 `isPending`으로 관리한다.

**폼 & 유효성 검증**

- 폼 스키마는 `features/<feature>/schema.ts`에 Zod로 정의하고, 클라이언트
  유효성 검증(React Hook Form)과 서버 측 검증(Server Action)이 **같은 스키마**를
  공유하도록 한다. 검증 로직을 두 곳에 따로 작성하지 않는다.
- 클라이언트 검증은 UX 개선용일 뿐이며, 서버 측 재검증을 생략하지 않는다.

**에러 & 로딩**

- 라우트 단위 에러는 `error.tsx`에서 처리한다. `error.tsx`는 재시도용 `reset`
  함수를 받아야 하므로 반드시 `"use client"`가 필요하다.
- 하위 경로에 별도의 에러 UI가 필요하면 해당 경로에 개별 `error.tsx`를 둔다.
- 404는 `not-found.tsx` + `notFound()` 함수 조합으로 처리한다.
- 페이지 단위 스트리밍은 `loading.tsx`, 컴포넌트 단위 스트리밍은 `<Suspense>`를
  직접 사용한다. `loading.tsx`는 하위 모든 경로에 영향을 주므로 범위를 신중히
  결정한다.
- 비동기 작업이 없는 페이지에는 `loading.tsx`가 적용되지 않는다는 점을 감안해
  불필요한 로딩 파일을 만들지 않는다.
- 동적으로 갱신되는 중요한 상태 영역은 `aria-live="polite"`로 스크린리더에도
  변경 사항이 전달되도록 한다.

## 17. 메타데이터·이미지·폰트

- 값이 고정된 페이지는 `export const metadata`를, 요청 파라미터나 fetch 결과에
  따라 달라지는 페이지는 `generateMetadata`를 사용한다.
- `generateMetadata`는 페이지 컴포넌트와 동일한 `params`/`searchParams`를 받으므로
  중복 계산을 피하고, 필요하면 `fetch`의 자동 요청 중복 제거(dedupe)를 활용한다.
- OpenGraph 이미지, title, description은 실제 데이터를 반영해 소셜 공유 시
  정확한 정보가 노출되도록 한다.
- 이미지는 원본 `<img>` 대신 `next/image`의 `Image` 컴포넌트를 사용한다.
  외부 도메인 이미지는 `next.config.ts`의 `images.remotePatterns`에 등록한다.
- 웹폰트는 `next/font`(로컬 폰트는 `next/font/local`, 구글 폰트는
  `next/font/google`)로 로드해 레이아웃 시프트(CLS)와 FOUT을 방지한다.
  `@font-face`를 CSS에 직접 선언하지 않는다.

## 18. 데이터베이스 & 인증 (Supabase)

- 프로젝트 자체 도메인 데이터는 Supabase(Postgres)에 저장한다.
- Supabase 클라이언트는 세 곳에 나눠 둔다 (공식 Next.js App Router 패턴):
  - `shared/lib/supabase/client.ts` — Client Component 전용 브라우저 클라이언트
  - `shared/lib/supabase/server.ts` — Server Component/Server Action 전용,
    쿠키 기반 세션을 읽는다
  - `shared/lib/supabase/middleware.ts` — `proxy.ts`(또는 `middleware.ts`)에서
    세션을 갱신
  - `shared/lib/supabase/keep-alive.ts` — Free Plan 비활성 일시정지를 막는
    일일 질의. 아래 항목 참고
- **Free Plan은 비활성이면 일시정지되고, 이 사이트는 구조상 비활성이다.** 공개
  페이지는 전부 on-demand revalidate로 정적 서빙되고 `proxy.ts`의 `getClaims()`는
  세션 쿠키가 없으면 네트워크를 타지 않으므로, 익명 방문자는 Supabase를 한 번도
  건드리지 않는다. Vercel Schedules의 `supabase-keep-alive`(`vercel.json`)가 15분마다
  `api/keep-alive`를 깨워 `faqs` 한 행을 읽는다. 공개 URL이 없는 `function` 타깃이라
  `CRON_SECRET` 같은 비밀값이 필요 없다.
- **주기가 15분인 것은 추정이고, 하루 1회는 부족한 것으로 확인됐다.** 2026-12-15에
  매일 1회로 넣어 7일을 돌렸고 실행 기록 7건이 전부 성공이었는데도 12-22에 일시정지
  예고 메일이 왔다. Supabase가 보는 기준은 활동의 유무가 아니라 양("sufficient
  activity")이며 임계값은 공개돼 있지 않다. 공식 해결책은 Pro 업그레이드다.
- **keep-alive만은 조회 실패를 삼키지 않는다.** `features/*/api/queries.ts`는
  A-2 폴백으로 빈 배열을 반환하므로 DB가 멈춰도 화면만 조용히 비고 신호가 남지
  않는다. `pingSupabase`는 반대로 던져서 스케줄 실행 기록에 500으로 남긴다 —
  일시정지 감지기를 겸한다. `vercel schedules executions list supabase-keep-alive`로
  본다.
- 절대 `SUPABASE_SERVICE_ROLE_KEY`(RLS 우회 관리자 키)를 클라이언트로 노출하지
  않는다. 관리자 권한이 필요한 작업만 서버 전용 코드에서 이 키로 별도 클라이언트를
  만들어 쓴다. (§4 DENY 항목)
- 테이블 단위로 Row Level Security(RLS)를 활성화하고, 사용자 소유 데이터는
  본인만 수정 가능하도록 정책을 건다. 인증 없이 조회만 가능한 데이터는 `select`
  정책을 별도로 둔다. **RLS는 클라이언트 코드가 아니라 DB에서 강제되는 권한
  경계이므로, 접근 제어를 UI 조건문으로 대체하지 않는다.**
- 로그인 여부에 따른 라우트 접근 제어(리다이렉트)는 `proxy.ts`(또는
  `middleware.ts`)에서 처리해 개별 페이지마다 반복 체크하지 않는다.
- 소셜 로그인(Google/Kakao 등)은 Supabase Auth의 `signInWithOAuth`로 처리하고,
  별도 클라이언트 SDK(카카오 JS SDK 등)를 붙이지 않는다. Provider의 Client
  ID/Secret은 Supabase 대시보드(Authentication > Providers)에만 등록하고 앱
  코드/환경 변수에는 노출하지 않는다. 가입 시점에 추가 정보(닉네임 등)를 받아야
  한다면 `/auth/callback`(Route Handler)에서 세션 교환 후 프로필이 비어 있는지
  확인해 온보딩 페이지로 보낸다.
- 토큰 갱신처럼 인터셉터가 꼭 필요한 흐름이 Supabase 밖에서 추가로 생기면
  `shared/api/http-client.ts`에 Axios(또는 `ky`)를 도입한다. 이때도 Server
  Component/Server Action에서는 여전히 `fetch`를 우선 사용하고, 이 클라이언트는
  브라우저에서 실행되는 Client Component 전용으로 한정한다.
- 브라우저에서만 로드 가능한 서드파티 스크립트는 Client Component에서
  `useEffect` 또는 `next/script`로 로드한다.

## 19. 디자인 시스템

- 색상/타이포/spacing/컴포넌트 토큰의 단일 소스는 [`DESIGN.md`](./DESIGN.md)다.
  컴포넌트에 색상·크기 매직 넘버를 하드코딩하지 않는다.
- `DESIGN.md`의 토큰은 `src/app/globals.css`의 Tailwind v4 `@theme` 블록에 CSS
  변수로 선언하고, 컴포넌트에서는 그 변수를 참조하는 Tailwind 유틸리티 클래스만
  사용한다. 매핑 절차는 `DESIGN.md`의 "Next.js / Tailwind 매핑" 섹션을 따른다.
- `DESIGN.md`의 `components.*` 항목은 실제 React 컴포넌트명과 1:1 대응시킨다.
  새 UI 패턴이 필요해지면 컴포넌트를 먼저 만들지 말고 `DESIGN.md`에 토큰/컴포넌트
  정의를 먼저 추가한다.

## 20. TypeScript · 네이밍 · 스타일링

**TypeScript**

- `tsconfig.json`은 `strict: true`를 기본으로 한다.
- `any` 사용을 최대한 피하고, 명시적 타입이 어려운 경우 `unknown` + 타입 가드로
  좁힌다.
- 동적 라우트의 `params`, `searchParams`는 `Promise` 타입으로 선언한다 (Next 15+).
- 환경 변수는 `shared/lib/env.ts`에서 Zod 스키마로 파싱해 애플리케이션 전역에서
  타입이 보장된 값만 사용하고, `process.env`를 코드 곳곳에서 직접 참조하지 않는다.

**네이밍**

- 환경 변수/설정값, 진짜 상수: `UPPER_SNAKE_CASE`
- 일반 변수(`const` 포함): `camelCase`
- 컴포넌트: `PascalCase`
- 함수는 표현식 화살표 함수(`const foo = () => {}`)를 기본으로 하되, Next.js가
  이름으로 인식하는 예약 파일의 default export는 관례상
  `export default function`을 허용한다.
- Next.js 예약 파일명은 소문자를 유지하고, 일반 컴포넌트/유틸 파일명은
  케밥 케이스로 통일한다.

**스타일링**

- Tailwind CSS v4 유틸리티 클래스를 우선 사용하고, 반복되는 조합은
  `shared/ui`의 컴포넌트로 추출한다.
- 커스텀 디자인 토큰은 `globals.css`의 `@theme`에서 정의하고, 매직 넘버를
  컴포넌트에 직접 하드코딩하지 않는다.
- 조건부 클래스 조합에는 `clsx` 또는 `cva`(class-variance-authority)를 사용한다.

## 21. 테스트 전략

- 순수 함수/유틸/Zod 스키마: Vitest 단위 테스트
- Client Component의 상호작용(폼 제출, 클릭 이벤트): Testing Library
- 핵심 사용자 플로우(로그인, 검색, 핵심 전환 등): Playwright E2E
- Server Action은 별도 함수로 분리되어 있으므로 컴포넌트와 독립적으로
  단위 테스트가 가능하도록 작성한다.
- 테스트는 **실패해야 할 것이 실패하는지**를 확인한다. 통과만 확인하는 테스트는
  회귀를 못 잡는다 (§3).

## 22. 환경 변수

- `.env.example`을 기준으로 `.env.local`을 구성한다.
- `NEXT_PUBLIC_` 접두사가 붙은 값만 브라우저(Client Component)에서 접근 가능하다.
  서버 전용 비밀값에는 접두사를 붙이지 않는다.
- 필수 키:
  - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (Supabase
    프로젝트 URL/publishable 키, RLS로 보호되므로 클라이언트 노출 가능)
  - `SUPABASE_SERVICE_ROLE_KEY` (RLS 우회 관리자 키, **서버 전용, 절대 노출 금지**)
  - (현재 이 셋이 전부다. `.env.example`과 이 목록을 항상 함께 갱신한다.)

> **Supabase 프로젝트가 아직 없다.** `.env.example`만 만들어 둔 상태이므로
> 프로젝트 생성 후 실제 값을 `.env.local`에 채운다. `.env.local`은 gitignore
> 대상이며 값을 대화에 출력하지 않는다.

- 비밀값, 개인키, 액세스 토큰은 커밋하지 않는다. 값을 대화에 출력하지도 않는다.

## 24. 웹 접근성(WCAG) 지침

- UI 변경/추가 구현 시 WCAG 2.2 AA 수준 준수를 기본 원칙으로 한다.
- 시맨틱 마크업을 우선한다. 클릭 동작에는 `div` 대신 `button` 또는 `next/link`의
  `Link`를 사용하고 제목 계층(`h1`~`h6`)을 논리적으로 유지한다.
- 모든 핵심 상호작용은 키보드만으로 조작 가능해야 하며, 포커스 표시를 제거하지 않는다.
- 입력 요소에는 `label` 또는 동등한 접근 가능한 이름을 제공하고, 에러 메시지는
  색상만으로 전달하지 않는다.
- 의미 있는 이미지/아이콘은 대체 텍스트를 제공하고, 장식 요소는 스크린리더에서
  무시되도록 처리한다.
- 상태를 색상만으로 구분하지 않고 아이콘·텍스트 라벨을 함께 제공한다. 동적으로
  갱신되는 상태 영역은 `aria-live="polite"`로 변경 사항을 전달한다.
- 텍스트/배경 대비는 WCAG 기준을 만족하도록 유지한다.
- **UI 변경 시 수동 점검 항목**: 키보드 내비게이션(탭/엔터/스페이스), 포커스 표시,
  대체 텍스트, 폼 레이블.

---

