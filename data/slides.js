/* OCR 파이프라인 주간업무보고 — contents_modified 기준 */
window.SLIDE_DATA = {
  deck: {
    title: "OCR Pipeline Weekly Report",
    defaultLabel: "Overview",
    footerNote: "2026년 9월 1주차 · 내부 업무 보고",
  },
  slides: [
    /* 근거: contents_modified/00-brief.md, contents_modified/13-추후작업.md */
    {
      type: "cover",
      eyebrow: "Weekly Development Report · 2026년 9월 1주차",
      title: "OCR 파이프라인 벤치마크 성능 비교 보고서",
      subtitle: "OCR 모델별 성능과 작업 계획",
      meta: [
        { label: "Report date", value: "2026-09-03" },
        { label: "Presenter", value: "정원희" },
      ],
    },
    /* 근거: contents_modified/01-목차.md, contents_modified/02-문제와_성공기준.md */
    // {
    //   type: "section", number: "01", label: "Context",
    //   title: "문제·입력·검증 기준",
    //   summary: "고밀도 표 문서의 구조 보존 위험을 기준으로 OCR 경로를 비교했습니다.",
    // },
    /* 근거: contents_modified/02-문제와_성공기준.md, contents_modified/03-입력과_평가데이터.md */
    {
      type: "statement",
      items: [
        {
          number: "01.",
          topic: "문제 정의 - 고밀도 텍스트 & 복잡한 표 문서",
          body: "텍스트 밀도가 높은 문서에서 노이즈 반복 발생. 표 구조가 복잡할 때 구조를 복원하지 못하고 노이즈 출력",
        },
        {
          number: "02.",
          topic: "벤치마크 데이터셋 - OmniDocBench & KDoc-OCRBench-V2",
          body: "OCR 파이프라인 성능 측정 벤치마크 ",
        },
      ],
      // { icon: "03", title: "실제 데이터셋 기반 평가 기준 미비", desc:"", tags: ["OmniDocBench", "KDoc"] },
    },
    /* 근거: contents_modified/02-문제와_성공기준.md, contents_modified/05-특정조건_대응전략.md */
    // {
    //   type: "as-is-to-be", title: "OCR 결과를 검색 가능한 문서 정본으로 만든다",
    //   lead: "공통 스트레스 사례의 반복 노이즈처럼, 텍스트만 남으면 문서 의미가 손상될 수 있습니다.",
    //   asIs: { badge: "Risk", title: "텍스트 추출 중심", items: ["표의 행·열·병합 관계가 손실될 수 있음", "다단 문서의 읽기 순서가 바뀔 수 있음", "헤더·푸터와 반복 노이즈가 검색 문맥을 오염"] },
    //   toBe: { badge: "Goal", title: "구조·품질 통제 중심", items: ["영역별 구조화 파싱으로 표와 셀 내용을 보존", "읽기 순서에 따라 블록을 조립", "비정상 출력은 검증하고 회귀 테스트로 추적"] },
    //   note: "공통 스트레스 사례는 모든 기술이 동일하게 실패했다는 증거가 아니라 오류 유형을 비교하는 입력입니다.",
    // },
    /* 근거: contents_modified/04-데이터_가공전략.md */
    {
      type: "pipeline", title: "기본 OCR 경로: 구조화 파싱 후 검증·저장",
      steps: [
        { title: "입력", desc: "문서 수신", badge: "PDF 등" },
        { title: "렌더링", desc: "PDF 페이지 이미지화", badge: "200 dpi" },
        { title: "레이아웃", desc: "영역·순서 후보 생성", badge: "PP-DocLayoutV3" },
        { title: "영역 파싱", desc: "텍스트·표·수식 구조화", badge: "PaddleOCR-VL-1.6" },
        { title: "조립·검증", desc: "비정상 결과 분리 후 저장", badge: "JSON/JSONL" },
      ],
    },
    /* 근거: contents_modified/06-모델과_방법_선택.md */
    {
      type: "comparison-table", title: "OCR 파이프라인 후보군 제품 / 모델 비교",
      lead: "",
      columns: ["후보군", "설명", "제약 및 한계"], highlightColumn: 2,
      rows: [
        ["LlamaParser", "초기 OCR 도구이고 SaaS로 제공됨", "비용·데이터 유출 위험·내부 서버 탑재 제약으로 제외"],
        ["Gemma4 OCR 파이프라인", "기존 OCR 도구를 Gemma로 모두 구현 ", "성능이 낮고, 텍스트 정렬 및 검증 과정에서 처리 시간 증가. 전체적인 OCR 처리 속도가 너무 느려 제외"],
        ["DeepSeekOCR2", "OCR 전용 VLM", "PaddleOCR 대비 처리 시간이 2배 이상(DeepSeekOCR2: 평균 2.12초)"],
        ["PaddleOCR + Gemma4 후처리", "이전 운영 경로", "Gemma4 후처리 결합 후 성능 상승이 없고 오히려 하락함."],
        ["PaddleOCR", "현재 운영 경로", "Gemma4 후처리 기능 효과가 성능상 미미해 제거한 버전의 파이프라인."],
      ],
    },
    /* 근거: contents_modified/01-목차.md, contents_modified/07-초기가설과_실험설계.md */
    // {
    //   type: "section", number: "02", label: "Validation",
    //   title: "벤치마크 기반 가설 검증과 결과 해석",
    //   summary: "벤치마크로 성능 측정 전 ",
    // },
    /* 근거: contents/04.OCR기술_벤치마크_성능비교.md */
    {
      type: "as-is-to-be", title: "실험 설계: 비교군과 실행 조건",
      lead: "가설 : PaddleOCR에 Gemma4 후처리 과정을 추가한 파이프라인이 모든 벤치마크 상 성능이 우수할 것.",
      plain: true, divider: "|",
      asIs: {
        title: "비교군: 네 개 경로",
        items: [
          "PaddleOCR-VL-1.6 단독",
          "PaddleOCR-VL-1.6 + Gemma4 12B 후처리",
          "DeepSeekOCR2 단독",
          "DeepSeekOCR2 + Gemma4 12B 후처리",
        ],
      },
      toBe: {
        title: "실행 조건과 해석 한계",
        items: [
          "세 모델 모두 vLLM으로 실행, PDF는 200 dpi로 렌더링",
          "기술별 1회 실행으로 표준편차는 산출하지 않음"
        ],
      },
    },
    /* 근거: contents/appendix_벤치마크_설명.md, contents/reports/11-12_OCR_벤치마크_평가_범위와_해석_기준.md */
    {
      type: "comparison-table", title: "OCR 모델 평가 벤치마크 - OmniDocBench & KDoc-OCRBench-V2",
      columns: ["구분", "OmniDocBench", "KDoc-OCRBench-V2"], highlightColumn: -1,
      rows: [
        ["평가 대상", "10종의 PDF 1,651건", "한국 공공기관 발행 PDF: 통계·보고서·매뉴얼·공고"],
        ["핵심 검증", "본문·표·수식·읽기 순서가 원문에 가깝게 보존되는가", "텍스트 존재 여부, 표 셀·인접·헤더 관계, 헤더·푸터 존재 여부 등"],
        ["판정 방식", "Edit_dist와 TEDS로 내용·표 구조의 유사도를 측정", "present·table·absent·baseline 단위 테스트 후 통과율을 측정"],
      ],
    },
    /* 근거: contents/appendix_벤치마크_설명.md, contents/reports/11-12_OCR_벤치마크_평가_범위와_해석_기준.md */
    {
      type: "as-is-to-be", title: "결과 해석 방법",
      plain: true, divider: "|",
      asIs: {
        title: "OmniDocBench",
        items: [
          "문서 구조와 내용의 전반적 보존 품질을 확인",
          "`Edit_dist`는 리벤스테인 거리를 사용해 정답과 실제 출력 간 차이가 나는 글자 비율을 계산하여 사용. 따라서 점수가 낮을수록 좋음.",
          "TEDS는 두 데이터 간 HTML 트리 구조를 확인해 행, 열, 셀 배치와 병합 셀 위치, 각 셀의 텍스트 내용 일치율을 분석. 높을수록 좋음.",
        ],
      },
      toBe: {
        title: "KDoc-OCRBench-V2",
        items: [
          "`table`은 인접 셀·헤더까지 모두 일치해야 통과하므로 평가 방식이 가혹함.",
          "`present`는 부분 퍼지 매칭이라 문맥·순서를 모두 고려하지 못함.",
          "`absent`는 헤더 푸터 미출력 여부로 출력 길이가 짧을수록 유리함.",
          "`baseline`은 비거나 반복되는 노이즈 출력 여부를 검증.",
          "공식 점수는 네 항목을 동일 비중으로 두고 평균을 산출하여 사용.",
        ],
      },
    },
    /* 근거: contents_modified/09-결과_문서구조보존.md */
    {
      type: "comparison-table", title: "OmniDocBench: PaddleOCR이 모든 지표에서 우세하거나 비슷함",
      columns: ["지표", "Paddle 단독", "Paddle + Gemma4", "DeepSeek 단독", "DeepSeek + Gemma4"], highlightColumn: 1,
      rows: [
        ["본문 Edit_dist ↓", "0.049", "0.103", "0.166", "0.400"],
        ["표 TEDS ↑", "0.931", "0.931", "0.518", "0.519"],
        ["표 구조 TEDS ↑", "0.954", "0.954", "0.539", "0.542"],
        ["표 Edit_dist ↓", "0.042", "0.042", "0.378", "0.376"],
        ["읽기 순서 Edit_dist ↓", "0.110", "0.168", "0.211", "0.236"],
        ["수식 Edit_dist ↓", "0.062", "0.093", "0.173", "0.184"],
      ],
      note: "Edit_dist는 낮을수록 좋고, TEDS는 높을수록 좋음."
    },
    /* 근거: contents_modified/03-입력과_평가데이터.md, contents_modified/10-결과_한국어PDF단위테스트.md */
    {
      type: "comparison-table", title: "KDoc-OCRBench-V2: PaddleOCR과 DeepSeekOCR2의 성능 비교.",
      lead : "PaddleOCR과 DeepSeekOCR2의 성능이 비슷하고, 네 항목 평균은 DeepSeekOCR2가 약간 우위임",
      footnote: "* DeepSeek + Gemma4의 가중 통과율은 반올림된 카테고리 통과율을 바탕으로 한 근사값입니다.",
      columns: ["지표", "Paddle 단독", "Paddle + Gemma4", "DeepSeek 단독", "DeepSeek + Gemma4"], highlightColumn: 1,
      rows: [
        ["present", "70.9%", "72.2%", "55.5%", "55.2%"],
        ["table", "43.6%", "43.6%", "17.4%", "17.4%"],
        ["absent", "38.4%", "39.0%", "96.2%", "96.3%"],
        ["baseline", "94.0%", "95.1%", "96.0%", "96.0%"],
        ["공식 단순평균", "61.7%", "62.5%", "66.3%", "66.2%"],
      ],
    },
    /* 근거: contents_modified/09-결과_문서구조보존.md, contents_modified/11-해석과_운영결정.md */
    {
      type: "case-study", title: "운영 파이프라인 수정",
      lead: "초기 가설과 다른 결과를 얻음. ",
      // client: "운영 결정", context: "고밀도 표 문서 OCR 경로",
      // facts: [{ label: "PaddleOCR", value: "0.93초/페이지" }, { label: "DeepSeekOCR2", value: "2.12초/페이지" }],
      challengeLabel: "초기 가설",
      challenge: "PaddleOCR 구조화 OCR에 Gemma4 12B 후처리를 결합하면 반복 노이즈를 줄이고 표 구조를 보완할 것",
      approachLabel: "관찰 결과",
      approach: ["후처리 후 표 TEDS는 0.931에서 유지", "본문·읽기 순서·수식의 Edit_dist는 후처리 결합 시 증가시켜 성능 하락을 일으킴", "페이지당 OCR 처리 속도면에서 DeepSeekOCR2는 평균 2.12초, PaddleOCR은 평균 0.93초로 2배 이상 빠름."],
      resultLabel: "운영 결정",
      result: ["기본 OCR 파이프라인을 PaddleOCR로 전환하고 후처리 로직 제거"],
    },
    /* 근거: contents_modified/13-추후작업.md, contents_modified/12-한계와_다음검증.md */
    {
      type: "roadmap", title: "OCR 파이프라인 9월 작업 계획",
      lead: "", columns: 2,
      phases: [
        { period: "9월 1주차", title: "OCR 파이프라인 이슈 해결", status: "current", statusLabel: "진행", items: ["Gemma4 12B 후처리 제거 및 PaddleOCR 단독 경로 적용", "헤더·푸터 제거 로직 추가"] },
        { period: "9월 2주차", title: "실제 공공문서 대상 테스트 문서셋 구축 및 검증 진행", status: "next", statusLabel: "예정", items: ["기존에 개발시 문제가 되었던 문서 대상으로 테스트 데이터셋 구축", "노이즈가 출력되었던 문서 대상으로 노이즈 출력 여부를 검증하는 데이터", "복잡한 표 구조 복원이 안되었던 문서 대상으로 표가 잘 복원되는지 검증하는 데이터 / 전체 합해서 약 10건 예정", "코딩 에이전트를 사용해 정답 데이터셋 구축"] },
      ],
    },
    /* 근거: contents_modified/13-추후작업.md, contents_modified/12-한계와_다음검증.md */
    {
      type: "roadmap", title: "",
      lead: "", columns: 1,
      phases: [
        { period: "9월 3주차", title: "파싱 서버 리팩토링", status: "next", statusLabel: "예정", items: ["최종 채택한 OCR 모델과 파이프라인을 서버에 반영", "클라우드 배포 후 Swagger 혹은 curl 명령어로 API 테스트"] },
      ],
    },
  ],
};
