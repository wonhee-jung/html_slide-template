/* ============================================================
   data/slides.js — 발표 콘텐츠 (에이전트가 수정하는 유일한 파일)

   ※ 현재 내용은 11개 슬라이드 타입을 1장씩 보여주는 **템플릿 데모**입니다.
     실제 발표자료는 contents/ 의 자료를 분석해 이 파일을 통째로 교체해
     생성합니다. 절차는 README.md §6 참고.

   슬라이드 타입별 필드는 README.md §5 "슬라이드 타입 레퍼런스" 참고.
   각 슬라이드 위에는 근거가 된 원본 파일을 주석으로 남깁니다.
     예) 근거: contents/30-results.json
   ============================================================ */
window.SLIDE_DATA = {

  /* 덱 전역 설정 — 모든 슬라이드의 header/footer 에 공통 적용 */
  deck: {
    title: 'HTML Presentation Template',
    defaultLabel: 'Overview',          // 슬라이드에 label 이 없고 직전 section 도 없을 때
    footerNote: 'Internal Use Only'    // footer 좌측 각주 (슬라이드별 note 로 덮어쓰기 가능)
  },

  slides: [

    /* ---- 1. cover ---------------------------------------- */
    {
      type: 'cover',
      eyebrow: 'R&D Sharing Session',
      title: '발표 제목을 여기에 입력합니다',
      subtitle: '부제 또는 한 문장 요약. 이 발표에서 다루는 범위와 결론의 방향을 미리 알려줍니다.',
      meta: [
        { label: 'Date', value: '2026-08-24' },
        { label: 'Presenter', value: '홍길동 / Platform R&D' },
        { label: 'Audience', value: '기술 리더십 · 개발팀' },
        { label: 'Version', value: 'v1.0' }
      ]
    },

    /* ---- 2. section -------------------------------------- */
    {
      type: 'section',
      number: 'Section 01',
      label: 'Background',             // 이후 슬라이드의 기본 section label 로 이어집니다
      title: '배경과 문제 정의',
      summary: '왜 지금 이 주제를 다루는가. 챕터를 여는 슬라이드로, 청중의 맥락을 리셋하는 역할을 합니다.'
    },

    /* ---- 3. cards ---------------------------------------- */
    {
      type: 'cards',
      title: '핵심 구성 요소',
      lead: '개념·기능·원칙을 병렬로 나열할 때 사용합니다. columns 로 2~4열 조정이 가능합니다.',
      columns: 3,
      cards: [
        {
          icon: '◆',
          title: '디자인 토큰',
          desc: '색상·타이포·스페이싱을 theme.css 한 곳에서 관리하여 덱 전체의 일관성을 보장합니다.',
          tags: ['theme.css', 'CSS Variables']
        },
        {
          icon: '◇',
          title: '슬라이드 컴포넌트',
          desc: '11개 타입의 레이아웃을 재사용합니다. 매번 새로 디자인하지 않고 콘텐츠만 교체합니다.',
          tags: ['slides.css']
        },
        {
          icon: '○',
          title: '콘텐츠 분리',
          desc: '데이터 파일이 유일한 편집 지점입니다. 렌더링 로직은 deck.js 가 담당합니다.',
          tags: ['slides.js', 'deck.js']
        }
      ]
    },

    /* ---- 4. pipeline ------------------------------------- */
    {
      type: 'pipeline',
      title: '처리 파이프라인',
      lead: '순차적인 단계·데이터 흐름·아키텍처 경로를 보여줄 때 사용합니다. 3~5단계를 권장합니다.',
      steps: [
        { title: '수집', desc: '원천 데이터를 배치/스트림으로 적재합니다.', badge: 'Kafka' },
        { title: '정제', desc: '스키마 검증과 결측 처리를 수행합니다.', badge: 'Spark' },
        { title: '추론', desc: '모델 서빙 계층에서 예측을 생성합니다.', badge: 'Triton' },
        { title: '제공', desc: 'API 및 대시보드로 결과를 노출합니다.', badge: 'REST' }
      ],
      note: '단계별 SLA와 장애 시 폴백 경로는 별도 부록에서 다룹니다.'
    },

    /* ---- 5. as-is-to-be ---------------------------------- */
    {
      type: 'as-is-to-be',
      title: '개선 전 · 후 비교',
      lead: '현재의 문제와 목표 상태를 대비시켜 변화의 폭을 명확히 전달합니다.',
      asIs: {
        badge: 'As-Is',
        title: '수작업 중심의 발표자료 제작',
        items: [
          '발표자마다 서식이 달라 브랜드 일관성이 떨어짐',
          '슬라이드 1건 제작에 평균 4시간 이상 소요',
          '레이아웃 수정이 전체 파일에 파급됨',
          '버전 관리와 리뷰 이력 추적이 어려움'
        ]
      },
      toBe: {
        badge: 'To-Be',
        title: '템플릿 기반 자동 구성',
        items: [
          '디자인 토큰으로 전사 톤앤매너 고정',
          '데이터 파일 수정만으로 30분 내 초안 완성',
          '컴포넌트 단위 수정이 전체에 일괄 반영',
          '텍스트 기반이라 Git 으로 리뷰·이력 관리'
        ]
      },
      note: '전환 비용은 최초 템플릿 도입 1회에 한정됩니다.'
    },

    /* ---- 6. comparison-table ----------------------------- */
    {
      type: 'comparison-table',
      title: '대안 비교',
      lead: '선택지를 항목별로 평가합니다. highlightColumn 으로 권고안을 강조하고, true/false 는 ● / ○ 로 표시됩니다.',
      columns: ['평가 항목', '기존 방식', '대안 A', '제안 방식'],
      highlightColumn: 3,
      rows: [
        ['초안 제작 시간', '4시간', '2시간', '30분'],
        ['디자인 일관성', false, false, true],
        ['버전 관리', false, true, true],
        ['오프라인 발표', true, false, true],
        ['학습 비용', '낮음', '중간', '낮음']
      ],
      note: '측정 기준: 슬라이드 12장 기준 내부 파일럿 결과.'
    },

    /* ---- 7. metrics -------------------------------------- */
    {
      type: 'metrics',
      title: '주요 성과 지표',
      lead: '핵심 수치를 4개 이하로 압축합니다. trend 는 up / down / flat 중 하나입니다.',
      columns: 4,
      metrics: [
        { value: '87', unit: '%', label: '제작 시간 절감률', delta: '▲ 12%p', trend: 'up' },
        { value: '30', unit: 'min', label: '초안 완성 평균 소요 시간', delta: '▼ 3.5h', trend: 'up' },
        { value: '11', unit: '', label: '재사용 가능한 슬라이드 타입', delta: '유지', trend: 'flat' },
        { value: '0', unit: '', label: '외부 런타임 의존성', delta: '변동 없음', trend: 'flat' }
      ],
      note: '집계 기간: 2026-07-01 ~ 2026-08-15 / 내부 8개 팀 대상.'
    },

    /* ---- 8. case-study ----------------------------------- */
    {
      type: 'case-study',
      title: '적용 사례',
      lead: '실제 적용 맥락과 결과를 하나의 서사로 보여줍니다.',
      client: '플랫폼 R&D 그룹',
      context: '분기 기술 공유 세션 운영 조직',
      facts: [
        { label: 'Period', value: '2026 Q2 – Q3' },
        { label: 'Scope', value: '분기 공유 세션 12건' },
        { label: 'Stack', value: 'HTML · CSS · Vanilla JS' }
      ],
      challenge: '분기마다 12건 이상의 공유 세션이 열리지만, 발표자료 서식이 제각각이라 자료의 재활용과 아카이빙이 사실상 불가능했습니다.',
      approach: [
        '기존 자료 40건을 분석해 반복되는 11개 레이아웃 패턴을 추출',
        '디자인 토큰과 컴포넌트 CSS 를 분리해 테마 교체 가능하도록 설계',
        '콘텐츠를 단일 데이터 파일로 외부화하여 비개발자도 편집 가능하게 구성'
      ],
      result: [
        '초안 제작 시간 4시간 → 30분으로 단축',
        '자료 아카이브의 검색·재사용 가능 비율 92% 달성'
      ]
    },

    /* ---- 9. roadmap -------------------------------------- */
    {
      type: 'roadmap',
      title: '향후 로드맵',
      lead: 'status 는 done / current / next 를 사용해 진행 상태를 표시합니다.',
      columns: 4,
      phases: [
        {
          period: '2026 Q2', title: '템플릿 골격 구축', status: 'done', statusLabel: '완료',
          items: ['디자인 토큰 정의', '슬라이드 타입 11종 구현']
        },
        {
          period: '2026 Q3', title: '사내 파일럿', status: 'current', statusLabel: '진행 중',
          items: ['8개 팀 적용', '피드백 반영 및 접근성 점검']
        },
        {
          period: '2026 Q4', title: '확장 컴포넌트', status: 'next', statusLabel: '예정',
          items: ['차트·다이어그램 타입 추가', '다크 테마 정식 지원']
        },
        {
          period: '2027 H1', title: '전사 배포', status: 'next', statusLabel: '예정',
          items: ['브랜드 테마 패키지화', '자료 아카이브 연동']
        }
      ]
    },

    /* ---- 10. key-takeaways ------------------------------- */
    {
      type: 'key-takeaways',
      label: 'Wrap-up',
      title: '핵심 요약',
      lead: '청중이 기억해야 할 메시지를 3~4개로 좁힙니다.',
      items: [
        { title: '디자인은 고정하고 콘텐츠만 교체한다', desc: '토큰과 컴포넌트가 분리되어 있어 발표자는 데이터 파일만 편집하면 됩니다.' },
        { title: '의존성 없이 어디서나 발표한다', desc: '빌드 도구와 네트워크 없이 index.html 만으로 즉시 발표할 수 있습니다.' },
        { title: '텍스트 기반이라 협업과 이력 관리가 쉽다', desc: '리뷰는 diff 로, 재사용은 복사·붙여넣기로 처리됩니다.' }
      ]
    },

    /* ---- 11. qna ----------------------------------------- */
    {
      type: 'qna',
      title: 'Q & A',
      subtitle: '질문과 의견을 환영합니다.',
      contact: [
        { label: 'Email', value: 'name@example.com' },
        { label: 'Channel', value: '#rnd-sharing' },
        { label: 'Repo', value: 'internal/html-slide-template' }
      ]
    }
  ]
};
