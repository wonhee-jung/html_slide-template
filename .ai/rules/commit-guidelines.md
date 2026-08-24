# 커밋 작성 지침

- 커밋 전 `git status --short`와 staged·unstaged diff를 모두 확인한다.
- 하나의 논리적 목적만 커밋한다. 발표 콘텐츠와 템플릿 개선은 분리한다.
- 제목은 `<type>: <한국어 요약>` 형식이다. type은 `feat`, `fix`, `chore`, `docs`, `refactor`, `test`다.
- 필요 시 본문은 diff 없이 범위를 알 수 있는 `- ` 목록으로 쓴다.
- 생성 이미지·PDF·로그·`.env`·`.ai/tmp/`는 포함하지 않는다.
- `--commit`은 메시지 작성만 한다. 실제 커밋·push는 사용자가 명시적으로 요청했을 때만 한다.
