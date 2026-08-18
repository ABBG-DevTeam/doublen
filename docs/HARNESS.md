# 하네스 인벤토리

2026-09-14 agent-harness-kit 0.9.0 도입. [실측 절차](https://github.com/ABBG-DevTeam/agent-harness-kit/blob/main/docs/ADOPTING_EXISTING.md)와 [daebak-admin PR 1](https://github.com/ABBG-DevTeam/daebak-admin/pull/1)을 확인했다.

| 구성요소         | 계층          | 위치                                                        | 실행 시점             | 막으려는 실패                          | 제거 조건        | 추가일     | 작동 도구             |
| ---------------- | ------------- | ----------------------------------------------------------- | --------------------- | -------------------------------------- | ---------------- | ---------- | --------------------- |
| 공통 계약        | Guide         | AGENTS.md                                                   | 세션 시작             | 도구별 지침 불일치                     | 동일 계약 대체   | 2026-09-14 | 공통: 에이전트·사람   |
| 도메인·디자인    | Guide         | docs/STACK.md, DESIGN.md                                    | 해당 변경             | 콘텐츠·디자인 규칙 유실                | 대체 규칙 검증   | 2026-09-14 | 공통: 에이전트·사람   |
| 명령 드리프트    | Sensor        | tool/check-commands.sh                                      | make check            | 가이드에만 존재하는 명령               | 동등 검사 대체   | 2026-09-14 | 공통: 에이전트·사람   |
| 가이드 위생      | Sensor        | tool/check-guide.sh                                         | make check            | 중복 본문·과대 가이드·빈 인벤토리      | 동등 검사 대체   | 2026-09-14 | 공통: 에이전트·사람   |
| 산문 래칫        | Sensor        | tool/check-prose.sh                                         | make check            | 기존보다 과도한 문서 강조              | 팀 합의          | 2026-09-14 | 공통: 에이전트·사람   |
| 포맷             | Sensor        | npm format:check                                            | make check            | 서식 드리프트                          | 포맷 도구 교체   | 2026-09-14 | 공통: 에이전트·사람   |
| 린트             | Sensor        | eslint.config.mjs                                           | make check            | 코드 결함·경고 누적                    | 동등 검사 대체   | 2026-09-14 | 공통: 에이전트·사람   |
| 타입             | Sensor        | tsconfig.json                                               | make check            | 타입 경계 파손                         | 동등 검사 대체   | 2026-09-14 | 공통: 에이전트·사람   |
| 단위 테스트      | Sensor        | vitest.config.ts, scripts/upload-chatbot-knowledge.test.mjs | make check            | 로직·토큰·업로드 회귀                  | 동등 검사 대체   | 2026-09-14 | 공통: 에이전트·사람   |
| E2E              | Sensor        | e2e/, playwright.config.ts                                  | make test-full        | 실제 화면·폼·런타임 회귀               | 동등 검사 대체   | 2026-09-14 | 공통: 에이전트·사람   |
| 빌드             | Sensor        | npm build                                                   | 라우트·설정 변경      | 번들·라우트 생성 실패                  | 빌드 체계 교체   | 2026-09-14 | 공통: 에이전트·사람   |
| 이미지 센서      | Sensor        | scripts/audit-image-density.mjs                             | 이미지 변경           | 전송 픽셀·표시 밀도 혼동               | 이미지 체계 교체 | 2026-09-14 | 공통: 에이전트·사람   |
| 재시도·보고      | Loop          | AGENTS.md §5                                                | 실패 시               | 같은 오류 반복·허위 완료               | 동등 루프 대체   | 2026-09-14 | 공통: 에이전트·사람   |
| 상태 인계        | Memory        | HANDOFF.md, plan.md, decisions.md                           | 단계 완료             | 세션 단절 후 진행 손실                 | 대체 저장소      | 2026-09-14 | 공통: 에이전트·사람   |
| 권한 설정        | Permission    | .claude/settings.json                                       | 도구 실행             | 승인 범위 밖 변경                      | 동등 경계 대체   | 2026-09-14 | Claude Code 전용      |
| 비밀값 훅        | Permission    | hooks/guard-secrets.sh                                      | 편집 전               | 코드에 비밀값 기록                     | 동등 검사 대체   | 2026-09-14 | Claude Code 전용      |
| 편집·완료 훅     | Loop          | hooks/mark-dirty.sh, hooks/sensor-gate.sh                   | 편집·종료             | 검사 없이 완료                         | 동등 게이트 대체 | 2026-09-14 | Claude Code 전용      |
| 시작 훅          | Memory        | hooks/session-start.sh                                      | 세션 시작             | 인계 미확인                            | 동등 주입 대체   | 2026-09-14 | Claude Code 전용      |
| 커밋 훅          | Sensor        | .githooks/commit-msg                                        | 커밋                  | 제목 형식 오류                         | 동등 검사 대체   | 2026-09-14 | 공통: 에이전트·사람   |
| 관찰             | Observability | tool/harness-doctor.sh                                      | make doctor           | 연결 안 된 하네스                      | 동등 관찰 대체   | 2026-09-14 | 공통: 에이전트·사람   |
| 상류 비교        | Observability | tool/harness-upstream.sh                                    | make harness-upstream | 프로젝트 개선의 고립                   | 대체 동기화      | 2026-09-14 | 공통: 에이전트·사람   |
| 센서 커밋 게이트 | Loop          | .githooks/pre-commit                                        | 커밋 직전             | 검사 실패인 변경의 커밋                | 동등 게이트 대체 | 2026-09-14 | 공통: Git             |
| Codex 턴 게이트  | Loop          | .codex/hooks.json, hooks/check-on-stop.py                   | Stop                  | Claude 편집 마커 없는 변경의 검사 생략 | 동등 게이트 대체 | 2026-09-14 | Codex: 설정·신뢰 필요 |

기존 tool/는 없었으며 scripts/·e2e/·소스 내 테스트는 삭제하지 않았다.
make check는 SENSORS를 순회한다. make check-ci는 추가로 Supabase가 필요한 E2E를 실행한다.
아키텍처·coverage·deps·deadcode 전용 슬롯은 MISSING이며 [센서 공백](SENSOR-GAPS.md)에 남긴다.

## 원문 보존과 업데이트

CLAUDE 원문과 AGENTS 생성 블록은 docs/harness/LEGACY-*에 바이트 그대로 보존한다.
현재 계약은 AGENTS이며 CLAUDE는 한 줄 import다. 실패 기록은 해결된 항목도 이동만 했다.
기존 커밋 예시 두 줄은 .githooks/commit-examples로 분리했다.
초기 도입은 HARNESS_ENGINEERING.md를 보존했다. 후속 갱신은 원문을
`docs/harness/LEGACY-HARNESS-ENGINEERING.md`에 보관한 뒤 상류 원리로 동기화했다.
첫 업데이트는 `sh ../agent-harness-kit/init.sh . --update --dry-run`으로 차이를 먼저 확인한다.
키트 관리 스크립트는 임의 변경하지 않고 센서 오탐은 상류에서 수정한다.

## 월간 위생

[기존 체크리스트](harness/GUIDE-HYGIENE.md)를 보존한다. 명령·권한·훅 연결과 위 인벤토리를 대조하고 새 규칙의 근거를 확인한다.

## 2026-09-14: 도구 중립 게이트 갱신

키트 0.9.2의 Git/Codex 게이트를 적용했다. 배포 확인은 키트 main c5fdb3a이며
.harness/VERSION과 아래 파일·연결을 함께 확인해야 한다.

- `.githooks/pre-commit`: 매 커밋 `make check`, 실패 시 커밋 거절.
- `.codex/hooks.json`·`hooks/check-on-stop.py`: Codex Stop에서 직접 검사.
- `tool/check-guide.sh`: 헤더 이름으로 인벤토리 검사, 작동 도구 빈 칸 검출.
- 기존 Claude 훅 4종과 프로젝트 센서·커밋 예시는 유지.

Git은 `core.hooksPath=.githooks`와 실행 권한이 필요하다. 검사는 작업 트리 기준이므로
부분 스테이징·미추적 파일과 커밋 스냅샷의 차이가 남을 수 있다.
`--no-verify`·훅 설정 변경으로 우회할 수 있으며 원격 병합 보호는 CI의 별도 책임이다.
현재 CI 워크플로가 없어 원격 강제는 미연결이다. 기존 센서를 지우거나 완화하지 않았다.

Codex 지원 버전에서 프로젝트 신뢰 후 `/hooks`로 새 정의를 검토·신뢰해야 실행된다.
설정 파일 배치와 실제 세션 연결은 별개다. 이번 작업에서 신뢰 설정을 자동 승인하지 않았다.
턴 종료마다 검사가 실행되므로 읽기 전용 턴에도 비용이 발생할 수 있다.
540초를 넘기면 실패로 보고하고 한 번의 재시도 후에도 실패하면 미검증 경고로 종료한다.
`HARNESS_GATE=off`와 턴 재시도 상한은 Git 게이트를 해제하지 않는다.

공식 근거: [Codex Hooks](https://learn.chatgpt.com/docs/hooks),
[Git hooks](https://git-scm.com/docs/githooks). 선택 이유와 남은 검증은 decisions.md·HANDOFF.md 참고.
