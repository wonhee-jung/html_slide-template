# PaddleOCR-VL-1.6: 고밀도 문서 파싱에서의 구조적 강점과 학습 보강

이 섹션은 PaddleOCR-VL-1.6과 DeepSeekOCR2의 설계 차이, 그리고 PaddleOCR-VL-1.6에서 보강된 학습 전략을 하나의 흐름으로 설명하기 위한 자료다. 원 논문 근거를 확인한 뒤 아래 내용을 보완한다.

## 1. 아키텍처 비교: 왜 영역별 파싱이 고밀도 문서에 유리한가

- PaddleOCR-VL-1.6: `PP-DocLayoutV3 → 영역별 파싱 → 구조화된 조립`
- DeepSeekOCR2: `Visual Token → Causal Flow Query → 읽기 순서 재구성`
- TODO: Paddle의 레이아웃 분석·영역별 파싱이 본문, 표, 읽기 순서, 수식 보존에 어떻게 기여하는지 논문 근거로 설명
- TODO: DeepSeekOCR2의 Visual Causal Flow 설계 의도와 이번 벤치마크 결과의 차이를 분리해 설명

## 2. PaddleOCR-VL-1.6에서 보강된 학습 전략

- TODO: Under-Optimized Region Driven Data Engine의 목적과 데이터 구성
- TODO: boundary-fragile, coverage-sparse, unreliable-supervision 영역의 의미
- TODO: `CPT → SFT → RL` 점진적 후학습이 1.6의 성능 보강에 기여한 방식
- TODO: PaddleOCR-VL-1.5 대비 개선 근거가 원 논문에 있다면 출처와 함께 추가

## 3. 이번 결과와의 연결

- TODO: OmniDocBench에서 PaddleOCR-VL-1.6이 본문·표·읽기 순서·수식에서 우세하게 나타난 결과와 위 설계의 연결
- TODO: KDoc 공식 단순평균은 헤더·푸터 제거와 집계 방식의 영향을 분리해 해석
