import { highlights } from '../data/profile';
import { useLang } from '../useLang';
import Reveal from './Reveal';

/** 핵심 성과 — 큰 숫자와 얇은 선으로만 나눈 목록 (About·Home 공용) */
export default function Highlights({
  className = '',
  compact = false,
}: {
  className?: string;
  /** 프로필에서는 한 줄에 네 칸으로 작게 */
  compact?: boolean;
}) {
  const { lang } = useLang();
  const en = lang === 'en';

  if (compact)
    return (
      <dl
        className={`grid grid-cols-2 gap-x-6 gap-y-8 border-t border-ink pt-6 md:grid-cols-4 ${className}`}
      >
        {highlights.map((h) => (
          <div key={h.label}>
            <dt className="text-3xl font-extrabold tracking-tight md:text-4xl">
              {en ? h.valueEn : h.value}
            </dt>
            <dd className="mt-2 text-base font-bold break-keep">
              {en ? h.labelEn : h.label}
            </dd>
            <dd className="mt-0.5 text-sm text-mute break-keep">
              {en ? h.subEn : h.sub}
            </dd>
          </div>
        ))}
      </dl>
    );

  return (
    <dl className={`border-t border-ink ${className}`}>
      {highlights.map((h) => (
        <Reveal
          className="grid items-baseline gap-x-8 gap-y-2 border-b border-line py-6 md:grid-cols-[5fr_7fr] md:py-8"
          key={h.label}
        >
          <dt className="text-[clamp(2.75rem,6.5vw,5.5rem)] leading-none font-extrabold tracking-tighter whitespace-nowrap tabular-nums">
            {en ? h.valueEn : h.value}
          </dt>
          <dd className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-8">
            <span className="text-xl font-bold break-keep md:text-2xl">
              {en ? h.labelEn : h.label}
            </span>
            <span className="text-base text-mute break-keep md:text-right">
              {en ? h.subEn : h.sub}
            </span>
          </dd>
        </Reveal>
      ))}
    </dl>
  );
}
