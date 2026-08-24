# 프로젝트 규칙 — HTML Slide Template

발표자료를 **생성**할 때 반드시 지킬 것. 상세 절차는 `README.md` §6.

## 역할 분리

- `contents/` : 발표 원본 자료 (입력)
- `data/slides.js` : 분석 결과물 (출력) — **에이전트가 수정하는 유일한 파일**
- `index.html`, `css/`, `js/` : 디자인 시스템 (불변) — 발표자료 생성 작업에서는 **수정 금지**

## 발표자료 생성 요청을 받으면

1. **`contents/` 전체를 먼저 읽는다.** 읽지 않고 슬라이드를 쓰지 않는다.
   `contents/00-brief.md` 가 있으면 목적·청중·시간·결론의 기준으로 삼는다.
2. 자료의 목차를 그대로 옮기지 않는다. **문제 → 과정 → 결과 → 결론**으로 스토리라인을 재구성한다.
3. 슬라이드 개요(순서 · 타입 · 한 줄 메시지)를 먼저 제시하고, 확인 후 `data/slides.js` 를 작성한다.
4. 각 슬라이드 위에 근거 파일을 주석으로 남긴다.
   `/* 근거: contents/30-results.json */`

## 금지

- `contents/` 에 없는 수치 · 날짜 · 고유명사 · 인용을 만들어내는 것
  → 근거가 없으면 지어내지 말고 `TODO:` 로 남기고 발표자에게 되묻는다.
- 기존 11개 타입으로 표현 가능한데 CSS/JS 를 새로 고치는 것
- 원본 문단을 슬라이드에 그대로 붙여넣는 것

## 분량 상한 (넘치면 무대 밖으로 잘림)

슬라이드당 메시지 1개 / 카드 3개 / 지표 4개 / 파이프라인 5단계 / takeaway 4개
`lead` 2줄, 카드 `desc` 3줄 이내.

## 사용 가능한 슬라이드 타입

`cover` `section` `cards` `pipeline` `as-is-to-be` `comparison-table`
`metrics` `case-study` `roadmap` `key-takeaways` `qna`

필드 정의는 `README.md` §5 참고. 텍스트는 자동 이스케이프되며 `**강조**` 와 `` `코드` `` 만 허용된다.

## 검증

작성 후 `README.md` §6.5 체크리스트를 확인한다.
레이아웃 확인이 필요하면:

```bash
google-chrome --headless=new --window-size=1280,720 \
  --screenshot=/tmp/s.png "file://$PWD/index.html#3"
```
