import { NavLink } from 'react-router-dom';
import type { Lang } from '../i18n';
import { useLang } from '../useLang';

const links = [
  { labelKo: '홈', labelEn: 'Home', to: '/' },
  { labelKo: '프로필', labelEn: 'About', to: '/about' },
  { labelKo: '프로젝트', labelEn: 'Projects', to: '/projects' },
];

export default function Nav() {
  const { lang, setLang } = useLang();

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4">
      {/* 글래스모피즘 바 — 반투명 + backdrop blur로 어떤 배경 위에서도 가독성 확보 */}
      <nav
        aria-label="주요 내비게이션"
        className="vt-nav mx-auto mt-3 flex max-w-6xl items-center justify-between gap-3 rounded-xl border border-white/50 bg-white/60 px-4 py-2.5 shadow-sm shadow-black/5 backdrop-blur-md md:px-8"
      >
        <NavLink
          className="shrink-0 rounded-md text-base font-semibold tracking-tight text-neutral-900 focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 focus-visible:outline-none md:text-lg"
          to="/"
        >
          Jiwon
        </NavLink>
        <div className="flex items-center gap-1 text-[13px] font-medium sm:gap-1.5 sm:text-sm">
          {links.map((link) => (
            <NavLink
              className={({ isActive }) =>
                `relative isolate rounded-full px-2.5 py-1.5 transition-colors focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 focus-visible:outline-none sm:px-3 ${
                  isActive
                    ? 'text-neutral-900'
                    : 'text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900'
                }`
              }
              end={link.to === '/'}
              key={link.to}
              to={link.to}
            >
              {({ isActive }) => (
                <>
                  {/* 활성 배경은 따로 그려서 페이지를 옮길 때 다음 메뉴로 미끄러지게 */}
                  {isActive ? (
                    <span
                      aria-hidden
                      className="vt-nav-pill absolute inset-0 -z-10 rounded-full bg-neutral-100"
                    />
                  ) : null}
                  {lang === 'en' ? link.labelEn : link.labelKo}
                </>
              )}
            </NavLink>
          ))}

          {/* 언어 토글 */}
          <div
            aria-label="Language"
            className="ml-1 flex shrink-0 items-center gap-0.5 rounded-full border border-neutral-200 bg-white p-0.5 text-xs"
            role="group"
          >
            {(['ko', 'en'] as Lang[]).map((l) => (
              <button
                aria-pressed={lang === l}
                className={`rounded-full px-2 py-1 font-bold transition-colors focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:outline-none sm:px-2.5 ${
                  lang === l
                    ? 'bg-neutral-900 text-white'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
                key={l}
                onClick={() => setLang(l)}
                type="button"
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
