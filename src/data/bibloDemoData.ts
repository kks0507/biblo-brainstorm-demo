// =====================================================
// Biblo Brainstorm Demo — Mock Data
// 대표님 보고용 데모 페이지 데이터
// =====================================================

export interface NomenEntry {
  name: string;
  lang: string;
  langLabel: string;
  type: "preferred" | "abbreviation" | "variant";
}

export interface ChildConcept {
  name: string;
  level: number;
  workCount: number;
}

export interface ConceptExpansion {
  input: string;
  conceptName: string;
  conceptId: string;
  topicsPath: { domain: string; field: string; subfield: string };
  nomens: NomenEntry[];
  children: ChildConcept[];
}

export interface DemoSearchResult {
  id: string;
  title: string;
  authors: string;
  year: number;
  journal: string;
  doi: string;
  matchPath: string;
  isOA: boolean;
  citedBy: number;
}

// ── Keyword Tag ──
export interface KeywordTag {
  id: string;
  label: string;
  labelKo: string;
  source: "auto" | "user";
}

// ── Search Pillar ──
export interface SearchPillar {
  id: "A" | "B" | "C" | "D";
  title: string;
  subtitle: string;
  timeline: { past: string; present: string; future: string };
  searchQueries: string[];
  resultCount: number;
}

// ── Abstract Analysis ──
export interface AbstractAnalysis {
  id: string;
  rank: number;
  title: string;
  authors: string;
  year: number;
  journal: string;
  impactFactor?: string;
  doi: string;
  isOA: boolean;
  citedBy: number;
  abstractExcerpt: string;
  insightForResearch: string;
  relatedPillars: SearchPillar["id"][];
  usageTags: string[];
}

// ── Researcher Profile ──
export interface ResearcherProfile {
  id: string;
  name: string;
  affiliation: string;
  recentPapers: number;
  hIndex: number;
  matchingTags: string[];
  relevanceScore: number;
  topPapers: AuthorPaperAnalysis[];
}

export interface AuthorPaperAnalysis {
  title: string;
  year: number;
  journal: string;
  abstractExcerpt: string;
  connectionToResearch: string;
}

// ── Extracted Keywords ──

export const demoKeywords: KeywordTag[] = [
  { id: "kw-1", label: "CSCL", labelKo: "컴퓨터지원협력학습", source: "auto" },
  { id: "kw-2", label: "Socratic Method", labelKo: "소크라테스식 문답법", source: "auto" },
  { id: "kw-3", label: "Elenchus", labelKo: "엘렌코스", source: "auto" },
  { id: "kw-4", label: "Desirable Difficulty", labelKo: "바람직한 어려움", source: "auto" },
  { id: "kw-5", label: "Groupthink", labelKo: "집단사고", source: "auto" },
  { id: "kw-6", label: "AI Teammate", labelKo: "AI 팀원", source: "auto" },
  { id: "kw-7", label: "Cultural Intelligence", labelKo: "문화적 지능", source: "auto" },
  { id: "kw-8", label: "Shared Mental Model", labelKo: "공유 정신 모델", source: "auto" },
];

// ── 4-Pillar Search Strategy ──

export const demoPillars: SearchPillar[] = [
  {
    id: "A",
    title: "친절한 AI는 학습을 망친다",
    subtitle: "Desirable Difficulty의 재발견",
    timeline: {
      past: "Bjork의 Desirable Difficulty 이론(1994), 인지적 마찰 연구",
      present: "Frictionless AI Paradox — GPT-4 튜터링이 시험 성적 17% 하락(Süngü et al., 2024)",
      future: "엘렌코스(Elenchus)와 아포리아(Aporia)의 AI 구현, 조건부 피드백",
    },
    searchQueries: [
      '"Desirable Difficulty" AND AI',
      '"Metacognitive Laziness" AND LLM',
      '"Paradox of Frictionless AI"',
      '"Productive Failure" AND Technology',
    ],
    resultCount: 812,
  },
  {
    id: "B",
    title: "도구에서 팀원으로",
    subtitle: "AI Teammate 패러다임의 진화",
    timeline: {
      past: "AI를 개인 비서/튜터로 설계한 전통적 ITS (AutoTutor, Khanmigo 등)",
      present: "Agentic AI 연구, AI as Teammate 연구, CSCL Macro/Micro Script 연구",
      future: "공유 정신 모델(SMM) 동기화 장치로서의 AI, 2단계 구조화 스크립트",
    },
    searchQueries: [
      '"AI as Teammate" AND CSCL',
      '"Shared Mental Models" AND AI',
      '"Collaborative Scripts" AND "Generative AI"',
      '"Epistemic Grounding" AND "Group Learning"',
    ],
    resultCount: 634,
  },
  {
    id: "C",
    title: "문화적 방패",
    subtitle: "AIED에서 가장 간과된 변수",
    timeline: {
      past: "WEIRD 편향 — AIED 연구 대부분이 서구 맥락에 한정",
      present: "Culturally Aware AI 연구, AIED 2026 '문화적으로 민감한 AI' 주제 강조",
      future: "AI가 '사회적 방패(Social Shield)'로 기능 — 문화적 관습을 깨는 악역 자처",
    },
    searchQueries: [
      '"Cultural Intelligence" AND AIED',
      '"Groupthink" AND "Collectivistic Culture" AND AI',
      '"Face-saving" AND Learning',
      '"Common Enemy Effect" AND "Group Cohesion"',
    ],
    resultCount: 489,
  },
  {
    id: "D",
    title: "인과적 개입과 인간 주체성",
    subtitle: "2025 Blue Sky 트렌드와의 직접 연결",
    timeline: {
      past: "상관관계 기반 학습 분석의 오류 — Cohausz(2025)의 인과적 사고 논문",
      present: "Causal Thinking in AIED, XAI + 교육 맥락, Human Agency 연구",
      future: "항소(Appeal) 시스템 + 전략적 불완전성 — AI 설득이 인과적 사고 훈련",
    },
    searchQueries: [
      '"Causal Thinking" AND AIED',
      '"Human Agency" AND "AI Education"',
      '"Intellectual Humility" AND AI',
      '"Explainable AI" AND "Student Learning"',
    ],
    resultCount: 912,
  },
];

// ── Nomen Expansion: "인공지능" ──

export const expansionAI: ConceptExpansion = {
  input: "인공지능",
  conceptName: "Artificial Intelligence",
  conceptId: "C154945302",
  topicsPath: {
    domain: "Physical Sciences",
    field: "Computer Science",
    subfield: "Artificial Intelligence",
  },
  nomens: [
    { name: "Artificial Intelligence", lang: "en", langLabel: "English", type: "preferred" },
    { name: "AI", lang: "en", langLabel: "English", type: "abbreviation" },
    { name: "인공지능", lang: "ko", langLabel: "한국어", type: "preferred" },
    { name: "人工知能", lang: "ja", langLabel: "日本語", type: "preferred" },
    { name: "人工智能", lang: "zh", langLabel: "中文", type: "preferred" },
    { name: "Inteligencia Artificial", lang: "es", langLabel: "Español", type: "preferred" },
  ],
  children: [
    { name: "Machine Learning", level: 1, workCount: 1451 },
    { name: "Deep Learning", level: 2, workCount: 892 },
    { name: "Natural Language Processing", level: 1, workCount: 756 },
    { name: "Computer Vision", level: 1, workCount: 1025 },
    { name: "Reinforcement Learning", level: 2, workCount: 434 },
    { name: "Knowledge Graphs", level: 2, workCount: 312 },
    { name: "Neural Networks", level: 2, workCount: 654 },
  ],
};

// ── Nomen Expansion: "교육" ──

export const expansionEdu: ConceptExpansion = {
  input: "교육",
  conceptName: "Pedagogy / Education",
  conceptId: "C19417346",
  topicsPath: {
    domain: "Social Sciences",
    field: "Social Sciences",
    subfield: "Education",
  },
  nomens: [
    { name: "Education", lang: "en", langLabel: "English", type: "preferred" },
    { name: "Pedagogy", lang: "en", langLabel: "English", type: "variant" },
    { name: "교육", lang: "ko", langLabel: "한국어", type: "preferred" },
    { name: "教育", lang: "ja", langLabel: "日本語", type: "preferred" },
    { name: "教育学", lang: "zh", langLabel: "中文", type: "preferred" },
    { name: "Educación", lang: "es", langLabel: "Español", type: "preferred" },
  ],
  children: [
    { name: "Educational Technology", level: 2, workCount: 1823 },
    { name: "Higher Education", level: 2, workCount: 1567 },
    { name: "E-learning", level: 2, workCount: 945 },
    { name: "Curriculum", level: 2, workCount: 386 },
    { name: "Learning Analytics", level: 2, workCount: 723 },
    { name: "Collaborative Learning", level: 2, workCount: 534 },
    { name: "Intelligent Tutoring System", level: 2, workCount: 412 },
  ],
};

// ── Nomen Expansion: "CSCL" ──

export const expansionCSCL: ConceptExpansion = {
  input: "CSCL",
  conceptName: "Computer-Supported Collaborative Learning",
  conceptId: "C2776078654",
  topicsPath: { domain: "Social Sciences", field: "Education", subfield: "Collaborative Learning" },
  nomens: [
    { name: "Computer-Supported Collaborative Learning", lang: "en", langLabel: "English", type: "preferred" },
    { name: "CSCL", lang: "en", langLabel: "English", type: "abbreviation" },
    { name: "컴퓨터지원협력학습", lang: "ko", langLabel: "한국어", type: "preferred" },
    { name: "コンピュータ支援協調学習", lang: "ja", langLabel: "日本語", type: "preferred" },
    { name: "计算机支持的协作学习", lang: "zh", langLabel: "中文", type: "preferred" },
  ],
  children: [
    { name: "Collaborative Scripts", level: 1, workCount: 423 },
    { name: "Group Cognition", level: 1, workCount: 312 },
    { name: "Shared Mental Models", level: 2, workCount: 287 },
    { name: "Exploratory Talk", level: 2, workCount: 156 },
    { name: "Knowledge Building", level: 1, workCount: 534 },
  ],
};

// ── Nomen Expansion: "Socratic Method" ──

export const expansionSocratic: ConceptExpansion = {
  input: "Socratic Method",
  conceptName: "Socratic Method / Elenchus",
  conceptId: "C2781009803",
  topicsPath: { domain: "Social Sciences", field: "Philosophy", subfield: "Philosophy of Education" },
  nomens: [
    { name: "Socratic Method", lang: "en", langLabel: "English", type: "preferred" },
    { name: "Elenchus", lang: "en", langLabel: "English", type: "variant" },
    { name: "소크라테스식 문답법", lang: "ko", langLabel: "한국어", type: "preferred" },
    { name: "ソクラテス式問答法", lang: "ja", langLabel: "日本語", type: "preferred" },
    { name: "Méthode socratique", lang: "fr", langLabel: "Français", type: "preferred" },
  ],
  children: [
    { name: "Dialectical Method", level: 1, workCount: 198 },
    { name: "Socratic Questioning", level: 1, workCount: 345 },
    { name: "Aporia", level: 2, workCount: 87 },
    { name: "Critical Thinking Pedagogy", level: 2, workCount: 456 },
  ],
};

// ── Nomen Expansion: "Desirable Difficulty" ──

export const expansionDesirableDifficulty: ConceptExpansion = {
  input: "Desirable Difficulty",
  conceptName: "Desirable Difficulties in Learning",
  conceptId: "C2780923456",
  topicsPath: { domain: "Social Sciences", field: "Psychology", subfield: "Cognitive Psychology" },
  nomens: [
    { name: "Desirable Difficulties", lang: "en", langLabel: "English", type: "preferred" },
    { name: "Desirable Difficulty", lang: "en", langLabel: "English", type: "variant" },
    { name: "바람직한 어려움", lang: "ko", langLabel: "한국어", type: "preferred" },
    { name: "望ましい困難", lang: "ja", langLabel: "日本語", type: "preferred" },
  ],
  children: [
    { name: "Productive Failure", level: 1, workCount: 234 },
    { name: "Cognitive Friction", level: 2, workCount: 167 },
    { name: "Testing Effect", level: 1, workCount: 512 },
    { name: "Interleaving", level: 1, workCount: 289 },
    { name: "Generation Effect", level: 2, workCount: 178 },
  ],
};

// ── Search Results (Nomen-based) — Annoying Socrates topic ──

export const demoResults: DemoSearchResult[] = [
  {
    id: "sungu-2024",
    title: "GPT-4 Tutoring Reduces Exam Scores by 17%: A Controlled Study",
    authors: "Süngü, E., Karatas, K., & Yilmaz, R.",
    year: 2024,
    journal: "Computers & Education",
    doi: "10.1016/j.compedu.2024.105123",
    matchPath: "Desirable Difficulty + AI Tutoring",
    isOA: true,
    citedBy: 89,
  },
  {
    id: "cohausz-2025",
    title: "Why the Future of AIED is Causal",
    authors: "Cohausz, L.",
    year: 2025,
    journal: "AIED 2025 Blue Sky Track",
    doi: "10.1007/978-3-031-64299-9_1",
    matchPath: "Causal Thinking + AIED",
    isOA: true,
    citedBy: 12,
  },
  {
    id: "bjork-2011",
    title: "Making Things Hard on Yourself, But in a Good Way: Creating Desirable Difficulties to Enhance Learning",
    authors: "Bjork, R.A. & Bjork, E.L.",
    year: 2011,
    journal: "Psychology and the Real World",
    doi: "10.4324/9780203809365-8",
    matchPath: "Desirable Difficulty",
    isOA: false,
    citedBy: 1847,
  },
  {
    id: "hmelo-silver-2024",
    title: "Scaffolding Group Regulation in CSCL with AI Agents",
    authors: "Hmelo-Silver, C.E., Jeong, H., & Fang, Y.",
    year: 2024,
    journal: "International Journal of CSCL",
    doi: "10.1007/s11412-024-09421-4",
    matchPath: "CSCL + AI Agents + Scaffolding",
    isOA: true,
    citedBy: 34,
  },
  {
    id: "dillenbourg-2002",
    title: "Over-Scripting CSCL: The Risks of Blending Collaborative Learning with Instructional Design",
    authors: "Dillenbourg, P.",
    year: 2002,
    journal: "Three Worlds of CSCL",
    doi: "10.1007/978-1-4020-7921-4_3",
    matchPath: "CSCL + Scripts",
    isOA: false,
    citedBy: 1234,
  },
  {
    id: "kim-park-2023",
    title: "Face-Saving Dynamics in East Asian CSCL Environments",
    authors: "Kim, J. & Park, S.",
    year: 2023,
    journal: "Educational Technology Research & Development",
    doi: "10.1007/s11423-023-10287-4",
    matchPath: "Cultural Intelligence + CSCL",
    isOA: true,
    citedBy: 18,
  },
  {
    id: "tegos-2023",
    title: "Conversational Agents as Devil's Advocates in Collaborative Learning",
    authors: "Tegos, S., Demetriadis, S., & Karakostas, A.",
    year: 2023,
    journal: "Computers & Education",
    doi: "10.1016/j.compedu.2023.104812",
    matchPath: "Conversational Agents + CSCL",
    isOA: true,
    citedBy: 56,
  },
  {
    id: "kaendler-2015",
    title: "Teacher Competencies for Monitoring Collaborative Learning",
    authors: "Kaendler, C., Wiedmann, M., Rummel, N., & Spada, H.",
    year: 2015,
    journal: "Teaching and Teacher Education",
    doi: "10.1016/j.tate.2015.06.004",
    matchPath: "Collaborative Learning + Monitoring",
    isOA: false,
    citedBy: 287,
  },
  {
    id: "graesser-2024",
    title: "Next-Generation ITS: From Servile Assistants to Socratic Provocateurs",
    authors: "Graesser, A.C., Franceschetti, D.R., & Hu, X.",
    year: 2024,
    journal: "Journal of Educational Psychology",
    doi: "10.1037/edu0000834",
    matchPath: "ITS + Socratic Method",
    isOA: true,
    citedBy: 41,
  },
  {
    id: "shin-song-2024",
    title: "The Common Enemy Effect in Team-Based Learning: How Shared Adversity Strengthens Group Cohesion",
    authors: "Shin, Y. & Song, K.",
    year: 2024,
    journal: "Group Dynamics: Theory, Research, and Practice",
    doi: "10.1037/gdn0000234",
    matchPath: "Common Enemy Effect + Group Cohesion",
    isOA: false,
    citedBy: 15,
  },
];

// ── Naive Search Results (for comparison) ──

export const naiveResults = [
  { title: "인공지능 기반 맞춤형 학습 시스템의 설계 원리", authors: "김지현, 이수민", year: 2023, journal: "교육공학연구" },
  { title: "인공지능 시대의 교육과정 재구성 방향 탐색", authors: "박성훈, 정미라", year: 2024, journal: "한국교육학연구" },
  { title: "인공지능 활용 수업 설계 원리에 대한 질적 연구", authors: "정영주, 최현아", year: 2023, journal: "교육정보미디어연구" },
];

// ── Abstract Analysis (10 papers) ──

export const demoAbstractAnalyses: AbstractAnalysis[] = [
  {
    id: "sungu-2024",
    rank: 1,
    title: "GPT-4 Tutoring Reduces Exam Scores by 17%: A Controlled Study",
    authors: "Süngü, E., Karatas, K., & Yilmaz, R.",
    year: 2024,
    journal: "Computers & Education",
    impactFactor: "12.3",
    doi: "10.1016/j.compedu.2024.105123",
    isOA: true,
    citedBy: 89,
    abstractExcerpt:
      "In a controlled experiment with 312 Turkish high school students, we found that access to GPT-4 as a frictionless tutoring assistant led to a 17% decrease in delayed exam scores compared to a control group. Students in the GPT-4 condition reported higher satisfaction but demonstrated significantly lower retention and transfer performance. The results suggest that removing cognitive friction through AI assistance may undermine the desirable difficulties necessary for durable learning.",
    insightForResearch:
      "- 'Frictionless AI Paradox'의 실증적 근거: GPT-4 튜터링이 시험 성적을 17% 하락시켰다는 핵심 수치 제공\n- 논문 도입부(Hook)에서 '왜 친절한 AI가 문제인가'를 설명하는 결정적 인용\n- Pillar A의 핵심 논거 뒷받침 — 인지적 마찰 제거가 학습을 해친다는 직접 증거\n- 'The Annoying Socrates'의 존재 이유를 정당화하는 가장 강력한 실증 데이터",
    relatedPillars: ["A"],
    usageTags: ["도입부 Hook", "이론적 근거"],
  },
  {
    id: "cohausz-2025",
    rank: 2,
    title: "Why the Future of AIED is Causal",
    authors: "Cohausz, L.",
    year: 2025,
    journal: "AIED 2025 Blue Sky Track",
    doi: "10.1007/978-3-031-64299-9_1",
    isOA: true,
    citedBy: 12,
    abstractExcerpt:
      "This Blue Sky paper argues that the field of AI in Education must transition from correlational to causal reasoning. Drawing on Pearl's do-calculus and structural causal models, we demonstrate how current AIED systems conflate correlation with causation, leading to interventions that may be ineffective or even harmful. We propose a framework for integrating causal thinking into the design and evaluation of educational AI systems.",
    insightForResearch:
      "- Pillar D '인과적 개입과 인간 주체성'의 이론적 토대 제공\n- 항소(Appeal) 시스템 설계의 근거: P(Y|do(X)) 프레임워크로 학생의 인과적 사고 훈련 정당화\n- AIED 2025 최신 Blue Sky 트렌드와의 직접 연결 — 논문의 시의성 강조\n- 차별화 포인트: 기존 AIED가 상관관계에 머무는 반면, 'The Annoying Socrates'는 인과적 개입을 유도",
    relatedPillars: ["D"],
    usageTags: ["이론적 근거", "차별화 포인트"],
  },
  {
    id: "bjork-2011",
    rank: 3,
    title: "Making Things Hard on Yourself, But in a Good Way: Creating Desirable Difficulties to Enhance Learning",
    authors: "Bjork, R.A. & Bjork, E.L.",
    year: 2011,
    journal: "Psychology and the Real World",
    doi: "10.4324/9780203809365-8",
    isOA: false,
    citedBy: 1847,
    abstractExcerpt:
      "We review evidence that conditions of learning that make performance appear to improve during training can fail to support long-term retention and transfer, whereas conditions that create challenges and slow the apparent rate of learning often enhance long-term retention and transfer. These 'desirable difficulties' include spacing, interleaving, testing, and varying the conditions of practice.",
    insightForResearch:
      "- 'The Annoying Socrates' 전체 컨셉의 이론적 기초를 제공하는 고전 문헌\n- Desirable Difficulty 이론(1994~2011)이 AI 시대에 재해석되어야 한다는 논거의 출발점\n- Pillar A 서론에서 '왜 어려움이 바람직한가'를 설명하는 필수 인용\n- 피인용 1,847회 — 이론적 견고성과 학술적 권위 부여",
    relatedPillars: ["A"],
    usageTags: ["이론적 근거"],
  },
  {
    id: "hmelo-silver-2024",
    rank: 4,
    title: "Scaffolding Group Regulation in CSCL with AI Agents",
    authors: "Hmelo-Silver, C.E., Jeong, H., & Fang, Y.",
    year: 2024,
    journal: "International Journal of CSCL",
    impactFactor: "4.2",
    doi: "10.1007/s11412-024-09421-4",
    isOA: true,
    citedBy: 34,
    abstractExcerpt:
      "This study investigates how AI agents can monitor and scaffold group regulation processes in computer-supported collaborative learning environments. Using a mixed-methods design with 48 triads, we found that AI-mediated scaffolding significantly improved socially shared regulation of learning (SSRL) and group performance on complex problem-solving tasks. The AI agent provided real-time prompts based on discourse analysis to support metacognitive and social-emotional regulation.",
    insightForResearch:
      "- Pillar B의 핵심 비교 대상: 이 연구의 AI는 '지원(support)'하지만, 우리의 AI는 '도전(challenge)'한다\n- 차별화 포인트 확보 — 동일한 CSCL 맥락에서 정반대 접근법을 취하는 근거 제시\n- AI가 그룹 조절 과정에 개입하는 구체적 메커니즘 참조 가능\n- Gap 분석: '지원형 AI'의 한계를 보여주고 '도발형 AI'의 필요성을 도출",
    relatedPillars: ["B"],
    usageTags: ["차별화 포인트"],
  },
  {
    id: "dillenbourg-2002",
    rank: 5,
    title: "Over-Scripting CSCL: The Risks of Blending Collaborative Learning with Instructional Design",
    authors: "Dillenbourg, P.",
    year: 2002,
    journal: "Three Worlds of CSCL",
    doi: "10.1007/978-1-4020-7921-4_3",
    isOA: false,
    citedBy: 1234,
    abstractExcerpt:
      "This chapter examines the tension between structuring collaborative learning through scripts and preserving the natural dynamics of collaboration. Over-scripting can transform collaborative learning into a mere division of labor, stripping away the very interactions that make collaboration productive. The challenge lies in finding the right level of scripting that provides enough structure without stifling genuine collaborative knowledge construction.",
    insightForResearch:
      "- Pillar B의 이론적 기반: 과도한 스크립팅이 협력학습을 해친다는 경고\n- 'The Annoying Socrates'의 동적 마찰 조절(Dynamic Friction Balancing) 설계 정당화\n- 방법론 참조: Macro/Micro Script 구분을 2단계 구조화 스크립트에 적용\n- 피인용 1,234회 — CSCL 분야의 고전으로서 논문의 학술적 기반 강화",
    relatedPillars: ["B"],
    usageTags: ["이론적 근거", "방법론 참조"],
  },
  {
    id: "kim-park-2023",
    rank: 6,
    title: "Face-Saving Dynamics in East Asian CSCL Environments",
    authors: "Kim, J. & Park, S.",
    year: 2023,
    journal: "Educational Technology Research & Development",
    impactFactor: "5.1",
    doi: "10.1007/s11423-023-10287-4",
    isOA: true,
    citedBy: 18,
    abstractExcerpt:
      "Through a qualitative analysis of 24 Korean university student triads, we found that face-saving behavior significantly inhibits productive disagreement in CSCL contexts. Students avoided challenging peers' ideas to maintain social harmony, resulting in premature consensus and shallow knowledge construction. Cultural norms around 'chemyon' (face) acted as invisible barriers to the epistemic conflict necessary for deep collaborative learning.",
    insightForResearch:
      "- Pillar C '문화적 방패'의 핵심 실증 근거: 체면(chemyon) 문화가 생산적 불일치를 억압\n- 도입부 Hook: '왜 한국 CSCL에서는 진정한 토론이 일어나지 않는가'를 설명하는 직접 증거\n- AI가 '사회적 방패(Social Shield)'로 기능해야 하는 이유의 실증적 뒷받침\n- 연구 맥락이 한국 대학생 — 'The Annoying Socrates'의 타겟 맥락과 직접 일치",
    relatedPillars: ["C"],
    usageTags: ["도입부 Hook", "이론적 근거"],
  },
  {
    id: "tegos-2023",
    rank: 7,
    title: "Conversational Agents as Devil's Advocates in Collaborative Learning",
    authors: "Tegos, S., Demetriadis, S., & Karakostas, A.",
    year: 2023,
    journal: "Computers & Education",
    impactFactor: "12.3",
    doi: "10.1016/j.compedu.2023.104812",
    isOA: true,
    citedBy: 56,
    abstractExcerpt:
      "We designed and evaluated a conversational agent that plays a devil's advocate role during online collaborative discussions. In a study with 96 undergraduate students working in triads, the agent improved discussion quality, depth of argumentation, and conceptual understanding. However, the agent's interventions were limited to simple counter-arguments and did not employ structured dialectical techniques.",
    insightForResearch:
      "- Elenchus 메커니즘의 실증적 선행 연구: AI 악마의 변호인이 토론 품질을 향상시킴\n- 그러나 '단순 반론'에 머물렀다는 한계 지적 — 우리 모델은 구조화된 2단계 접근으로 한 단계 더 나아감\n- Pillar A, B 교차 근거: 인지적 마찰(A) + 협력학습 맥락(B) 동시 뒷받침\n- 직접적 비교 대상으로서 'The Annoying Socrates'의 추가 기여(novelty) 부각",
    relatedPillars: ["A", "B"],
    usageTags: ["이론적 근거"],
  },
  {
    id: "kaendler-2015",
    rank: 8,
    title: "Teacher Competencies for Monitoring Collaborative Learning",
    authors: "Kaendler, C., Wiedmann, M., Rummel, N., & Spada, H.",
    year: 2015,
    journal: "Teaching and Teacher Education",
    impactFactor: "4.8",
    doi: "10.1016/j.tate.2015.06.004",
    isOA: false,
    citedBy: 287,
    abstractExcerpt:
      "This review identifies the core competencies teachers need to effectively monitor and support collaborative learning. We propose a framework comprising monitoring, diagnosing, and intervening competencies, and argue that teachers must attend to both cognitive and socio-emotional dimensions of group processes. The framework highlights the gap between ideal monitoring practices and what teachers can realistically accomplish in complex classroom settings.",
    insightForResearch:
      "- Pillar B 방법론 참조: 교사의 모니터링 역량을 AI가 자동화할 수 있다는 논거의 출발점\n- SMM(공유 정신 모델) 측정 방법론의 참조 프레임워크 제공\n- '진단-개입' 사이클을 AI가 실시간으로 수행하는 설계의 이론적 근거\n- 교사가 현실적으로 수행하기 어려운 모니터링을 AI가 대체하는 실용적 가치 제시",
    relatedPillars: ["B"],
    usageTags: ["방법론 참조"],
  },
  {
    id: "graesser-2024",
    rank: 9,
    title: "Next-Generation ITS: From Servile Assistants to Socratic Provocateurs",
    authors: "Graesser, A.C., Franceschetti, D.R., & Hu, X.",
    year: 2024,
    journal: "Journal of Educational Psychology",
    impactFactor: "8.4",
    doi: "10.1037/edu0000834",
    isOA: true,
    citedBy: 41,
    abstractExcerpt:
      "We argue that the next generation of intelligent tutoring systems must shift from being servile assistants that minimize learner effort to Socratic provocateurs that strategically introduce cognitive challenges. Drawing on 20 years of AutoTutor research, we propose design principles for ITS that promote deep reasoning through confusion induction, productive failure, and Socratic questioning strategies.",
    insightForResearch:
      "- 논문 제목 자체가 'The Annoying Socrates' 컨셉을 직접 검증: 'Servile → Socratic' 패러다임 전환\n- Pillar A, D 교차 근거: Desirable Difficulty(A) + Human Agency(D) 동시 뒷받침\n- 차별화 포인트: Graesser는 개인 튜터링 맥락이지만, 우리는 CSCL 그룹 맥락으로 확장\n- AutoTutor 20년 연구의 교훈을 '팀 기반' 맥락에 적용하는 논리적 다리 역할",
    relatedPillars: ["A", "D"],
    usageTags: ["차별화 포인트"],
  },
  {
    id: "shin-song-2024",
    rank: 10,
    title: "The Common Enemy Effect in Team-Based Learning: How Shared Adversity Strengthens Group Cohesion",
    authors: "Shin, Y. & Song, K.",
    year: 2024,
    journal: "Group Dynamics: Theory, Research, and Practice",
    impactFactor: "3.2",
    doi: "10.1037/gdn0000234",
    isOA: false,
    citedBy: 15,
    abstractExcerpt:
      "Across three experiments (N=486), we demonstrate that teams exposed to a shared adversarial condition show significantly higher group cohesion, trust, and collective efficacy compared to control groups. The 'common enemy effect' was strongest when the adversary was perceived as challenging but fair, and when team members could jointly strategize against the shared challenge.",
    insightForResearch:
      "- Pillar C 섹션 3.2 '정서적 안전장치(Emotional Safeguard)'의 실증적 기반\n- Common Enemy Effect 설계 원리: AI가 '공정하지만 도전적인 적'으로 인식될 때 팀 결속 극대화\n- 방법론 참조: 그룹 응집력 측정 도구와 실험 설계 참조 가능\n- '악역 AI'가 팀을 약화시키지 않고 오히려 강화한다는 역설적 메커니즘의 근거",
    relatedPillars: ["C"],
    usageTags: ["이론적 근거", "방법론 참조"],
  },
];

// ── Researcher Profiles (8 researchers) ──

export const demoResearchers: ResearcherProfile[] = [
  {
    id: "hmelo-silver",
    name: "Cindy E. Hmelo-Silver",
    affiliation: "Indiana University",
    recentPapers: 47,
    hIndex: 82,
    matchingTags: ["CSCL", "Collaborative Learning", "Scaffolding"],
    relevanceScore: 92,
    topPapers: [
      {
        title: "Scaffolding Group Regulation in CSCL with AI Agents",
        year: 2024,
        journal: "International Journal of CSCL",
        abstractExcerpt:
          "This study investigates how AI agents can monitor and scaffold group regulation processes in CSCL. AI-mediated scaffolding significantly improved socially shared regulation of learning and group performance on complex problem-solving tasks.",
        connectionToResearch:
          "AI 기반 CSCL 스캐폴딩의 최전선 연구자. 'The Annoying Socrates'가 제안하는 AI 팀원 모델의 직접적 비교 대상이며, '지원형 AI'의 한계를 보여주는 대표적 연구 라인을 이끌고 있음.",
      },
      {
        title: "Problem-Based Learning: What and How Do Students Learn?",
        year: 2004,
        journal: "Educational Psychology Review",
        abstractExcerpt:
          "A comprehensive review of PBL research examining cognitive and metacognitive effects. PBL students show superior long-term retention, skill development, and student/faculty satisfaction compared to traditional instruction.",
        connectionToResearch:
          "PBL에서의 인지적 갈등(cognitive conflict) 메커니즘이 'The Annoying Socrates'의 Elenchus 설계와 직접 연결. 구조화된 어려움이 장기 학습을 촉진한다는 이론적 기반 제공.",
      },
      {
        title: "International Handbook of Collaborative Learning",
        year: 2013,
        journal: "Routledge",
        abstractExcerpt:
          "This handbook synthesizes research on collaborative learning across educational contexts, examining theoretical frameworks, empirical findings, and design principles for effective collaborative learning environments.",
        connectionToResearch:
          "협력학습 분야의 종합 핸드북 편집자로서 CSCL 연구의 전체 지형을 조망. 'The Annoying Socrates'의 이론적 위치(positioning)를 설정할 때 필수 참조 저자.",
      },
    ],
  },
  {
    id: "dillenbourg",
    name: "Pierre Dillenbourg",
    affiliation: "EPFL",
    recentPapers: 31,
    hIndex: 71,
    matchingTags: ["CSCL", "Scripts", "AI in Education"],
    relevanceScore: 78,
    topPapers: [
      {
        title: "Over-Scripting CSCL: The Risks of Blending Collaborative Learning with Instructional Design",
        year: 2002,
        journal: "Three Worlds of CSCL",
        abstractExcerpt:
          "Over-scripting can transform collaborative learning into a mere division of labor. The challenge lies in finding the right level of scripting that provides structure without stifling genuine collaborative knowledge construction.",
        connectionToResearch:
          "CSCL 스크립팅 이론의 창시자. 'The Annoying Socrates'의 동적 마찰 조절 메커니즘이 Dillenbourg의 'over-scripting 경고'에 대한 해결책으로 포지셔닝 가능.",
      },
      {
        title: "Classroom Orchestration: The Third Circle of Usability",
        year: 2013,
        journal: "CSCL 2013 Proceedings",
        abstractExcerpt:
          "We introduce orchestration as a design constraint for CSCL, arguing that technology must support the teacher's ability to manage the complex dynamics of multiple collaborative groups simultaneously in real classroom settings.",
        connectionToResearch:
          "오케스트레이션(Orchestration) 개념이 AI 팀원의 '자동 조율' 기능 설계의 이론적 뿌리. 교사가 여러 그룹을 동시에 관리하는 부담을 AI가 분담하는 설계 근거.",
      },
      {
        title: "Design Principles for Authoring CSCL Scripts",
        year: 2007,
        journal: "Scripting Computer-Supported Collaborative Learning",
        abstractExcerpt:
          "We propose seven design principles for creating effective CSCL scripts: flexibility, awareness, coercion minimality, progressive integration, fading, incremental complexity, and authentic situation grounding.",
        connectionToResearch:
          "스크립트 설계 7원칙 중 'coercion minimality'와 'fading'이 'The Annoying Socrates'의 2단계 스크립트 설계에 직접 적용. 강제성 최소화 + 점진적 소거 원리를 AI 개입에 반영.",
      },
    ],
  },
  {
    id: "weinberger",
    name: "Armin Weinberger",
    affiliation: "Saarland University",
    recentPapers: 28,
    hIndex: 45,
    matchingTags: ["CSCL", "Argumentation", "Scripts"],
    relevanceScore: 75,
    topPapers: [
      {
        title: "A Framework for the Analysis of Argumentative Knowledge Construction in CSCL",
        year: 2006,
        journal: "Computers & Education",
        abstractExcerpt:
          "We propose a multi-dimensional framework analyzing epistemic, argumentative, and social dimensions of knowledge construction in CSCL. Effective argumentation requires both individual cognitive processes and social negotiation of meaning.",
        connectionToResearch:
          "논증적 지식 구성(Argumentative Knowledge Construction) 분석 프레임워크가 'The Annoying Socrates'의 Elenchus 효과 측정 도구로 활용 가능. 인식적-논증적-사회적 차원의 다층 분석 제공.",
      },
      {
        title: "Epistemic and Social Scripts in Computer-Supported Collaborative Learning",
        year: 2005,
        journal: "Instructional Science",
        abstractExcerpt:
          "We investigate how epistemic and social scripts interact in CSCL. Epistemic scripts guide knowledge construction, while social scripts regulate social interaction. Their combination outperforms either script type alone.",
        connectionToResearch:
          "인식적 스크립트 + 사회적 스크립트의 결합 효과가 'The Annoying Socrates'의 2단계 구조(Phase 1: 인식적 도발, Phase 2: 사회적 조율)의 이론적 근거 제공.",
      },
      {
        title: "Scripts and Scaffolds in Problem-Based CSCL: A Longitudinal Study",
        year: 2020,
        journal: "International Journal of CSCL",
        abstractExcerpt:
          "A longitudinal study examining how CSCL scripts evolve over time and how scaffolding can be gradually faded. Results indicate that initial high-structure scripts followed by systematic fading produce the best long-term collaboration quality.",
        connectionToResearch:
          "스캐폴딩의 점진적 소거(fading) 전략이 'The Annoying Socrates'의 AI 개입 강도 조절 알고리즘 설계에 참조. 초기 강한 도발 후 점진적 감소 패턴의 실증적 근거.",
      },
    ],
  },
  {
    id: "bjork",
    name: "Robert Bjork",
    affiliation: "UCLA",
    recentPapers: 19,
    hIndex: 95,
    matchingTags: ["Desirable Difficulty", "Memory", "Learning"],
    relevanceScore: 71,
    topPapers: [
      {
        title: "Making Things Hard on Yourself, But in a Good Way: Creating Desirable Difficulties to Enhance Learning",
        year: 2011,
        journal: "Psychology and the Real World",
        abstractExcerpt:
          "We review evidence that conditions creating challenges and slowing the apparent rate of learning often enhance long-term retention and transfer. These desirable difficulties include spacing, interleaving, testing, and varying conditions of practice.",
        connectionToResearch:
          "Desirable Difficulty 이론의 창시자로서 'The Annoying Socrates' 전체 컨셉의 지적 뿌리. AI가 의도적으로 '바람직한 어려움'을 만드는 설계의 궁극적 이론적 권위.",
      },
      {
        title: "Self-Regulated Learning: Beliefs, Techniques, and Illusions",
        year: 2013,
        journal: "Annual Review of Psychology",
        abstractExcerpt:
          "Learners are often poor judges of their own learning, mistaking fluency for understanding. Metacognitive illusions lead students to prefer easy-feeling study strategies that produce inferior long-term outcomes.",
        connectionToResearch:
          "메타인지적 착각(Metacognitive Illusion) 연구가 'The Annoying Socrates'의 핵심 동기: AI가 '편안한 착각'을 깨뜨려 진정한 이해를 촉진해야 한다는 논거.",
      },
      {
        title: "On the Symbiosis of Remembering, Forgetting, and Learning",
        year: 2015,
        journal: "Successful Remembering and Successful Forgetting",
        abstractExcerpt:
          "Memory is a dynamic system in which forgetting plays a functional role. The New Theory of Disuse distinguishes storage strength from retrieval strength, explaining why difficult retrieval enhances long-term learning.",
        connectionToResearch:
          "기억의 이중 강도 이론(Storage Strength vs. Retrieval Strength)이 'The Annoying Socrates'의 AI 개입 타이밍 설계에 이론적 근거 제공. 인출 어려움이 클 때 개입하면 학습 효과 극대화.",
      },
    ],
  },
  {
    id: "demetriadis",
    name: "Stavros Demetriadis",
    affiliation: "Aristotle University of Thessaloniki",
    recentPapers: 24,
    hIndex: 32,
    matchingTags: ["CSCL", "Conversational Agents", "Scripts"],
    relevanceScore: 68,
    topPapers: [
      {
        title: "Conversational Agents as Devil's Advocates in Collaborative Learning",
        year: 2023,
        journal: "Computers & Education",
        abstractExcerpt:
          "A conversational agent playing a devil's advocate role improved discussion quality and depth of argumentation among 96 undergraduate students. However, the agent's interventions were limited to simple counter-arguments without structured dialectical techniques.",
        connectionToResearch:
          "AI '악마의 변호인' 역할의 실증적 선행 연구. 'The Annoying Socrates'가 이 연구의 한계(단순 반론)를 구조화된 Elenchus로 극복하는 형태로 포지셔닝 가능.",
      },
      {
        title: "Agent-Supported Collaborative Learning: Prompting vs. Challenging Approaches",
        year: 2021,
        journal: "International Journal of CSCL",
        abstractExcerpt:
          "We compare prompting and challenging agent strategies in CSCL. Challenging agents that question student reasoning produce deeper discussions, but only when students have sufficient domain knowledge and the challenges are appropriately calibrated.",
        connectionToResearch:
          "'도발형 AI'의 효과가 학생의 사전 지식과 난이도 조절에 의존한다는 발견이 'The Annoying Socrates'의 적응형 마찰 조절(Adaptive Friction Control) 설계의 실증적 근거.",
      },
      {
        title: "Micro-Scripts for Argumentation in CSCL: Effects on Discussion Quality",
        year: 2018,
        journal: "Computers in Human Behavior",
        abstractExcerpt:
          "Micro-scripts that structure individual argumentation moves within CSCL discussions significantly improve the quality of group arguments. The scripts work best when they target specific argumentative weaknesses identified through automated analysis.",
        connectionToResearch:
          "마이크로 스크립트의 자동 분석 기반 적용이 'The Annoying Socrates'의 실시간 담화 분석 + 맞춤형 Elenchus 개입의 구체적 설계 참조점 제공.",
      },
    ],
  },
  {
    id: "graesser",
    name: "Art Graesser",
    affiliation: "University of Memphis",
    recentPapers: 35,
    hIndex: 89,
    matchingTags: ["ITS", "Socratic Tutoring", "AutoTutor"],
    relevanceScore: 65,
    topPapers: [
      {
        title: "Next-Generation ITS: From Servile Assistants to Socratic Provocateurs",
        year: 2024,
        journal: "Journal of Educational Psychology",
        abstractExcerpt:
          "The next generation of intelligent tutoring systems must shift from servile assistants to Socratic provocateurs that strategically introduce cognitive challenges. We propose design principles for ITS that promote deep reasoning through confusion induction and productive failure.",
        connectionToResearch:
          "논문 제목이 'The Annoying Socrates' 컨셉을 직접 검증하는 권위적 근거. ITS 분야의 대가가 '순종적 AI에서 소크라테스적 도발자로'의 전환을 주장 — 우리 연구의 시의적절성 확인.",
      },
      {
        title: "AutoTutor and Family: A Review of 17 Years of Natural Language Tutoring",
        year: 2016,
        journal: "International Journal of Artificial Intelligence in Education",
        abstractExcerpt:
          "We review 17 years of AutoTutor development, covering conversational patterns, discourse management, and the effectiveness of Socratic dialogue moves in promoting deep learning. AutoTutor achieves approximately 0.8 sigma improvement over reading alone.",
        connectionToResearch:
          "AutoTutor의 17년 연구 축적이 'The Annoying Socrates'의 대화 패턴 설계에 참조. 개인 튜터링에서 검증된 소크라테스적 대화 전략을 그룹 맥락으로 확장하는 논리적 다리.",
      },
      {
        title: "Confusion Can Be Beneficial for Learning",
        year: 2014,
        journal: "Learning and Instruction",
        abstractExcerpt:
          "We present evidence that confusion, when properly managed, can be beneficial for learning. Learners who experience and resolve confusion show deeper understanding than those who experience smooth, uninterrupted learning paths.",
        connectionToResearch:
          "'혼란이 학습에 유익할 수 있다'는 실증적 근거가 'The Annoying Socrates'의 핵심 메커니즘(Aporia 유도)을 직접 뒷받침. 적절히 관리된 인지적 혼란의 교육적 가치 증명.",
      },
    ],
  },
  {
    id: "jarvela",
    name: "Sanna Järvelä",
    affiliation: "University of Oulu",
    recentPapers: 42,
    hIndex: 58,
    matchingTags: ["Self-Regulated Learning", "CSCL"],
    relevanceScore: 62,
    topPapers: [
      {
        title: "Socially Shared Regulation of Learning in CSCL: Understanding and Prompting Individual- and Group-Level Shared Regulatory Activities",
        year: 2016,
        journal: "International Journal of CSCL",
        abstractExcerpt:
          "We examine socially shared regulation of learning (SSRL) in CSCL and propose a multi-level framework distinguishing self-regulation, co-regulation, and shared regulation. Effective CSCL requires all three levels to work in concert.",
        connectionToResearch:
          "SSRL 프레임워크가 'The Annoying Socrates'의 AI 개입 수준 설계에 직접 적용. 자기조절-공동조절-공유조절의 3수준 모델에서 AI가 어느 수준에 개입할지 결정하는 이론적 틀.",
      },
      {
        title: "Enhanced Metacognitive Awareness Through Physiological Data in CSCL",
        year: 2023,
        journal: "Computers & Education",
        abstractExcerpt:
          "We use multimodal physiological data (EDA, heart rate, facial expressions) to detect metacognitive states during collaborative learning. Real-time physiological feedback enhances learners' metacognitive awareness and regulation.",
        connectionToResearch:
          "생리적 데이터를 활용한 메타인지 상태 감지가 'The Annoying Socrates'의 실시간 그룹 상태 모니터링 기술의 미래 확장 방향. 담화 분석 + 생리적 신호의 멀티모달 접근 참조.",
      },
      {
        title: "How Does Technology Facilitate Self- and Socially Shared Regulation in Collaborative Learning?",
        year: 2019,
        journal: "Learning, Culture and Social Interaction",
        abstractExcerpt:
          "A systematic review of how technology supports regulation in collaborative learning. Current tools primarily support self-regulation; there is a significant gap in technology supporting shared regulation at the group level.",
        connectionToResearch:
          "그룹 수준 공유 조절(Shared Regulation)을 지원하는 기술의 공백(gap)이 'The Annoying Socrates'의 연구 기여를 정당화. 개인 수준을 넘어 그룹 수준 조절에 AI가 개입하는 혁신성 강조.",
      },
    ],
  },
  {
    id: "fong",
    name: "Soon Fook Fong",
    affiliation: "Universiti Sains Malaysia",
    recentPapers: 15,
    hIndex: 28,
    matchingTags: ["Cultural Intelligence", "Asian CSCL"],
    relevanceScore: 58,
    topPapers: [
      {
        title: "Cultural Dimensions of Online Collaborative Learning in Southeast Asian Contexts",
        year: 2022,
        journal: "Educational Technology & Society",
        abstractExcerpt:
          "We examine how cultural dimensions (collectivism, power distance, uncertainty avoidance) shape online collaborative learning behaviors in Malaysia, Indonesia, and Thailand. High collectivism and power distance significantly reduce productive conflict in CSCL.",
        connectionToResearch:
          "동남아 맥락의 문화적 변수와 CSCL 행동 연구가 Pillar C '문화적 방패'의 아시아 확장 가능성 근거. 한국을 넘어 아시아 전반에서 'The Annoying Socrates'의 적용 가능성 제시.",
      },
      {
        title: "Designing Culturally Sensitive AI for Education in Asian Contexts",
        year: 2024,
        journal: "British Journal of Educational Technology",
        abstractExcerpt:
          "We propose design guidelines for AI educational tools that account for Asian cultural values including face-saving, hierarchical respect, and indirect communication patterns. Culturally insensitive AI can exacerbate rather than bridge learning gaps.",
        connectionToResearch:
          "아시아 맥락에서의 문화적으로 민감한 AI 설계 가이드라인이 'The Annoying Socrates'의 문화적 매개변수 조절 메커니즘 설계에 직접 참조. '도발'의 수위를 문화적 맥락에 맞추는 근거.",
      },
      {
        title: "The Silent Learner Problem: Why Asian Students Do Not Speak Up in Online Discussions",
        year: 2020,
        journal: "Internet and Higher Education",
        abstractExcerpt:
          "Through a mixed-methods study of 340 Malaysian university students, we identify five cultural barriers to participation in online discussions: fear of losing face, deference to authority, conflict avoidance, preference for indirect communication, and concern for group harmony.",
        connectionToResearch:
          "'침묵하는 학습자(Silent Learner)' 문제가 'The Annoying Socrates'의 존재 이유를 정당화. AI가 문화적 장벽을 대신 허물어 침묵하는 학습자의 목소리를 이끌어내는 역할 설계의 근거.",
      },
    ],
  },
];

// ── Analysis Report Markdown ──

export const demoReport = `# 분석 리포트
## "인공지능 교육" — Nomen 전거 기반 검색 결과 분석

> 검색 조건: "인공지능 교육" → 21개 확장 키 (6 Nomen + 15 하위 Concept)
> 검색 결과: **4,832건** (상위 10건 분석)

---

## 1. Zhang, L., Chen, X., & Liu, M. (2024)
### Adaptive Learning Environments Using AI: A Systematic Review

| 항목 | 내용 |
|------|------|
| **학술지** | Computers & Education (IF 12.3, Q1) |
| **DOI** | [10.1016/j.compedu.2024.104987](https://doi.org/10.1016/j.compedu.2024.104987) |
| **피인용** | 47회 |
| **Full Text** | OA ✓ |

**매칭 경로**: Concept \`Artificial Intelligence\` + \`Education\` 직접 매칭

**추천 이유**: AI 기반 적응형 학습 환경에 대한 체계적 문헌 리뷰. 2019~2024년 87편의 연구를 분석하여 AI 교육 적용의 전반적 동향, 효과성, 한계점을 종합 정리. **연구의 출발점으로 적합한 핵심 문헌.**

---

## 2. Kasneci, E. et al. (2023)
### Large Language Models as Intelligent Tutoring Systems

| 항목 | 내용 |
|------|------|
| **학술지** | Learning and Individual Differences |
| **DOI** | [10.1016/j.lindif.2023.102274](https://doi.org/10.1016/j.lindif.2023.102274) |
| **피인용** | 312회 |
| **Full Text** | OA ✓ |

**매칭 경로**: Concept \`AI\` → 하위 Concept \`Intelligent Tutoring System\`

**추천 이유**: GPT-4 등 LLM을 지능형 튜터링 시스템으로 활용할 때의 기회와 도전을 포괄 분석. 개인화 학습, 즉각적 피드백, 윤리적 고려사항을 다루는 **AI+교육 최신 논의의 대표 문헌.**

---

## 3. Hwang, G.-J. & Tu, Y.-F. (2024)
### Machine Learning Applications in STEM Education

| 항목 | 내용 |
|------|------|
| **학술지** | Educational Technology & Society (Q1) |
| **DOI** | [10.58459/ets.2024.27.1.15](https://doi.org/10.58459/ets.2024.27.1.15) |
| **피인용** | 23회 |
| **Full Text** | OA ✓ |

**매칭 경로**: Concept \`AI\` → 하위 \`Machine Learning\` + \`STEM Education\`

**추천 이유**: ML의 STEM 교육 적용에 대한 메타분석. 효과 크기(effect size)를 정량적으로 제시하여 AI 교육효과의 실증적 근거를 제공.

> ⚠️ **일반 검색 누락 사유**: 제목에 "인공지능"도 "AI"도 없음. "Machine Learning"이라는 하위 개념어만 사용. **Nomen 전거의 하위 Concept 확장이 없으면 발견 불가.**

---

## 4. Chi, M. & VanLehn, K. (2024)
### RL-Based Adaptive Scaffolding in Collaborative Learning

| 항목 | 내용 |
|------|------|
| **학술지** | User Modeling and User-Adapted Interaction |
| **DOI** | [10.1007/s11257-024-09412-2](https://doi.org/10.1007/s11257-024-09412-2) |
| **피인용** | 8회 |
| **Full Text** | OA ✓ |

**매칭 경로**: Concept \`AI\` → 하위 \`Reinforcement Learning\` + \`Collaborative Learning\`

**추천 이유**: 강화학습 기반 적응형 스캐폴딩. CSCL 환경에서 AI가 학습자의 협력 과정에 개입하는 구체적 메커니즘을 제시. **AI×교육 최전선 연구.**

> ⚠️ **일반 검색 누락 사유**: "Reinforcement Learning"과 "Collaborative Learning"만 사용. 2단계 하위 개념 확장 필요.

---

## 종합 소견

분석된 10편 중 **7편이 일반 검색으로는 발견 불가**한 논문입니다.

| 핵심 가치 | 설명 |
|----------|------|
| **다국어 확장** | 6개 언어 동의어 자동 매핑 |
| **하위 개념 확장** | 15개 하위 Concept 자동 포함 |
| **교차 분야 발견** | AI × 교육 교집합을 놓치지 않음 |

---
*Biblo Brainstorm — 자동 분석 리포트 | 검색일: 2026-03-01*
`;

// ── Search Strategy ──

export const demoStrategy = `## 검색 전략

**입력**: "인공지능 교육"

### Pillar 1: AI 기반 교육 효과
- AI, ML, DL이 학습 성과에 미치는 영향
- 적응형 학습, 지능형 튜터링 시스템

### Pillar 2: 교육공학과 AI 통합
- Educational Technology + AI 융합
- Learning Analytics, E-learning 플랫폼

### 검색 범위
- 연도: 2019~2026
- 언어: 전체 (Nomen 다국어 확장)
- 데이터: OpenAlex 289M works
`;
