import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';

/**
 * 스크롤로 화면에 들어오면 아래에서 떠오르며 fade-in 되는 래퍼.
 * 페이지를 열 때 이미 보이는 자리에 있으면 모션 없이 바로 보인다 —
 * 페이지 전환 모션과 겹쳐 같은 내용이 두 번 나타나는 것처럼 보이지 않게.
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  style,
}: {
  children: ReactNode;
  className?: string;
  /** 등장 지연(ms) */
  delay?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // 필터 전환 중에 새로 생긴 카드는 화면 전환이 등장 모션을 맡으므로 바로 보이게
  const [shown, setShown] = useState(
    () => document.documentElement.dataset.vt === 'grid',
  );

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight) {
      el.classList.add('is-instant');
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect(); // 한 번만
        }
      },
      // 위쪽 여백을 크게 둬서, 빠르게 스크롤해 지나친 것도 나타난 상태가 되게 한다
      { threshold: 0.15, rootMargin: '100000px 0px -10% 0px' },
    );
    io.observe(el);

    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`reveal ${shown ? 'is-visible' : ''} ${className}`}
      ref={ref}
      style={delay ? { ...style, transitionDelay: `${delay}ms` } : style}
    >
      {children}
    </div>
  );
}
