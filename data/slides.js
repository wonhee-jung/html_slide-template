/* OCR 파이프라인 발표 콘텐츠 — contents/01_목차.md 흐름 기반 */
window.SLIDE_DATA = {
  deck: { title: 'OCR Pipeline Review', defaultLabel: 'Overview', footerNote: '2026-08-29 · 내부 연구 과정 공유' },
  slides: [
    /* 근거: contents/01_목차.md, contents/00_문제정의.md */
    { type: 'cover', eyebrow: 'Research Process Review', title: '공공 문서 OCR 파이프라인', subtitle: '후보 모델·파이프라인·벤치마크·후속 작업 정리', meta: [{ label: 'Date', value: '2026-08-29' }, { label: 'Presenter', value: 'TODO: 발표자 확인 필요' }] },

    /* 근거: contents/01_목차.md */
    { type: 'section', number: 'Agenda', label: 'Agenda', title: '발표 목차', summary: '01 문제 정의 → 02 OCR 후보·구조 → 03 파이프라인·문제점 → 04 벤치마크 비교 → 05 추후 작업' },

    /* 근거: contents/00_문제정의.md, contents/image/OCR_noise.png */
    { type: 'image', label: 'Problem', title: '고밀도 표 문서의 OCR 신뢰성 문제', lead: '본문 추출뿐 아니라 표 구조·셀 내용·읽기 순서 보존 필요 · 오류 문서는 저장·검색·후속 응답의 근거 왜곡 위험', image: { src: 'contents/image/OCR_noise.png', alt: 'C형 간염 Q&A 원본 표와 반복 노이즈가 발생한 OCR 결과', caption: '공통 스트레스 사례: 1339매뉴얼/감염병/C형 간염 Q&A' }, side: { kicker: 'Failure Modes', title: '확인 대상', items: ['반복 노이즈의 저장·검색 문맥 증폭', '표 구조 손실에 따른 질문·답변 관계 왜곡', '읽기 순서 오류에 따른 후속 응답 근거 왜곡'], note: '헤더·푸터 확인 · 회귀 테스트 · 사람 검수 분리' } },

    /* 근거: contents/00_문제정의.md, contents/02-01_LlamaParser.md */
    { type: 'cards', label: 'OCR Candidates', title: '4개 OCR 후보와 파이프라인', lead: '외부 SaaS 대안과 자체 운영 후보의 역할 분리', columns: 3, cards: [{ icon: '01', title: 'LlamaParser', desc: '복잡 PDF의 초기 SaaS 대안. 비용·데이터 유출·서버 탑재 제약으로 운영 후보 제외', tags: ['외부 SaaS'] }, { icon: '02', title: 'DeepSeekOCR2', desc: '시각 인코더 단계에서 문서 읽기 순서 추론을 시도하는 OCR용 VLM', tags: ['OCR VLM'] }, { icon: '03', title: 'Gemma4·Paddle', desc: 'Gemma4 직접 OCR 실험 경로와 PaddleOCR-VL-1.6 기반 현재 기본 경로', tags: ['자체 파이프라인'] }] },

    /* 근거: contents/02-02.DeepSeekOCR2.md, contents/image/DeepSeekOCR2_architecture.png */
    { type: 'image', label: 'OCR Candidates', title: 'DeepSeekOCR2 구조', lead: 'Visual Token → DeepEncoder V2 → DeepSeek-MoE Decoder → Markdown/Text', image: { src: 'contents/image/DeepSeekOCR2_architecture.png', alt: 'DeepSeekOCR2의 visual tokenizer, DeepEncoder V2, decoder 구조', caption: 'Visual Token은 양방향 attention, Causal Flow Query는 모든 Visual Token과 이전 Query 참조' }, side: { kicker: 'Architecture', title: '처리 흐름', items: ['SAM + Conv 기반 Vision Tokenizer의 시각 토큰 압축', 'Qwen2 500M 기반 DeepEncoder V2의 읽기 순서 재구성', 'DeepSeek-MoE Decoder의 Markdown·Text 출력'], note: 'Visual Token: 양방향 attention · Query: causal attention' }, footnote: '출처: DeepSeek-OCR 2: Visual Causal Flow' },

    /* 근거: contents/02-04.Gemma_OCR_파이프라인.md, contents/image/gemma4_ocr_pipeline.drawio.svg */
    { type: 'image', label: 'OCR Candidates', title: 'Gemma4 12B 직접 OCR 파이프라인', lead: '단일 OCR 모델이 아닌 레이아웃 탐지·영역별 OCR·읽기 순서 조립의 복합 경로', image: { src: 'contents/image/gemma4_ocr_pipeline.drawio.svg', alt: 'Gemma4 직접 OCR의 레이아웃 탐지, polygon crop, OCR, 조립 흐름', caption: 'PP-DocLayoutV3 → polygon crop → 영역별 Gemma4 OCR → 검증·조립 → 저장' }, side: { kicker: 'Pipeline', title: '단계별 역할', items: ['레이아웃 탐지: 영역 유형·좌표·순서 후보 생성', 'Polygon crop: 영역별 이미지와 좌표 변환 정보 생성', 'Gemma4 OCR: 역할별 원시 응답 생성', '검증·조립: 오류 검사와 페이지 결과 구성'], note: '실험 후 중단 · 크롭 정보 손실·노이즈 증폭·운영 비용' }, footnote: '실험 후 중단 경로' },

    /* 근거: contents/02-03.PaddleOCR-VL-1.6.md, contents/image/PaddleOCR-VL-1.6_architecture.png */
    { type: 'image', label: 'OCR Candidates', title: 'PaddleOCR-VL-1.6 구조', lead: 'PP-DocLayoutV3의 레이아웃 분석과 영역별 구조화 파싱', image: { src: 'contents/image/PaddleOCR-VL-1.6_architecture.png', alt: 'PaddleOCR-VL-1.6의 문서 파싱, data engine, progressive post-training 구조', caption: 'PP-DocLayoutV3 → 영역별 파싱 → Text/Table/Formula/Chart/Seal → Markdown/JSON' }, side: { kicker: 'Architecture', title: '문서 파싱 경로', items: ['PP-DocLayoutV3: 영역 위치·종류·읽기 순서 분석', 'Native Resolution Visual Encoder: 영역 종횡비·해상도 유지', 'Adaptive MLP Connector: 시각 토큰과 언어 모델 입력 연결', 'ERNIE-4.5-0.3B: 구조화된 인식 결과 출력'], note: '이번 발표에서는 구조·실험 결과의 연결만 다룸' }, footnote: '출처: PaddleOCR-VL-1.6: Expanding the Frontier of Document Parsing...' },

    /* 근거: contents/03.OCR파이프라인_공통구조.md, contents/image/dsocr_gemma4_ocr_pipeline.svg */
    { type: 'image', label: 'Pipelines', title: 'DeepSeekOCR2 + Gemma4 12B 후처리', lead: 'OCR 결과 결함은 후처리만으로 복구하기 어려운 경로', image: { src: 'contents/image/dsocr_gemma4_ocr_pipeline.svg', alt: 'DeepSeekOCR2와 Gemma4 12B 후처리 파이프라인', caption: '원본 구현 다이어그램' }, side: { kicker: 'Issue Analysis', title: '확인된 문제', items: ['DeepSeekOCR2 결과의 반복 노이즈·오탈자 출력', '후처리만으로 표 구조·셀 관계 복원 한계', '이미지 재입력에 따른 처리 시간 증가'], note: 'OCR 단계 품질이 후처리 품질의 상한 결정' } },

    /* 근거: contents/02-04.Gemma_OCR_파이프라인.md, contents/image/gemma4_ocr_pipeline.drawio.svg */
    { type: 'image', label: 'Pipelines', title: 'Gemma4 12B 직접 OCR의 중단 사유', lead: '크롭·검증·조립 단계가 늘어날수록 오류 지점과 운영 부담 증가', image: { src: 'contents/image/gemma4_ocr_pipeline.drawio.svg', alt: 'Gemma4 직접 OCR의 복합 처리 흐름', caption: '원본 구현 다이어그램' }, side: { kicker: 'Stop Decision', title: '중단 근거', items: ['크롭 결합 순서와 다단 문서 조립 문제', '분할 표의 행·열·병합 셀 정보 손실', '그럴듯한 오류의 자동 검증 한계', '영역 수에 비례한 요청·검증·재현 관리 비용'], note: 'PDF 데이터 기반 파인튜닝 필요성 판단' } },

    /* 근거: contents/03.OCR파이프라인_공통구조.md, contents/image/paddleocr_gemma4_ocr_pipeline.drawio.svg */
    { type: 'image', label: 'Pipelines', title: 'PaddleOCR-VL-1.6 + Gemma4 12B 후처리', lead: 'PaddleOCR-VL-1.6을 OCR 정본으로 둔 현재 운영·개발 기본 경로', image: { src: 'contents/image/paddleocr_gemma4_ocr_pipeline.drawio.svg', alt: 'PaddleOCR-VL-1.6과 Gemma4 12B 후처리 파이프라인', caption: '원본 구현 다이어그램' }, side: { kicker: 'Current Path', title: '역할 분리', items: ['PaddleOCR-VL-1.6: OCR 정본과 구조화 출력 생성', 'Gemma4 12B: 보수적 정리·검증 역할', '동일 문서·조건의 Paddle 단독 경로 추가 측정'], note: '품질·헤더/푸터·처리 시간·운영 비용 기준 비교' } },

    /* 근거: contents/04.OCR기술_벤치마크_성능비교.md, contents/image/OmniDocBench_pdf_example.png */
    { type: 'image', label: 'Benchmarks', title: 'OmniDocBench', lead: '본문·표·표 구조·읽기 순서·수식 보존의 전반적 문서 파싱 평가', image: { src: 'contents/image/OmniDocBench_pdf_example.png', alt: 'OmniDocBench PDF 페이지 예시', caption: 'PDF 예시' }, side: { kicker: 'Evaluation', title: '평가 지표', items: ['본문: Edit_dist', '표: TEDS·TEDS_structure_only·Edit_dist', '읽기 순서: Edit_dist', '수식: Edit_dist'], note: '총 1,651 PDF · 데이터 규모·품질·유형 편중 한계' }, footnote: '한계 출처: References [6]–[9] · 실제 스캔 문서 평가 범위 제한' },

    /* 근거: contents/04.OCR기술_벤치마크_성능비교.md, contents/image/KDocBench_pdf_example.png */
    { type: 'image', label: 'Benchmarks', title: 'KDoc-OCRBench-V2', lead: '한국어 PDF OCR의 present·table·absent·baseline 단위 테스트', image: { src: 'contents/image/KDocBench_pdf_example.png', alt: 'KDoc-OCRBench-V2 표 문서 페이지 예시', caption: '표 문서 예시' }, side: { kicker: 'Unit Tests', title: '카테고리 구성', items: ['table 49,115건: 셀과 인접·헤더 관계 확인', 'present 6,290건: 특정 텍스트 존재 확인', 'absent 792건: 헤더·푸터 미출력 확인', 'baseline 849건: 빈 출력·반복 노이즈 확인'], note: '공식 단순평균과 가중 통과율 분리 해석' }, footnote: '콘텐츠 평가 대상: present·table·absent 56,197건' },

    /* 근거: contents/04.OCR기술_벤치마크_성능비교.md */
    { type: 'comparison-table', label: 'Benchmarks', title: 'OmniDocBench 결과', lead: 'PaddleOCR-VL-1.6 단독의 본문·표·읽기 순서·수식에서 비교 대상 중 최고 결과', columns: ['지표', 'Paddle 단독', 'Paddle + Gemma', '해석'], highlightColumn: 1, rows: [['본문 Edit↓', '0.049', '0.103', 'Gemma 결합 후 악화'], ['표 TEDS↑', '0.931', '0.931', '개선 없음'], ['읽기 순서 Edit↓', '0.110', '0.168', 'Gemma 결합 후 악화'], ['수식 Edit↓', '0.062', '0.093', 'Gemma 결합 후 악화']], note: 'DeepSeekOCR2 단독: 본문 0.166 · 표 TEDS 0.518 · 읽기 순서 0.211 · 수식 0.173' },

    /* 근거: contents/04.OCR기술_벤치마크_성능비교.md, contents/appendix_벤치마크_설명.md */
    { type: 'comparison-table', label: 'Benchmarks', title: 'KDoc-OCRBench-V2 결과 해석', lead: '공식 단순평균은 DeepSeek 우세, 콘텐츠 56,197건 기준 가중 통과율은 Paddle 우세', columns: ['지표', 'Paddle 단독', 'DeepSeek 단독', '해석'], highlightColumn: 1, rows: [['공식 단순평균', '61.7%', '66.3%', '4개 카테고리 균등 평균'], ['가중 통과율', '46.6%', '22.7%', '콘텐츠 평가 기준'], ['통과 / 전체', '26,185 / 56,197', '12,782 / 56,197', 'baseline 849건 제외'], ['table 통과율', '43.6%', '17.4%', '49,115건 · 전체의 87.4%']], note: 'baseline: 빈 출력·반복 노이즈의 출력 정상성 지표 · 한 점수만으로 전체 품질의 절대 우열 단정 불가' },

    /* 근거: contents/03-01_PaddleOCR-VL-1.6_구조와학습전략.md (TODO 항목) */
    { type: 'cards', label: 'Analysis', title: 'PaddleOCR-VL-1.6 학습 전략 — 근거 보강 예정', lead: '벤치마크 결과 해석을 위한 원 논문 근거 인용과 세부 해석의 임시 자리', columns: 3, cards: [{ icon: 'TODO', title: 'Under-Optimized Region Driven Data Engine', desc: 'TODO: boundary-fragile·coverage-sparse·unreliable-supervision 영역의 정의와 데이터 구성 근거 보강', tags: ['논문 근거 필요'] }, { icon: 'TODO', title: 'CPT → SFT → RL', desc: 'TODO: 점진적 후학습의 단계별 목적과 성능 기여 근거 보강', tags: ['논문 근거 필요'] }, { icon: 'TODO', title: '발표 반영 기준', desc: 'TODO: 학습 전략·아키텍처 성능 원인 설명은 근거 확정 후 반영', tags: ['보강 예정'] }] },

    /* 근거: contents/03-01_PaddleOCR-VL-1.6_구조와학습전략.md (TODO 항목), contents/04.OCR기술_벤치마크_성능비교.md */
    { type: 'comparison-table', label: 'Analysis', title: '구조와 성능 원인 연결 — 분석 보강 예정', lead: '두 벤치마크 결과와 아키텍처 설계 의도를 연결하기 위한 임시 분석 틀', columns: ['대상', '설계·의도', '현재 결과', '발표용 연결 근거'], highlightColumn: 3, rows: [['PaddleOCR-VL-1.6', '레이아웃 분석·영역별 파싱', 'OmniDocBench 본문·표·읽기 순서·수식 우세', 'TODO: 구조가 성능에 기여한 논문 근거 보강'], ['DeepSeekOCR2', 'Visual Causal Flow 기반 읽기 순서 재구성', 'OmniDocBench 핵심 항목에서 Paddle 대비 열세', 'TODO: 설계 의도와 실제 결과 차이 분석'] ], note: '현재 결과를 설계 효과의 인과 근거로 단정하지 않음 · 원 논문·추가 실험 근거 보강 후 확정' },

    /* 근거: contents/05.추후작업.md */
    { type: 'roadmap', label: 'Next Steps', title: '추후 작업', lead: '현재 기본 경로 유지·보완 후 PaddleOCR-VL-1.6 단독과 비교 검증', columns: 4, phases: [{ period: '현재', title: '기본 경로', status: 'current', statusLabel: '운영·개발', items: ['Paddle를 OCR 정본으로 사용', 'Gemma는 보수적 정리·검증'] }, { period: '다음', title: '헤더·푸터', status: 'next', statusLabel: '보완', items: ['제거 로직 수정', '표·본문 회귀 검증'] }, { period: '다음', title: '단독 경로 비교', status: 'next', statusLabel: '검증', items: ['동일 문서·조건 측정', '품질·시간·비용 비교'] }, { period: '후속', title: '운영 측정', status: 'next', statusLabel: '기록', items: ['GPU/VRAM·비용·재시도율', '프롬프트·옵션·표준편차'] }] },

    /* 근거: contents/00_문제정의.md, contents/04.OCR기술_벤치마크_성능비교.md, contents/05.추후작업.md */
    { type: 'key-takeaways', label: 'Conclusion', title: '결론', lead: '현재 운영 경로와 현재 성능 결과의 구분', items: [{ title: '초기 가설', desc: 'PaddleOCR-VL-1.6 + Gemma4 12B 후처리의 최고 성능 예상' }, { title: '현재 결과', desc: 'OmniDocBench에서 Paddle 단독 우세, Gemma 결합의 일반적 개선 근거 부재' }, { title: '운영 결정', desc: 'Paddle + Gemma 기본 경로 유지 후 Paddle 단독과 추가 비교를 통한 유지·조정 결정' }] },

    /* 근거: contents/01_목차.md (발표 일자); 연락처 원본 없음 */
    { type: 'qna', title: 'Q & A', subtitle: '질문 및 검증 관점 공유', contact: [{ label: 'Contact', value: 'TODO: 발표자 연락처 확인 필요' }] }

    /* 근거: contents/papers/DeepSeek-OCR 2: Visual Causal Flow.pdf, contents/papers/PaddleOCR-VL-1.6: Expanding the Frontier of Document.pdf, contents/appendix_벤치마크_설명.md */
    ,{ type: 'comparison-table', label: 'References', title: 'References', lead: '발표에 사용한 논문·벤치마크·내부 실험 자료', columns: ['No.', 'Reference'], highlightColumn: -1, rows: [
      ['[1]', 'Wei, H., Sun, Y., & Li, Y. (2026). DeepSeek-OCR 2: Visual Causal Flow. arXiv:2601.20552.'],
      ['[2]', 'Zhang, Z., et al. (2026). PaddleOCR-VL-1.6: Expanding the Frontier of Document Parsing with Under-Optimized Region Refinement and Progressive Post-Training. arXiv:2606.03264.'],
      ['[3]', 'OpenDataLab. OmniDocBench. Document parsing benchmark dataset.'],
      ['[4]', 'ONTHEIT. KDoc-OCRBench-V2. Korean PDF OCR benchmark dataset.'],
      ['[5]', '내부 실험 자료: 문제정의, OCR 파이프라인 공통구조, OCR 기술 벤치마크 성능비교, 벤치마크 설명, 추후작업.']
    ], note: '이미지 출처: [1]·[2]의 구조 이미지 및 내부 파이프라인·실험 자료' },

    /* 근거: contents/appendix_벤치마크_설명.md */
    { type: 'comparison-table', label: 'References', title: 'References — OmniDocBench Limitations', lead: 'OmniDocBench의 규모·데이터 품질·유형 편중·실제 스캔 문서 한계 출처', columns: ['No.', 'Reference'], highlightColumn: -1, rows: [
      ['[6]', 'LlamaIndex. OmniDocBench Is Saturated: What\'s Next for OCR Benchmarks.'],
      ['[7]', 'MinerU2.5-Pro: Pushing the Limits of Data-Centric Document Parsing at Scale. arXiv:2604.04771.'],
      ['[8]', 'Real5-OmniDocBench: A Full-Scale Physical Reconstruction Benchmark for Robust Document Parsing in the Wild. arXiv:2603.04205.'],
      ['[9]', 'How Far Is Document Parsing from Solved? PureDocBench: A Source-Traceable Benchmark across Clean, Degraded, and Real-World Settings. arXiv:2605.07492.']
    ], note: '[6] 상위권 점수 포화·데이터 규모 · [7] 데이터 품질·유형 편중 · [8]–[9] 실제 스캔 문서 한계' }
  ]
};
