# 센서 계약

모든 센서는 스택과 무관하게 이 계약을 지킨다. 어댑터(스택별 구현)가 이 계약을
채운다.

> **근거**: Böckeler, [Maintainability sensors for coding agents](https://martinfowler.com/articles/sensors-for-coding-agents.html)
> — "A sensor is meant to give the agent feedback so that it can self-correct."
> 그리고 "we have to provide much more guidance for the self-correction than when
> we use the tools out of the box." 도구 원본 출력을 그대로 흘리는 것은 센서가
> 아니다. **다음 시도의 컨텍스트가 될 수 있는 형태**여야 센서다.

---

## 1. 슬롯

슬롯은 **스택 무관한 인터페이스**다. 이름은 고정이고, 뒷단만 스택에 맞춰 바뀐다.
슬롯 없이 특정 도구를 가이드에 하드코딩하지 않는다.

| 슬롯 ID         | 역할                             | 필수 여부          | 기본 시점  |
| --------------- | -------------------------------- | ------------------ | ---------- |
| `lint`          | 스타일·패턴 정적 분석            | 필수               | pre-commit |
| `typecheck`     | 타입 검사                        | 스택에 있으면 필수 | pre-commit |
| `test`          | 빠른 단위 테스트                 | 필수               | pre-commit |
| `test-full`     | 전체 테스트 (느린 것 포함)       | 필수               | CI         |
| `format-check`  | 포맷 검사 (워킹트리 불변)        | 필수               | pre-commit |
| `arch`          | 레이어·의존 방향 위반            | 필수               | pre-commit |
| `deps`          | 의존성 취약점·순환               | 권장               | CI         |
| `deadcode`      | 미사용 코드                      | 권장               | continuous |
| `coverage`      | 커버리지                         | 권장               | CI         |
| `prose`         | 문서 글쓰기 버릇 (래칫)          | 권장               | pre-commit |
| `harness-check` | 하네스 자기 검사 (드리프트·위생) | **항상 필수**      | pre-commit |

`harness-check`와 `prose`는 스택과 무관해서 키트가 직접 제공한다. 나머지는 어댑터가 채운다.

### 채우지 못한 슬롯은 `MISSING`으로 명시한다

조용히 건너뛰지 않는다. `docs/HARNESS.md`에 `MISSING`으로 적고, `AGENTS.md`의
"알려진 센서 공백"에도 올린다.

> 센서가 한 번도 울리지 않은 것이 **품질이 좋아서인지 탐지가 없어서인지**
> 구분되지 않는 상태를 만들지 않기 위해서다. 빈 슬롯은 정보이지 부재가 아니다.

---

## 2. 출력 규약

### 통과

```
[sensor:lint] PASS
```

한 줄이면 충분하다. 통과한 센서가 장황하면 실패한 센서의 출력이 묻힌다.

### 실패

```
[sensor:lint] FAIL (7 issues)
  1. src/user.ts:42 — 미사용 import 'Foo' — FIX: 해당 import 줄을 삭제한다
  2. src/api.ts:13 — any 타입 사용 — FIX: 반환 타입을 명시하거나 unknown 후 좁힌다
  ...
  (7개 중 상위 5개만 표시 — 전체는 .harness/logs/lint.log)
```

### 규칙

| 규칙                                  | 이유                                                             |
| ------------------------------------- | ---------------------------------------------------------------- |
| **stdout 최대 20줄**                  | 장황한 출력은 에이전트 컨텍스트를 오염시킨다. 상세는 로그 파일로 |
| **모든 이슈 라인에 `FIX:`**           | 고치는 방법 없는 지적은 다음 시도의 컨텍스트가 되지 못한다       |
| **`FIX:`가 없으면 센서 미완성**       | 규약 위반이지 예외가 아니다                                      |
| **상세는 `.harness/logs/<슬롯>.log`** | 경로만 알려주고 본문은 흘리지 않는다                             |

### 종료 코드

| 코드 | 의미                                |
| ---- | ----------------------------------- |
| `0`  | 통과                                |
| `1`  | 실패 — 코드에 문제가 있다           |
| `2`  | **센서 자체 오류** — 설정·환경 문제 |

`1`과 `2`를 구분하는 이유: `2`는 에이전트가 코드를 고쳐서 해결할 수 없다.
고치려 들면 엉뚱한 곳을 건드린다. 설정을 고치거나 사람에게 넘겨야 한다.

---

## 3. 실행 시점 (quality left)

> **근거**: Böckeler는 센서 배치를 네 단계로 나눈다 — 세션 중 / CI / 스케줄 /
> 런타임. 그리고 "Distribute controls across the lifecycle based on cost and
> speed". 싸고 빠른 것은 앞으로, 비싸고 느린 것은 뒤로.

| 시점         | 무엇이 도는가                                                   | 상한          |
| ------------ | --------------------------------------------------------------- | ------------- |
| `pre-commit` | `harness-check` `format-check` `lint` `typecheck` `test` `arch` | 수 초~수십 초 |
| `CI`         | 위 전부 + `test-full` `coverage` `deps`                         | 수 분         |
| `continuous` | `deadcode`, 드리프트 스캔                                       | 주 1회        |

**모든 센서는 자기 시점을 선언해야 한다.** 시점 없는 센서는 결국 아무 데서도
돌지 않거나, 모든 곳에서 돌아 느려진다. 선언 위치는 `docs/HARNESS.md` 인벤토리의
"시점" 컬럼이다.

---

## 4. 래칫 (baseline)

기존 코드베이스에 센서를 새로 넣을 때 위반이 0일 수는 없다. 처음부터 0을
요구하면 도입 자체가 불가능해진다.

각 센서는 baseline을 지원한다:

- 현재 위반 수를 `tool/<슬롯>-baseline.json`에 기록한다
- **늘어나면 실패**, 줄어들면 baseline을 갱신할 수 있다
- baseline은 커밋한다 — 부채의 크기가 버전 관리돼야 줄어드는 게 보인다

> **근거**: Böckeler — "constraints are preserved without forcing a binary
> suppress-or-comply choice." 억제(suppress)와 준수(comply) 사이의 이분법을
> 강요하지 않는 것이 핵심이다. 억제만 가능하면 전부 억제된다.

---

## 5. 센서가 아닌 것

혼동하면 하네스가 거짓 신호를 낸다.

| 이름          | 왜 센서가 아닌가                         |
| ------------- | ---------------------------------------- |
| `make doctor` | 관찰 도구. **항상 exit 0**. 막지 않는다  |
| `make dev`    | 종료되지 않는다                          |
| `make format` | 워킹트리를 바꾼다. 검사는 `format-check` |
| 사람 리뷰     | 재현되지 않고 자동으로 돌지 않는다       |
| 통과율 100%   | 테스트가 너무 쉽다는 신호일 수 있다      |

**막아야 하는 것은 doctor가 아니라 센서에 넣는다.** doctor가 빨간불을 띄우고도
통과시키면, 그 빨간불은 곧 무시된다.

---

## 6. 새 센서를 추가할 때

1. `tool/`에 스크립트를 만들고 `sensor-lib.sh`를 source한다 (규약이 공짜로 따라온다)
2. `Makefile`에 타깃을 만들고 `## 이름: 설명` 주석을 단다
3. `SENSORS`(pre-commit) 또는 `SENSORS_CI`에 넣는다
4. **`AGENTS.md` §2에 선언한다** — 안 하면 `make harness-check`가 잡는다
5. `docs/HARNESS.md` 인벤토리에 등록한다. **"막으려는 실패" 칸은 비울 수 없다**
6. **위반을 일부러 주입해 실제로 실패하는지 확인한다**

6번을 건너뛴 센서는 센서가 아니다. 실패하는 걸 본 적 없는 검사는 통과만 하는
장식이다.
