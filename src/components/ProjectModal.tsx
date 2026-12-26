import { useEffect, useRef, useState } from 'react';
import { categoryMeta, roleLabel, roleMeta } from '../data/projects';
import { useLang } from '../useLang';
import type { Project } from '../types';
import { toneOf } from '../tone';
import TeamBadge from './TeamBadge';
import { reducedMotion, useAnimatedClose } from '../motion';

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const images =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : project.image
        ? [project.image]
        : [];
  // 영상이 있으면 첫 장으로 보여 준다
  const slides = project.video ? [project.video, ...images] : images;

  const { lang, t, team } = useLang();
  const [index, setIndex] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const { closing, close } = useAnimatedClose(onClose);

  const go = (delta: number) =>
    setIndex((prev) => (prev + delta + slides.length) % slides.length);

  // ESC 닫기 + 배경 스크롤 잠금 + 포커스 트랩 + 열릴 때/닫힐 때 포커스 관리
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close();
        return;
      }
      // 영상에 포커스가 있으면 화살표는 영상 탐색에 양보한다
      if (e.target instanceof HTMLVideoElement && e.key !== 'Tab') return;
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'Tab' && panelRef.current) {
        // 포커스가 모달 밖으로 나가지 않게 가둔다
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slides.length]);

  const meta = [
    project.date,
    lang === 'en' ? (project.contextEn ?? project.context) : project.context,
    project.teamSize ? team(project.teamSize) : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <div
      aria-labelledby="project-modal-title"
      aria-modal
      className={`modal-overlay fixed inset-0 z-100 flex items-center justify-center bg-ink/70 p-3 md:p-6 ${closing ? 'is-closing' : ''}`}
      onClick={close}
      role="dialog"
    >
      <div
        className="modal-pop relative flex max-h-[92svh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-paper"
        onClick={(e) => e.stopPropagation()}
        ref={panelRef}
      >
        <button
          aria-label="닫기"
          className="absolute top-4 right-4 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-ink text-lg text-white transition-transform duration-300 hover:rotate-90"
          onClick={close}
          ref={closeRef}
          type="button"
        >
          ✕
        </button>

        <div className="overflow-y-auto">
          {/* 캐러셀 */}
          {slides.length > 0 ? (
            <div
              className="relative flex h-[50svh] items-center justify-center bg-tile"
              style={{ backgroundColor: toneOf(project) }}
            >
              {slides[index] === project.video ? (
                <video
                  aria-label={
                    lang === 'en'
                      ? `${project.title} video`
                      : `${project.title} 소개 영상`
                  }
                  autoPlay={!reducedMotion()}
                  className="img-swap h-full max-w-full object-contain p-4 pb-9"
                  controls
                  key={project.video}
                  loop
                  muted
                  playsInline
                  poster={project.image}
                  src={project.video}
                />
              ) : (
                <img
                  alt={`${project.title} 스크린샷 ${images.indexOf(slides[index]) + 1}`}
                  className="img-swap max-h-full max-w-full object-contain p-4"
                  key={slides[index]}
                  src={slides[index]}
                />
              )}

              {slides.length > 1 ? (
                <>
                  <button
                    aria-label="이전"
                    className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-paper text-xl font-bold transition-transform hover:scale-110"
                    onClick={() => go(-1)}
                    type="button"
                  >
                    ‹
                  </button>
                  <button
                    aria-label="다음"
                    className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-paper text-xl font-bold transition-transform hover:scale-110"
                    onClick={() => go(1)}
                    type="button"
                  >
                    ›
                  </button>
                  <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                    {slides.map((slide, i) => (
                      <button
                        aria-label={`${i + 1}번째 ${slide === project.video ? '영상' : '사진'}`}
                        className="h-2 rounded-full transition-all"
                        key={slide}
                        onClick={() => setIndex(i)}
                        style={{
                          width: i === index ? 20 : 8,
                          backgroundColor:
                            i === index ? '#0e0e0e' : 'rgba(14,14,14,0.3)',
                        }}
                        type="button"
                      />
                    ))}
                  </div>
                </>
              ) : null}
            </div>
          ) : null}

          {/* 본문 */}
          <div className="flex flex-col gap-6 p-6 md:p-10">
            <div>
              <h2
                className="text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.15] font-extrabold tracking-tight break-keep"
                id="project-modal-title"
              >
                {lang === 'en' ? project.title : project.titleKo}
              </h2>
              <p className="mt-2 text-base text-mute">
                {lang === 'en' ? project.titleKo : project.title} ·{' '}
                {roleLabel(project.role, lang)} · {meta}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <TeamBadge project={project} />
              {project.categories.map((cat) => (
                <span className="tag" key={cat}>
                  {lang === 'en'
                    ? categoryMeta[cat].label
                    : categoryMeta[cat].labelKo}
                </span>
              ))}
            </div>

            {project.githubUrl || project.demoUrl ? (
              <div className="flex flex-wrap gap-2.5">
                {project.demoUrl ? (
                  <a
                    className="btn btn-solid"
                    href={project.demoUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {project.demoLabel ?? 'Demo'} ↗
                  </a>
                ) : null}
                {project.githubUrl ? (
                  <a
                    className="btn btn-line"
                    href={project.githubUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Code ↗
                  </a>
                ) : null}
              </div>
            ) : null}

            {project.roles.length > 0 ? (
              <div className="border-t border-line pt-5">
                <h3 className="text-base font-bold">
                  {lang === 'en' ? 'My role' : '맡은 역할'}
                </h3>
                <p className="mt-1 text-base text-mute">
                  {project.roles.map((r) => roleMeta[r][lang]).join(', ')}
                </p>
              </div>
            ) : null}

            {project.contribution ? (
              <div>
                <h3 className="text-base font-bold">
                  {t('modal.contribution')}
                </h3>
                <p className="mt-1 text-base leading-relaxed break-keep">
                  {lang === 'en'
                    ? (project.contributionEn ?? project.contribution)
                    : project.contribution}
                </p>
              </div>
            ) : null}

            <p className="max-w-[68ch] text-base leading-[1.8] whitespace-pre-line break-keep">
              {lang === 'en'
                ? (project.detailEn ?? project.descriptionEn)
                : (project.detail ?? project.description)}
            </p>

            <div className="border-t border-line pt-5">
              <h3 className="text-base font-bold">{t('about.techTitle')}</h3>
              <p className="mt-1 text-base leading-relaxed text-mute">
                {project.stack.join(', ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
