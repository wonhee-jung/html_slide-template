# 프로젝트 규칙 — HTML Slide Template

발표자료를 **생성**할 때 지켜야 할 전체 규칙. 이 파일만 읽으면 작업할 수 있다.
(사용자용 문서는 `README.md` — 조작법 · 테마 변경 · 새 타입 추가 절차)

## 1. 역할 분리

- `contents/` : 발표 원본 자료 (입력)
- `data/slides.js` : 분석 결과물 (출력) — **에이전트가 수정하는 유일한 파일**
- `index.html`, `css/`, `js/` : 디자인 시스템 (불변) — 발표자료 생성 작업에서는 **수정 금지**

## 2. 브랜치 규칙

- `main` 에는 **템플릿에 필요한 내용만** 커밋한다.
- 각 발표자료는 **개별 브랜치**를 개설해 그 안에서 생성한다.

## 3. 발표자료 생성 절차

1. **읽기** — `contents/` 전체를 읽는다. 읽지 않고 슬라이드를 쓰지 않는다.
   `contents/00-brief.md` 가 있으면 목적 · 청중 · 시간 · 원하는 결론의 기준으로 삼는다.
   사실 · 수치 · 고유명사를 원본 파일 기준으로 목록화한다.
2. **핵심 메시지 1개 추출** — 청중이 딱 하나만 기억한다면 무엇인가.
3. **스토리라인 배치** — 자료의 목차를 그대로 옮기지 않는다.
   **문제 → 과정 → 결과 → 결론**으로 재구성한다.
4. **타입 매핑** — 각 구간에 맞는 슬라이드 타입을 고른다 (§4).
5. **개요 확인** — 슬라이드 개요(순서 · 타입 · 한 줄 메시지)를 **먼저 제시하고**, 확인을 받은 뒤 작성한다.
6. **압축** — 분량 상한(§7)에 맞춰 줄인다. 넘치면 슬라이드를 나눈다.
7. **작성** — `data/slides.js` 를 생성한다. 각 슬라이드 위에 근거 파일을 주석으로 남긴다.

   ```js
   /* 근거: contents/30-results.json (p95 latency), contents/20-approach.md */
   ```
8. **검증** — §8 체크리스트를 확인한다.

## 4. 흐름 → 슬라이드 타입 매핑

| 발표 구간 | 자료에서 찾을 신호 | 슬라이드 타입 |
|---|---|---|
| 도입 | 제목 · 발표자 · 일시 | `cover` |
| 챕터 전환 | 주제가 바뀌는 지점 | `section` |
| 배경 · 문제 | "현재 …가 어렵다", 페인포인트 목록 | `as-is-to-be` · `cards` |
| 개념 · 구성 요소 | 병렬 나열, 원칙, 기능 목록 | `cards` |
| 과정 · 아키텍처 | 단계 · 데이터 흐름 · 처리 순서 | `pipeline` |
| 기술 선택 근거 | 대안 검토, 트레이드오프 표 | `comparison-table` |
| 결과 | 숫자, 벤치마크, 개선율 (JSON/CSV) | `metrics` |
| 적용 사례 | 특정 팀 · 프로젝트의 서사 | `case-study` |
| 향후 계획 | 분기 · 마일스톤 | `roadmap` |
| 마무리 | 결론, 요청사항 | `key-takeaways` → `qna` |

전형적인 15분 구성 (11~14장):

```text
cover → section(배경) → as-is-to-be → section(접근) → cards → pipeline
      → comparison-table → section(결과) → metrics → case-study
      → roadmap → key-takeaways → qna
```

## 5. 모든 슬라이드의 공통 구조

```
┌──────────────────────────────────────────────┐
│ ▬ SECTION LABEL                   Deck Title │  header
├──────────────────────────────────────────────┤
│                                              │
│  Slide Title                                 │  body
│  Lead sentence                               │
│  … 타입별 컴포넌트 …                          │
│                                              │
├──────────────────────────────────────────────┤
│ Footer note                          03 / 11 │  footer
└──────────────────────────────────────────────┘
```

- **section label**: 슬라이드의 `label` → 없으면 직전 `section` 슬라이드의 라벨 → 없으면 `deck.defaultLabel`
- **deck title**: `deck.title` (모든 슬라이드 공통)
- **footer note**: 슬라이드의 `footnote` → 없으면 `deck.footerNote`
  (`note` 는 슬라이드 **본문 하단** 보조 문구로, footer 와는 별개)
- **페이지 번호**: 전체 슬라이드 기준 `현재 / 전체` (`01 / 11`) — 자동 계산
- `cover` · `section` · `qna` 는 **전면 슬라이드**라 header/footer 를 표시하지 않는다

### 인라인 마크업

모든 텍스트 필드는 HTML 이 이스케이프된다. 다음 두 가지만 허용된다.

- `**굵게**` → **굵게**
- `` `코드` `` → 코드

## 6. 슬라이드 타입 레퍼런스 (11종)

모든 슬라이드는 공통 옵션 `label`(section label), `footnote`(footer 좌측 각주)를 가질 수 있다.
`note` 는 일부 타입에서 본문 하단 보조 문구로 쓰인다.

### `cover` — 표지
```js
{ type:'cover', eyebrow:'R&D Sharing Session', title:'제목', subtitle:'한 문장 요약',
  meta:[{label:'Date', value:'2026-08-24'}] }
```

### `section` — 챕터 구분 (네이비 전면)
```js
{ type:'section', number:'Section 01', label:'Background',
  title:'배경과 문제 정의', summary:'챕터 개요' }
```
> `label` 은 **이후 슬라이드들의 기본 section label** 로 이어진다.

### `cards` — 병렬 개념 나열
```js
{ type:'cards', title, lead, columns:3,
  cards:[{ icon:'◆', title, desc, tags:['CSS'] }] }
```

### `pipeline` — 순차 흐름 (3~5단계 권장)
```js
{ type:'pipeline', title, lead, note,
  steps:[{ title:'수집', desc:'…', badge:'Kafka' }] }
```

### `as-is-to-be` — 개선 전/후 대비
```js
{ type:'as-is-to-be', title, lead, note,
  asIs:{ badge:'As-Is', title, items:['…'] },
  toBe:{ badge:'To-Be', title, items:['…'] } }
```

### `comparison-table` — 대안 비교표
```js
{ type:'comparison-table', title, lead, note,
  columns:['평가 항목','A','B','제안'],
  highlightColumn:3,              // 0-based, 강조할 열
  rows:[['제작 시간','4시간','2시간','30분'],
        ['일관성', false, false, true]] }   // true → ●, false → ○
```
> 각 행의 첫 칸은 자동으로 행 헤더(`<th>`)가 된다.

### `metrics` — 핵심 수치 (4개 이하 권장)
```js
{ type:'metrics', title, lead, note, columns:4,
  metrics:[{ value:'87', unit:'%', label:'절감률', delta:'▲ 12%p', trend:'up' }] }
```
> `trend`: `up` (초록) / `down` (빨강) / `flat` (회색)

### `case-study` — 적용 사례
```js
{ type:'case-study', title, lead,
  client:'플랫폼 R&D 그룹', context:'운영 조직',
  facts:[{label:'Period', value:'2026 Q2–Q3'}],
  challenge:'문자열 또는 배열',
  approach:['배열이면 불릿 리스트로 렌더'],
  result:['성과 1','성과 2'] }
```
> `challengeLabel` / `approachLabel` / `resultLabel` 로 블록 제목 변경 가능.

### `roadmap` — 일정 로드맵
```js
{ type:'roadmap', title, lead, columns:4,
  phases:[{ period:'2026 Q3', title:'사내 파일럿',
            status:'current',        // done | current | next
            statusLabel:'진행 중', items:['…'] }] }
```

### `key-takeaways` — 핵심 요약 (3~4개 권장)
```js
{ type:'key-takeaways', title, lead,
  items:[{ title:'메시지', desc:'부연 설명' }] }
```

### `qna` — 마무리 (네이비 전면)
```js
{ type:'qna', title:'Q & A', subtitle:'질문을 환영합니다',
  contact:[{ label:'Email', value:'name@example.com' }] }
```

## 7. 금지 사항과 분량 상한

### 금지

- **날조** — `contents/` 에 없는 수치 · 날짜 · 고유명사 · 인용을 만들어내지 않는다.
  근거가 없으면 지어내지 말고 `TODO:` 로 남기고 발표자에게 되묻는다.

  ```js
  { value: 'TODO', unit: '%', label: '처리량 개선률 (측정치 필요)' }
  ```
- **템플릿 수정** — 기존 11개 타입으로 표현 가능한데 `index.html` · `css/` · `js/` 를 고치는 것.
  새 표현이 필요하면 가장 가까운 기존 타입으로 우회한다. 그래도 안 되면 발표자료 생성과 분리해
  `README.md` "새 슬라이드 타입 추가" 절차를 별도 작업으로 진행한다.
- **원본 붙여넣기** — 원본 문단을 슬라이드에 그대로 옮기는 것.

### 분량 상한 (넘치면 무대 밖으로 잘림)

| 항목 | 상한 |
|---|---|
| 슬라이드당 메시지 | 1개 |
| `cards` | 3개 |
| `metrics` | 4개 |
| `pipeline` steps | 5단계 |
| `key-takeaways` items | 4개 |
| `lead` | 2줄 |
| 카드 `desc` | 3줄 |

초과하면 슬라이드를 나눈다.

## 8. 완료 체크리스트

- [ ] `contents/` 의 모든 파일을 읽었는가
- [ ] 모든 수치가 원본에 실제로 존재하는가
- [ ] 슬라이드 순서가 문제 → 과정 → 결과 → 결론으로 읽히는가
- [ ] `section` 슬라이드로 챕터가 구분되고, 이후 슬라이드의 라벨이 자연스럽게 이어지는가
- [ ] 각 슬라이드가 한 화면에 넘치지 않는가
- [ ] `cover` 의 날짜 · 발표자, `qna` 의 연락처가 실제 값으로 교체되었는가
- [ ] 템플릿 파일(`index.html`, `css/`, `js/`)이 수정되지 않았는가
- [ ] 각 슬라이드에 근거 주석이 있는가

레이아웃 확인이 필요하면:

```bash
google-chrome --headless=new --window-size=1280,720 \
  --screenshot=/tmp/s.png "file://$PWD/index.html#3"
```
