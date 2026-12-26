import { trackEvent } from '../analytics';
import { profile } from '../data/profile';
import { useLang } from '../useLang';

// 요일별 멘트 (index = new Date().getDay(), 0=일 ~ 6=토)
const DAY_MESSAGES = {
  ko: [
    '오늘은 일요일, 여유롭게. 내일을 위해 재충전해요',
    '오늘은 월요일이네요. 한 주의 시작, 가볍게 가봅시다',
    '오늘은 화요일, 이제 리듬 타는 중. 오늘도 화이팅!',
    '오늘은 수요일, 절반 왔어요. 조금만 더 힘내요!',
    '오늘은 목요일, 주말이 보이기 시작해요. 화이팅!',
    '오늘은 불금이네요! 오늘만 버티면 주말, 화이팅',
    '오늘은 토요일, 푹 쉬면서 재충전하세요',
  ],
  en: [
    'Today is Sunday — take it easy and recharge for tomorrow',
    "Today is Monday — new week, let's ease into it",
    'Today is Tuesday — finding the rhythm. You got this!',
    'Today is Wednesday — halfway there. Keep pushing!',
    "Today is Thursday — the weekend's in sight. Hang in there!",
    "Today is Friday! Push through today and it's the weekend",
    'Today is Saturday — rest up and recharge',
  ],
};

export default function Footer() {
  const { t, lang } = useLang();
  const dayMessage = (lang === 'en' ? DAY_MESSAGES.en : DAY_MESSAGES.ko)[
    new Date().getDay()
  ];

  const links = [
    ...(profile.resume
      ? [{ label: t('common.resume'), href: profile.resume, resume: true }]
      : []),
    { label: 'GitHub', href: profile.github },
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'Blog', href: profile.blog },
  ];

  return (
    <footer className="px-5 pb-10 md:px-10">
      <div className="mx-auto w-full max-w-7xl border-t border-ink pt-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-baseline md:justify-between">
          <p className="text-base font-semibold break-keep">{dayMessage}</p>
          <ul className="flex flex-wrap gap-x-6 text-base font-semibold">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  className="inline-block py-2 underline-offset-4 hover:underline"
                  href={link.href}
                  onClick={
                    'resume' in link
                      ? () =>
                          trackEvent('resume-click-footer', 'Resume · Footer')
                      : undefined
                  }
                  rel="noreferrer"
                  target="_blank"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-12 flex flex-wrap justify-between items-center gap-x-6 text-sm text-mute">
          <a className="py-1.5 hover:text-ink" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <p>
            © {new Date().getFullYear()}. {profile.name} all rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
