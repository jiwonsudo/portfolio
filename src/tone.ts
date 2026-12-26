import { projectList } from './data/projects';
import type { Project } from './types';

/** 홈 물결선의 네 색. 사이트에서 쓰는 강조색은 이게 전부다. */
export const WAVE = ['#ff5f6d', '#ffa751', '#5b8def', '#8f5bff'];

const featured = projectList.filter((p) => p.featured);

/** 대표 프로젝트에만 물결선 색을 하나씩 준다. 나머지는 무채색 타일. */
export const toneOf = (project: Project) => {
  const i = featured.indexOf(project);
  return i < 0 ? undefined : WAVE[i % WAVE.length];
};
