# 목적

> PaddleOCR-VL-1.6과 DeepSeekOCR2의 성능 차이가 일어난 원인 분석
> 

OmniDocBench와 KDoc-OCRBench-V2로 두 OCR 모델을 테스트해봄.

PaddleOCR-VL-1.6이 DeepSeekOCR2보다 전체적으로 성능이 우수했음.

두 모델 간 아키텍쳐 차이점을 분석하고 성능 차이가 발생한 원인을 발견한다.


## PaddleOCR-VL-1.5 → 1.6 업그레이드 전략

PaddleOCR-VL-1.5 → 1.6 으로 업데이트 되면서 모델 아키텍처는 바뀌지 않았고, 1.5 모델의 약점을 보완하도록 학습시켜 만들었다. 

1.5 모델부터 벤치마크에서 높은 성능을 기록했기에 실패한 문서 대상으로 학습 데이터 구성

Under-Optimized Region  Driven Data Engine과 Progressive Post-Training이 주축 구성

Under-Optimized Region  Driven Data Engine : 1.5 모델이 에러를 내는 영역을 찾아 해당 영역 중심으로 데이터 재구성 및 보강

과정

1. 모델 오류/출력 분석
2. Under-Optimized Region 탐색
3. 원인 파악
    1. 이미지 왜곡에 대해 강건하지 못함.
    2. 데이터 커버리지 부족 - 1.5 버전에서 복잡한 표, 희귀한 한자 대응, 차트 및 특정 이미지에 약했음. 
    3. supervision, label 신뢰도 부족
4. 각 영역에 맞게 데이터 재수집 및 정제

Progressive Post-Training : CPT → SFT → RL

CPT : Continued Pre-Training, 지속 사전학습

SFT : Supervised Fine Funing

RL


# 차이점 - PaddleOCR-VL-1.6과 DeepSeekOCR2 성능 차이 원인

1. PaddleOCR-VL-1.6은 1.5 버전의 아키텍쳐를 그대로 유지하면서 학습 전략을 추가함.

PaddleOCR-VL-1.5 모델에서 성능 저하가 일어난 데이터 추출

- 객체 탐지 에러인 경우를 분석해 CPT → SFT → RL 구성으로 약점 보강

1. PaddleOCR은 PP-DocLayout 모델이 레이아웃 탐지 / 영역 분리 / 읽기 순서 예측 등을 처리하므로 Vision Encoder의 부담 감소

이미 크롭된 이미지를 배치 단위로 입력하기에 페이지 전체를 해석하지 않음. 

DeepSeekOCR2의 SAM-base 모델이 페이지 구조 이해 문제를 직접적으로 해결 못함. PaddleOCR의 PP-DocLayoutV3가 3가지 기능을 담당하며 페이지 구조 이해를 담당. 

1. DeepSeekOCR2 Vision Encoder 내부의 Visual Token 압축 및 재구성 과정이 성능 저하를 일으킴.

연구 목적 중 하나가 Visual Token representation을 효율적으로 하기 위함. 따라서 encoder에서 visual token을 재구성하면서 고밀도 표나 작은 글씨에 문제가 생길 우려가 큼.