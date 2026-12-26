import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { trackEvent } from '../analytics';
import Arrow from '../components/Arrow';
import Footer from '../components/Footer';
import Highlights from '../components/Highlights';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import Reveal from '../components/Reveal';
import StableText from '../components/StableText';
import Wave from '../components/Wave';
import { categoryMeta, projectList } from '../data/projects';
import { profile } from '../data/profile';
import { useLang } from '../useLang';
import type { Project } from '../types';
import { WAVE } from '../tone';

// 대표작 4개는 같은 크기로, 그 아래에는 분야가 서로 다른 작업을 목록으로 잇는다.
const featured = projectList.filter((p) => p.featured).slice(0, 4);
const MORE = ['mixy', 'talkstage', 'vpl-engine-sim', 'tlal-drone', 'maechat'];
const more = MORE.flatMap((slug) => projectList.filter((p) => p.slug === slug));

export default function HomePage() {
  const { lang, t, tOther } = useLang();
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <main>
      {/* ── 첫 화면: 제목 · 물결선 · 소개 ── */}
      <section className="flex min-h-svh flex-col justify-between gap-8 overflow-x-clip pt-24 pb-10 md:pt-28">
        <div className="px-5 md:px-10">
          {/* 한/영 제목은 글자 크기가 달라 높이가 다르므로, 두 언어를 겹쳐 두고 높은 쪽에 맞춘다 */}
          <h1 className="mx-auto grid max-w-7xl leading-[1.08] font-extrabold tracking-tighter break-keep">
            {(['ko', 'en'] as const).map((l) => {
              const visible = l === lang;
              const text = visible ? t : tOther;
              return (
                <span
                  aria-hidden={!visible}
                  className={`col-start-1 row-start-1 text-[clamp(2.6rem,9vw,7.5rem)] ${visible ? '' : 'invisible select-none'}`}
                  key={l}
                >
                  {text('home.headline1')}
                  <br />
                  {text('home.headline2')}
                </span>
              );
            })}
          </h1>
        </div>

        <Wave className="h-28 md:h-[clamp(10rem,30svh,20rem)]" id="wave-top" />

        <div className="px-5 md:px-10">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-xl leading-snug font-extrabold tracking-tight break-keep md:text-[1.75rem]">
                {t('home.role')}
              </p>
              <p className="mt-3 text-base leading-relaxed text-mute break-keep md:text-lg">
                <StableText
                  current={t('home.sub')}
                  other={tOther('home.sub')}
                />
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 md:items-end">
              <div className="flex gap-2.5">
                <Link className="btn btn-solid" to="/projects">
                  {t('home.viewProjects')}
                </Link>
                <a className="btn btn-line" href={`mailto:${profile.email}`}>
                  {t('contact.email')}
                </a>
              </div>
              <div className="flex flex-wrap gap-x-5 text-[15px] font-semibold text-mute">
                {[
                  ...(profile.resume
                    ? [
                        {
                          label: t('common.resume'),
                          href: profile.resume,
                          event: 'resume-click-home',
                        },
                      ]
                    : []),
                  { label: 'GitHub', href: profile.github, event: '' },
                  { label: 'LinkedIn', href: profile.linkedin, event: '' },
                  { label: 'Blog', href: profile.blog, event: '' },
                ].map((s) => (
                  <a
                    className="py-1.5 underline-offset-4 hover:text-ink hover:underline"
                    href={s.href}
                    key={s.label}
                    onClick={
                      s.event
                        ? () => trackEvent(s.event, 'Resume · Home')
                        : undefined
                    }
                    rel="noreferrer"
                    target="_blank"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 핵심 성과 ── */}
      <section className="px-5 pt-16 md:px-10 md:pt-28">
        <div className="mx-auto max-w-7xl">
          <h2 className="title-2">{t('home.highlightsTitle')}</h2>
          <Highlights className="mt-8 md:mt-10" />
        </div>
      </section>

      {/* ── 대표 프로젝트 ── */}
      <section className="px-5 pt-24 md:px-10 md:pt-36">
        <div className="mx-auto max-w-7xl">
          <h2 className="title-2">{t('home.featuredTitle')}</h2>
          <div className="mt-8 grid gap-x-6 gap-y-14 md:mt-10 md:grid-cols-2">
            {featured.map((project, i) => (
              <Reveal delay={(i % 2) * 90} key={project.slug}>
                <ProjectCard
                  onOpen={() => setSelected(project)}
                  project={project}
                />
              </Reveal>
            ))}
          </div>

          <ul className="mt-20 border-t border-ink md:mt-28">
            {more.map((project, i) => (
              <li className="border-b border-line" key={project.slug}>
                <button
                  className="work-row group"
                  onClick={() => setSelected(project)}
                  style={{ '--c': WAVE[i % WAVE.length] } as CSSProperties}
                  type="button"
                >
                  <span className="text-xl font-bold break-keep md:text-2xl">
                    {lang === 'en' ? project.title : project.titleKo}
                  </span>
                  <span className="text-[15px] text-mute md:text-base">
                    {project.categories
                      .map(
                        (c) =>
                          categoryMeta[c][lang === 'en' ? 'label' : 'labelKo'],
                      )
                      .join(', ')}
                  </span>
                  <Arrow />
                </button>
              </li>
            ))}
          </ul>
          <Link className="btn btn-line mt-10" to="/projects">
            {t('home.allProjects')}
          </Link>
        </div>
      </section>

      {/* ── 연락 ── */}
      <section className="px-5 pt-28 pb-16 md:px-10 md:pt-44 md:pb-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-10">
          <div>
            <h2 className="text-[clamp(2.2rem,6vw,5rem)] leading-[1.1] font-extrabold tracking-tighter break-keep">
              {t('contact.footerTitle')}
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute break-keep">
              {t('contact.ready')}
            </p>
            <a className="btn btn-solid mt-8" href={`mailto:${profile.email}`}>
              {t('contact.email')}
            </a>
          </div>
          <blockquote className="text-[15px] leading-relaxed text-mute break-keep">
            <p>{profile.quote}</p>
            <p>
              {t('contact.quoteMeaning')}, {t('contact.quoteAuthor')}
            </p>
          </blockquote>
        </div>
      </section>

      <Wave className="mb-20 h-28 md:mb-28 md:h-56" id="wave-end" />

      <Footer />

      {selected ? (
        <ProjectModal onClose={() => setSelected(null)} project={selected} />
      ) : null}
    </main>
  );
}
