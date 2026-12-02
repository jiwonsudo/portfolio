import { highlights } from '../data/profile';
import { useLang } from '../useLang';
import Reveal from './Reveal';

/** 핵심 성과 하이라이트 카드 그리드 (About·Home 공용) */
export default function Highlights({
  className = '',
  cols = 4,
  size = 'md',
}: {
  className?: string;
  /** 데스크톱 열 수 (2 → 2x2, 4 → 한 줄) */
  cols?: 2 | 4;
  size?: 'md' | 'lg';
}) {
  const { lang } = useLang();
  const lg = size === 'lg';
  const grid = cols === 2 ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-4';

  return (
    <div className={`grid ${grid} gap-3 md:gap-4 ${className}`}>
      {highlights.map((h, i) => (
        <Reveal
          className={`rounded-xl border border-neutral-200 bg-white shadow-sm ${lg ? 'p-6 md:p-7' : 'p-5'}`}
          delay={i * 90}
          key={h.label}
        >
          <p
            className={`font-extrabold tracking-tight whitespace-nowrap text-neutral-900 tabular-nums ${lg ? 'text-3xl leading-none md:text-[2.6rem]' : 'text-2xl leading-tight md:text-3xl'}`}
          >
            {lang === 'en' ? h.valueEn : h.value}
          </p>
          <p
            className={`mt-3 font-extrabold break-keep wrap-break-word text-neutral-900 ${lg ? 'text-base md:text-lg' : 'text-sm'}`}
          >
            {lang === 'en' ? h.labelEn : h.label}
          </p>
          <p
            className={`mt-0.5 break-keep wrap-break-word text-neutral-600 ${lg ? 'text-sm' : 'text-xs'}`}
          >
            {lang === 'en' ? h.subEn : h.sub}
          </p>
        </Reveal>
      ))}
    </div>
  );
}
