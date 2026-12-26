import { Link } from 'react-router-dom';
import Wave from '../components/Wave';
import { useLang } from '../useLang';

export default function NotFound() {
  const { t } = useLang();

  return (
    <main className="flex min-h-svh flex-col justify-center gap-10 overflow-x-clip pt-16">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-10">
        <h1 className="text-[clamp(5rem,20vw,14rem)] leading-none font-extrabold tracking-tighter">
          404
        </h1>
        <p className="mt-4 text-lg font-semibold">{t('notfound.msg')}</p>
        <Link className="btn btn-solid mt-8" to="/">
          {t('notfound.home')}
        </Link>
      </div>
      <Wave className="h-28 md:h-56" id="wave-404" />
    </main>
  );
}
