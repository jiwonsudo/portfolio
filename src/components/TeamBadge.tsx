import { isTeamProject } from '../data/projects';
import { useLang } from '../useLang';
import type { Project } from '../types';

/**
 * 팀 / 개인 프로젝트 표시. 협업을 강조하려고 팀은 검게 채우고 인원을 붙이고,
 * 개인은 옅은 바탕으로 한 단계 낮춘다. 태그 줄 맨 앞에 둔다.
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
      <span className="tag tag-ink">
        {lang === 'en' ? 'Team project' : '팀 프로젝트'}
        {size}
      </span>
    );
  }

  return (
    <span className="tag">
      {lang === 'en' ? 'Solo project' : '개인 프로젝트'}
    </span>
  );
}
