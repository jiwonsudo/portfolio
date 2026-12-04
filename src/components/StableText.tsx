import type { ReactNode } from 'react';

/**
 * 한/영을 바꿔도 줄 수 차이로 아래 내용이 밀리지 않게,
 * 두 언어 문구를 같은 칸에 겹쳐 두고 지금 언어만 보이게 한다(높이 = 둘 중 긴 쪽).
 */
export default function StableText({
  current,
  other,
}: {
  current: ReactNode;
  other: ReactNode;
}) {
  return (
    <span className="grid">
      <span className="col-start-1 row-start-1">{current}</span>
      <span
        aria-hidden
        className="invisible col-start-1 row-start-1 select-none"
      >
        {other}
      </span>
    </span>
  );
}
