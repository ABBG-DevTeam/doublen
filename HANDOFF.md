# 작업 인계

## 2026-12-22 keep-alive 주기를 15분으로 올렸다

12-15에 넣은 매일 1회 keep-alive가 7일간 전부 성공했는데도 Supabase가 일시정지 예고
메일을 보냈다(하이웍스 메일 168927060, 발신 ant.wilson@supabase.com). 메일은 "충분한
활동(sufficient activity)을 7일 넘게 보지 못했다"고 쓰므로, 기준은 활동의 유무가 아니라
양으로 보인다. `vercel.json`의 주기를 `*/15 * * * *`로 올리고 15분 주기에 의미가 없는
`timezone`은 뺐다. 질의 내용은 `faqs` 한 행 그대로 두었는데, 또 실패했을 때 빈도가
원인이 아니라는 결론을 바로 낼 수 있게 하기 위해서다. 96건/일이 되므로 성공
`console.log`는 뺐고 집계는 실행 기록에 맡겼다.

프로덕션까지 배포했고(`main` bac29bd) 스케줄이 `*/15 * * * *` UTC `active`로 갱신된 것을
확인했다. Pro 업그레이드를 권고했으나 사용자가 크론으로 버티는 쪽을 택했다
(decisions.md [2026-12-22]).

효과는 다음 예고 메일이 오지 않는 것으로만 확인되므로, 12-29 전후에
`vercel schedules executions list supabase-keep-alive`와 kjd@abbg.co.kr 메일함을 같이
봐야 한다. 예고 메일이 또 오면 빈도를 더 올리지 말고 Pro 전환을 사용자에게 다시 제안한다.

## 2026-12-15 Supabase 일시정지 방지 keep-alive

Supabase Free 프로젝트가 반복해서 멈춰서 일일 keep-alive를 넣었다. 공개 페이지가 전부
on-demand revalidate로 정적 서빙되고 `proxy.ts`의 `getClaims()`는 세션 쿠키가 없으면
네트워크를 타지 않아, 익명 방문자의 요청은 Supabase에 닿지 않는 구조였다.
`vercel.json`에 Vercel Schedules `supabase-keep-alive`(매일 03:00 KST, `function` 타깃)를
두고 `src/app/api/keep-alive/route.ts`가 `shared/lib/supabase/keep-alive.ts`의
`pingSupabase`로 `faqs` 한 행을 읽는다. 다른 조회와 달리 실패를 삼키지 않으므로 실행
기록의 500이 일시정지 신호가 된다. `@vercel/schedules` 0.0.4를 새로 추가했고,
`vercel build` 산출물에서 함수 경로 `api/keep-alive`와 `schedule/v1beta` 트리거가 붙는
것을 확인했다. 단위 테스트 4건을 넣고 에러 삼키기를 주입해 실패도 확인했다.
`vercel build` 산출물이 lint에 걸려 `eslint.config.mjs`에 `.vercel/**`을 추가했다.

PR #20을 머지해 프로덕션까지 배포했다(`main` 41586de). 스케줄은 `active`로 등록됐고
수동 실행 1건이 `succeeded`(1504ms, 에러율 0)여서 운영 Supabase까지 실제로 닿는 것을
확인했다. 공개 요청은 `x-matched-path: /_not-found`로 떨어져 핸들러에 도달하지 않는다.
Pro 업그레이드와 외부 알림은 보류했다(decisions.md).

## 2026-10-06 챗봇 한국어 응답 차단

결과보고서 재작성 전에 사용자가 챗봇의 한국어 응답을 막도록 결정해서(decisions.md),
`gemini.ts`가 한글이 든 마지막 질문과 분류기의 `ko` 판정에 영어 안내를 반환하도록 바꿨고,
외국어 응답은 그대로 두었으며, 단위 테스트 2건 추가와 E2E 예시의 베트남어 전환,
AGENTS.md §8·STACK.md·DESIGN.md·챗봇 README의 언어 정책 갱신을 함께 했다.
배포 후 결과보고서·시연 영상·index.html의 한국어 질문 예시를 베트남어로 바꾼다.

## 2026-10-01 매장 수 27개점(2026년 기준) 갱신

고객사 요청으로 매장 수를 2026년 기준 27개점, 폐업 0건으로 바꿨다. 월은 표기하지 않는다.
`STORE_COUNT`, 페이지 문구·메타·공유 이미지, About 연혁(2026), 챗봇 지시문을 고쳤다.
매장 집계 그래픽은 27칸이 9×3으로 맞도록 9열로 바꿨다. E2E 문구 기대값도 맞췄다.
지식 문서 4개를 갱신해 새 저장소에 등록했고 Vercel 저장소 ID를 교체했다.
관리자 게시물 3건(공지 2, FAQ 1)의 22를 27로 수정했다.
로컬 Supabase가 꺼져 있어 E2E 3건은 기본 제한시간을 넘겼고 120초로 늘려 통과했다.
`.env.local`의 GEMINI_FILE_SEARCH_STORE는 사용자가 새 ID로 바꿔야 한다.

## 2026-09-30 Gemini 계정 교체와 지식 저장소 재등록

사용자가 새 Google 계정으로 GEMINI_API_KEY를 새로 발급했다. File Search 저장소는
발급 계정에 묶여 새 키로 기존 저장소 조회 시 403이 났고, 운영 챗봇이 502를 반환했다.
`docs/chatbot/knowledge/` 5개 문서를 등록 스크립트로 새 계정 저장소에 다시 올렸다.
문서는 9/14 등록본(e8fc59a)과 같다. Vercel 세 환경의 키와 저장소 ID를 갱신하고 재배포했다.
재배포 후 운영 `/api/chat`의 영어·한국어 질문 답변(HTTP 200)을 확인했다.
`.env.local`의 GEMINI_FILE_SEARCH_STORE는 비밀 파일 규칙상 사용자가 직접 갱신한다.
옛 계정 저장소는 새 키로 접근할 수 없어 정리하지 않았다.

## 2026-09-14 페이지별 모션 개선

사용자 요청에 따라 상승 전용 리빌을 페이지별 모션으로 확장했다.
제목 단어 마스크, 사진 셔터·스크롤 이동, 매장 집계·연혁선, 단계별 전개,
간판 점등, FAQ 높이 전환과 버튼·연락처 반응을 추가했다.
DESIGN.md Motion을 갱신했으며 새 의존성이나 이미지 자산은 추가하지 않았다.

화면 검사에서 마스크가 IntersectionObserver의 교차 영역을 0으로 만드는 문제를
발견했다. 최초 프레임과 resize에서도 위치를 검사하도록 수정하고 회귀 검사를 추가했다.
단어 간 공백은 마스크 바깥으로 옮겼다. 공백을 제거한 브라우저 변형에서 센서 차이를 확인했다.

검증: make check·make build 통과. 전체 E2E는 126/127 통과, 기존 Privacy의
공유 로컬 DB 문안과 fixture 충돌 1건 실패. DB는 변경하지 않았다.
390px·1440px의 9개 페이지 가로 넘침 없음, FAQ 키보드 Enter·Space와 포커스 확인.
최종 모션·FAQ·이미지 E2E 20/20과 make check(단위 테스트 185개)가 통과했다.
수정 후 Brands 사진 3장의 첫 화면 노출·마스크 완료·실제 이미지 로드를 재확인했다.
사용자가 모션 변경의 dev 커밋·push와 main 대상 PR 생성을 승인했다.
다음 단계는 PR 검토다. 병합·배포는 이번 승인 범위에 포함되지 않는다.

## 2026-09-14 후속: 공통 Git·Codex 게이트

기존 dev 작업 위에 반영한 게이트의 배포 버전은 키트 0.9.2다.
배포 확인: 키트 main c5fdb3a. 적용 파일은 `.githooks/pre-commit`,
`.codex/hooks.json`, `hooks/check-on-stop.py`와 키트 센서 3종을 확인해야 한다.
AGENTS 지도·§3와 인벤토리에서 공통·Claude 전용·Codex 전용 연결을 구분했다.
기존 Claude 4종·Makefile·프로젝트 센서·미커밋 제품 작업은 보존했다.

업데이트 전 `make check`는 통과했다. 후속 하네스·포맷·prose 검사도 통과했다.
격리된 공백 경로 fixture에서 Codex 설정 명령과 Git 훅의 성공·실패·재시도 5건 통과.
실제 커밋은 만들지 않았다. 최종 전체 검사 결과는 아래 검증 기록을 따른다.

Codex는 프로젝트 신뢰 후 `/hooks`에서 새 정의를 검토·신뢰해야 활성화된다.
실제 모델 세션의 훅 연결·실패 후 재개는 미검증이다. 신뢰 설정을 자동 승인하지 않았다.
Git 훅은 연결·실행권한이 확인됐다. `--no-verify`와 부분 스테이징의 한계는 남는다.
원격 CI가 없어 원격 병합 강제는 미연결이며 로컬 검사 통과와 구분해야 한다.
후속 승인 범위: 기존 챗봇 커밋과 하네스 변경을 합쳐 dev에서 커밋·push하고 main 대상 PR 하나로 검토.

0.9.0의 미채움 크래시 수정도 포함됐다. 원래 HARNESS_ENGINEERING.md는 docs/harness/LEGACY-HARNESS-ENGINEERING.md에 보존했다.

---

이전 도입·제품 작업 기록:

2026-09-14, dev 브랜치. 사용자 요청: 챗봇 구현과 공용 하네스 도입 병렬 진행.
커밋·push·PR은 사용자 승인 전 실행하지 않는다. 이번 작업에서 실행하지 않았다.

## 완료

- 최신 챗봇 UI: 배경을 가리지 않는 비모달 패널, 페이지 이동·새로고침 후 열림 상태 유지.

- 키트 0.9.0 배치, 기존 CLAUDE 796줄과 AGENTS 생성 블록 무손실 보존.
- AGENTS는 전체 148줄 계약, CLAUDE는 한 줄 import. 스택·실패기록·공백은 docs로 분리.
- Makefile은 기존 npm/Vitest/Playwright 명령을 호출. 기존 scripts/·e2e/ 센서 보존.
- Claude 훅 4종 병합, 기존 커밋 예시 별도 보존. 훅 차단·통과 직접 검증.
- 챗봇 API·UI·공개 문서와 운영 설정 구현. 상세는 docs/chatbot/README.md.
- 대화 유지 수정: 내부 Link 이동, 탭 sessionStorage 복원, New chat 초기화, 중단된 답변 재시도.
- 회사 관련 질문 사전 판별 추가. 무관한 요청은 검색·본문 생성 없이 고정 안내, 판별 실패도 답변 생성 차단.

## 검증 결과

- make check 통과: format-check, lint(경고 실패), typecheck, Vitest 22파일 185테스트, prose, 명령·가이드 검사.
- make doctor: 연결·권한·상태 파일 확인. CI 워크플로 없음은 기존 공백.
- 챗봇 담당 검증: 영어/한국어 실제 API 호출, 무관한 질문·회사명을 붙인 우회 요청 차단, 챗봇 E2E 4/4 통과.
- 전체 E2E 최초 123/125 통과. 챗봇 Tab 문제 수정 후 챗봇 테스트 재검증 통과.
- 남은 privacy E2E는 공유 로컬 DB의 더 최신 fixture와 기대 문안 충돌. 데이터를 삭제하지 않았다. 전체 E2E 통과로 표시하지 않는다.

## 다음 한 걸음

사용자에게 구현과 검증 결과를 보고한다. 커밋·push·PR은 요청/승인 이후 수행한다.
전체 E2E는 격리된 테스트 DB에서 privacy fixture 충돌을 해결한 뒤 재검증한다.
키트 첫 업데이트 미리보기에서 VERSION 쓰기 부작용을 관찰했다. docs/harness/ADOPTION-AUDIT.md를 먼저 확인한다.

## 후속 최종 검증

`make check` 통과: 하네스·포맷·린트·타입·단위 테스트 185건·prose.
Git 게이트와 Codex 설정 명령의 격리 검증도 통과했으며 런타임 신뢰는 위 미검증 항목으로 남는다.
이 작업 중 별도 제품 세션의 챗봇·CSS·E2E 변경을 감지했다. 하네스 작업에서는 해당 소스를 수정하거나 되돌리지 않았으며 최종 테스트는 185건이었다.
