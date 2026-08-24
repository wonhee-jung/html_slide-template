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
3. AI 에이전트에게 `contents/` 분석 → `data/slides.js` 생성을 요청합니다. → **§4 절차 참고**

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
| `AGENTS.md` | **AI 에이전트 생성 규칙 전체** (절차 · 타입 레퍼런스 · 금지 · 체크리스트) | 거의 없음 |
| `CLAUDE.md` | 같은 규칙의 Claude Code 용 사본 (`AGENTS.md` 와 동기화) | 거의 없음 |
| `README.md` | 사람이 읽는 사용법 (조작 · 테마 · 타입 추가) | — |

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

---

## 4. 발표자료 생성 (`contents/` → `data/slides.js`)

이 템플릿의 사용 흐름은 **"자료를 넣고 → 분석해 스토리라인을 짜고 → `data/slides.js` 를 생성한다"** 입니다.
HTML/CSS/JS 템플릿은 건드리지 않습니다.

**① 자료 넣기**
`contents/` 에 Markdown · TXT · JSON · 이미지를 넣습니다. 파일명 규칙은 `contents/README.md` 참고.
가능하면 `00-brief.md` 에 **목적 · 청중 · 발표 시간 · 원하는 결론**을 한 단락으로 적어 두세요.
구조 설계 품질이 크게 달라집니다.

**② 분석 요청**
AI 에이전트(Claude Code 등)에게 다음과 같이 지시합니다.

```text
contents/ 폴더의 자료를 모두 읽고 분석해서 data/slides.js 를 생성해줘.
- 발표 시간: 15분 / 청중: 개발팀 + 기술 리더십
```

> 스토리라인 재구성 · 타입 선택 · 날조 금지 · 분량 상한 등 **생성 규칙 전체는 `AGENTS.md`**
> (Claude Code 는 `CLAUDE.md`) 에 있으며 에이전트가 자동으로 읽습니다. 매번 지시할 필요 없습니다.

**③ 구조 확인**
에이전트가 슬라이드 개요(순서 · 타입 · 한 줄 메시지)를 먼저 제시합니다. 이 단계에서 검토하면 재작업이 줄어듭니다.

**④ 확인**
`index.html` 을 열어 넘겨 보고, `O` 키로 전체 흐름을 점검합니다.

**⑤ 커밋**
발표자료는 개별 브랜치에 커밋합니다. `main` 에는 템플릿 변경만 올립니다.

---

## 5. 슬라이드 타입

`cover` `section` `cards` `pipeline` `as-is-to-be` `comparison-table`
`metrics` `case-study` `roadmap` `key-takeaways` `qna`

각 타입의 필드 정의, header/footer · section label 상속 규칙, 인라인 마크업(`**굵게**`, `` `코드` ``)은
**`AGENTS.md` §5~6** 에 정리되어 있습니다.

---

## 6. 인쇄 · PDF

`P` → 대상 "PDF로 저장", 용지 가로 방향, 여백 없음, **배경 그래픽 켜기**. 슬라이드당 1페이지로 출력됩니다.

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
- 슬라이드당 메시지 1개 — 콘텐츠 분량 상한은 `AGENTS.md` §7
- 본문 17px, 슬라이드 제목 34px — 뒷줄 가독성을 위해 그 이하로 줄이지 말 것
