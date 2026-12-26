import { useEffect, useRef } from 'react';
import { reducedMotion } from '../motion';
import { WAVE } from '../tone';

const W = 1200;
const N = 10;

// 주황과 파랑은 보색이라 바로 섞으면 회갈색이 된다. 사이에 분홍·연보라를 두어 맑게 잇는다.
const STOPS: [number, string][] = [
  [0, WAVE[0]],
  [26, WAVE[1]],
  [38, '#f7a3a4'],
  [47, '#b79be0'],
  [60, WAVE[2]],
  [100, WAVE[3]],
];

/** 물결의 한 순간을 매끄러운 곡선으로. bump는 커서가 있는 곳의 부풀기. */
function wavePath(phase: number, bumpX = 0, bump = 0) {
  const pts = Array.from({ length: N + 3 }, (_, i) => {
    const x = ((i - 1) / N) * W;
    const u = x / W;
    const y =
      100 -
      46 * Math.sin(u * Math.PI * 2 + phase) -
      10 * Math.sin(u * Math.PI * 4 - phase * 1.7) +
      bump * Math.exp(-(((x - bumpX) / 170) ** 2));
    return [x, y];
  });
  let d = `M ${pts[0][0]} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = [
      pts[i - 1] ?? pts[i],
      pts[i],
      pts[i + 1],
      pts[i + 2] ?? pts[i + 1],
    ];
    d += ` C ${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)}, ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)}, ${p2[0]} ${p2[1].toFixed(1)}`;
  }
  return d;
}

/**
 * 화면 끝에서 끝까지 흐르는 물결선. 천천히 일렁이고 커서를 따라 부푼다.
 * 화면 밖에 있거나 모션 줄이기 설정이면 멈춰 있다.
 */
export default function Wave({
  id,
  className = '',
}: {
  id: string;
  className?: string;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const path = pathRef.current;
    if (!svg || !path || reducedMotion()) return;

    let raf = 0;
    let last = 0;
    let phase = 0;
    const now = { x: W / 2, bump: 0 };
    const goal = { x: W / 2, bump: 0 };

    const tick = (time: number) => {
      const dt = Math.min(time - (last || time), 50);
      last = time;
      phase += dt * 0.00042;
      const k = 1 - Math.exp(-dt / 220);
      now.x += (goal.x - now.x) * k;
      now.bump += (goal.bump - now.bump) * k;
      path.setAttribute('d', wavePath(phase, now.x, now.bump));
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const box = svg.getBoundingClientRect();
      const y = ((e.clientY - box.top) / box.height) * 200 - 100;
      goal.x = ((e.clientX - box.left) / box.width) * W;
      // 가까울수록 커서 쪽으로 끌려간다
      goal.bump = Math.abs(y) < 170 ? Math.max(-60, Math.min(60, y)) : 0;
    };

    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (entry.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(svg);
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <svg
      aria-hidden
      className={`wave-reveal pointer-events-none block w-full overflow-visible ${className}`}
      preserveAspectRatio="none"
      ref={svgRef}
      viewBox={`0 0 ${W} 200`}
    >
      <defs>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id={id}
          x1="0"
          x2={W}
          y1="0"
          y2="0"
        >
          {STOPS.map(([offset, color]) => (
            <stop key={offset} offset={`${offset}%`} stopColor={color} />
          ))}
        </linearGradient>
      </defs>
      <path
        className="[stroke-width:84px] md:[stroke-width:140px]"
        d={wavePath(0)}
        fill="none"
        ref={pathRef}
        stroke={`url(#${id})`}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
