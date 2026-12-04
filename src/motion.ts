import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

export const reducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * 상태 변경을 View Transition으로 감싸 이전/다음 화면이 부드럽게 이어지게 한다.
 * kind는 <html data-vt>로 붙어서 CSS가 전환 종류별로 다른 모션을 쓰게 한다.
 * 지원하지 않는 브라우저·모션 줄이기 설정에서는 그냥 바로 바꾼다.
 */
export function withViewTransition(update: () => void, kind: 'lang' | 'grid') {
  if (!document.startViewTransition || reducedMotion()) {
    update();
    return;
  }
  const root = document.documentElement;
  root.dataset.vt = kind;
  const vt = document.startViewTransition(() => flushSync(update));
  vt.finished.finally(() => {
    if (root.dataset.vt === kind) delete root.dataset.vt;
  });
}

/** 모달을 바로 없애지 않고 닫히는 모션(약 180ms)을 보여 준 뒤 onClose를 부른다. */
export function useAnimatedClose(onClose: () => void, ms = 180) {
  const [closing, setClosing] = useState(false);
  const onCloseRef = useRef(onClose);
  const pending = useRef(false);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const close = useCallback(() => {
    if (pending.current) return;
    pending.current = true;
    if (reducedMotion()) {
      onCloseRef.current();
      return;
    }
    setClosing(true);
    window.setTimeout(() => onCloseRef.current(), ms);
  }, [ms]);

  return { closing, close };
}

/**
 * 사이트 안 링크를 누르면 페이지가 툭 바뀌지 않고 View Transition으로 이어지게 한다.
 * 링크마다 손대지 않도록 문서 전체 클릭을 캡처 단계에서 가로채 같은 경로로 이동시킨다.
 * (BrowserRouter는 useTransitions={false}라 flushSync 안에서 바로 그려진다.)
 */
export function usePageTransitions(
  navigate: (to: string) => void,
  basename: string,
) {
  useEffect(() => {
    if (!document.startViewTransition) return;
    const base = basename.replace(/\/$/, '');

    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        reducedMotion()
      )
        return;
      const a = (e.target as Element | null)?.closest?.('a[href]');
      if (!(a instanceof HTMLAnchorElement)) return;
      if (a.target && a.target !== '_self') return;
      if (a.hasAttribute('download')) return;
      const url = new URL(a.href);
      if (url.origin !== location.origin) return;
      if (!url.pathname.startsWith(base + '/') && url.pathname !== base) return;
      if (url.hash && url.pathname === location.pathname) return;
      const to = url.pathname.slice(base.length) || '/';
      if (url.pathname === location.pathname && !url.search) {
        // 지금 있는 페이지 링크는 다시 그리지 않고 맨 위로만 부드럽게
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      e.preventDefault();
      delete document.documentElement.dataset.vt;
      document.startViewTransition(() =>
        flushSync(() => navigate(to + url.search + url.hash)),
      );
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [navigate, basename]);
}
