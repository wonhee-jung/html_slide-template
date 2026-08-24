# AGENTS.md

이 저장소는 빌드 도구나 네트워크 없이 브라우저에서 바로 실행되는 HTML 발표자료 템플릿입니다. 새 발표자료는 `contents/` 원본을 분석해 `data/slides.js`에 작성합니다.

세부 지침은 `.ai/`에 두고, 이 문서는 기본 지침과 참조만 유지합니다.

| 문서 | 내용 |
| --- | --- |
| [.ai/PIPELINE_STRUCTURE.md](.ai/PIPELINE_STRUCTURE.md) | 프로젝트 구조, 발표자료 생성 절차, 실행·레이아웃 확인 |
| [.ai/ARTIFACT_CONTRACT.md](.ai/ARTIFACT_CONTRACT.md) | 원본 근거와 `data/slides.js` 콘텐츠 계약 |
| [.ai/COMMIT_AND_PR.md](.ai/COMMIT_AND_PR.md) | 브랜치, 커밋, Pull Request 지침 |
| [.ai/rules/commit-guidelines.md](.ai/rules/commit-guidelines.md) | 커밋 범위·메시지 작성 지침 |
| [.ai/rules/command-shortcuts.md](.ai/rules/command-shortcuts.md) | `--commit`·`--pr`·`--issue`·`--review`·`--summary` 절차 |
| [.ai/rules/issue-guidelines.md](.ai/rules/issue-guidelines.md) | GitHub Issue 작성·연결 지침 |
| [.ai/rules/pull-request-guidelines.md](.ai/rules/pull-request-guidelines.md) | Pull Request 작성·검증 지침 |
| [.ai/DEPRECATED_POLICY.md](.ai/DEPRECATED_POLICY.md) | 템플릿 데모·폐기 대상 취급 정책 |
| [.ai/TOOLING.md](.ai/TOOLING.md) | 탐색 도구, RTK, 레이아웃 검증·응답 스타일 |

## 현재 기준 (2026-08-24)

- 발표 원본은 `contents/`, 생성 결과는 `data/slides.js`다. 발표자료 생성에서 수정 가능한 결과 파일은 `data/slides.js` 하나다.
- `index.html`, `css/`, `js/`는 디자인 시스템이다. 기존 11개 타입으로 표현 가능한 생성 작업에서는 수정하지 않는다.
- `contents/`의 모든 파일을 읽고 사실·수치·고유명사를 원본과 대조한 뒤에만 작성한다. 근거가 없으면 만들지 말고 `TODO:`로 남긴다.
- 자료 목차를 옮기지 말고 **문제 → 과정 → 결과 → 결론**으로 재구성한다. 작성 전에 슬라이드 개요(순서·타입·한 줄 메시지)를 제시해 확인받는다.
- `main`에는 템플릿에 필요한 내용만 둔다. 개별 발표자료는 별도 브랜치에서 생성한다.
- 작업 시작 때 `git status --short`를 확인하고 기존 사용자의 미커밋 변경을 덮어쓰지 않는다.

## 변경 원칙

- 각 슬라이드 위에 근거 원본 파일을 주석으로 남긴다. 예: `/* 근거: contents/30-results.json */`.
- 슬라이드당 메시지는 하나다. `cards`는 3개, `metrics`는 4개, `pipeline`은 5단계, `key-takeaways`는 4개를 넘기지 않는다. 넘치면 슬라이드를 나눈다.
- `cover`의 날짜·발표자와 `qna`의 연락처는 실제 값만 쓴다. 모르면 `TODO:`로 남기고 확인한다.
- 새 슬라이드 타입, 테마, 렌더러 변경은 발표 생성과 분리된 템플릿 개선으로 다룬다. 사람용 절차는 `README.md`를 따른다.
- 새 프로젝트 문서는 `docs/`에, 에이전트 세부 지침은 `.ai/`에 둔다. 루트에는 새 지침 문서를 만들지 않는다.

## 커밋과 Pull Request

- 커밋 메시지는 `<type>: <한국어 요약>` 한 줄과 필요 시 `- ` 목록 본문으로 쓴다. type은 `feat/fix/chore/docs/refactor/test`다.
- 한 커밋은 하나의 목적만 담고, 생성 이미지·PDF·로그·`.env`·`.ai/tmp/`는 커밋하지 않는다. 커밋·push는 사용자가 요청했을 때만 한다.
- PR은 `main`을 대상으로 별도 브랜치에서 올리고, 본문에 변경 요약·영향 범위·검증 결과를 적는다.
- GitHub Issue·PR을 직접 만들 수 없으면 `.ai/tmp/`에 임시 초안을 작성한다. Issue는 `issue-<slug>.md`, PR은 `pr-<slug>.md`이며 커밋하지 않는다.

## Command Shortcuts

사용자 메시지 전체가 아래 명령과 일치할 때만 처리한다.

### `--commit`

1. Git 상태와 diff를 확인한다.
2. 변경 범위를 판단해 적절한 커밋 메시지를 작성한다.
3. [.ai/rules/commit-guidelines.md](.ai/rules/commit-guidelines.md)를 따른다.
4. 명시적 요청 없이는 커밋하거나 push하지 않는다.

### `--pr`

`.ai/rules/command-shortcuts.md`의 `--pr` 절차를 따른다. GitHub에 직접 PR을 생성하지 않고 `.ai/tmp/pr-<slug>.md`에 초안을 작성한다.

### `--issue <topic>`

`.ai/rules/command-shortcuts.md`의 `--issue` 절차를 따른다. GitHub에 직접 Issue를 생성하지 않고 `.ai/tmp/issue-<slug>.md`에 초안을 작성한다.

### `--review`

`.ai/rules/command-shortcuts.md`의 `--review` 절차를 따른다. 현재 수정된 파일을 검토만 하며 수정하지 않는다.

### `--summary`

`.ai/rules/command-shortcuts.md`의 `--summary` 절차를 따른다. 현재 수정된 내용의 목적, 범위, 검증 상태를 요약한다.

## 검증

`data/slides.js` 변경 뒤 최소한 다음을 실행한다.

    node --check data/slides.js

레이아웃 영향이 있거나 발표자료를 생성한 경우 Chrome headless로 주요 슬라이드를 확인한다.

    google-chrome --headless=new --window-size=1280,720 \
      --screenshot=/tmp/slide.png "file://$PWD/index.html#3"
