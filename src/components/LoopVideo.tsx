import { useEffect, useRef, useState } from 'react';
import { reducedMotion } from '../motion';

/**
 * 스크린샷 위에 겹쳐 소리 없이 반복 재생하는 영상.
 * 화면에 보일 때만 받아서 재생하고 벗어나면 멈춘다. 첫 화면이 뜨기 전이나
 * 자동 재생이 막힌 경우, 모션 줄이기 설정에서는 아래 스크린샷이 그대로 보인다.
 */
export default function LoopVideo({
  src,
  objectPosition = 'center',
}: {
  src: string;
  objectPosition?: 'top' | 'center';
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    // React는 muted 속성을 HTML에 쓰지 않아서 자동 재생이 막힐 수 있다
    el.muted = true;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      aria-hidden
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
        objectPosition === 'top' ? 'object-top' : 'object-center'
      } ${playing ? 'opacity-100' : 'opacity-0'}`}
      disablePictureInPicture
      loop
      muted
      onPlaying={() => setPlaying(true)}
      playsInline
      preload="none"
      ref={ref}
      src={src}
      tabIndex={-1}
    />
  );
}
