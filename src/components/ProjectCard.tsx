import { categoryMeta, roleLabel } from '../data/projects';
import { useLang } from '../useLang';
import type { Project } from '../types';
import { toneOf } from '../tone';
import Arrow from './Arrow';
import DeviceFrame from './DeviceFrame';
import TeamBadge from './TeamBadge';

export default function ProjectCard({
  project,
  onOpen,
  priority = false,
}: {
  project: Project;
  onOpen: () => void;
  priority?: boolean;
}) {
  const { lang, team } = useLang();
  const titleMain = lang === 'en' ? project.title : project.titleKo;
  const meta = [
    project.date,
    lang === 'en' ? (project.contextEn ?? project.context) : project.context,
    project.teamSize ? team(project.teamSize) : null,
  ]
    .filter(Boolean)
    .join(' · ');

  const tone = toneOf(project);

  return (
    <button
      className="group flex h-full w-full cursor-pointer flex-col rounded-3xl text-left"
      onClick={onOpen}
      type="button"
    >
      {/* 기기 목업 타일 — 대표작은 물결선 색, 나머지는 무채색 */}
      <div
        className="relative aspect-5/4 w-full overflow-clip rounded-3xl bg-tile transition-[border-radius] duration-500 group-hover:rounded-[2.75rem]"
        style={tone ? { backgroundColor: tone } : undefined}
      >
        {project.display === 'mobile' ? (
          <div className="absolute top-[11%] left-1/2 w-[56%] -translate-x-1/2 transition-transform duration-500 ease-out group-hover:-translate-y-3">
            <DeviceFrame
              alt={`${project.title} 미리보기`}
              objectPosition="top"
              priority={priority}
              src={project.image}
              variant="mobile"
              video={project.heroVideo}
            />
          </div>
        ) : project.display === 'desktop' ? (
          <div className="absolute inset-x-0 top-[11%] bottom-[9%] flex justify-center transition-transform duration-500 ease-out group-hover:-translate-y-2">
            <DeviceFrame
              alt={`${project.title} 미리보기`}
              className="h-full"
              objectPosition="top"
              priority={priority}
              src={project.image}
              variant="desktop"
              video={project.heroVideo}
            />
          </div>
        ) : (
          <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            <DeviceFrame
              alt={`${project.title} 미리보기`}
              objectPosition="top"
              priority={priority}
              src={project.image}
              variant="default"
              video={project.heroVideo}
            />
          </div>
        )}
      </div>

      <div className="flex w-full flex-1 flex-col pt-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl leading-snug font-extrabold tracking-tight break-keep md:text-[1.375rem]">
            {titleMain}
          </h3>
          <span className="mt-1">
            <Arrow />
          </span>
        </div>
        <p className="mt-2 line-clamp-2 text-base leading-relaxed text-mute break-keep">
          {lang === 'en' ? project.descriptionEn : project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.highlight ? (
            <span className="tag" style={{ backgroundColor: tone }}>
              {lang === 'en'
                ? (project.highlightEn ?? project.highlight)
                : project.highlight}
            </span>
          ) : null}
          <TeamBadge project={project} />
          {project.categories.map((cat) => (
            <span className="tag" key={cat}>
              {lang === 'en'
                ? categoryMeta[cat].label
                : categoryMeta[cat].labelKo}
            </span>
          ))}
        </div>
        <p className="mt-3 text-sm text-mute">
          {roleLabel(project.role, lang)} · {meta}
        </p>
      </div>
    </button>
  );
}
