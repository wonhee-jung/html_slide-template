# HTML Slide Template

기업 기술 발표 / R&D 공유 세션용 **재사용 가능한 HTML 프레젠테이션 템플릿**입니다.
빌드 도구·서버·네트워크 없이 `index.html` 을 브라우저로 열면 바로 발표할 수 있습니다.

- 화면 비율 **16:9 고정** (1280 × 720 무대를 뷰포트에 맞춰 자동 스케일)
- 디자인 토큰 + 슬라이드 컴포넌트 + 콘텐츠 **3계층 분리**
- 새 발표자료는 **`contents/` 에 자료를 넣고 → `data/slides.js` 만 생성**
- HTML/CSS 템플릿은 발표마다 수정하지 않음

---

## 1. 시작하기

```
index.html          더블클릭 (Chrome / Edge / Safari)
```

또는 로컬 서버로:

```bash
python3 -m http.server 8000   # http://localhost:8000
```

### 새 발표자료를 만들 때

1. 폴더 전체를 복사합니다.
2. `contents/` 에 발표에 쓸 원본 자료를 넣습니다.
3. AI 에이전트에게 `contents/` 분석 → `data/slides.js` 생성을 요청합니다. → **§6 절차 참고**

> 현재 `data/slides.js` 에 들어 있는 내용은 11개 타입을 1장씩 보여주는 **템플릿 데모**입니다.
> 실제 발표자료를 만들 때 통째로 교체됩니다.

4. **각 발표 자료별로 새로운 브랜치를 개설합니다. main 브랜치에는 각각의 템플릿에 필요한 내용만 커밋하고, 각 발표 자료는 개별 브랜치에서 생성합니다.**

---

## 2. 프로젝트 구조

| 경로 | 역할 | 수정 빈도 |
|---|---|---|
| `contents/` | **발표 원본 자료** (Markdown · TXT · JSON · 이미지) | 매 발표마다 |
| `index.html` | 프레젠테이션 엔트리 (무대 · UI 뼈대) | 거의 없음 |
| `css/theme.css` | 색상 · 폰트 · 타이포 · 스페이싱 **디자인 토큰** | 브랜드 변경 시 |
| `css/slides.css` | 슬라이드 골격 및 타입별 컴포넌트 레이아웃 | 새 타입 추가 시 |
| `js/deck.js` | 렌더링 · 슬라이드 이동 · 페이지 번호 · progress | 새 타입 추가 시 |
| `data/slides.js` | **발표 콘텐츠** (`window.SLIDE_DATA`) — `contents/` 분석 결과물 | 매 발표마다 |
| `CLAUDE.md` | AI 에이전트가 지켜야 할 생성 규칙 | 거의 없음 |
| `README.md` | 사용법 | — |

`data/slides.json` 을 쓰고 싶다면 `index.html` 에서 `data/slides.js` 스크립트 태그를 제거하세요.
`deck.js` 가 자동으로 `data/slides.json` 을 fetch 합니다. 단, **`file://` 직접 열기에서는 CORS 로 차단**되므로 로컬 서버가 필요합니다. 오프라인 발표를 우선한다면 `.js` 방식을 권장합니다.

---

## 3. 조작법

| 키 | 동작 |
|---|---|
| `→` `↓` `Space` `PageDown` | 다음 슬라이드 |
| `←` `↑` `PageUp` | 이전 슬라이드 |
| `Home` / `End` | 처음 / 마지막 |
| 숫자 입력 후 `Enter` | 해당 번호로 이동 |
| `O` | 전체 보기(썸네일) |
| `F` | 전체 화면 |
| `P` | 인쇄 / PDF 저장 (슬라이드당 1페이지) |
| `?` | 단축키 도움말 |
| `Esc` | 오버레이 닫기 |

화면 좌측 25% 클릭 = 이전, 나머지 클릭 = 다음. 터치 스와이프도 지원합니다.
URL 해시(`index.html#7`)로 특정 슬라이드에서 시작할 수 있습니다.

**PDF 로 내보내기**: `P` → 대상 "PDF로 저장", 용지 가로 방향, 여백 없음, **배경 그래픽 켜기**.

---

## 4. 공통 규칙 (모든 슬라이드)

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
  (`note` 는 슬라이드 **본문 하단** 보조 문구로, footer 와는 별개입니다)
- **페이지 번호**: 전체 슬라이드 기준 `현재 / 전체` (`01 / 11`), 전체 보기 번호와 항상 일치
- `cover` · `section` · `qna` 는 **전면 슬라이드**라 header/footer 를 표시하지 않습니다

### 인라인 마크업
모든 텍스트 필드는 HTML 이 이스케이프됩니다. 다음 두 가지만 허용됩니다.

- `**굵게**` → **굵게**
- `` `코드` `` → 코드

---

## 5. 슬라이드 타입 레퍼런스

모든 슬라이드는 공통 옵션 `label`(section label), `footnote`(footer 좌측 각주)를 가질 수 있습니다.
`note` 는 일부 타입에서 본문 하단 보조 문구로 쓰입니다.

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
> `label` 은 **이후 슬라이드들의 기본 section label** 로 이어집니다.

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
> 각 행의 첫 칸은 자동으로 행 헤더(`<th>`)가 됩니다.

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

---

## 6. `/contents` 로 새 발표자료 생성하기

이 템플릿의 사용 흐름은 **"자료를 넣고 → 분석해 스토리라인을 짜고 → `data/slides.js` 를 생성한다"** 입니다.
HTML/CSS/JS 템플릿은 건드리지 않습니다.

### 6.1 절차

**① 자료 넣기**
`contents/` 에 Markdown · TXT · JSON · 이미지를 넣습니다. 파일명 규칙은 `contents/README.md` 참고.
가능하면 `00-brief.md` 에 **목적 · 청중 · 발표 시간 · 원하는 결론**을 한 단락으로 적어 두세요. 구조 설계 품질이 크게 달라집니다.

**② 분석 요청**
AI 에이전트(Claude Code 등)에게 다음과 같이 지시합니다.

```text
contents/ 폴더의 자료를 모두 읽고 분석해서 data/slides.js 를 생성해줘.
- 발표 시간: 15분 / 청중: 개발팀 + 기술 리더십
- 자료의 목차를 그대로 옮기지 말고 문제 → 과정 → 결과 → 결론 흐름으로 재구성할 것
- contents/ 에 없는 사실·수치는 만들어내지 말 것
- 템플릿 파일(index.html, css/, js/)은 수정하지 말 것
```

**③ 구조 확인**
생성 전에 슬라이드 개요(순서 · 타입 · 한 줄 메시지)를 먼저 받아 검토하면 재작업이 줄어듭니다.

**④ 확인**
`index.html` 을 열어 넘겨 보고, `O` 키로 전체 흐름을 점검합니다.

### 6.2 분석 단계 (에이전트가 수행하는 일)

1. **읽기** — `contents/` 전체를 읽고 사실·수치·고유명사를 원본 파일 기준으로 목록화
2. **핵심 메시지 1개 추출** — 청중이 딱 하나만 기억한다면 무엇인가
3. **스토리라인 배치** — 문제 → 과정 → 결과 → 결론
4. **타입 매핑** — 각 구간에 맞는 슬라이드 타입 선택 (§6.3)
5. **압축** — 슬라이드당 메시지 1개. 카드 3개 / 지표 4개 / 파이프라인 5단계 상한
6. **작성** — `data/slides.js` 생성. 근거가 된 원본 파일을 주석으로 남김

### 6.3 흐름 → 슬라이드 타입 매핑

| 발표 구간 | 자료에서 찾을 신호 | 슬라이드 타입 |
|---|---|---|
| 도입 | 제목 · 발표자 · 일시 | `cover` |
| 챕터 전환 | 주제가 바뀌는 지점 | `section` |
| 배경 · 문제 | "현재 …가 어렵다", 페인포인트 목록 | `as-is-to-be` · `cards` |
| 개념 · 구성 요소 | 병렬 나열, 원칙, 기능 목록 | `cards` |
| 과정 · 아키텍처 | 단계 · 데이터 흐름 · 처리 순서 | `pipeline` |
| 기술 선택 근거 | 대안 검토, 트레이드오프 표 | `comparison-table` |
| 결과 | 숫자, 벤치마크, 개선율 (JSON/CSV) | `metrics` |
| 적용 사례 | 특정 팀·프로젝트의 서사 | `case-study` |
| 향후 계획 | 분기·마일스톤 | `roadmap` |
| 마무리 | 결론, 요청사항 | `key-takeaways` → `qna` |

전형적인 15분 구성 (11~14장):

```text
cover → section(배경) → as-is-to-be → section(접근) → cards → pipeline
      → comparison-table → section(결과) → metrics → case-study
      → roadmap → key-takeaways → qna
```

### 6.4 생성 규칙 (반드시 지킬 것)

- **날조 금지** — `contents/` 에 없는 수치·날짜·고유명사·인용을 만들지 않습니다.
- **부족하면 TODO** — 채울 근거가 없으면 `TODO:` 로 남겨 발표자에게 되묻습니다.

  ```js
  { value: 'TODO', unit: '%', label: '처리량 개선률 (측정치 필요)' }
  ```
- **출처 주석** — 각 슬라이드 위에 근거 파일을 남깁니다.

  ```js
  /* 근거: contents/30-results.json (p95 latency), contents/20-approach.md */
  ```
- **템플릿 불변** — `index.html`, `css/`, `js/` 는 수정하지 않습니다.
  새 표현이 필요하면 기존 11개 타입 중 가장 가까운 것으로 우회하고, 그래도 안 되면 §7 "새 슬라이드 타입 추가" 절차를 별도로 진행합니다.
- **한 슬라이드 한 메시지** — 원본 문단을 그대로 붙여넣지 않습니다. `lead` 는 2줄, 카드 `desc` 는 3줄 이내.
- **분량 상한 준수** — 초과 시 슬라이드를 나눕니다. (넘치면 무대 밖으로 잘립니다)

### 6.5 완료 체크리스트

- [ ] `contents/` 의 모든 파일을 읽었는가
- [ ] 모든 수치가 원본에 실제로 존재하는가
- [ ] 슬라이드 순서가 문제 → 과정 → 결과 → 결론으로 읽히는가
- [ ] `section` 슬라이드로 챕터가 구분되고, 이후 슬라이드의 라벨이 자연스럽게 이어지는가
- [ ] 각 슬라이드가 한 화면에 넘치지 않는가 (`O` 로 전체 확인)
- [ ] `cover` 의 날짜·발표자, `qna` 의 연락처가 실제 값으로 교체되었는가
- [ ] 템플릿 파일(`index.html`, `css/`, `js/`)이 수정되지 않았는가

---

## 7. 자주 하는 작업

### 슬라이드 추가
`data/slides.js` 의 `slides` 배열에 객체를 하나 넣으면 끝입니다. 페이지 번호·progress·전체 보기는 자동 갱신됩니다.

### 브랜드 색상 변경
`css/theme.css` 의 `--c-navy-*`, `--c-blue-*` 값만 교체하세요. 역할 토큰(`--c-accent`, `--c-heading`)이 이를 참조하므로 덱 전체에 일괄 반영됩니다.

### 폰트 변경
`--font-sans` 를 수정합니다. 웹폰트를 쓰려면 `index.html` `<head>` 에 `<link>` 를 추가하되, **오프라인 발표라면 폰트 파일을 프로젝트에 포함하고 `@font-face` 로 로컬 참조**하세요.

### 다크 톤 전환
`data/slides.js` 의 `deck` 에 `theme: 'dark'` 를 추가하면 `body[data-theme="dark"]` 토큰이 적용됩니다. (실험적)

### 새 슬라이드 타입 추가
1. `css/slides.css` 에 `.slide--<type>` 컴포넌트 스타일 작성
2. `js/deck.js` 의 `renderers` 에 등록 — 또는 외부에서:

```js
Deck.renderers['quote'] = {
  bare: false,                       // true 면 header/footer 숨김
  body: function (s) {
    var h = Deck.helpers;
    return h.titleBlock(s) +
      '<div class="content"><blockquote class="quote">' + h.t(s.text) + '</blockquote></div>';
  }
};
```
> 렌더러는 **문자열**을 반환하며, 사용자 입력은 반드시 `helpers.t()` 또는 `helpers.esc()` 로 감싸세요.

### 프로그래밍 방식 제어
`Deck.go(index)`, `Deck.next()`, `Deck.prev()`, `Deck.current`, `Deck.slides`

---

## 8. 디자인 원칙

- 배경은 흰색/매우 밝은 회색, 포인트는 Navy/Blue 계열로 **한정**
- gradient·shadow·장식 효과 배제 (겹치는 UI 요소에만 최소 그림자)
- 강조는 색이 아니라 **위계·여백·굵기**로 표현
- 슬라이드당 메시지 1개, 카드 3개 / 지표 4개 / 파이프라인 5단계를 상한으로
- 본문 17px, 슬라이드 제목 34px — 뒷줄 가독성을 위해 그 이하로 줄이지 말 것
