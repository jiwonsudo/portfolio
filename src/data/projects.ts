import type { RoleTag, CategoryMeta, Project, ProjectCategory } from '../types';

/** 카테고리 노출 순서 + 라벨/컬러 */
export const categoryOrder: ProjectCategory[] = [
  'Web',
  'Backend',
  'App',
  'AI',
  'Embedded',
  'Simulation',
  'Planning',
  'Design',
];

const ROLE_TAGS: ProjectCategory[] = ['Planning', 'Design'];

export const categoryMeta: Record<ProjectCategory, CategoryMeta> = {
  Web: { label: 'Web', labelKo: '웹', color: '#2563eb' }, // 블루
  Backend: { label: 'Backend', labelKo: '백엔드', color: '#0891b2' }, // 시안
  App: { label: 'App', labelKo: '앱', color: '#ec4899' }, // 핑크
  AI: { label: 'AI', labelKo: 'AI', color: '#a855f7' }, // 퍼플
  Embedded: { label: 'Embedded', labelKo: '임베디드', color: '#16a34a' }, // 그린
  Simulation: {
    label: 'Simulation',
    labelKo: '시뮬레이션',
    color: '#f97316',
  }, // 오렌지
  Planning: { label: 'Planning', labelKo: '기획', color: '#0d9488' }, // 틸
  Design: { label: 'Design', labelKo: '디자인', color: '#e11d48' }, // 로즈
};

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

/** 'MMM YYYY'(예: 'Nov 2023')를 정렬용 숫자로 변환. 값이 클수록 최신. */
export function dateSortKey(date: string): number {
  const match = date.match(/([A-Za-z]{3})\s+(\d{4})/);
  if (!match) return 0;
  const month = MONTHS.indexOf(match[1]);
  return Number(match[2]) * 12 + (month < 0 ? 0 : month);
}

/** 역할(role) 한→영 매핑. 없는 값은 원문 그대로 노출. */
const ROLE_EN: Record<string, string> = {
  '1인 개발': 'Solo project',
  '기획·UI/UX 디자이너·목업 프론트':
    'Planner, UI/UX designer & mock-up front-end',
  프론트엔드: 'Front-end',
  '서비스 기획·프론트엔드': 'Service planning & front-end',
  '프론트엔드 리더': 'Front-end lead',
  '팀 리더': 'Team lead',
  '웹 파트': 'Web part',
  'FC 프로그래밍 & 하드웨어 제작': 'FC firmware & hardware',
  'SW 개발(예술전공 협업)': 'SW dev (art-major collab)',
};

/** 맡은 역할 라벨 — 필터 '맡은 역할'의 세부 목차 순서이기도 하다 */
export const roleOrder: RoleTag[] = [
  'Frontend',
  'Backend',
  'AppDev',
  'AIData',
  'EmbeddedDev',
  'Hardware',
  'SimulationDev',
  'DevOps',
  'Planning',
  'UIUX',
  'Lead',
];

export const roleMeta: Record<
  RoleTag,
  { ko: string; en: string; color: string }
> = {
  Frontend: { ko: '프론트엔드', en: 'Front-end', color: '#2563eb' }, // 웹과 같은 파랑
  Backend: { ko: '백엔드', en: 'Back-end', color: '#0891b2' }, // 백엔드 시안
  AppDev: { ko: '앱 개발', en: 'App dev', color: '#ec4899' }, // 앱 핑크
  AIData: { ko: 'AI·데이터', en: 'AI & data', color: '#a855f7' }, // AI 보라
  EmbeddedDev: {
    ko: '임베디드 프로그래밍',
    en: 'Embedded programming',
    color: '#16a34a',
  }, // 임베디드 초록
  Hardware: { ko: '하드웨어 제작', en: 'Hardware build', color: '#b45309' }, // 호박
  SimulationDev: { ko: '시뮬레이션', en: 'Simulation', color: '#f97316' }, // 주황
  DevOps: { ko: '배포·운영', en: 'Deploy & ops', color: '#475569' }, // 슬레이트
  Planning: { ko: '기획', en: 'Planning', color: '#0d9488' }, // 기획 틸
  UIUX: { ko: 'UI/UX 디자인', en: 'UI/UX design', color: '#e11d48' }, // 디자인 로즈
  Lead: { ko: '팀 리드', en: 'Team lead', color: '#4f46e5' }, // 인디고
};

/**
 * 프로젝트별로 내가 맡은 역할 — 스택과 상세 설명을 근거로 묶었다.
 * 팀 프로젝트는 내 담당만, 1인 개발은 한 일 전부(기획·디자인 포함).
 */
const ROLES_BY_SLUG: Record<string, RoleTag[]> = {
  mixy: ['Planning', 'UIUX', 'AppDev'],
  talkstage: ['Planning', 'UIUX', 'Frontend', 'Backend', 'AIData', 'DevOps'],
  'supha-go': ['Planning', 'AIData', 'SimulationDev', 'Frontend'],
  ripple: ['Planning', 'UIUX', 'Frontend'],
  askeep: ['Planning', 'Frontend', 'DevOps'],
  gaptime: ['Planning', 'UIUX', 'Frontend', 'Backend', 'DevOps'],
  smuon: ['Planning', 'UIUX', 'Frontend', 'Backend', 'AIData', 'DevOps'],
  finch: ['Planning', 'UIUX', 'Frontend', 'Backend', 'DevOps'],
  'vpl-engine-sim': ['Planning', 'UIUX', 'Frontend', 'SimulationDev', 'DevOps'],
  linkareer: ['Frontend'],
  storyrail: ['Frontend', 'DevOps'],
  'tlal-drone': ['EmbeddedDev', 'Hardware'],
  'pokemon-sticker': ['Planning', 'UIUX', 'Frontend', 'DevOps'],
  ryak: ['Frontend'],
  jikchon: ['Frontend'],
  qrazy: ['Lead', 'UIUX', 'Frontend'],
  maechat: ['Lead', 'AIData'],
  'charles-law': ['Planning', 'UIUX', 'SimulationDev'],
  'daegu-finder': ['Planning', 'UIUX', 'AppDev'],
  'physics-wave': ['Planning', 'UIUX', 'AppDev', 'SimulationDev'],
};

/** 1인 개발이 아니면 팀(협업) 프로젝트 */
export function isTeamProject(project: { role: string }): boolean {
  return project.role !== '1인 개발';
}

export function roleLabel(role: string, lang: 'ko' | 'en'): string {
  return lang === 'en' ? (ROLE_EN[role] ?? role) : role;
}

/**
 * 프로젝트 이미지는 폴더 구조로 관리한다:
 *   src/assets/projects/<slug>/대표/<한 장>      → 대표(썸네일) 사진
 *   src/assets/projects/<slug>/설명/<한 장~여러 장> → 모달 캐러셀 사진
 * 설명이 한 장이면 캐러셀 이동 없음, 여러 장이면 좌우 이동이 생긴다.
 * 파일만 넣으면 아래 glob이 자동으로 잡아준다 (설명은 파일명 순서로 정렬).
 */
const imageModules = import.meta.glob(
  '../assets/projects/*/*/*.{png,jpg,jpeg,webp}',
  { eager: true, import: 'default' },
) as Record<string, string>;

type Shots = { representative?: string; gallery: string[] };

/**
 * 영상은 사진과 같은 폴더에 mp4로 넣는다 (있는 프로젝트만):
 *   대표/<한 개>.mp4 → 카드·홈 히어로의 기기 화면에서 소리 없이 반복
 *   설명/<한 개>.mp4 → 모달 첫 장 (소리·재생 조작 가능)
 * 대표 사진은 영상이 뜨기 전 화면과 모션 줄이기 설정에서 그대로 쓰인다.
 */
const videoModules = import.meta.glob('../assets/projects/*/*/*.mp4', {
  eager: true,
  import: 'default',
  query: '?url',
}) as Record<string, string>;

// macOS 파일명은 NFD(분해형)로 저장돼 소스의 NFC 리터럴과 다를 수 있어 정규화 후 비교한다.
const REPRESENTATIVE = '대표'.normalize('NFC');

const shotsBySlug: Record<string, Shots> = {};
for (const path of Object.keys(imageModules).sort()) {
  const match = path.match(/\/projects\/([^/]+)\/([^/]+)\//);
  if (!match) continue;
  const [, slug, folder] = match;
  const shots = (shotsBySlug[slug] ??= { gallery: [] });
  if (folder.normalize('NFC') === REPRESENTATIVE) {
    shots.representative = imageModules[path];
  } else {
    shots.gallery.push(imageModules[path]);
  }
}

const videosBySlug: Record<string, Pick<Project, 'heroVideo' | 'video'>> = {};
for (const path of Object.keys(videoModules)) {
  const match = path.match(/\/projects\/([^/]+)\/([^/]+)\//);
  if (!match) continue;
  const videos = (videosBySlug[match[1]] ??= {});
  if (match[2].normalize('NFC') === REPRESENTATIVE) {
    videos.heroVideo = videoModules[path];
  } else {
    videos.video = videoModules[path];
  }
}

function imagesFor(slug: string): Pick<Project, 'image' | 'gallery'> {
  const shots = shotsBySlug[slug] ?? { gallery: [] };
  const image = shots.representative ?? shots.gallery[0];
  const gallery =
    shots.gallery.length > 0 ? shots.gallery : image ? [image] : [];
  return { image, gallery };
}

/**
 * 프로젝트를 추가하려면:
 * 1. src/assets/projects/<slug>/대표/ 에 대표 사진 한 장, 설명/ 에 설명 사진들을 넣는다
 * 2. 아래 배열 맨 앞(최신순)에 메타데이터를 추가 (slug 는 폴더명과 동일하게)
 */
const projectsMeta: Omit<
  Project,
  'image' | 'gallery' | 'heroVideo' | 'video' | 'roles'
>[] = [
  {
    slug: 'mixy',
    title: 'Mixy',
    titleKo: 'Mixy | 원하는 믹스를 내 손으로',
    categories: ['App', 'Design'],
    display: 'mobile',
    date: 'Dec 2026',
    role: '1인 개발',
    description:
      '노래 두 곡을 고르면 박자와 키를 맞춰 주고, 디제잉을 몰라도 폰만으로 나만의 리믹스 mp3를 만드는 iOS 앱',
    descriptionEn:
      'An iOS app that matches the beat and key of any two songs, so people who have never DJed can make their own remix mp3 on a phone',
    detail:
      '듣고 싶은 리믹스가 없을 때, 폰만 쓰는 사람도 직접 만들 수 있게 한 iOS 앱입니다. 전문 디제잉 장비를 그대로 옮기는 대신, 음악 용어를 몰라도 두 곡만 고르면 시작할 수 있게 했습니다. 곡을 불러오면 앱이 BPM·첫 박·키를 분석해 두 곡을 맞추고, 보이스·악기·베이스·드럼으로 나눕니다. 다음 곡으로 넘어가는 부분만 꾸미는 트랜지션 모드와, 덱 두 개를 직접 만지는 퍼포먼스 모드가 있습니다. 퍼포먼스에서는 곡 전체 파형을 보며 핫큐로 바로 이동하고, 소리를 따로 켜고 끄고, 필터·에코 같은 효과를 노브로 돌릴 수 있습니다. 박자에 딱 맞춰 주는 퀀타이즈는 모드마다 켜고 끌 수 있습니다. 처음 쓰는 사람을 위해 지금 누를 버튼만 또렷하게 보여 주는 믹싱 기초 코스를 넣었고, 화면 모드·버튼 색·파형·앱 아이콘도 취향대로 바꿀 수 있습니다. 완성한 리믹스는 320kbps mp3로 저장하거나 믹싱하는 소리를 그대로 녹음할 수 있고, 저장한 뒤에도 만들던 상태 그대로 다시 열립니다. 목소리 분리는 iOS에 들어 있는 AUSoundIsolation으로, 나머지 반주는 Accelerate를 쓴 신호 처리로 나누며, 모든 처리가 기기 안에서 이루어져 음원이 밖으로 나가지 않습니다.',
    detailEn:
      "Mixy is an iOS app for making the remix you wish existed, using nothing but a phone. Rather than copying professional DJ gear, it lets you start by picking two songs, with no music vocabulary needed. When songs are loaded, the app analyses BPM, first beat and key, lines the two up, and splits each into voice, instruments, bass and drums. Transition mode focuses on the moment one song hands over to the next, while Performance mode gives you two decks to play by hand: jump to hot cues along a full-song waveform, switch each sound on and off, and turn a knob for effects such as filter and echo. Quantize, which snaps everything to the beat, can be switched on or off per mode. A guided mixing course spotlights only the button to press next, and the appearance, button colours, waveforms and app icon can all be customised. A finished remix is saved as a 320 kbps mp3 or recorded live as you mix, and saved remixes reopen exactly as you left them. Voices are separated with iOS's built-in AUSoundIsolation and the rest is split with signal processing built on Accelerate; everything runs on the device, so songs never leave the phone.",
    contribution:
      '기획부터 UI/UX 디자인, iOS 개발까지 혼자 진행했습니다. 처음 쓰는 사람도 막히지 않게 간편한 모드와 직접 만지는 모드를 나누고, 믹싱 기초 코스와 색 세트, 두 원이 녹아 섞이는 앱 아이콘까지 하나의 톤으로 맞췄습니다.',
    contributionEn:
      'I worked on it solo, from planning and UI/UX design to iOS development. I split the app into a simple mode and a hands-on mode so first-time users never get stuck, and gave the mixing course, colour sets and the app icon of two circles melting together one consistent look.',
    stack: ['Swift', 'SwiftUI', 'AVFoundation', 'Accelerate', 'LAME'],
    githubUrl: 'https://github.com/jiwonsudo/mixy',
  },
  {
    slug: 'talkstage',
    title: 'Talkstage',
    titleKo: '토크스테이지 | 중요한 발표 한 번을 위한 리허설 코치',
    categories: ['Web', 'AI', 'Backend', 'Design'],
    display: 'desktop',
    date: 'Nov 2026',
    role: '1인 개발',
    description:
      '녹화 한 번으로 말 빠르기·시선·자세·제스처를 분석해 발표 목적에 맞춰 코칭하는 리허설 웹앱. 서비스 기획과 UX를 고려한 디자인까지 직접',
    descriptionEn:
      'A rehearsal web app that analyses pace, eye contact, posture and gestures from one recording and coaches you for the purpose of your talk, with the product and UX design done myself',
    detail:
      '좋은 발표 방법은 목적마다 완전히 다릅니다. 면접에서는 손을 작게 쓰고 면접관 여러 명에게 시선을 나눠야 하지만, IR 피칭이나 시제품 시연에서는 화면과 제품을 직접 가리키고 들어 보이는 게 오히려 강점이 됩니다. Talkstage는 "정면만 보면 좋다" 같은 일괄 기준 대신, 면접·IR 피칭·업무 보고·졸업 발표 등 상황마다 다른 기준으로 리허설을 분석하는 웹앱입니다. 상황·자세·보여 줄 것을 고르고 녹화하면, 브라우저 안에서 MediaPipe로 자세와 얼굴을, AudioWorklet으로 음량·음높이를, Web Speech로 받아쓰기를 분석해 타임라인과 코칭을 보여 줍니다. 프로젝트마다 발표는 보통 한 번이라 같은 발표를 3~4번 연습하며 회차별 점수를 비교하는 구조로 만들었고, 대본이 있으면 AI가 대본을 먼저 읽고 고칠 문장·첫/끝 문장·문장별 전달 단서를 짚어 줍니다(Haiku로 상황을 파악하고 Sonnet이 목적별 기준으로 코칭하는 2단계 하네스). 서비스 기획부터 브랜드·UI 디자인, Next.js·React 19·TypeScript 프론트엔드, Supabase Auth·Postgres(RLS) 백엔드, 크레딧 차감과 토스페이먼츠 결제·정기결제(Vercel Cron)까지 혼자 만들었습니다.',
    detailEn:
      'A good talk looks completely different depending on its purpose. In an interview you keep your hands small and share eye contact across the panel, while in an IR pitch or product demo, pointing at the screen and holding up the product is a strength. Instead of one-size-fits-all rules like "always face the camera", Talkstage analyses each rehearsal against criteria for its situation: interview, IR pitch, status report, capstone presentation and more. You pick the situation, posture and what you will show, then record; in the browser, MediaPipe reads posture and face, an AudioWorklet measures volume and pitch, and Web Speech transcribes, producing a timeline with coaching. Since most projects have one important talk, the app is built around practising the same talk three or four times and comparing scores across rounds, and when you have a script, AI reads it first and points out sentences to fix, opening and closing lines and per-sentence delivery cues (a two-stage harness: Haiku reads the situation, Sonnet coaches against purpose-specific criteria). I built it alone, from service planning, brand and UI design, the Next.js / React 19 / TypeScript front end and the Supabase Auth / Postgres (RLS) back end, to credits and Toss Payments one-off and recurring billing (Vercel Cron).',
    contribution:
      '기획부터 UX를 고려한 디자인, 프론트엔드·백엔드·결제까지 혼자 만들었습니다. 디자인은 처음 쓰는 사람이 막히지 않는 흐름을 기준으로 잡았습니다: 로그인 없이 설정부터 해 보는 마법사, 단계마다 이어지는 뒤로 가기, 빠진 칸으로 데려가는 입력 오류 안내, 폰에서 카메라가 화면을 채우는 녹화 화면, 상황별 고정 색과 원색 스퀴클 카드, 네 조각 말풍선 로고까지 직접 디자인했습니다.',
    contributionEn:
      'I built it alone, from planning and UX-driven design to front end, back end and payments. I designed around a first-time user never getting stuck: a setup wizard you can try before logging in, back navigation that steps through each stage, input errors that take you to the missing field, a phone recording screen where the camera fills the view, fixed colours per situation with primary-colour squircle cards, and the four-piece speech-bubble logo.',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Supabase',
      'MediaPipe',
      'Web Audio API',
      'Claude API',
      'Toss Payments',
      'Vercel',
    ],
    demoUrl: 'https://talkstage-three.vercel.app',
    demoLabel: 'Site',
    githubUrl: 'https://github.com/jiwonsudo/talkstage',
  },
  {
    slug: 'supha-go',
    title: 'SuphaGo',
    titleKo: '수파고 | 수박게임을 스스로 학습하는 AI',
    categories: ['AI', 'Simulation'],
    display: 'desktop',
    date: 'Nov 2026',
    role: '1인 개발',
    description:
      '수박게임을 물리까지 똑같이 재현한 엔진에서 탐색·가치망·정책망을 같은 시드·p값으로 비교한 게임 AI 연구. 판 모양 채점으로 MC 2수 대비 평균 +759점(p = 0.005)',
    descriptionEn:
      'Game-AI research on a physics-faithful Suika engine, comparing search, value and policy networks on fixed seeds with p-values. Board-shape scoring beat 2-ply MC by +759 points on average (p = 0.005)',
    detail:
      '연구 질문은 "물리 기반 퍼즐에서 점수를 올리는 건 더 깊은 탐색인가, 더 좋은 평가 함수인가"였습니다. 먼저 웹 수박게임과 같은 규칙·물리를 Node.js·Matter.js 헤드리스 엔진으로 재현하고 검증했습니다. 실제 사이트 판을 옮겨 4초를 굴려도 0.1px 이내로 같고, 같은 에이전트의 실제 사이트 점수(4,107점)와 엔진 점수(4,022점)도 같은 수준입니다. 베이스라인은 중앙값 기준 랜덤 1,219점 → 같은 과일 위에 떨어뜨리기 1,951점 → 몬테카를로 1수(후보 50곳 롤아웃) 3,556점 → 2수 3,888점으로, 랜덤 대비 약 3.3배인 선행 연구(Poelsma, 2025)의 순서를 재현했습니다. 여기에 PyTorch 가치망(30수 점수 예측, 게임오버 예측 AUC 0.97), 정책망 탐색, 자가학습을 붙였지만 모두 MC 2수와 통계적으로 구분되지 않았습니다(p > 0.15). 원인을 분석하니 한 수의 선택이 30수 뒤 점수에 주는 차이가 ±10점 이내라, 후보를 더 세밀하게 채점해 얻을 몫 자체가 작았습니다. 반대로 7,000점 이상은 311판 중 예외 없이 수박 두 개를 합친 판뿐이었습니다. 그래서 장기 구조를 보는 판 모양 채점 항을 넣었고, 이것이 처음으로 유의미한 개선을 냈습니다: 100판 평균 4,737점·중앙값 4,053점, 같은 시드 MC 2수 대비 63/100판 승·평균 +759점(p = 0.005), 수박을 합친 판 4 → 19판, 최고 기록 15,774점. 평가 방법도 바꿨습니다. 시드 0~29의 30판에서 보였던 우위가 시드를 100개로 늘리자 사라져서, 이후 모든 비교는 같은 시드 50~100판과 p값으로 했습니다. 학습은 Google Cloud에서 돌렸고, 만든 에이전트는 실제 사이트에서도 플레이하며, 판을 수마다 다시 보는 리플레이 뷰어로 결과를 검토했습니다.',
    detailEn:
      "The research question was whether deeper search or a better evaluation function raises scores in a physics-based puzzle. I first rebuilt the web Suika game's rules and physics as a headless Node.js / Matter.js engine and validated it: a board copied from the live site stays within 0.1 px after four seconds of simulation, and the same agent scores at the same level on the live site (4,107) and in the engine (4,022). Baselines by median were random 1,219 → same-fruit drop 1,951 → 1-ply Monte Carlo over 50 candidates 3,556 → 2-ply 3,888, reproducing the ordering of prior work (Poelsma, 2025) at about 3.3× random. A PyTorch value network (30-move score prediction, game-over AUC 0.97), policy-guided search and a round of self-play were all statistically indistinguishable from 2-ply MC (p > 0.15). Analysis showed why: a single move changes the score 30 moves later by under ±10 points, so finer candidate scoring has little to gain, while every game above 7,000 points (all 311 of them) came from merging two watermelons. Adding board-shape terms that capture long-term structure produced the first significant improvement: 100-game mean 4,737 and median 4,053, beating 2-ply MC on the same seeds in 63/100 games by +759 points on average (p = 0.005), watermelon merges up from 4 to 19 games, and a best game of 15,774. I also changed the evaluation protocol after an apparent edge on seeds 0–29 vanished on 100 seeds; all later comparisons use the same 50–100 seeds with p-values. Training ran on Google Cloud, the agents also play the live site, and a move-by-move replay viewer was used to review games.",
    contribution:
      '연구 설계부터 엔진 재현·검증, 탐색·신경망 에이전트 구현, 같은 시드·p값 평가 프로토콜, 결과 분석까지 혼자 진행했습니다. 판 모양 채점으로 MC 2수 대비 평균 +759점(p = 0.005)을 얻었습니다.',
    contributionEn:
      'I ran the whole study alone: research design, engine reproduction and validation, search and neural agents, a fixed-seed p-value evaluation protocol and the analysis. Board-shape scoring beat 2-ply MC by +759 points on average (p = 0.005).',
    stack: ['Python', 'PyTorch', 'Node.js', 'Matter.js', 'Google Cloud'],
    githubUrl: 'https://github.com/jiwonsudo/supha-go',
  },
  {
    slug: 'ripple',
    title: 'Ripple',
    titleKo: '리플 | 근처 사람들과 여는 토픽 라운지',
    categories: ['App', 'Design', 'Planning'],
    display: 'mobile',
    date: 'Nov 2026',
    role: '기획·UI/UX 디자이너·목업 프론트',
    description:
      '지금 같은 장소(약 200m 안)에 있는 사람들과 닉네임만으로 가볍게 이야기하는 위치 기반 토픽 라운지 앱의 iOS 프로토타입',
    descriptionEn:
      'An iOS prototype of a location-based topic lounge where people in the same place (within ~200m) chat lightly, known only by nickname',
    detail:
      '"친구도, 완전한 익명의 타인도 아닌, 지금 여기 있는 사람들." 강의실·도서관·축제 현장처럼 같은 공간에 있지만 말 걸 계기가 없는 사람들을 잇는 위치 기반 토픽 라운지 앱 「리플」의 클릭 가능한 iOS 프로토타입입니다. 근처 약 200m 안에 있는 사람들을 \'ripplers\'라 부르고, 장소마다 열리는 라운지에서 대화를 나누다 같은 주제로 이야기하는 사람이 모이면 봇이 #뉴진스·#학식·#해커톤 같은 토픽 방을 제안합니다. 토픽 방은 장소를 떠나도 이어지기 때문에, "그 자리에서 시작된 대화"를 가볍게 계속할 수 있습니다. 저는 서비스 기획과 UI/UX 디자인, 그리고 실제처럼 동작하는 목업 프론트엔드를 맡았습니다. 기획 단계에서 가장 신경 쓴 것은 위치를 다루는 서비스의 신뢰였습니다. 정확한 위치는 근처에 누가 있는지 판단할 때만 쓰고 약 150m 크기의 구역 단위로만 저장하며, 다른 사람에게는 절대 노출하지 않는다는 원칙을 첫 화면(위치 권한 안내)부터 문장으로 약속했습니다. 상대에게는 닉네임만 보이도록 하되 휴대폰 1회 인증과 고정 사용자 ID에 신고·차단을 연결하고, 방마다 처음 입장한 닉네임을 유지해 익명성과 책임 사이의 균형을 잡았습니다. 닉네임은 한글·영문만 허용하고 초성·낱자·바코드형 닉네임과 금지어를 걸러내도록 규칙을 정했습니다. 디자인은 \'파동(ripple)\'이라는 이름을 화면 언어로 풀었습니다. 홈은 내 주변 ripplers가 튜브를 타고 헤엄치는 수영장으로, 실시간 물 표면 그래픽 위에서 캐릭터가 물결에 밀리고 벽에 튕기며, 화면을 터치하면 그 자리에서 파동이 퍼지고 바닥에 깔린 인원수가 물결에 굴절돼 보입니다. 라운지·토픽 방에 들어갈 때는 누른 버튼에서 화면을 덮는 파동 전환을, 라이트·다크 모드 변경 시에는 새 색이 퍼지는 파동을 적용했고, 머리·피부·아이웨어·수영복·튜브(플라밍고·돌고래)까지 고르는 캐릭터 꾸미기와 대화 화면 양옆에서 빼꼼 내다보는 캐릭터로 "닉네임만 보이지만 사람이 느껴지는" 분위기를 만들었습니다. 지난 방·참여한 방은 장소별로 모아 보고, 스와이프로 나가기·알림 끄기, 밀어서 답장하기, 길게 눌러 신고·차단하기, 스토리 크기 공유 카드 같은 모바일 인터랙션을 실제로 손에 잡히게 구현했습니다. 목업은 TanStack Start·React·Tailwind CSS·Framer Motion 기반으로 AI 빌더(Lovable)를 활용해 빠르게 반복하며, 아이폰 15(393×852) 기준 화면에서 매 수정마다 실제 동작을 확인했습니다. 방 기록·답장 규칙·닉네임/신고·차단·캐릭터 외형·수영장 움직임 같은 화면 밖 규칙은 순수 함수로 분리하고 Vitest 단위 테스트로 검증해, 기획 의도가 목업 안에서 어긋나지 않게 했습니다.',
    detailEn:
      '"Not friends, not total strangers — the people who are here right now." Ripple is a clickable iOS prototype of a location-based topic lounge that connects people who share a space — a lecture hall, a library, a festival — but have no reason to start talking. People within about 200m are called "ripplers"; each place opens a lounge, and when several people start talking about the same thing, a bot suggests a topic room such as #NewJeans, #CampusLunch or #Hackathon. Topic rooms persist after you leave the place, so a conversation that started there can keep going. I owned the product planning, the UI/UX design, and a mock-up front-end that behaves like the real thing. In planning, the thing I cared about most was trust, since the service handles location. The very first screen (the location-permission intro) promises in plain words that precise location is used only to decide who is nearby, stored only as a ~150m zone, and never shown to anyone. Others only ever see your nickname, but a one-time phone verification and a fixed user ID back reporting and blocking, and each room keeps the nickname you first entered with — a balance between anonymity and accountability. Nickname rules allow only Korean and Latin letters and reject lone jamo, barcode-like names and banned words. The design turns the name "ripple" into a visual language. Home is a swimming pool where nearby ripplers float on tubes over a real-time water surface: characters get pushed by waves and bounce off the walls, tapping the screen sends out a ripple from that spot, and the head count printed on the pool floor refracts through the water. Entering a lounge or topic room plays a wave transition that grows from the tapped button, switching light/dark mode spreads the new color as a wave, and a character editor (hair, skin, eyewear, swimsuit, flamingo/dolphin tubes) plus characters peeking in from both edges of the chat give a sense that there are people here even though only nicknames are shown. Past and joined rooms are grouped by place, with mobile interactions made tangible: swipe to leave or mute, swipe to reply, long-press to report or block, and a story-sized share card. The mock-up is built on TanStack Start, React, Tailwind CSS and Framer Motion, iterated quickly with an AI builder (Lovable) and checked on an iPhone 15 (393×852) viewport after every change. Rules that live outside the screen — room history, reply behaviour, nickname/report/block logic, character appearance and pool motion — are split into pure functions and covered by Vitest unit tests, so the intended behaviour does not drift inside the prototype.',
    contribution:
      '서비스 기획(컨셉·위치 프라이버시 원칙·닉네임/신고·차단 정책)을 하고, 디자이너로서 UI/UX 디자인(파동을 화면 언어로 푼 수영장 홈·전환 모션·캐릭터)을 맡았으며, 실제처럼 동작하는 iOS 목업 프론트엔드까지 만들었습니다.',
    contributionEn:
      'I owned the product planning (concept, location-privacy principles, nickname/report/block policy), worked as the UI/UX designer (the ripple-themed pool home screen, transition motion and characters), and built the iOS mock-up front-end that behaves like the real app.',
    stack: [
      'React',
      'TypeScript',
      'TanStack Start',
      'Tailwind CSS',
      'Framer Motion',
      'shadcn/ui',
      'Vitest',
      'Lovable',
    ],
    githubUrl: 'https://github.com/jiwonsudo/ripple-nearby-topic-lounges',
  },
  {
    slug: 'askeep',
    title: 'ASKeep',
    titleKo: '애즈킵 | 발표 질문 종합 & 지식 자산화',
    categories: ['Planning', 'Web', 'AI'],
    display: 'desktop',
    date: 'Nov 2026',
    context: 'GDGoC on Sangmyung',
    role: '서비스 기획·프론트엔드',
    description:
      '청중은 QR로 들어와 슬라이드를 보며 질문하고, AI가 발표 자료를 근거로 먼저 답하며, 끝난 세션은 요약과 함께 아카이브로 남는 발표 Q&A 서비스',
    descriptionEn:
      'A presentation Q&A service: the audience joins by QR and asks while viewing the slides, AI answers first from the deck, and finished sessions are archived with a summary',
    detail:
      '"Ask freely, Keep forever." 발표가 끝나면 질문은 손을 든 몇 명의 것으로만 끝나고, 좋은 질문과 답은 그 자리에서 휘발됩니다. ASKeep은 이 문제에서 출발해 제가 서비스 자체를 기획한 발표 질문 종합·지식 자산화 서비스입니다. 문제 정의와 컨셉, 그리고 청중이 QR로 들어와 질문하고, AI가 발표 자료로 먼저 답하고, 끝난 세션이 지식으로 남는 핵심 흐름을 직접 설계했고, 이 기획으로 GDGoC on Sangmyung 팀 프로젝트를 진행해 3위를 수상했습니다. 발표자가 세션을 만들고 PDF 발표 자료를 올리면, 청중은 발표 화면의 QR·입장 코드·초대 링크로 들어와 각자 화면에서 슬라이드를 넘겨 보며 실명 또는 익명으로 질문합니다. 자료에 있는 내용은 AI가 발표 자료를 근거로 먼저 답하고 근거 슬라이드 페이지를 함께 보여 주며, 발표자 화면에는 \'나도 궁금해요\'를 많이 받은 질문부터 올라옵니다. 세션이 끝나면 AI 요약과 질문·답변이 아카이브에 남아 태그·키워드로 다시 찾아볼 수 있습니다. 백엔드는 Spring Boot·PostgreSQL, AI 서버는 FastAPI에서 multilingual-e5 임베딩과 Gemini로 RAG를 구성했습니다. 개발에서는 프론트엔드를 전담해 초기 세팅부터 배포까지 혼자 맡았습니다. Vite·React 19·TypeScript·Tailwind CSS v4로 디자인 토큰과 공통 컴포넌트를 먼저 깔고, Swagger 명세에 맞춰 axios 클라이언트와 TanStack Query 훅을 도메인별(인증·세션·질문)로 나눠 서버 상태를 관리했습니다. 실시간성은 STOMP 웹소켓으로 세션 시작·종료 이벤트를 받아 캐시를 무효화하고, 질문 목록은 주기적 재조회로 보완했으며, 연결 시간 제한과 재연결 시 질문 다시 받기로 끊김에 대비했습니다. 발표 현장에서 쓰이는 서비스인 만큼 "처음 3초"를 중요하게 봤습니다. 발표 화면에 크게 띄우는 참여 QR과 입장 코드, 링크 공유를 만들고, 카톡 등으로 초대 링크를 보내면 크롤러가 JS를 실행하지 않아도 미리보기가 뜨도록 /join 경로만 별도 정적 HTML로 Vercel rewrite해 OG 태그를 주고 그대로 세션에 입장시키도록 했습니다. 시연 서버(Render 무료)가 잠들어 첫 요청이 1분 가까이 걸리는 문제는 4초 이상 응답이 없으면 "서버가 깨어나는 중"이라고 안내해 고장으로 오해하지 않게 했고, 로그인 토큰 만료를 감지해 안내와 함께 로그인 화면으로 돌려보내도록 했습니다. 이 밖에 AI 답변 마크다운 렌더링, 슬라이드 뷰어, 아카이브 검색·정렬·구조화 요약, 발표자료 원본 PDF 내려받기, 비로그인 랜딩·FAQ·개인정보처리방침, 모바일 최적화까지 구현했습니다. Vitest·Testing Library·MSW로 테스트 환경을 갖추고, GitHub Actions로 PR·main 푸시마다 lint·테스트·빌드를 확인하는 CI를 구성했으며, Vercel Analytics로 사용 지표를 확인했습니다. AI 서버 쪽에서도 업로드 경로 검증과 재처리 시 청크 중복 저장 방지를 직접 수정했습니다.',
    detailEn:
      '"Ask freely, Keep forever." When a talk ends, Q&A belongs to the few who raised their hands, and good questions and answers evaporate on the spot. ASKeep is a talk Q&A and knowledge-archiving service I planned from scratch to fix that. I defined the problem and the concept, and designed the core flow: the audience joins by QR and asks, AI answers first from the deck, and every finished session stays as knowledge. We built it as a GDGoC on Sangmyung team project on that plan, and it won 3rd place among the team projects. A presenter creates a session and uploads the PDF deck; the audience joins via the QR code, entry code or invite link on the presentation screen, flips through the slides on their own device and asks questions under their name or anonymously. When the answer is in the deck, AI answers first, grounded in the slides, and shows the source pages; on the presenter\'s screen, the questions with the most "me too" votes rise to the top. When the session ends, an AI summary and the full Q&A are archived and searchable by tag and keyword. The back end is Spring Boot and PostgreSQL, and the AI server runs RAG on FastAPI with multilingual-e5 embeddings and Gemini. On the build side, I owned the front end on my own, from initial setup to deployment. I started with design tokens and shared components on Vite, React 19, TypeScript and Tailwind CSS v4, then built an axios client and TanStack Query hooks split by domain (auth, session, question) against the Swagger spec to manage server state. For real-time behaviour, a STOMP WebSocket receives session start/end events and invalidates the cache, the question list is backed up by periodic refetching, and a connection timeout plus re-fetching questions on reconnect guard against drops. Since it is used live in a lecture hall, I focused on the first three seconds: a large join QR and entry code for the presentation screen, link sharing, and invite links that show a proper preview in messengers — /join is rewritten on Vercel to a separate static HTML with OG tags, since crawlers do not run JS, and drops the user straight into the session. The demo server (Render free tier) sleeps and can take nearly a minute on the first request, so after 4 seconds without a response the UI explains that the server is waking up instead of looking broken, and expired login tokens are detected and sent back to the login screen with a notice. I also built Markdown rendering for AI answers, the slide viewer, archive search/sort and structured summaries, original-PDF download, the logged-out landing page, FAQ and privacy policy, and mobile optimisation. I set up testing with Vitest, Testing Library and MSW, CI with GitHub Actions that runs lint, tests and build on every PR and push to main, and Vercel Analytics for usage. On the AI server I also fixed upload-path validation and duplicate chunk storage on reprocessing.',
    contribution:
      '서비스 자체를 기획했습니다. 발표 질문이 휘발된다는 문제 정의부터 QR 입장, AI 선답변, 세션 아카이브로 이어지는 핵심 흐름까지 직접 설계했고, 개발에서는 프론트엔드를 전담해 초기 세팅·디자인 시스템·API 연동·실시간(STOMP)·아카이브·테스트·CI·Vercel 배포까지 혼자 구현했습니다.',
    contributionEn:
      'I planned the service itself, from the problem (questions vanish after a talk) to the core flow of QR entry, AI-first answers and the session archive. On the build side I owned the front end end-to-end: setup, design system, API integration, real-time (STOMP), archive, tests, CI and Vercel deployment.',
    stack: [
      'React',
      'TypeScript',
      'TanStack Query',
      'Axios',
      'STOMP',
      'Tailwind CSS',
      'React Router',
      'Vitest',
      'MSW',
      'GitHub Actions',
      'Vercel',
      'Vercel Analytics',
      'Spring',
      'FastAPI',
      'Gemini',
    ],
    demoUrl: 'https://askeep.vercel.app',
    demoLabel: 'Site',
    githubUrl: 'https://github.com/jiwonsudo/askeep-frontend',
    featured: true,
    highlight: 'GDGoC 팀 프로젝트 3위',
    highlightEn: 'GDGoC Team Project 3rd',
  },
  {
    slug: 'gaptime',
    title: 'everyFreeTime',
    titleKo: '에브리프리타임 | 에타 시간표 자동 취합',
    categories: ['Web', 'Backend'],
    display: 'mobile',
    date: 'Sep 2026',
    role: '1인 개발',
    description:
      '에타 시간표 스크린샷만 올리면 팀플·스터디 가능한 시간을 자동으로 찾아주는 웹서비스',
    descriptionEn:
      "A web service that overlaps everyone's free time automatically — each member just uploads a screenshot of their Everytime timetable",
    detail:
      '팀플·스터디 시간을 잡을 때마다 단톡방에 시간표 캡처를 모아 한 명이 눈으로 대조하는 과정이 반복됐습니다. When2meet은 가능한 시간을 일일이 칠해야 하고, 그마저도 각자의 시간표는 이미 에타에 있는데 다시 옮겨 적는 셈이었습니다. 그래서 "에타 캡처를 올리면 자동으로 겹쳐주면 되지 않나"라는 발상으로, 방 링크 하나만 뿌리면 각자 자기 기기에서 시간표를 올리고 실시간으로 히트맵이 취합되는 서비스를 주말 사이에 만들어 배포했습니다. 핵심 통찰은 과목명을 읽을 필요가 없다는 것이었습니다. 필요한 정보는 "이 칸이 비었나"뿐이고, 에타 시간표는 빈 시간이 무채색·수업이 유채색으로 그려지므로 OCR 대신 픽셀의 채도(saturation)만 보면 됩니다. 이 방식은 과목 색상·라이트/다크모드·기기 차이에 자동으로 강건했고, 무거운 OCR 라이브러리 없이 브라우저에서 즉시 처리됩니다. 파스텔 색과 압축 열화까지 잡히도록 임계값을 0.035로 실측 튜닝하고, 셀 안쪽 70%를 11×11로 샘플링한 뒤 상·하위 20%를 버린 절사평균을 써서 글자·테두리 픽셀에 흔들리지 않게 했습니다. 반대로 자동화가 어려운 "격자가 이미지의 어느 픽셀 범위인가"는 완전 자동 검출을 고집하지 않고, 두 점을 끌어 모서리를 맞추는 반자동 캘리브레이션으로 우회해 안정성을 택했습니다. 이 설계는 프라이버시로도 이어집니다. 분석이 100% 클라이언트에서 끝나므로 원본 스크린샷은 브라우저를 벗어나지 않고, 서버로는 요일×시간 boolean 배열과 닉네임만 전송됩니다. 백엔드는 Supabase(Postgres)로, 로그인 없이 링크가 곧 접근 권한인 대신 보안 경계를 스키마에서 설계했습니다. 클라이언트의 테이블 직접 쓰기를 전부 revoke하고 SECURITY DEFINER RPC로만 쓰기를 허용했으며, 토큰·PIN은 salt+해시로만 저장하고 반복 실패 시 잠금을 걸었습니다. 방 생성·제출에 IP/전역 레이트리밋을 두고 7일 자동 만료로 저장량을 상수 범위로 유지했습니다. 실서비스를 운영하며 마주친 문제들도 직접 해결했습니다. 모바일 시간표 편집이 iOS 사파리에서 동작하지 않던 문제는 Pointer Events → Touch+Mouse 이중발화 제거 → <button> 대신 role="button" div 교체까지 단계적으로 원인을 좁혀 잡았고, 카톡 공유 미리보기는 크롤러가 JS를 실행하지 않으므로 /room/* 요청만 Vercel Edge Function이 가로채 방별 OG 태그를 주입하도록 했습니다. GA4가 사파리·OS 추적 차단에 걸리는 구간은 Vercel Analytics로 보완하고, "자동 인식 결과를 사용자가 몇 % 고쳤는지"와 인식 만족도를 익명 집계해 채도 임계값을 다시 튜닝하는 피드백 루프를 만들었습니다. 에브리타임 자유게시판에 올린 소개 글은 HOT 게시물에 올라 공감 14·스크랩 8을 받았고, "저 에이난데 이거 정말 좋더라고요" 같은 실사용 반응이 달렸습니다. 한 달 기준 실사용자 127명이 이용했습니다. 내 불편에서 출발해 알고리즘·보안·배포·계측까지 혼자 설계하고 운영한 프로젝트입니다. Vitest로 핵심 로직(채도 판정 임계값, 절사평균 샘플링, 다인원 시간표 겹치기)의 단위 테스트 15개를 작성했고, 임계값 경계값과 파스텔 색, 글자·테두리 이상치 픽셀, 빈 입력까지 실제 이미지 파일 없이 코드로 만든 픽셀 데이터로 검증했습니다. 이 과정에서 크기 0인 이미지가 들어오면 NaN이 나오는 숨은 허점을 테스트로 발견해 방어 코드로 수정했습니다. GitHub Actions로 push·PR마다 pnpm install --frozen-lockfile 후 테스트가 자동 실행되도록 CI를 구성해, 이후 임계값 튜닝이나 리팩터링 때 회귀 여부를 바로 확인할 수 있게 했습니다.',
    stack: [
      'React',
      'TypeScript',
      'Supabase',
      'Canvas API',
      'Tailwind CSS',
      'React Router',
      'Vercel',
      'Vercel Analytics',
      'Vitest',
      'GitHub Actions',
    ],
    detailEn:
      'Every time a group project or study group had to find a meeting time, the same ritual repeated: everyone drops timetable screenshots into the group chat and one person eyeballs them side by side. When2meet makes you paint every free slot by hand — re-entering a timetable that already exists in Everytime. So I built, over a weekend, a service around one idea: just upload the Everytime screenshot and let it overlap them for you. Share one room link, everyone uploads from their own phone, and the heatmap fills in live. The key insight was that course names never need to be read. The only thing that matters is whether a cell is empty, and Everytime renders free time as achromatic and classes as colored — so instead of OCR, it is enough to look at pixel saturation. That turned out to be automatically robust to course colors, light/dark mode and device differences, and it runs instantly in the browser with no heavy OCR library. I tuned the threshold to 0.035 against real screenshots so pastel fills and compression artifacts are still caught, and each cell is judged from an 11×11 sample of its inner 70%, trimmed of the top and bottom 20% so text and borders cannot skew it. For the part that genuinely resists automation — where exactly the grid sits in the image — I chose reliability over cleverness: a two-point drag calibration instead of full auto-detection. That design also buys privacy. Since analysis finishes entirely on the client, the original screenshot never leaves the browser; only a day×hour boolean array and a nickname are sent to the server. The back end is Supabase (Postgres): there are no accounts, so the link itself is the access boundary, and the security model lives in the schema. Direct client writes are revoked entirely and all writes go through SECURITY DEFINER RPCs; tokens and PINs are stored only as salted hashes with lockout after repeated failures; room creation and submissions are rate-limited per IP and globally, and 7-day auto-expiry keeps storage constant. Running it as a real service surfaced real bugs. Mobile grid editing silently failed on iOS Safari, which I narrowed step by step — Pointer Events, then removing duplicate touch/mouse firing, and finally replacing <button> with a role="button" div. KakaoTalk share previews needed server-rendered meta tags because crawlers do not run JS, so a Vercel Edge Function intercepts only /room/* and injects per-room OG tags. Where GA4 is blocked by Safari and OS-level tracking protection, Vercel Analytics fills the gap, and anonymous stats on how much of the auto-scan users corrected feed back into re-tuning the saturation threshold. The launch post on Everytime hit the Hot board with 14 likes and 8 bookmarks, drawing replies from actual users. It has been used by 127 real users over the past month. A project born from my own annoyance, designed and operated solo across algorithm, security, deployment and instrumentation. I wrote 15 Vitest unit tests for the core logic (the saturation threshold, the trimmed-mean sampling, and multi-person timetable overlap), covering threshold boundaries, pastel colors, outlier pixels from text and borders, and empty input — all using pixel data generated in code, with no real image files. The tests exposed a hidden flaw where a zero-size image produced NaN, which I fixed with a guard. I also set up CI with GitHub Actions so every push and PR runs pnpm install --frozen-lockfile followed by the tests, making it easy to catch regressions whenever I re-tune the threshold or refactor.',
    demoUrl: 'https://www.everyfreetime.cloud',
    demoLabel: 'Site',
    githubUrl: 'https://github.com/jiwonsudo/gaptime',
    featured: true,
    highlight: '에타 HOT 게시물 등재',
    highlightEn: 'Everytime Hot board',
  },
  {
    slug: 'smuon',
    title: 'SMUON',
    titleKo: '스뮤온 | 상명대학교 서버상태 확인',
    categories: ['Web', 'Backend', 'AI'],
    display: 'mobile',
    date: 'May 2025',
    role: '1인 개발',
    description:
      '상명대학교 주요 웹서비스의 서버 상태를 확인하고, AI로 복구시간을 예측하는 웹서비스',
    descriptionEn:
      'A web service that checks the server status of key Sangmyung University web services and predicts recovery times using AI',
    detail:
      "상명대 이캠퍼스 서버 장애로 학생들이 원인도 모른 채 빈 화면만 보던 상황에서, 상명대 주요 서비스의 접속 여부와 응답 속도를 실시간으로 보여주는 모니터링 서비스를 수일 만에 만들어 배포했습니다. 에브리타임 Hot 게시물에 오르며 누적 1,088명이 사용했고, 이캠퍼스 정상화 후 비용을 아끼려 서비스를 종료했다가 2026년 재장애 때 자발적으로 리디자인해 재오픈, 총 활성 사용자 1,400명 이상을 확보했습니다. 기술 선택에는 매번 근거를 두었습니다. 검색 노출을 위해 CSR인 CRA를 SSR이 가능한 Next.js로 전면 이관하고, 학생들이 실제로 검색하는 표현('이캠 안됨', '상명대 서버 상태' 등)을 메타 태그·구조화 데이터·본문 카피에 심는 키워드 중심 SEO를 Lighthouse 최적화·서치콘솔 등록과 함께 진행했습니다. 그 결과 구글 '상명대 서버' 검색 3위에 올랐고, 상위 1·2위가 수강신청용 서버시간 사이트(네이비즘 계열)인 점을 감안하면 서버 상태 모니터링 서비스로는 사실상 1위입니다. 백엔드는 Render 프리티어 콜드스타트를 줄이려 Express에서 Go(표준 라이브러리)로 재작성하고, ISR·SSE·서버측 캐시로 첫 렌더 지연과 방문자 수에 따른 외부 트래픽 증가를 함께 잡았습니다. 알림은 사업자 인증이 필요한 카카오 대신 Discord 웹훅으로 구현했습니다. 최근에는 확정된 장애에 대해 같은 시간대·요일·학사일정 맥락에서의 과거 장애 빈도와 복구 시간을 SQL로 집계해 프롬프트에 근거로 주입하고, 현재 오류가 일시적일지 지속적일지를 구조화 출력(JSON)으로 판정하는 AI 분석 기능을 추가했습니다. 요청당이 아니라 장애 확정 시점에 1회만 호출해 비용을 통제하고, '통계에 없는 사실은 지어내지 말라'는 제약과 방어적 파싱으로 환각을 억제했습니다. 임베딩 컬럼은 이력이 충분히 쌓이면 유사 장애 벡터 검색으로 확장하기 위해 미리 적재해 두었습니다. 이력 백필 과정에서는 복원한 데이터의 58%가 CI 아티팩트임을 확인해 걸러냈습니다. 실제 문제에서 출발해 실사용자를 모으고, 인프라·SEO·AI까지 근거를 갖고 직접 설계·운영한 프로젝트입니다.",
    stack: [
      'Next.js',
      'Go',
      'Supabase',
      'React',
      'Axios',
      'Express.js',
      'Styled-Components',
      'Vercel',
      'Render',
      'Google Analytics',
    ],
    detailEn:
      "When an outage of Sangmyung University's e-Campus server left students staring at blank screens with no idea what was wrong, I built and shipped — in a matter of days — a monitoring service that shows the reachability and response time of SMU's main services in real time. It hit Everytime's Hot board and was used by 1,088 people in total. After e-Campus recovered I shut the service down to save costs, then voluntarily redesigned and relaunched it during a second outage in 2026, reaching 1,400+ active users. Every technical choice had a reason behind it. For search visibility I migrated the whole front-end from CRA (client-side rendering) to Next.js (server-side rendering), and ran keyword-driven SEO on top — building the meta tags, structured data, and body copy around the phrases students actually search (\"이캠 안됨\" / is e-Campus down, \"상명대 서버 상태\") — alongside Lighthouse optimization and Search Console registration. It now ranks 3rd on Google for \"상명대 서버\" (SMU server); since the two results above it are course-registration server-time sites (Naverism-style), it's effectively 1st among actual status-monitoring services. For the back-end, I rewrote Express in Go (standard library only) to cut cold starts on Render's free tier, and used ISR, SSE, and server-side caching to tackle both first-render latency and the growth in outbound traffic that scales with visitor count. For alerts, instead of KakaoTalk — which requires business verification — I used Discord webhooks. More recently I added an AI analysis feature: when an outage is confirmed, it aggregates that service's history via SQL — how often outages have hit in the same hour-of-day, weekday, and academic-term context, and how long they took to recover — feeds those numbers into the prompt as grounding, and classifies whether the current error is likely transient or sustained via structured (JSON) output. It runs once at the moment an outage is confirmed rather than per request to control cost, and curbs hallucination with a 'state nothing that is not in the stats' constraint plus defensive parsing. An embedding column is populated in advance so this can grow into similarity search over past outages once there's enough history. During the history backfill I found that 58% of the recovered data was CI artifacts and filtered it out. It's a project that started from a real problem, drew real users, and that I designed and operated end to end — infrastructure, SEO, and AI — with a rationale for each decision.",
    demoUrl: 'https://www.issmuok.site',
    demoLabel: 'Site',
    githubUrl: 'https://github.com/jiwonsudo/SMU-Server-Status-Viewer',
    featured: true,
    hero: true,
    highlight: '활성 사용자 1,400+',
    highlightEn: '1,400+ active users',
  },
  {
    slug: 'finch',
    title: 'Finch',
    titleKo: '핀치',
    categories: ['Web'],
    display: 'mobile',
    date: 'Jun 2026',
    role: '1인 개발',
    description:
      '매일 5분 경제 학습 앱 「핀치」의 사전 출시 랜딩 — 웨이팅리스트 이메일 수집 데모',
    descriptionEn:
      'A pre-launch landing (email waitlist) demo for Finch, a five-minutes-a-day economics learning app',
    detail:
      '"작은 새가 물어다 주는, 매일 경제 한 입" — 매일 5분으로 경제 개념을 익히는 학습 앱 「핀치」의 사전 출시 랜딩입니다. 정식 앱 대신, 서비스 컨셉을 소개하고 웨이팅리스트 이메일을 수집하는 데모로 공개했습니다. React·TypeScript로 개발하고 Supabase로 수집한 이메일을 저장·관리했으며, Framer Motion으로 부드러운 화면 전환을, React Router로 화면 흐름을 구성했습니다. 서비스 워커·매니페스트를 붙여 설치형 PWA로 만들었고, 스타일링·빌드·배포는 Tailwind CSS·Vite·Vercel을 사용했습니다. 공개 약 한 달 뒤 애널리틱스 기준 방문자 90명·페이지뷰 354회(방문당 약 3.9페이지)·이탈률 40%로, 규모는 작지만 방문자당 체류와 탐색이 활발했습니다. 1인 개발 프로젝트입니다.',
    stack: [
      'React',
      'TypeScript',
      'Supabase',
      'Tailwind CSS',
      'Framer Motion',
      'React Router',
      'Vercel',
    ],
    detailEn:
      '"A little bird brings you a daily bite of economics" — this is the pre-launch landing for Finch, a five-minutes-a-day economics learning app. Instead of the full app, it ships as a demo that introduces the concept and collects waitlist emails. Built with React and TypeScript, it stores the collected emails via Supabase, uses Framer Motion for smooth transitions, and wires screens with React Router. A service worker plus manifest make it an installable PWA, styled and shipped with Tailwind CSS, Vite and Vercel. About a month after release, analytics showed 90 visitors and 354 page views (~3.9 pages per visit) at a 40% bounce rate — modest in scale but with strong per-visitor engagement. A solo project.',
    demoUrl: 'https://finch-iota.vercel.app',
    githubUrl: 'https://github.com/jiwonsudo/finch',
    highlight: 'PV/Session 3.9회',
    highlightEn: '3.9 Pages / Session',
  },
  {
    slug: 'vpl-engine-sim',
    title: 'Rocket Engine 1D Building Simulator',
    titleKo: '1D 로켓 엔진 시뮬레이터',
    categories: ['Simulation', 'Web'],
    display: 'desktop',
    date: 'May 2026',
    role: '1인 개발',
    description:
      'MOC/CFD 보정을 사용하는 1차원 등엔트로피 로켓 노즐 유동 최적화 시뮬레이터',
    descriptionEn:
      'A web-based, real-time rocket engine nozzle flow simulator that designs nozzle geometry with the Method of Characteristics (MOC) and corrects it with CFD, visualized in 3D',
    detail:
      '웹에서 실시간으로 로켓 엔진 노즐 유동을 설계·해석하는 시뮬레이터입니다. 1차원 등엔트로피 유동 방정식에 특성곡선법(MOC)으로 노즐 형상을 설계하고 CFD 결과로 보정해 추력·비추력·마하수 분포 등을 계산합니다. React Three Fiber(three.js)로 노즐과 배기 유동을 3D로 시각화하고, 엔진 사운드와 한/영 i18n을 제공합니다. 수치 계산은 math.js, 상태 관리는 Zustand로 처리했으며 Vite로 빌드해 웹에 배포(vpl.kro.kr/enginesim)했습니다. 1인 개발 프로젝트입니다.',
    stack: [
      'React',
      'TypeScript',
      'Three.js',
      'R3F',
      'Zustand',
      'Math.js',
      'Tailwind CSS',
    ],
    detailEn:
      'A web simulator that designs and analyzes rocket engine nozzle flow in real time. It designs the nozzle geometry from 1D isentropic flow equations using the Method of Characteristics (MOC) and corrects it against CFD results to compute thrust, specific impulse, Mach distribution and more. The nozzle and exhaust flow are visualized in 3D with React Three Fiber (three.js), with engine sound and KO/EN i18n. Numerical work runs on Math.js, state is managed with Zustand, and it is built with Vite and deployed to the web (vpl.kro.kr/enginesim). A solo project.',
    demoUrl: 'https://vpl.kro.kr/enginesim',
    githubUrl: 'https://github.com/jiwonsudo/vortex-propulsion-lab-engine-sim',
  },
  {
    slug: 'linkareer',
    title: 'Linkareer redesign project',
    titleKo: '링커리어 리디자인 프로젝트',
    categories: ['Web'],
    display: 'mobile',
    date: 'May 2026',
    context: "Let's SOPT 38th",
    role: '웹 파트',
    description:
      'SOPT 기획, 디자인, 웹, 서버 파트와 함께 링커리어 현직자에게 피드백을 받은 링커리어 모바일 웹 리디자인 프로젝트',
    descriptionEn:
      'Linkareer Mobile Web Redesign Project with Feedback from Current Employees, in Collaboration with SOPT’s Planning, Design, Web, and Server Part',
    detail:
      'Let’s sopt 38기 웹파트 합동세미나에서 진행한 링커리어 모바일 웹 리디자인 프로젝트입니다. 저는 홈 컴포넌트 & 페이지, GNB, SearchBar 제작과 개발, Prettier, Eslint 설정, 취업상세정보 & 후기 API 연동을 맡았습니다. 결과적으로 현직자 멘토님들께도 가시성과 유저 플로우 측면에서 좋은 피드백을 얻었고, 제대로 전문적인 기획, 디자인 팀과 협업해 볼 수 있는 좋은 기회였습니다.',
    stack: [
      'React',
      'Axios',
      'TanStack Query',
      'Prettier',
      'ESLint',
      'Vanilla Extract',
      'Vercel',
    ],
    detailEn:
      "A Linkareer mobile-web redesign built at the Let's SOPT 38th web-part joint seminar. I built the home components & page, the GNB and the SearchBar, set up Prettier/ESLint, and integrated the job-detail and review APIs. Current-employee mentors gave positive feedback on visibility and user flow, and it was a great chance to collaborate with a proper planning and design team.",
    contribution:
      '웹 파트로 참여해 홈 컴포넌트·페이지, GNB, SearchBar를 제작하고 취업상세정보·후기 API를 연동했으며, Prettier·ESLint 설정으로 협업 환경을 잡았습니다.',
    contributionEn:
      'As a web-part member I built the home components & page, the GNB, and the SearchBar, integrated the job-detail and review APIs, and set up Prettier/ESLint for the team.',
    githubUrl: 'https://github.com/SOPT-all/38-COLLABORATION-WEB-LINKAREER',
    featured: true,
    highlight: '현직자 피드백',
    highlightEn: 'Expert feedback',
  },
  {
    slug: 'storyrail',
    title: 'StoryRail',
    titleKo: '스토리레일',
    categories: ['Web'],
    display: 'mobile',
    date: 'Nov 2023',
    context: 'SMU',
    role: 'SW 개발(예술전공 협업)',
    description:
      '유저의 선택으로 자신만의 소설을 완성하는 React 기반 인터랙티브 소설 웹앱 서비스',
    descriptionEn:
      'A React-based interactive novel web app where users craft their own story by choosing branching options',
    detail:
      '다전공 교양에서 제작한 사용자가 이야기의 분기 선택지를 고르며 자신만의 소설을 완성해 나가는 인터랙티브 소설 웹앱입니다. React로 상태 기반 스토리 분기를 구현하고, 선택에 따라 전개와 결말이 달라지는 구조를 설계했습니다. GitHub Pages로 배포해 누구나 접근할 수 있게 만들었습니다.',
    stack: ['React', 'Styled-Components', 'GitHub Pages'],
    detailEn:
      'An interactive novel web app, built for a cross-major liberal-arts course, where users complete their own story by choosing branching options. I implemented state-based story branching in React and designed a structure where choices change the plot and the ending. Deployed on GitHub Pages so anyone can access it.',
    githubUrl: 'https://github.com/jiwonsudo/Interactive-Novel-Webapp',
  },
  {
    slug: 'tlal-drone',
    title: 'TLAL Drone Manufacturing & FC Development Project',
    titleKo: 'TLAL 드론 동체제작 & FC 개발 프로젝트',
    categories: ['Embedded'],
    display: 'default',
    date: 'Jan 2026',
    context: 'Tri-Legion Aerodynamics Lab(TLAL)',
    role: 'FC 프로그래밍 & 하드웨어 제작',
    description:
      '드론 개발 TLAL 팀에서 함께한 비행제어장치(FC) 및 드론 동체제작 & 비행시험 프로젝트',
    descriptionEn:
      'Flight Control System (FC) and Drone Manufacturing & Flight Testing Project with the TLAL Drone Development Team',
    detail:
      'TLAL(Tri-Legion Aerodynamics Lab) 팀의 첫 드론 프로젝트로, 드론 동체를 직접 제작하고 ESP32 기반 비행제어장치(FC)를 개발했습니다. FC 펌웨어는 C++/PlatformIO(Arduino 프레임워크)로 작성했으며, MPU6050 자이로·가속도 센서로 자세를 추정하고 QMC5883L 지자기 센서와 GPS로 방위·위치를, iBus 프로토콜로 조종기 입력을 받아 200Hz PID 제어 루프로 네 모터의 PWM을 실시간 제어합니다. 배터리 전압 모니터링까지 포함해 실제 비행시험을 진행했습니다. 센서·모터·배터리·GPS를 매니저 클래스로 모듈화해 유지보수성을 높였습니다.',
    stack: ['C++', 'ESP32', 'PlatformIO', 'Arduino', 'PID Control'],
    detailEn:
      "TLAL (Tri-Legion Aerodynamics Lab)'s first drone project: I built the airframe and developed an ESP32-based flight controller (FC). The FC firmware is written in C++/PlatformIO (Arduino framework); it estimates attitude from an MPU6050 gyro/accelerometer, gets heading/position from a QMC5883L magnetometer and GPS, takes transmitter input over the iBus protocol, and drives four motors' PWM in real time with a 200Hz PID loop. It includes battery-voltage monitoring and went through real flight tests. Sensors, motors, battery and GPS are modularized into manager classes for maintainability.",
    githubUrl: 'https://github.com/jiwonsudo/TLAL-Drone',
  },
  {
    slug: 'pokemon-sticker',
    title: 'Pokemon sticker maker',
    titleKo: '띠부씰 생성 웹서비스',
    categories: ['Web'],
    display: 'desktop',
    date: 'Feb 2024',
    role: '1인 개발',
    description:
      '마우스 움직임에 반응하는 인터랙션과 TypeScript 연습으로 만든, 나만의 포켓몬 띠부씰 생성 웹 토이 프로젝트',
    descriptionEn:
      'A toy web app for making your own Pokémon “Tibu-seal” stickers, built to practice TypeScript and mouse-driven interaction',
    detail:
      'React·TypeScript 템플릿으로 만든 포켓몬 띠부씰(스티커) 생성 토이 프로젝트입니다. 마우스 움직임에 반응하는 인터랙션과 TypeScript 타입 설계를 연습하기 위해 1인으로 제작했으며, 원하는 포켓몬으로 나만의 띠부씰을 꾸밀 수 있습니다.',
    stack: ['React', 'TypeScript', 'HTML/CSS'],
    detailEn:
      'A Pokémon “Tibu-seal” sticker-maker toy project built from a React + TypeScript template. I made it solo to practice TypeScript typing and mouse-driven interaction, letting you customize your own sticker with the Pokémon you like.',
    githubUrl: 'https://github.com/jiwonsudo/Pokemon-Sticker-Maker',
  },
  {
    slug: 'ryak',
    title: 'Ryak',
    titleKo: 'R약',
    categories: ['Web'],
    display: 'mobile',
    date: 'Sep 2023',
    context: 'SMU×IHU Big Data Contest',
    role: '프론트엔드',
    teamSize: 4,
    description:
      '실시간 이미지 처리기술과 한국약학원 데이터를 연동해 알약을 자동 인식·저장하고 복약을 관리하는 웹앱 서비스',
    descriptionEn:
      'A web service that auto-recognizes and classifies pills via image processing and big data, then manages medication',
    detail:
      '영상 처리와 빅데이터를 활용해 알약을 자동으로 인식·분류하고 복약 일정을 관리하는 웹 서비스입니다. 데이터는 한국약학원에서 사용했습니다. 2023 KT AICE와 함께하는 빅데이터 공모전 출품작으로, 4인 팀에서 웹 프론트엔드를 맡아 알약 인식 결과와 복약 정보를 직관적으로 보여주는 화면을 구현했습니다.',
    stack: ['JavaScript', 'HTML/CSS', 'Django', 'Amazon RDS'],
    detailEn:
      'A web service that auto-recognizes and classifies pills with real-time image processing and Korea Pharmaceutical Information Institute data, then manages medication. Built for the 2023 Big Data contest with KT AICE by a team of 4 — I took the web front-end, building screens that present pill-recognition results and medication info intuitively.',
    contribution:
      '4인 팀에서 웹 프론트엔드를 맡아 알약 인식 결과와 복약 정보를 직관적으로 보여주는 화면을 구현했습니다.',
    contributionEn:
      'On a 4-person team I owned the web front-end, building the screens that present pill-recognition results and medication info.',
    githubUrl: 'https://github.com/jiwonsudo/RYAK',
  },
  {
    slug: 'jikchon',
    title: 'Jikchon',
    titleKo: '직촌',
    categories: ['Web'],
    display: 'mobile',
    date: 'Aug 2023',
    context: 'LikeLion UNIV 11기',
    contextEn: 'LikeLion UNIV 11th',
    role: '프론트엔드',
    teamSize: 6,
    description:
      '중간 물류비 없이 농어촌 사업자가 개인 고객과 농수산물을 직거래하는 온라인 쇼핑몰',
    descriptionEn:
      'An online marketplace letting rural producers trade fresh goods directly with customers, cutting out middle logistics costs',
    detail:
      '농어촌 사업자가 중간 물류비 없이 개인 고객과 농수산물을 직거래할 수 있는 온라인 쇼핑몰입니다. 멋쟁이사자처럼 대학 11기 6인 팀 프로젝트로, 프론트엔드 개발을 담당해 상품 탐색과 주문 흐름을 구현했습니다.',
    stack: ['JavaScript', 'HTML/CSS', 'Spring', 'MySQL', 'JWT'],
    detailEn:
      'An online marketplace where rural producers trade fresh goods directly with individual customers, cutting out middle logistics costs. A 6-person LIKELION UNIV (11th) team project where I handled front-end development — product discovery and the ordering flow.',
    contribution:
      '6인 팀에서 프론트엔드 개발을 담당해 상품 탐색부터 주문까지 이어지는 사용자 흐름을 구현했습니다.',
    contributionEn:
      'On a 6-person team I handled front-end development, building the user flow from product discovery through checkout.',
    githubUrl: 'https://github.com/jiwonsudo/jikchon-front',
  },
  {
    slug: 'qrazy',
    title: 'Qrazy',
    titleKo: 'QR 주문 관리',
    categories: ['Web'],
    display: 'mobile',
    date: 'Jul 2023',
    context: 'LikeLion UNIV 11기',
    contextEn: 'LikeLion UNIV 11th',
    role: '프론트엔드 리더',
    teamSize: 9,
    description: 'QR 주문과 주문·매출 관리를 아우르는 키오스크형 영업 플랫폼',
    descriptionEn:
      'A QR-based kiosk platform unifying ordering with order & sales management',
    detail:
      'QR 주문과 주문·매출 관리를 아우르는 키오스크형 영업 플랫폼입니다. 9인 팀에서 프론트엔드 리더로 참여해 손님용 주문 흐름과 사장님용 관리 대시보드 UI를 설계하고 프론트엔드 개발을 리드했습니다.',
    stack: ['JavaScript', 'HTML/CSS', 'Django', 'MySQL'],
    detailEn:
      'A kiosk-style business platform spanning QR ordering and order/sales management. As front-end lead of a 9-person team, I designed the customer ordering flow and the owner-side management dashboard UI and led front-end development.',
    contribution:
      '9인 팀의 프론트엔드 리더로 손님용 QR 주문 흐름과 사장님용 관리 대시보드 UI를 설계하고 프론트엔드 개발을 리드했습니다.',
    contributionEn:
      'As front-end lead of a 9-person team, I designed the customer QR-ordering flow and the owner dashboard UI, and led front-end development.',
    githubUrl: 'https://github.com/jiwonsudo/Lion-Ambition-Frontend',
    highlight: '멋사 해커톤 1위',
    highlightEn: 'Likelion Hackathon Winner',
  },
  {
    slug: 'maechat',
    title: 'MaeChat',
    titleKo: '고등학교 안내 챗봇',
    categories: ['AI'],
    display: 'desktop',
    date: 'Jun 2022',
    role: '팀 리더',
    teamSize: 4,
    description:
      '상용 LLM 등장 이전, 텍스트 분류 챗봇의 ML 파이프라인을 구현한 학교 소개 챗봇 만들기 프로젝트',
    descriptionEn:
      'A school-guide chatbot project built before commercial LLMs existed, implementing the full ML pipeline for text classification from scratch.',
    detail:
      '매천고등학교 재학 시절인 2022년, 팀원 4명과 함께 학교 생활 안내를 위한 AI 챗봇 MaeChat을 제작했습니다. 당시는 ChatGPT 출시 이전으로 LLM API를 활용해 챗봇을 만드는 방식 자체가 존재하지 않았던 시기였기에, 텍스트 분류 모델을 직접 설계하고 학습시키는 방식을 택했습니다. 한국어는 영어와 달리 띄어쓰기만으로 형태소를 구분할 수 없는 언어적 특성을 고려해 Komoran 형태소 분석기로 문장에서 조사 등 불필요한 품사를 제거하고 의미 있는 어휘만 추출하는 전처리 로직을 직접 구현했습니다. 추출된 어휘로 사전을 구성하고 각 문장을 Bag-of-Words 벡터로 변환한 뒤, Dense(128)-Dropout-Dense(64)-Dropout-Softmax 구조의 신경망을 Keras로 설계해 SGD 옵티마이저로 200 epoch 학습시켜 사용자 발화의 의도(intent)를 분류하도록 했습니다. 학습된 모델은 chatbot_model.h5로 저장해 실서비스에서 재사용했습니다. 텍스트 기반 응답뿐 아니라 STT/TTS를 결합해 음성으로도 대화가 가능하도록 확장했으며, 정적인 답변만으로는 대응할 수 없는 날씨 정보는 실시간 크롤링을 붙여 처리했고, 급식 메뉴 조회 기능도 함께 구현해 학교 생활에 실질적으로 쓰일 수 있는 형태로 만들었습니다. 다만 Bag-of-Words 기반 분류는 단어의 유무만 반영할 뿐 어순과 문맥 정보를 반영하지 못한다는 한계가 있어, 부정 표현이 포함된 문장에서 의도가 뒤바뀌어 분류되는 경우가 발생했습니다. 또한 intents.json에 사전 정의된 패턴과 태그 범위 안에서만 응답이 가능한 폐쇄형 구조였기 때문에, 학습되지 않은 질문이 입력되면 가장 유사한 기존 태그로 잘못 분류되어 문맥에 맞지 않는 답변을 내놓는 경우가 있었습니다. 학습 데이터 역시 고교 프로젝트 규모로 수집되어 패턴 다양성이 제한적이었던 만큼, 표현이 조금만 달라져도 오분류 가능성이 높았던 구조였습니다.',
    stack: [
      'Python',
      'Komoran',
      'TensorFlow',
      'Keras',
      'NumPy',
      'Pickle',
      'SpeechRecognition',
      'gTTS',
      'BeautifulSoup',
    ],
    detailEn:
      "In 2022, while attending Maecheon High School, I built MaeChat, an AI chatbot for school life guidance, together with three teammates. This was before ChatGPT's release, at a time when building a chatbot using an LLM API simply wasn't an option — so I designed and trained a text classification model from scratch instead. Since Korean, unlike English, can't be tokenized by whitespace alone, I implemented a preprocessing pipeline using the Komoran morphological analyzer to strip out unnecessary parts of speech (such as particles) and extract meaningful vocabulary from each sentence. I built a vocabulary from the extracted words, converted each sentence into a Bag-of-Words vector, and designed a neural network in Keras with a Dense(128)-Dropout-Dense(64)-Dropout-Softmax architecture, training it for 200 epochs with an SGD optimizer to classify user utterances by intent. The trained model was saved as chatbot_model.h5 and reused in the live service. Beyond text-based responses, I integrated STT/TTS to enable voice-based conversation, added real-time weather crawling to handle information that static responses couldn't cover, and implemented a school lunch menu lookup feature — making the chatbot practically useful for everyday school life. That said, the Bag-of-Words approach only captures whether a word is present, not word order or context, which caused misclassification in sentences containing negation, where the intent was sometimes flipped entirely. The system was also a closed-domain structure that could only respond within the patterns and tags predefined in intents.json — any unlearned question would get misclassified into the closest existing tag, producing answers that didn't fit the actual question. The training data itself was collected at high-school project scale, so pattern diversity was limited, meaning even slight variations in phrasing could easily lead to misclassification.",
    contribution:
      'LLM API가 존재하지 않던 시기에, 한국어 형태소 분석부터 벡터화·신경망 학습·배포까지 텍스트 분류 챗봇의 전체 ML 파이프라인을 직접 구현해 보았습니다.',
    contributionEn:
      "Implemented the full ML pipeline for a text-classification chatbot — Korean morphological analysis, vectorization, neural network training, and deployment — entirely from scratch, at a time when LLM APIs didn't yet exist.",
    githubUrl: 'https://github.com/jiwonsudo/MaeChat',
  },
  {
    slug: 'charles-law',
    title: "Charles's Law Simulator",
    titleKo: '샤를의 법칙 시뮬레이터',
    categories: ['App', 'Simulation'],
    display: 'desktop',
    date: 'Apr 2022',
    role: '1인 개발',
    description: 'Processing으로 제작한 이상기체 샤를의 법칙 시뮬레이터',
    descriptionEn:
      'An ideal-gas simulator built with Processing for a chemistry presentation and simulation practice',
    detail:
      'Processing + JAVA로 제작한 이상기체(샤를의 법칙) 시뮬레이터입니다. 온도 변화에 따른 기체 부피 변화를 실시간으로 시각화하며, 화학 수업 발표와 시뮬레이션 제작 연습을 위해 1인으로 개발했습니다.',
    stack: ['Processing (Java)'],
    detailEn:
      "An ideal-gas (Charles's law) simulator built with Processing. It visualizes how gas volume changes with temperature in real time; built solo for a chemistry class presentation and to practice building simulations.",
    githubUrl: 'https://github.com/jiwonsudo/Chemistry_CharlesLaw_Experiment',
  },
  {
    slug: 'daegu-finder',
    title: 'Daegu Exhibition Finder',
    titleKo: '대구 전시회 검색 앱',
    categories: ['App'],
    display: 'mobile',
    date: 'Feb 2022',
    role: '1인 개발',
    description:
      'Swift에서의 API 통신, JSON 파싱 연습용 대구광역시 전시회 검색 iOS 앱',
    descriptionEn:
      'An iOS app for finding exhibitions in Daegu, built to practice API communication and JSON parsing in Swift',
    detail:
      '대구 지역 전시회를 검색하는 iOS 앱입니다. Swift에서의 REST API 통신과 JSON 파싱을 연습하기 위해 1인으로 개발했으며, Alamofire로 네트워크 계층을 구성했습니다.',
    stack: ['Swift', 'Alamofire'],
    detailEn:
      'An iOS app for finding exhibitions in Daegu. Built solo to practice REST API communication and JSON parsing in Swift, with the network layer built on Alamofire.',
    githubUrl: 'https://github.com/jiwonsudo/DaeguExhibitionFinder',
  },
  {
    slug: 'physics-wave',
    title: 'Wave & Refraction',
    titleKo: '파동 & 굴절 학습 앱',
    categories: ['App'],
    display: 'mobile',
    date: 'Dec 2021',
    role: '1인 개발',
    description:
      '고등학교 물리1 과정의 파동의 굴절을 실험하고 학습하는 교육용 iOS 앱',
    descriptionEn:
      'An iOS app to experiment with and learn wave refraction — presented in physics class and entered in a software contest',
    detail:
      '파동의 굴절 현상을 직접 조작하며 학습하는 iOS 앱입니다. 입사각에 따른 굴절을 시각적으로 확인할 수 있으며, 물리 수업 발표와 소프트웨어 공모전 출품을 위해 1인으로 개발했습니다.',
    stack: ['Swift'],
    detailEn:
      'An iOS app for hands-on learning of wave refraction. You can visually check refraction by angle of incidence; built solo for a physics class presentation and a software contest entry.',
    githubUrl: 'https://github.com/jiwonsudo/PhysicsExperiment',
    highlight: '교내 SW 공모전 최우수상',
    highlightEn: 'SW Contest · Grand Prize',
  },
];

export const projectList: Project[] = projectsMeta.map((meta) => ({
  ...meta,
  // 태그는 항상 알파벳 순으로 정렬 → 통일감 + 첫 태그 색이 포인트 컬러가 된다
  // 내가 맡은 역할 태그(기획·디자인)를 앞에, 나머지 분야는 예전처럼 알파벳순
  categories: [...meta.categories].sort((a, b) => {
    const ra = ROLE_TAGS.indexOf(a);
    const rb = ROLE_TAGS.indexOf(b);
    if (ra !== rb) return (ra < 0 ? 99 : ra) - (rb < 0 ? 99 : rb);
    return a < b ? -1 : a > b ? 1 : 0;
  }),
  // 적어 둔 순서 = 비중 순서(핵심 역할이 앞)
  roles: ROLES_BY_SLUG[meta.slug] ?? [],
  ...imagesFor(meta.slug),
  ...videosBySlug[meta.slug],
}));
