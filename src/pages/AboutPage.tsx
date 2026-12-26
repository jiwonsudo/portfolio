import { useState } from 'react';
import { trackEvent } from '../analytics';
import Footer from '../components/Footer';
import Highlights from '../components/Highlights';
import ImageModal from '../components/ImageModal';
import Timeline, { Section } from '../components/Timeline';
import type { Cert } from '../data/certImages';
import { projectList } from '../data/projects';
import {
  awards,
  credentials,
  educations,
  experiences,
  openSource,
  profile,
  type Credential,
} from '../data/profile';
import { techCategoryOrder, techMeta } from '../data/techMeta';
import { useLang } from '../useLang';
import ProfileAvatar from '../components/ProfileAvatar';
import StableText from '../components/StableText';

// Footer·Home과 동일한 순서로 통일
const socials = [
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'Blog', href: profile.blog },
];

export default function AboutPage() {
  const { lang, t } = useLang();
  const [openCert, setOpenCert] = useState<Cert | null>(null);

  // Tech & Tools는 프로젝트에서 실제 쓰인 스택을 자동으로 모은다 (추가 시 자동 반영).
  const stacks = Array.from(
    new Set(projectList.flatMap((project) => project.stack)),
  );

  // 용도(category)별로 묶고, techMeta에 없는 스택은 '기타' 그룹으로 모은다.
  const grouped = techCategoryOrder
    .map((category) => ({
      category: category as string,
      items: stacks.filter((stack) => techMeta[stack]?.category === category),
    }))
    .filter((group) => group.items.length > 0);
  const etc = stacks.filter((stack) => !techMeta[stack]);
  const groups = etc.length
    ? [...grouped, { category: '기타', items: etc }]
    : grouped;

  const credentialRow = (c: Credential) => {
    const score = c.kindEn === 'Language';
    const training = c.kindEn === 'Training';
    const [when, confirm] = score
      ? [lang === 'en' ? 'taken' : '응시', t('about.scoreConfirm')]
      : training
        ? [lang === 'en' ? 'completed' : '이수', t('about.completionConfirm')]
        : [lang === 'en' ? 'earned' : '취득', t('about.licenseConfirm')];
    return (
      <li
        className="grid gap-x-8 gap-y-1 border-b border-line py-4 first:pt-1 last:border-0 sm:grid-cols-[11rem_1fr_auto] sm:items-baseline"
        key={c.name}
      >
        <span className="text-[15px] text-mute tabular-nums">
          {c.date} {when}
        </span>
        <span className="text-lg leading-snug font-bold break-keep">
          {lang === 'en' ? (c.nameEn ?? c.name) : c.name} {c.detail}
        </span>
        {c.cert ? (
          <button
            className="btn-sm mt-1 justify-self-start"
            onClick={() => setOpenCert(c.cert!)}
            type="button"
          >
            {confirm}
          </button>
        ) : null}
      </li>
    );
  };

  return (
    <main className="min-h-svh">
      <div className="mx-auto w-full max-w-[85rem] px-5 pt-28 pb-28 md:px-10 md:pt-36">
        <header className="flex flex-col gap-8 md:flex-row md:items-start md:gap-14">
          <ProfileAvatar alt={lang === 'en' ? profile.name : profile.nameKo} />
          <div className="min-w-0 flex-1">
            <h1 className="text-[clamp(3rem,9vw,7rem)] leading-none font-extrabold tracking-tighter">
              {lang === 'en' ? profile.name : profile.nameKo}
            </h1>
            <p className="mt-6 max-w-[60ch] text-lg leading-[1.75] break-keep">
              <StableText
                current={lang === 'en' ? profile.introEn : profile.intro}
                other={lang === 'en' ? profile.intro : profile.introEn}
              />
            </p>
            <div className="mt-8 flex flex-wrap gap-2.5">
              <a className="btn btn-solid" href={`mailto:${profile.email}`}>
                {t('contact.email')}
              </a>
              {profile.resume ? (
                <a
                  className="btn btn-line"
                  href={profile.resume}
                  onClick={() =>
                    trackEvent('resume-click-about', 'Resume · About')
                  }
                  rel="noreferrer"
                  target="_blank"
                >
                  {t('common.resume')} ↗
                </a>
              ) : null}
              {socials.map((s) => (
                <a
                  className="btn btn-line"
                  href={s.href}
                  key={s.label}
                  rel="noreferrer"
                  target="_blank"
                >
                  {s.label} ↗
                </a>
              ))}
            </div>
          </div>
        </header>

        <Highlights className="mt-20 md:mt-28" compact />

        <div className="mt-20 grid gap-16 md:mt-28 md:gap-20">
          <Timeline entries={experiences} label={t('section.experience')} />
          <Timeline entries={educations} label={t('section.education')} />
          <Timeline entries={awards} label={t('section.awards')} />
          {openSource.length > 0 ? (
            <Timeline entries={openSource} label={t('section.openSource')} />
          ) : null}
          {credentials.length > 0 ? (
            <Section label={t('about.certifications')}>
              <ul>{credentials.map(credentialRow)}</ul>
            </Section>
          ) : null}
          <Section label={t('about.techTitle')}>
            <div>
              <p className="text-[15px] text-mute">{t('about.techHint')}</p>
              <dl className="mt-3">
                {groups.map((group) => (
                  <div
                    className="grid gap-x-8 gap-y-2 border-b border-line py-4 last:border-0 sm:grid-cols-[11rem_1fr]"
                    key={group.category}
                  >
                    <dt className="text-[15px] text-mute">
                      {group.category === '기타'
                        ? t('about.etc')
                        : group.category}
                    </dt>
                    <dd className="flex flex-wrap gap-2">
                      {group.items.map((stack) =>
                        techMeta[stack] ? (
                          <a
                            className="btn-sm"
                            href={techMeta[stack].url}
                            key={stack}
                            rel="noreferrer"
                            target="_blank"
                          >
                            {stack}
                          </a>
                        ) : (
                          <span className="py-1 text-[15px]" key={stack}>
                            {stack}
                          </span>
                        ),
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Section>
        </div>
      </div>

      {openCert ? (
        <ImageModal
          alt={openCert.name}
          onClose={() => setOpenCert(null)}
          src={openCert.src}
        />
      ) : null}
      <Footer />
    </main>
  );
}
