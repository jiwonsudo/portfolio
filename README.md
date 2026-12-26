<div align="center">

# 정지원 · Jiwon Jeong — Portfolio

**만들고, 측정하고, 다듬습니다.**<br>
프론트엔드 개발자 정지원의 개인 포트폴리오 · 한/영 이중 언어 지원

<img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white" alt="React">
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite">
<img src="https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
<img src="https://img.shields.io/badge/React%20Router-v7-CA4245?style=flat-square&logo=reactrouter&logoColor=white" alt="React Router">
<img src="https://img.shields.io/badge/GitHub%20Pages-222222?style=flat-square&logo=githubpages&logoColor=white" alt="GitHub Pages">

[**jiwonsudo.github.io/portfolio →**](https://jiwonsudo.github.io/portfolio/)

<img src="docs/screenshots/home.webp" width="760" alt="포트폴리오 홈">

</div>

프로젝트·이력·이력서 PDF를 한곳에서 제공합니다.

<p align="center"><img src="docs/screenshots/projects.webp" width="760" alt="프로젝트 목록"></p>

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- React Router v7
- Pretendard (자체 호스팅 가변 폰트)

## Structure

```
src/
├─ pages/          HomePage · ProjectsPage · AboutPage · NotFound
├─ components/     ProjectCard/Modal · DeviceFrame · Timeline · Highlights · Nav · Footer 등
├─ data/           콘텐츠 원본 — 여기만 고치면 사이트가 바뀝니다
│  ├─ projects.ts    프로젝트 목록 + 카테고리 메타
│  ├─ profile.ts     소개 · 경력 · 학력 · 수상 · 자격증
│  └─ techMeta.ts    기술 스택 분류 · 색상 · 링크
├─ assets/         프로젝트 이미지 · 프로필 사진 · 폰트
└─ i18n.tsx        한/영 문구
```

콘텐츠는 전부 `src/data/`에 모여 있어, 컴포넌트를 건드리지 않고 데이터만 수정하면 됩니다.

## 프로젝트 추가하기

1. 이미지를 규칙대로 넣습니다 (파일만 두면 glob이 자동으로 인식):

   ```
   src/assets/projects/<slug>/대표/  ← 썸네일 1장
   src/assets/projects/<slug>/설명/  ← 모달 캐러셀용 (여러 장 가능)
   ```

   영상이 있으면 같은 폴더에 mp4를 하나씩 넣습니다. `대표/`의 영상은 카드의 기기 화면에서 소리 없이 반복되고, `설명/`의 영상은 모달 첫 장에 나옵니다. 대표 사진은 영상이 뜨기 전 화면으로 쓰이니 함께 둡니다.

2. [`src/data/projects.ts`](src/data/projects.ts)의 `projectsMeta` 배열 **맨 앞**(최신순)에 메타데이터를 추가합니다. `slug`는 폴더명과 동일하게.

기술 스택 칩의 색상·링크는 [`src/data/techMeta.ts`](src/data/techMeta.ts)에서 관리하며, 등록되지 않은 스택은 회색 칩으로 안전하게 표시됩니다.

## Scripts

```bash
pnpm dev              # 개발 서버
pnpm build            # 타입 체크 + 프로덕션 빌드
pnpm preview          # 빌드 미리보기
pnpm lint             # ESLint
pnpm format           # Prettier
pnpm images:webp      # 이미지 WebP 변환
pnpm compress:images  # 이미지 압축
pnpm resume           # 이력서 PDF 생성 (public/resume.pdf)
pnpm og               # OG 이미지 생성 (public/og-image.png)
```

## 이력서 PDF

[`scripts/resume.html`](scripts/resume.html)이 이력서 원본입니다. 내용을 고친 뒤 아래 명령으로 `public/resume.pdf`를 다시 생성합니다.

```bash
pnpm resume
```

헤드리스 Chrome의 print-to-pdf를 사용하므로 별도 의존성이 필요 없으며, 사이트와 동일한 Pretendard 서체로 A4에 렌더링됩니다. 생성된 PDF는 [`src/data/profile.ts`](src/data/profile.ts)의 `resume` 필드를 통해 Home·About의 이력서 버튼으로 연결됩니다.

## OG 이미지

소셜 공유용 이미지는 [`scripts/gen-og.mjs`](scripts/gen-og.mjs)에서 SVG로 정의합니다. 문구나 색을 바꾼 뒤 `pnpm og`를 실행하면 `public/og-image.png`가 갱신됩니다.

## 배포

`main` 브랜치에 푸시하면 [GitHub Actions](.github/workflows/deploy.yml)가 빌드 후 GitHub Pages에 배포합니다. 저장소 하위 경로로 서비스되므로 [`vite.config.ts`](vite.config.ts)에 `base: '/portfolio/'`가 설정되어 있습니다. `public/` 하위 정적 파일을 참조할 때는 `import.meta.env.BASE_URL`을 사용해야 배포 환경에서 경로가 깨지지 않습니다.
