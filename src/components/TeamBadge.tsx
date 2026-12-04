import { isTeamProject } from '../data/projects';
import { useLang } from '../useLang';
import type { Project } from '../types';

/**
 * 팀 / 개인 프로젝트 표시. 협업을 강조하려고 팀은 채운 파랑 + 인원,
 * 개인은 옅은 테두리로 한 단계 낮춘다. 태그 줄 맨 앞에 둔다.
 */
export default function TeamBadge({ project }: { project: Project }) {
  const { lang } = useLang();
  const team = isTeamProject(project);

  if (team) {
    const size = project.teamSize
      ? lang === 'en'
        ? ` · ${project.teamSize}`
        : ` · ${project.teamSize}인`
      : '';
    return (
      <span className="rounded-md bg-[#2563eb] px-2 py-0.5 text-[11px] font-bold whitespace-nowrap text-white">
        {lang === 'en' ? 'Team project' : '팀 프로젝트'}
        {size}
      </span>
    );
  }

  return (
    <span className="rounded-md border border-neutral-300 bg-white/90 px-2 py-0.5 text-[11px] font-medium whitespace-nowrap text-neutral-500">
      {lang === 'en' ? 'Solo project' : '개인 프로젝트'}
    </span>
  );
}
