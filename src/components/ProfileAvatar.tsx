import { useState } from 'react';
import { useLang } from '../useLang';
import { profilePhoto, profilePreviews } from '../data/profileImages';
import Arrow from './Arrow';
import ProfilePhotosModal from './ProfilePhotosModal';

/**
 * About 헤더 아바타.
 * 대표 사진 1장을 크게 보여주고, 클릭하면 전체 사진 모달을 연다.
 */
export default function ProfileAvatar({ alt }: { alt: string }) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <div className="shrink-0">
      <button
        aria-haspopup="dialog"
        className="group block w-44 cursor-pointer text-left md:w-72"
        onClick={() => setOpen(true)}
        type="button"
      >
        <img
          alt={alt}
          className="aspect-square w-full rounded-3xl object-cover transition-[border-radius] duration-500 group-hover:rounded-[4rem]"
          fetchPriority="high"
          height={640}
          src={profilePhoto}
          width={640}
        />
        {profilePreviews.length > 0 ? (
          <span className="mt-3 flex items-center justify-between text-[15px] font-semibold">
            {t('about.photosHint')}
            <Arrow />
          </span>
        ) : null}
      </button>

      {open ? (
        <ProfilePhotosModal
          onClose={() => setOpen(false)}
          photos={profilePreviews}
        />
      ) : null}
    </div>
  );
}
