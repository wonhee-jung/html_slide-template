# 프로젝트 구조와 발표자료 생성 흐름

## 구조

```text
contents/          발표 원본 자료: Markdown, TXT, JSON, 이미지
data/slides.js     분석 결과: window.SLIDE_DATA, 발표자료 생성 시 유일한 수정 대상
index.html         프레젠테이션 엔트리와 무대
css/theme.css      디자인 토큰
css/slides.css     공통·타입별 레이아웃
js/deck.js         렌더링, 이동, 페이지 번호, 인쇄
README.md          사람용 사용법·테마·새 타입 추가 절차
.ai/               에이전트 세부 지침
```

## 발표자료 생성

1. `contents/` 전체를 읽는다. `contents/00-brief.md`가 있으면 목적·청중·발표 시간·원하는 결론을 기준으로 삼는다.
2. 원본의 사실·수치·날짜·고유명사를 파일별로 정리한다. 없는 정보는 만들지 않는다.
3. 핵심 메시지를 정하고 **문제 → 과정 → 결과 → 결론** 흐름으로 재구성한다.
4. 슬라이드 개요(순서·타입·한 줄 메시지)를 먼저 제시하고 확인받는다.
5. 확인 후 `data/slides.js`만 작성하며, 각 슬라이드 바로 위에 근거 파일 주석을 남긴다.
6. 문법·레이아웃·원본 대조를 검증한다.

## 타입 선택

| 흐름 | 타입 |
| --- | --- |
| 도입 | `cover` |
| 챕터 전환 | `section` |
| 배경·문제 | `as-is-to-be`, `cards` |
| 개념·구성 요소 | `cards` |
| 과정·아키텍처 | `pipeline` |
| 기술 선택 근거 | `comparison-table` |
| 결과 | `metrics` |
| 적용 사례 | `case-study` |
| 향후 계획 | `roadmap` |
| 결론·질의 | `key-takeaways`, `qna` |

15분 발표 기본 흐름은 `cover → section → as-is-to-be → section → cards → pipeline → comparison-table → section → metrics → case-study → roadmap → key-takeaways → qna`다. 원본 근거가 부족한 구간은 타입을 억지로 채우지 않는다.

## 실행·확인

```bash
python3 -m http.server 8000
node --check data/slides.js
google-chrome --headless=new --window-size=1280,720 \
  --screenshot=/tmp/slide.png "file://$PWD/index.html#3"
```

발표 생성 작업에서는 `index.html`, `css/`, `js/`를 수정하지 않는다. 템플릿 개선은 별도 브랜치·별도 변경으로 다룬다.
