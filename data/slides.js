/* OCR 파이프라인 발표 콘텐츠 — contents/01_목차.md 흐름 기반 */
window.SLIDE_DATA = {
  deck: {
    title: "OCR Pipeline Review",
    defaultLabel: "Overview",
    footerNote: "2026-08-29 · 내부 연구 과정 공유",
  },
  slides: [
    /* 근거: contents/01_목차.md, contents/00_문제정의.md */
    {
      type: "cover",
      eyebrow: "Research Process Review",
      title: "공공 문서 OCR 파이프라인",
      subtitle: "OCR 모델 소개 & 벤치마크 성능 비교",
      meta: [
        { label: "Date", value: "2026-08-29" },
        { label: "Presenter", value: "정원희" },
      ],
    },
    /* 근거: contents/01_목차.md */
    {
      type: "contents",
      title: "Contents",
      groups: [
        {
          number: "01",
          title: "문제 정의",
          items: [{ title: "OCR 신뢰성 문제", page: "03" }],
        },
        {
          number: "02",
          title: "OCR 후보·파이프라인",
          items: [
            { title: "OCR 모델 소개", page: "04–07" },
            { title: "OCR 파이프라인 PoC 과정", page: "08–10" },
          ],
        },
        {
          number: "03",
          title: "벤치마크·분석",
          items: [
            { title: "OmniDocBench", page: "11–13" },
            { title: "KDoc-OCRBench-V2", page: "14–16" },
            { title: "성능 분석", page: "17" },
          ],
        },
        {
          number: "04",
          title: "결론·후속 작업",
          items: [
            { title: "추후 작업 일정", page: "18" },
            { title: "결론 / Q&A / 참고자료", page: "19–22" },
          ],
        },
      ],
    },
    /* 근거: contents/00_문제정의.md, contents/image/OCR_noise.png */
    {
      type: "image",
      label: "Problem",
      title: "고밀도 표 문서의 OCR 신뢰성 문제",
      lead: "PDF OCR은 텍스트 추출 외에 표 구조 복원, 읽기 순서 보존 등등 여러 기능이 필요함. \n OCR 오류난 결과물은 RAG 구성, 임베딩 모델에 성능 저하를 일으킴",
      image: {
        src: "contents/image/OCR_noise.png",
        alt: "보도자료에서 노이즈가 반복한 사례",
        caption: "공통 스트레스 사례: 보도자료/0015_2022/[3.11.보도참고자료] 코로나19 국내 발생 및 예방접종 현황.pdf",
      },
      side: {
        // kicker: "Failure Modes",
        title: "실패 사례",
        items: [
          { text: "노이즈 반복 출력" },
          { text: "표 구조 손실" },
          { text: "페이지 읽기 순서 오류" },
        ],
        note: "",
      },
    },
    /* 근거: contents/00_문제정의.md, contents/02-01_LlamaParser.md */
    {
      type: "cards",
      label: "OCR Candidates",
      title: "OCR 파이프라인",
      lead: "OCR SaaS와 오픈소스 OCR 모델 소개",
      columns: 2,
      cards: [
        {
          icon: "01",
          title: "LlamaParser",
          desc: "OCR 파이프라인이 회사 내부에 없었던 과거에서 사용. 비용, 데이터 유출, 서버 탑재 명목으로 OCR 파이프라인에서 제외",
          tags: ["외부 OCR SaaS"],
        },
        {
          icon: "02",
          title: "DeepSeekOCR2",
          desc: "시각 인코더 단계에서 문서 읽기 순서 추론을 시도하는 OCR용 VLM",
          tags: ["OCR VLM"],
        },
        {
          icon: "03",
          title: "Gemma4 12B OCR 파이프라인",
          desc: "PaddleOCR-VL-1.6 아키텍처와 유사하지만, 모든 과정을 Gemma4 12B로 대체",
          tags: ["실험 중단", "범용 VLM"],
        },
        {
          icon: "04",
          title: "PaddleOCR-VL-1.6 + Gemma4 12B",
          desc: "현재 운영·개발 기본 경로",
          tags: ["현재 기본 경로", "OCR VLM"],
        },
      ],
    },
    /* 근거: contents/02-02.DeepSeekOCR2.md, contents/image/DeepSeekOCR2_architecture.png */
    {
      type: "image",
      label: "OCR Candidates",
      title: "DeepSeekOCR2 구조",
      lead: "visual token → DeepEncoder V2 → DeepSeek-MoE Decoder → Markdown/Text",
      image: {
        src: "contents/image/DeepSeekOCR2_architecture.png",
        alt: "DeepSeekOCR2의 visual tokenizer, DeepEncoder V2, decoder 구조",
        caption:
          "내부에서 visual token은 bidirectional attention, query token은 causal attention을 취함.",
      },
      side: {
        kicker: "Architecture",
        title: "처리 흐름",
        items: [
          { text: "SAM + Conv 기반 Vision Tokenizer : 시각 토큰 구성 및 토큰 압축" },
          { text: "Qwen2 500M Encoder : query token과 visual token 결합 후 self-attention" },
          { text: "DeepSeek-3B : Markdown 형태로 파싱" },
         ],
        note: "출처: DeepSeek-OCR 2: Visual Causal Flow",
      }
    },
    /* 근거: contents/02-04.Gemma_OCR_파이프라인.md, contents/image/gemma4_ocr_pipeline.drawio.svg */
    {
      type: "image",
      label: "OCR Candidates",
      title: "Gemma4 12B OCR 파이프라인",
      lead: "Gemma4 12B VLM으로 OCR 파이프라인 구성. 레이아웃 객체 탐지 외 모든 과정에 Gemma4 12B 사용",
      image: {
        src: "contents/image/gemma4_ocr_pipeline.drawio.svg",
        alt: "Gemma4 12B OCR 파이프라인의 레이아웃 탐지, polygon crop, OCR, 조립 흐름",
        caption:
          "PP-DocLayoutV3 → polygon crop → 영역별 OCR → 검증·조립 → 저장",
      },
      side: {
        kicker: "Pipeline",
        title: "단계별 역할",
        items: [
          { text: "PP-DocLayoutV3: 레이아웃 객체 탐지 / 영역 유형·좌표·순서 후보 생성" },
          { text: "polygon crop: 영역별 이미지와 좌표 변환 정보 생성" },
          { text: "영역별 OCR : 각 레이아웃별로 Gemma4 12B를 이용해 OCR" },
          { text: "검증·조립: Gemma4 12B로 OCR 결과 품질 분석 및 재시도" , conclusion :"현재 실험 후 중단. 노이즈 증폭 및 속도 저하 이슈"}
        ],
      },
    },
    /* 근거: contents/02-03.PaddleOCR-VL-1.6.md, contents/image/PaddleOCR-VL-1.6_architecture.png */
    {
      type: "image",
      label: "OCR Candidates",
      title: "PaddleOCR-VL-1.6 구조",
      lead: "PP-DocLayoutV3의 레이아웃 분석과 영역별 구조화 파싱",
      image: {
        src: "contents/image/PaddleOCR-VL-1.6_architecture.png",
        alt: "PaddleOCR-VL-1.6의 문서 파싱, data engine, progressive post-training 구조",
        caption:
          "PP-DocLayoutV3 → 영역별 크롭 → Text/Table/Formula/Chart/Seal 종류 별 텍스트 추출→ Markdown/JSON",
      },
      side: {
        kicker: "Architecture",
        title: "문서 파싱 경로",
        items: [
          { text: "PP-DocLayoutV3: 레이아웃 객체 탐지 / 영역 유형·좌표·순서 후보 생성" },
          { text: "Native Resolution Visual Encoder: 크롭 이미지에서 visual token 생성" },
          { text: "Adaptive MLP Connector : visual token 변환" },
          { text: "ERNIE-4.5-0.3B: 구조화된 크롭 이미지에서 텍스트 파싱" },
        ],
        note: "출처 : PaddleOCR-VL-1.6: Expanding the Frontier of Document"
      }
    },
    /* 근거: contents/03.OCR파이프라인_공통구조.md, contents/image/dsocr_gemma4_ocr_pipeline.svg */
    {
      type: "image",
      label: "Pipelines",
      title: "DeepSeekOCR2 + Gemma4 12B 후처리",
      lead: "OCR 결과물의 결함이 후처리 품질에 악영향",
      image: {
        src: "contents/image/dsocr_gemma4_ocr_pipeline.svg",
        alt: "DeepSeekOCR2와 Gemma4 12B 후처리 파이프라인",
        caption: "DeepSeekOCR2 OCR 결과를 Gemma4 12B가 후처리하는 경로",
      },
      side: {
        kicker: "Failure Chain",
        title: "OCR의 복잡한 결함은 후처리에서 처리할 수 없음.",
        flow: [
          { title: "확인된 문제", text: "반복 노이즈와 오탈자 출력" },
          { title: "원인 분석", text: "손상된 표 구조·셀 관계는 후처리만으로 안정적 복원이 어려움" },
          { text: "", conclusion: "후처리는 오탈자 수정에는 유효하나, 노이즈, 깨진 표 같이 복잡한 구조는 복구할 수 없다."}
          // { title: "파이프라인 영향", text: "이미지 재입력으로 처리 시간이 늘고, OCR 정본 품질이 후처리 품질의 상한을 결정" },
        ],
        
        // note: "후처리는 정리·검증에는 유효하지만, 손상된 원문 의미를 보장하지 못함",
      },
    },
    /* 근거: contents/03.OCR파이프라인_공통구조.md, contents/image/paddleocr_gemma4_ocr_pipeline.drawio.svg */
    {
      type: "image",
      label: "Pipelines",
      title: "PaddleOCR-VL-1.6 + Gemma4 12B 후처리",
      lead: "DeepSeekOCR2 -> PaddleOCR-VL-1.6 모듈 교체 / 다양한 확장자 파싱 기능 제공",
      image: {
        src: "contents/image/paddleocr_gemma4_ocr_pipeline.drawio.svg",
        alt: "PaddleOCR-VL-1.6과 Gemma4 12B 후처리 파이프라인",
        caption: "현재 OCR 파이프라인",
      },
      side: {
        kicker: "Current Path",
        title: "역할 분리",
        items: [
          { text: "PaddleOCR-VL-1.6" },
          { text: "Gemma4 12B" }
        ],
      },
    },
    /* 근거: contents/00_문제정의.md (초기 가설), contents/04.OCR기술_벤치마크_성능비교.md (검증 대상과 해석 기준) */
    {
      type: "cards",
      label: "Benchmarks",
      title: "검증 전 초기 가설",
      lead: "PaddleOCR-VL-1.6의 구조화 OCR 결과에 Gemma4 12B 후처리를 더하면 문서 파싱 품질이 가장 높을 것으로 예상",
      columns: 3,
      cards: [
        {
          icon: "01",
          title: "예상 결과",
          desc: "PaddleOCR-VL-1.6 + Gemma4 12B 후처리 경로가 가장 우수할 것으로 가정",
        },
        {
          icon: "02",
          title: "예상 근거",
          desc: "Gemma4 12B 후처리가 반복 노이즈를 줄이고 표 구조 복원을 보완할 것으로 기대",
        },
        {
          icon: "03",
          title: "성능 비교",
          desc: "두 벤치마크에서 PaddleOCR-VL-1.6·DeepSeekOCR2의 단독 경로와 Gemma4 12B 후처리 결합 경로를 비교",
        },
      ],
      note: "가설은 벤치마크 결과를 보기 전의 예상이며, 결과 해석과 구분한다.",
    },
    /* 근거: contents/04.OCR기술_벤치마크_성능비교.md, contents/image/OmniDocBench_pdf_example.png */
    {
      type: "image",
      label: "Benchmarks",
      title: "OmniDocBench",
      lead: "본문·표·표 구조·읽기 순서·수식 보존의 전반적 문서 파싱 평가",
      image: {
        src: "contents/image/OmniDocBench_pdf_example.png",
        alt: "OmniDocBench PDF 페이지 예시",
        caption: "PDF 예시",
      },
      side: {
        kicker: "Evaluation",
        title: "평가 지표",
        items: [
          { text: "본문: Edit_dist" },
          { text: "표: TEDS · TEDS_structure_only · Edit_dist" },
          { text: "읽기 순서: Edit_dist" },
          { text: "수식: Edit_dist" },
        ],
        note: "총 1,651 PDF · 데이터 규모·품질·유형 편중 한계",
      }
    },
    /* 근거: contents/reports/11-12_OCR_벤치마크_평가_범위와_해석_기준.md, contents/reports/성능_지표_계산_방식과_벤치마크_한계.md */
    {
      type: "cards",
      label: "Benchmarks",
      title: "OmniDocBench 지표",
      columns: 3,
      cards: [
        {
          icon: "↓",
          title: "Edit_dist",
          desc: "정규화 편집 거리. 본문·읽기 순서·수식의 정답 대비 차이로, **0에 가까울수록 좋음**",
          tags: ["오류 거리"],
        },
        {
          icon: "↑",
          title: "TEDS",
          desc: "HTML 표의 행·열·병합 구조와 셀 내용을 함께 비교하는 유사도로, **1에 가까울수록 좋음**",
          tags: ["표 구조 + 내용"],
        },
        {
          icon: "↑",
          title: "TEDS_structure_only",
          desc: "셀 텍스트를 제외하고 행·열·병합 구조만 비교한다. TEDS와 함께 오류 성격을 구분한다",
          tags: ["표 구조"],
        },
      ],
      note: "CDM은 렌더링 기반 수식 지표이나, 현재 실행 환경에서는 TeX Live 부재로 비활성화되어 수식은 Edit_dist만 사용",
    },
    /* 근거: contents/04.OCR기술_벤치마크_성능비교.md */
    {
      type: "comparison-table",
      label: "Benchmarks",
      title: "OmniDocBench 결과",
      lead: "PaddleOCR-VL-1.6 단독 경로가 본문·표·읽기 순서·수식에서 네 경로 중 가장 좋은 결과",
      columns: ["지표", "PaddleOCR-VL-1.6", "PaddleOCR-VL-1.6 + Gemma4 12B", "DeepSeekOCR2", "DeepSeekOCR2 + Gemma4 12B"],
      highlightColumn: 1,
      rows: [
        ["본문 Edit_dist↓", "0.049", "0.103", "0.166", "0.400"],
        ["표 TEDS↑", "0.931", "0.931", "0.518", "0.519"],
        ["TEDS_structure_only↑", "0.954", "0.954", "0.539", "0.542"],
        ["표 Edit_dist↓", "0.042", "0.042", "0.378", "0.376"],
        ["읽기 순서 Edit_dist↓", "0.110", "0.168", "0.211", "0.236"],
        ["수식 Edit_dist↓", "0.062", "0.093", "0.173", "0.184"],
      ],
    },
    /* 근거: contents/04.OCR기술_벤치마크_성능비교.md, contents/image/KDocBench_pdf_example.png */
    {
      type: "image",
      label: "Benchmarks",
      title: "KDoc-OCRBench-V2",
      lead: "한국어 PDF OCR의 present·table·absent·baseline 단위 테스트",
      image: {
        src: "contents/image/KDocBench_pdf_example.png",
        alt: "KDoc-OCRBench-V2 표 문서 페이지 예시",
        caption: "표 문서 예시",
      },
      side: {
        kicker: "Unit Tests",
        title: "카테고리 구성",
        items: [
          { text: "table - 49,115건" },
          { text: "present - 6,290건" },
          { text: "absent - 792건" },
          { text: "baseline - 849건" },
        ],
        note: "콘텐츠 평가 56,197건 · baseline 849건 별도"
      },
    },
    /* 근거: contents/reports/11-12_OCR_벤치마크_평가_범위와_해석_기준.md, contents/reports/성능_지표_계산_방식과_벤치마크_한계.md */
    {
      type: "comparison-table",
      label: "Benchmarks",
      title: "KDoc 지표 설명",
      columns: ["지표", "확인 대상", "비고"],
      highlightColumn: -1,
      rows: [
        [
          "present",
          "특정 텍스트가 출력에 존재하는가?",
          "문장 순서, 문맥 평가 불가",
        ],
        [
          "table",
          "특정 셀 선택 후 이웃 셀이 정확하게 출력되었는가?",
          "표 구조 관계가 모두 맞아야 통과",
        ],
        [
          "absent",
          "앞·끝 300자의 헤더·푸터를 미출력하였는가?",
          "내용을 적게 출력한 경우 유리할 수 있음",
        ],
        [
          "baseline",
          "빈 출력·반복 노이즈·깨진 출력이 존재하는가?",
          "출력 정상 여부 판독",
        ],
      ],
    },
    /* 근거: contents/04.OCR기술_벤치마크_성능비교.md, contents/appendix_벤치마크_설명.md */
    {
      type: "comparison-table",
      label: "Benchmarks",
      title: "KDoc-OCRBench-V2 결과",
      lead: "공식 단순평균은 DeepSeekOCR2 경로가 높지만, 표·본문 관련 항목에서는 PaddleOCR-VL-1.6 경로가 높음",
      footnote: "* DeepSeekOCR2 + Gemma4 12B 가중 통과율은 반올림된 카테고리 통과율로 계산한 근사값",
      columns: ["지표", "PaddleOCR-VL-1.6", "PaddleOCR-VL-1.6 + Gemma4 12B", "DeepSeekOCR2", "DeepSeekOCR2 + Gemma4 12B"],
      highlightColumn: 1,
      rows: [
        ["present", "70.9%", "72.2%", "55.5%", "55.2%"],
        ["table", "43.6%", "43.6%", "17.4%", "17.4%"],
        ["absent", "38.4%", "39.0%", "96.2%", "96.3%"],
        ["baseline", "94.0%", "95.1%", "96.0%", "96.0%"],
        ["공식 단순평균", "61.7%", "62.5%", "66.3%", "66.2%"],
        ["가중 통과율(보조)", "46.6%", "46.7%", "22.7%", "≈22.7%*"],
      ],
    },
    /* 근거: contents/appendix_PaddleOCR-VL-1.6_DeepSeekOCR2_성능차이비교.md, contents/04.OCR기술_벤치마크_성능비교.md */
    {
      type: "cards",
      label: "Analysis",
      title: "PaddleOCR-VL-1.6 선택 근거",
      lead: "벤치마크 결과를 학습 전략·문서 구조 처리·운영 효율 관점에서 해석",
      columns: 3,
      cards: [
        {
          icon: "01",
          title: "학습 약점 보강",
          desc: "**boundary-fragile · coverage-sparse · unreliable-supervision** 데이터를 재구성하고 **CPT → SFT → RL**로 취약 영역을 보강",
          tags: ["학습 데이터 · 전략"],
        },
        {
          icon: "02",
          title: "문서 구조 처리",
          desc: "레이아웃·순서 분리와 원본 해상도 기반 영역별 파싱이 표 구조와 읽기 순서 보존에 유리한 요인으로 해석됨",
          tags: ["Architecture"],
        },
        {
          icon: "03",
          title: "처리 속도",
          desc: "단독 경로 기준 PaddleOCR-VL-1.6 **0.93초/페이지**, DeepSeekOCR2 **2.12초/페이지**로 PaddleOCR-VL-1.6이 **1.19초 빠름**",
          tags: ["운영 효율"],
        },
      ],
    },
    /* 근거: contents/05.추후작업.md */
    {
      type: "roadmap",
      label: "Next Steps",
      title: "9월 작업 일정",
      lead: "현재 기능 기준으로 파싱 서버를 리팩토링",
      columns: 2,
      phases: [
        {
          period: "9월 1주차",
          title: "OCR 파이프라인 이슈 해결",
          status: "next",
          statusLabel: "Week 1",
          items: [
            "헤더·푸터 제거 로직 보완",
            "이슈 해결 후 벤치마크 데이터셋 테스트",
            "Gemma4 12B 후처리 과정 제거"
          ],
        },
        {
          period: "9월 2주차",
          title: "파싱 서버 리팩토링",
          status: "next",
          statusLabel: "Week 2",
          items: ["현재 기능 기준으로 파싱 서버 수정"],
        },
      ],
    },
    /* 근거: contents/00_문제정의.md, contents/04.OCR기술_벤치마크_성능비교.md, contents/05.추후작업.md */
    {
      type: "key-takeaways",
      label: "Conclusion",
      title: "결론",
      items: [
        {
          title: "가설 검증",
          desc: "PaddleOCR-VL-1.6 + Gemma4 12B 조합이 모든 성능에서 우수할 것이라는 초기 가설과 달리 PaddleOCR-VL-1.6 단독 경로가 우수",
        },
        {
          title: "현재 결과",
          desc: "OmniDocBench에서 PaddleOCR-VL-1.6 단독 경로가 우세 / KDoc-OCRBench-V2에서는 PaddleOCR-VL-1.6 두 경로의 성능이 유사",
        },
        {
          title: "운영 결정",
          desc: "OCR 파이프라인에서 Gemma4 12B 후처리를 제거하고 PaddleOCR-VL-1.6 단독 경로로 운영",
        },
      ],
    },
    /* 근거: contents/01_목차.md (발표 일자); 연락처 원본 없음 */
    {
      type: "qna",
      title: "Q & A",
      subtitle: "질문 및 검증 관점 공유",
    },
    /* 근거: contents/papers/DeepSeek-OCR 2: Visual Causal Flow.pdf, contents/papers/PaddleOCR-VL-1.6: Expanding the Frontier of Document.pdf, contents/appendix_벤치마크_설명.md */
    {
      type: "comparison-table",
      label: "References",
      title: "References",
      lead: "발표에 사용한 논문·벤치마크·내부 실험 자료",
      columns: ["No.", "Reference"],
      highlightColumn: -1,
      rows: [
        [
          "[1]",
          "Wei, H., Sun, Y., & Li, Y. (2026). DeepSeek-OCR 2: Visual Causal Flow. arXiv:2601.20552.",
        ],
        [
          "[2]",
          "Zhang, Z., et al. (2026). PaddleOCR-VL-1.6: Expanding the Frontier of Document Parsing with Under-Optimized Region Refinement and Progressive Post-Training. arXiv:2606.03264.",
        ],
        [
          "[3]",
          "OpenDataLab. OmniDocBench. Document parsing benchmark dataset.",
        ],
        ["[4]", "ONTHEIT. KDoc-OCRBench-V2. Korean PDF OCR benchmark dataset."],
        [
          "[5]",
          "내부 실험 자료: 문제정의, OCR 파이프라인 공통구조, OCR 기술 벤치마크 성능비교, 벤치마크 설명, 추후작업.",
        ],
      ],
      note: "이미지 출처: [1]·[2]의 구조 이미지 및 내부 파이프라인·실험 자료",
    },
    /* 근거: contents/appendix_벤치마크_설명.md */
    {
      type: "comparison-table",
      label: "References",
      title: "References — OmniDocBench Limitations",
      lead: "OmniDocBench의 규모·데이터 품질·유형 편중·실제 스캔 문서 한계 출처",
      columns: ["No.", "Reference"],
      highlightColumn: -1,
      rows: [
        [
          "[6]",
          "LlamaIndex. OmniDocBench Is Saturated: What's Next for OCR Benchmarks.",
        ],
        [
          "[7]",
          "MinerU2.5-Pro: Pushing the Limits of Data-Centric Document Parsing at Scale. arXiv:2604.04771.",
        ],
        [
          "[8]",
          "Real5-OmniDocBench: A Full-Scale Physical Reconstruction Benchmark for Robust Document Parsing in the Wild. arXiv:2603.04205.",
        ],
        [
          "[9]",
          "How Far Is Document Parsing from Solved? PureDocBench: A Source-Traceable Benchmark across Clean, Degraded, and Real-World Settings. arXiv:2605.07492.",
        ],
      ],
      note: "[6] 상위권 점수 포화·데이터 규모 · [7] 데이터 품질·유형 편중 · [8]–[9] 실제 스캔 문서 한계",
    },
  ],
};
