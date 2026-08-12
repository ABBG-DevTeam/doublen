# 기존 저장소 도입 감사

2026-09-14 dev에서 진행했다. 기준은 키트 docs/ADOPTING_EXISTING.md와 daebak-admin PR #1이다.

| 확인 항목           | 관찰                                               | 조치                                                           |
| ------------------- | -------------------------------------------------- | -------------------------------------------------------------- |
| 가이드 실체         | AGENTS는 Next 생성 블록 9줄, CLAUDE는 796줄 본문   | CLAUDE 원문 보존 후 계약을 AGENTS 148줄로 통합                 |
| 기존 센서           | tool/ 없음, scripts/·e2e/·Vitest 존재              | 기존 경로 유지, tool 키트 센서 추가                            |
| 브랜치              | 로컬 main/dev, 현재 dev, 원격 기본 main            | dev에서 작업, 커밋·push·PR 미실행                              |
| 커밋 관행           | git log 최근 50건과 훅 확인                        | 기존 제목 규칙과 예시 보존, 실제 커밋 없이 훅 직접 검증        |
| 명령 실체           | test는 vitest run, test:watch는 vitest             | make test는 종료형 npm test 연결                               |
| lint                | 기본 eslint는 경고 실패 옵션 없음                  | make lint에 --max-warnings=0                                   |
| 환경 변수           | 코드에 revalidation·사이트 URL·Gemini 키 이름 존재 | 실제 목록은 .env.example 포인터로 통합, 값 출력 없음           |
| 문서 내 초기 상태   | Supabase 미구축·3개 키뿐이라는 과거 설명           | 원문을 기록으로 보존하고 현행 계약과 구분                      |
| 기존 포맷 부채      | decisions와 privacy 소스 2개                       | 동작 변경 없이 Prettier 적용                                   |
| 키트 원본·이관 문서 | 포맷 적용 시 원문/업데이트 비교가 달라짐           | 명시적 prettierignore 경로로 원문 보존                         |
| CI                  | 기존 워크플로 없음                                 | doctor 경고와 센서 공백 기록, 이번 요청에서 CI 신규 구성 안 함 |

## 수행 검증

- make harness-check: 명령 16개, 지도 경로 14개, 인벤토리 21개 검사 통과.
- make doctor: 훅 4종, hooksPath, 실행 권한, 상태 파일 확인. CI 없음은 관찰 경고다.
- 커밋 훅: 잘못된 제목 exit 1, 유효 제목 exit 0. 커밋은 생성하지 않았다.
- 편집/종료 훅: 임시 프로젝트에서 dirty 생성 → 종료 차단 exit 2 → dirty 해제 후 exit 0.
- 보존 검증: git HEAD의 CLAUDE와 LEGACY-GUIDE 바이트 비교, AGENTS 생성 블록과 전체 실패 섹션 포함 여부 확인.
- make check 최종 결과와 챗봇 검증은 HANDOFF.md를 확인한다.

설치·watch·생성·배포는 검사 명령이 아니므로 감사 목적으로 실행하지 않았다. 기존 명령 정의는 package.json과 대조했다.

## 첫 업데이트 미리보기

도입한 키트는 0.9.0이다. --update --dry-run 실행 시 상류가 0.9.1로 바뀌어 HARNESS_ENGINEERING.md와 check-guide.sh 차이가 표시됐다.
미리보기인데 stamp_version이 버전을 기록하는 문제를 확인했다. 인프라는 갱신되지 않아 .harness/VERSION을 실제 배치본 0.9.0로 바로잡았다.
상류 파일은 변경하지 않았다. 다음 업데이트 시 이 동작과 기존 HARNESS_ENGINEERING.md의 보존 여부를 함께 검토한다.
