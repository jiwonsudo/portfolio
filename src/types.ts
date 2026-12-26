export type ProjectCategory =
  | 'Web'
  | 'Backend'
  | 'App'
  | 'AI'
  | 'Embedded'
  | 'Simulation'
  | 'Planning'
  | 'Design';

/** 내가 맡은 역할(필터 '맡은 역할'과 상세의 역할 줄) */
export type RoleTag =
  | 'Frontend'
  | 'Backend'
  | 'AppDev'
  | 'AIData'
  | 'EmbeddedDev'
  | 'Hardware'
  | 'SimulationDev'
  | 'DevOps'
  | 'Planning'
  | 'UIUX'
  | 'Lead';

/** 대표 이미지를 어떤 기기 프레임으로 전시할지 ('default'는 목업 없이 이미지만) */
export type ProjectDisplay = 'mobile' | 'desktop' | 'default';

export type Project = {
  /** 이미지 파일명과 매칭되는 고유 slug */
  slug: string;
  /** 영문 표기 제목 */
  title: string;
  /** 한글 표기 제목 */
  titleKo: string;
  /** 카테고리(복수 가능). 첫 번째가 대표 색으로 쓰인다. */
  categories: ProjectCategory[];
  /** 'mobile' → 폰 프레임(카드에선 윗부분만) · 'desktop' → 모니터 프레임(전체) */
  display: ProjectDisplay;
  /** 진행 시기 (예: 'Nov 2023') */
  date: string;
  /** 소속 · 대회 등 맥락 (예: 'SMU', 'LikeLion UNIV 11기') */
  context?: string;
  /** context 영문 (없으면 context 그대로) */
  contextEn?: string;
  /** 담당 역할 (예: '1인 개발', '프론트엔드 리더') */
  role: string;
  /** 내가 맡은 역할들 (1인 개발이면 한 일 전부) */
  roles: RoleTag[];
  /** 함께한 팀 규모 (1인 개발이면 생략) */
  teamSize?: number;
  /** 카드용 한 줄 요약 */
  description: string;
  descriptionEn: string;
  /** 모달용 상세 설명 (여러 문단 가능) */
  detail?: string;
  /** 상세 설명 영문 */
  detailEn?: string;
  stack: string[];
  githubUrl?: string;
  demoUrl?: string;
  /** demoUrl 링크 라벨 (기본값 'Demo'). 실서비스라면 'Site' 등으로 바꿔 표기 */
  demoLabel?: string;
  /** 대표 스크린샷 (기기 프레임 안에 전시) */
  image?: string;
  /** 카드·홈 히어로의 기기 화면에서 소리 없이 반복 재생할 영상 */
  heroVideo?: string;
  /** 모달 첫 장에서 재생할 영상 (소리 있음) */
  video?: string;
  /** 모달 캐러셀용 추가 사진들 — 생략 시 image 하나로 대체 */
  gallery?: string[];
  /** 대표작으로 강조할지 여부 */
  featured?: boolean;
  /** 홈 히어로로 고정할 프로젝트 (featured 중 하나에만 지정. 없으면 featured 첫 번째) */
  hero?: boolean;
  /** 카드에 크롬 배지로 강조할 대표 성과 (예: '실사용자 1,088명') */
  highlight?: string;
  highlightEn?: string;
  /** 모달에 강조할 '나의 핵심 기여' (팀 프로젝트에서 특히 유용) */
  contribution?: string;
  contributionEn?: string;
};

export type CategoryMeta = {
  label: string;
  /** 카테고리 한글 라벨 */
  labelKo: string;
  /** 카테고리 액센트 컬러 */
  color: string;
};
