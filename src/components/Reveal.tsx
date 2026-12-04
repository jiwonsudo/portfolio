import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';

/** 스크롤로 화면에 들어오면 아래에서 떠오르며 fade-in 되는 래퍼 */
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

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect(); // 한 번만
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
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
