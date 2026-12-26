import { useState, type ReactNode } from 'react';
import type { Cert } from '../data/certImages';
import type { TimelineEntry } from '../data/profile';
import { useLang } from '../useLang';
import ImageModal from './ImageModal';

/** 왼쪽에 제목, 오른쪽에 내용을 두는 프로필의 한 단락 */
export function Section({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <section className="grid gap-x-10 gap-y-3 border-t border-ink pt-5 md:grid-cols-[3fr_9fr]">
      <h2 className="text-xl font-extrabold tracking-tight md:text-2xl">
        {label}
      </h2>
      {children}
    </section>
  );
}

export default function Timeline({
  entries,
  label,
}: {
  entries: TimelineEntry[];
  label: string;
}) {
  const { lang, t } = useLang();
  const [openCert, setOpenCert] = useState<Cert | null>(null);

  return (
    <Section label={label}>
      <ul>
        {entries.map((entry) => (
          <li
            className="grid gap-x-8 gap-y-1 border-b border-line py-4 first:pt-1 last:border-0 sm:grid-cols-[11rem_1fr_auto] sm:items-baseline"
            key={`${entry.period}-${entry.title}`}
          >
            <span className="text-[15px] text-mute tabular-nums">
              {entry.period}
            </span>
            <span className="text-lg leading-snug font-bold break-keep">
              {lang === 'en' ? entry.titleEn : entry.title}
            </span>
            {entry.cert ? (
              <button
                className="btn-sm mt-1 justify-self-start"
                onClick={() => setOpenCert(entry.cert!)}
                type="button"
              >
                {t('about.certConfirm')}
              </button>
            ) : entry.link ? (
              <a
                className="btn-sm mt-1 justify-self-start"
                href={entry.link.href}
                rel="noreferrer"
                target="_blank"
              >
                {entry.link.label} ↗
              </a>
            ) : null}
          </li>
        ))}
      </ul>

      {openCert ? (
        <ImageModal
          alt={openCert.name}
          onClose={() => setOpenCert(null)}
          src={openCert.src}
        />
      ) : null}
    </Section>
  );
}
