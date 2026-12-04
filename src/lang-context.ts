import { createContext } from 'react';
import type { Lang, StringKey } from './i18n';

export type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggle: () => void;
  t: (key: StringKey) => string;
  /** 지금 언어가 아닌 쪽 문구 — 언어를 바꿔도 높이가 안 변하게 자리 잡을 때 */
  tOther: (key: StringKey) => string;
  /** 팀 규모 문구 */
  team: (size: number) => string;
};

export const LangContext = createContext<LangContextValue | null>(null);
