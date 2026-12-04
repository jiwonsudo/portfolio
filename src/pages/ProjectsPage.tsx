import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import Footer from '../components/Footer';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import Reveal from '../components/Reveal';
import {
  categoryMeta,
  dateSortKey,
  isTeamProject,
  projectList,
  roleMeta,
  roleOrder,
} from '../data/projects';
import { withViewTransition } from '../motion';
import { useLang } from '../useLang';
import type { Project, ProjectCategory, RoleTag } from '../types';

type RoleFilter = `r:${RoleTag}`;
type Filter = 'All' | ProjectCategory | 'Team' | 'Solo' | RoleFilter;

const isRole = (f: Filter): f is RoleFilter => f.startsWith('r:');
const roleOf = (f: RoleFilter) => f.slice(2) as RoleTag;
type Group = 'all' | 'field' | 'role' | 'mode';

// 큰 목차(묶음) → 세부 목차. 묶음을 고르면 그 아래에 세부 항목이 열린다.
const GROUPS: {
  key: Exclude<Group, 'all'>;
  ko: string;
  en: string;
  items: Filter[];
}[] = [
  {
    key: 'field',
    ko: '분야',
    en: 'Field',
    items: ['Web', 'Backend', 'App', 'AI', 'Embedded', 'Simulation'],
  },
  {
    key: 'role',
    ko: '맡은 역할',
    en: 'My role',
    items: roleOrder.map((r) => `r:${r}` as RoleFilter),
  },
  { key: 'mode', ko: '진행 방식', en: 'Team / Solo', items: ['Team', 'Solo'] },
];

const matches = (project: Project, filter: Filter) =>
  filter === 'All'
    ? true
    : isRole(filter)
      ? project.roles.includes(roleOf(filter))
      : filter === 'Team'
        ? isTeamProject(project)
        : filter === 'Solo'
          ? !isTeamProject(project)
          : project.categories.includes(filter);

const filterColor = (filter: Filter) =>
  filter === 'All'
    ? '#171717'
    : isRole(filter)
      ? roleMeta[roleOf(filter)].color
      : filter === 'Team'
        ? '#2563eb'
        : filter === 'Solo'
          ? '#525252'
          : categoryMeta[filter].color;
type SortOrder = 'newest' | 'oldest';

const BATCH = 6; // 한 번에 노출/추가할 카드 수

export default function ProjectsPage() {
  const { t, lang } = useLang();
  const [filter, setFilter] = useState<Filter>('All');
  const [group, setGroup] = useState<Group>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');
  const [selected, setSelected] = useState<Project | null>(null);
  const [visible, setVisible] = useState(BATCH);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const counts = useMemo(() => {
    const all: Filter[] = ['All', ...GROUPS.flatMap((g) => g.items)];
    return Object.fromEntries(
      all.map((f) => [f, projectList.filter((p) => matches(p, f)).length]),
    ) as Record<Filter, number>;
  }, []);

  const tabLabel = (key: Filter) =>
    key === 'All'
      ? t('filter.all')
      : isRole(key)
        ? roleMeta[roleOf(key)][lang]
        : key === 'Team'
          ? lang === 'en'
            ? 'Team project'
            : '팀 프로젝트'
          : key === 'Solo'
            ? lang === 'en'
              ? 'Solo project'
              : '개인 프로젝트'
            : lang === 'en'
              ? categoryMeta[key].label
              : categoryMeta[key].labelKo;

  const openGroup = GROUPS.find((g) => g.key === group);

  // 필터·정렬이 바뀌면 카드가 사라졌다 나타나는 대신 새 자리로 미끄러지게
  const pickGroup = (next: Group) =>
    withViewTransition(() => {
      // 같은 묶음을 다시 누르면 닫고 전체로
      setGroup(next === group ? 'all' : next);
      setFilter('All');
    }, 'grid');
  const pickFilter = (next: Filter) =>
    withViewTransition(() => setFilter(next), 'grid');
  const pickOrder = (next: SortOrder) =>
    withViewTransition(() => setSortOrder(next), 'grid');

  const filtered = projectList.filter((project) => matches(project, filter));

  // featured는 항상 맨 위 고정(그 안에서는 data/projects.ts 배열 순서 그대로),
  // 그 외엔 선택한 순서(date)대로 정렬
  const sorted = [...filtered].sort((a, b) => {
    if (Boolean(a.featured) !== Boolean(b.featured)) {
      return a.featured ? -1 : 1;
    }
    if (a.featured && b.featured) {
      return projectList.indexOf(a) - projectList.indexOf(b);
    }
    const diff = dateSortKey(a.date) - dateSortKey(b.date);
    return sortOrder === 'newest' ? -diff : diff;
  });

  // 필터/정렬이 바뀌면 렌더 중에 처음 배치로 리셋 (effect 없이)
  const viewKey = `${filter}|${sortOrder}`;
  const [prevKey, setPrevKey] = useState(viewKey);
  if (viewKey !== prevKey) {
    setPrevKey(viewKey);
    setVisible(BATCH);
  }

  // 무한 스크롤 — 데이터가 번들에 있어 즉시 붙일 수 있으므로, 화면 도달 한참 전
  // (약 1.2화면 위)에서 다음 배치를 미리 로드해 스크롤 중 끊김이 없게 한다.
  const hasMore = visible < sorted.length;
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible((v) => Math.min(v + BATCH, sorted.length));
        }
      },
      { rootMargin: '1200px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, sorted.length]);

  const shown = sorted.slice(0, visible);

  return (
    <main className="min-h-svh bg-white text-neutral-900">
      <section className="mx-auto w-full max-w-6xl px-5 pt-32 pb-20 md:px-10 md:pt-40">
        <Reveal>
          <h1 className="text-[clamp(2.8rem,9vw,5.5rem)] leading-none font-extrabold text-neutral-900">
            {t('projects.works')}
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-neutral-500 md:text-base">
            {t('projects.intro')}
          </p>
        </Reveal>

        {/* 카테고리 필터 + 정렬 */}
        <div className="mt-12 flex flex-wrap items-start justify-between gap-4">
          <div className="flex w-full min-w-0 flex-col gap-3 md:w-auto md:flex-1">
            {/* 큰 목차: 전체 · 분야 · 맡은 역할 · 진행 방식 */}
            <div className="flex flex-wrap gap-2" role="group">
              <button
                aria-pressed={group === 'all'}
                className={`inline-flex h-9 items-center gap-1.5 rounded-full border-[1.5px] px-3.5 text-xs font-bold transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 ${
                  group === 'all'
                    ? 'border-neutral-900 bg-neutral-900 text-white'
                    : 'border-neutral-200 text-neutral-600 hover:border-neutral-400'
                }`}
                onClick={() => pickGroup('all')}
                type="button"
              >
                {t('filter.all')}
                <span className="opacity-60">{counts.All}</span>
              </button>
              {GROUPS.map((g) => {
                const open = group === g.key;
                const picked =
                  open && filter !== 'All' ? tabLabel(filter) : null;
                return (
                  <button
                    aria-expanded={open}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-full border-[1.5px] px-3.5 text-xs font-bold transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 ${
                      open
                        ? 'border-neutral-900 bg-neutral-900 text-white'
                        : 'border-neutral-200 text-neutral-600 hover:border-neutral-400'
                    }`}
                    key={g.key}
                    onClick={() => pickGroup(g.key)}
                    type="button"
                  >
                    {lang === 'en' ? g.en : g.ko}
                    {picked ? (
                      <span className="opacity-70">· {picked}</span>
                    ) : null}
                    <svg
                      aria-hidden
                      className={`h-3 w-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      viewBox="0 0 12 12"
                    >
                      <path d="M3 4.5 6 7.5 9 4.5" />
                    </svg>
                  </button>
                );
              })}
            </div>

            {/* 세부 목차 — 고른 묶음의 항목만. 다시 누르면 선택 해제 */}
            {openGroup ? (
              <div
                className="sub-in flex flex-wrap gap-2 rounded-2xl border border-neutral-200 bg-neutral-50 p-2"
                key={openGroup.key}
                role="group"
              >
                {openGroup.items.map((item) => {
                  const active = filter === item;
                  const c = filterColor(item);
                  return (
                    <button
                      aria-pressed={active}
                      className="inline-flex h-9 items-center gap-1.5 rounded-full border-[1.5px] px-3.5 text-xs font-bold transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                      key={item}
                      onClick={() => pickFilter(active ? 'All' : item)}
                      style={
                        active
                          ? {
                              backgroundColor: c,
                              borderColor: c,
                              color: '#fff',
                            }
                          : {
                              backgroundColor: '#fff',
                              borderColor: '#e5e5e5',
                              color: '#525252',
                            }
                      }
                      type="button"
                    >
                      {tabLabel(item)}
                      <span className={active ? 'opacity-70' : 'opacity-50'}>
                        {counts[item]}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>

          <div className="flex gap-0.5 rounded-full border-[1.5px] border-neutral-200 bg-white p-0.5">
            {(['newest', 'oldest'] as const).map((order) => (
              <button
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 ${
                  sortOrder === order
                    ? 'bg-neutral-900 text-white'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
                key={order}
                onClick={() => pickOrder(order)}
                type="button"
              >
                {order === 'newest' ? t('sort.newest') : t('sort.oldest')}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 inline-flex items-center gap-2 rounded-md bg-neutral-100 px-3 py-2 text-xs font-medium text-neutral-600">
          <span aria-hidden>👆</span>
          {t('projects.hint')}
        </p>

        <h2 className="sr-only">
          {lang === 'en' ? 'Project list' : '프로젝트 목록'}
        </h2>
        <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((project, i) => (
            <Reveal
              className="vt-card h-full"
              delay={(i % 3) * 80}
              key={project.slug}
              style={{ '--vt-name': `pc-${project.slug}` } as CSSProperties}
            >
              <ProjectCard
                onOpen={() => setSelected(project)}
                priority={i < 3}
                project={project}
              />
            </Reveal>
          ))}
        </div>

        {/* 무한 스크롤 트리거 */}
        {hasMore ? <div aria-hidden className="h-1" ref={sentinelRef} /> : null}
      </section>

      <Footer />

      {selected ? (
        <ProjectModal onClose={() => setSelected(null)} project={selected} />
      ) : null}
    </main>
  );
}
