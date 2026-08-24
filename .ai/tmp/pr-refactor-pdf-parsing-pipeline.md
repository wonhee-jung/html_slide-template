## 제목

refactor: PDF 파싱 운영 파이프라인 재구성

## 변경 사항

- PDF·DOCX·PPTX·HWPX·TXT 및 레거시 Office/HWP 입력을 단일 `python main.py` 진입점으로 처리하는 운영 파이프라인을 구성했습니다.
- PaddleOCR-VL-1.6 기반 OCR, Gemma 4 후처리, 페이지 artifact·resume/skip·병합 계약을 모듈화했습니다.
- 과거 구현과 커스텀 Poppler 소스를 `deprecated/` 및 운영 배포 구조로 정리했습니다.
- B200 실행 문서, 에이전트 지침, Issue/PR 템플릿과 단축키 워크플로를 추가했습니다.

## 변경 이유

- 인스턴스에 소스를 업로드해 재현하는 B200/Blackwell 운영 환경에서 입력 형식별 처리와 OCR 후처리 흐름을 일관되게 실행하기 위해서입니다.
- 신규 운영 경로와 레거시 비교·조사 코드를 분리해 artifact 계약과 재개 동작을 안정적으로 관리하기 위해서입니다.

## 주요 구현 내용

- `runtime/`, `contracts/`, `ocr/`, `postprocess/`, `outputs/`에 입력 계획, 렌더링, OCR, 품질 게이트, 최종 Markdown 병합 흐름을 구현했습니다.
- `runtime/native_extract/`, `runtime/office_convert.py`, `runtime/hwp_convert.py`로 native 문서 추출과 레거시 문서 변환 경로를 추가했습니다.
- `postprocess/gemma4/vllm_impl/`에 Paddle/native 결과를 근거로 하는 보수적 Gemma 4 후처리를 구성했습니다.
- 기존 구현은 `deprecated/`로 분리하고, 운영 구조·artifact 계약·B200 실행 절차를 문서화했습니다.
- GitHub Issue/PR 템플릿과 코딩 에이전트용 작성 규칙·단축키를 추가했습니다.

## 테스트

- [ ] 단위 테스트
- [ ] 기존 기능 회귀 확인
- [ ] 로컬 실행 확인

PR 초안 작성 과정에서는 테스트를 실행하지 않았습니다. 브랜치에 `tests/`의 단위 테스트가 포함되어 있으나, 병합 전 AGENTS.md의 최소 검증과 B200 smoke test를 수행해야 합니다.

## 영향 범위

- 입력 처리: PDF OCR, DOCX/PPTX/HWPX native text, TXT passthrough, 레거시 Office/HWP 변환.
- 운영 단계: `runtime/`, `contracts/`, `ocr/`, `postprocess/`, `outputs/`, `tests/` 및 B200 배포 문서.
- artifact 계약: 페이지별 artifact, 누락 페이지 보고, fingerprint 기반 resume/skip, merged Markdown 출력 경로.
- 호환성: 기존 OCR·VLM 구현은 `deprecated/`로 이동했습니다. 기존 artifact 재사용 여부와 migration/re-run 범위는 B200 smoke test에서 확인이 필요합니다.

## 관련 Issue

- 없음
