# 원본 근거와 `data/slides.js` 계약

## 입력과 결과

- `contents/`는 발표의 유일한 사실 근거다. 새 발표자료 작성 전 모든 파일을 읽는다.
- `data/slides.js`는 `window.SLIDE_DATA = { deck, slides }` 형태의 결과물이다.
- 생성 작업에서는 `data/slides.js`만 수정한다. 원본·템플릿·렌더러를 발표 내용에 맞추어 바꾸지 않는다.
- 각 슬라이드 바로 위에 근거를 남긴다. 예: `/* 근거: contents/00-brief.md, contents/30-results.json */`.
- 원본에 없는 수치·날짜·고유명사·인용을 만들지 않는다. 필수 정보가 없으면 `TODO:`로 남기고 발표자에게 확인한다.

## 공통 렌더링 규칙

- `cover`, `section`, `qna`는 전면 슬라이드라 header/footer가 없다.
- 그 밖의 section label은 슬라이드 `label` → 직전 `section.label` → `deck.defaultLabel` 순으로 정해진다.
- footer는 슬라이드 `footnote` → `deck.footerNote` 순이다. 본문 보조 문구 `note`와 footer를 혼동하지 않는다.
- 텍스트는 이스케이프된다. 인라인 마크업은 `**굵게**`와 `` `코드` ``만 쓴다.

## 타입별 상한

| 타입 | 상한 |
| --- | --- |
| `cards` | 카드 3개, 카드 설명 3줄 |
| `pipeline` | 단계 3~5개 |
| `metrics` | 수치 4개 |
| `key-takeaways` | 항목 3~4개 |
| 모든 타입 | 메시지 하나, `lead` 두 줄 |

넘치는 근거는 슬라이드를 나누거나 발표자 노트로 돌린다.

## 실제 값 확인

- `cover.meta`의 날짜·발표자·청중과 `qna.contact`는 원본 brief 또는 사용자가 제공한 실제 값만 쓴다.
- 템플릿 데모의 수치와 조직명은 실제 발표자료로 복사하지 않는다.
