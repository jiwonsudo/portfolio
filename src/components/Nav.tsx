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
  const next: Lang = lang === 'ko' ? 'en' : 'ko';

  return (
    <header className="vt-nav fixed inset-x-0 top-0 z-50 bg-paper px-5 md:px-10">
      <nav
        aria-label="주요 내비게이션"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4"
      >
        <NavLink
          className="shrink-0 text-xl font-black tracking-tight md:text-2xl"
          to="/"
        >
          Jiwon
        </NavLink>
        <div className="flex items-center gap-4 text-[15px] font-semibold sm:gap-7">
          {links.map((link) => (
            <NavLink
              className={({ isActive }) =>
                `relative py-2 transition-colors ${
                  isActive ? 'text-ink' : 'text-mute hover:text-ink'
                }`
              }
              end={link.to === '/'}
              key={link.to}
              to={link.to}
            >
              {({ isActive }) => (
                <>
                  {lang === 'en' ? link.labelEn : link.labelKo}
                  {/* 밑줄은 따로 그려서 페이지를 옮길 때 다음 메뉴로 미끄러지게 */}
                  {isActive ? (
                    <span
                      aria-hidden
                      className="vt-nav-pill absolute inset-x-0 -bottom-0.5 h-1 rounded-full bg-[linear-gradient(90deg,#ff5f6d,#ffa751,#5b8def,#8f5bff)]"
                    />
                  ) : null}
                </>
              )}
            </NavLink>
          ))}
          <button
            aria-label={lang === 'ko' ? 'Switch to English' : '한국어로 보기'}
            className="w-8 py-2 text-right text-mute transition-colors hover:text-ink"
            onClick={() => setLang(next)}
            type="button"
          >
            {next.toUpperCase()}
          </button>
        </div>
      </nav>
    </header>
  );
}
