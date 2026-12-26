/** 누르면 열린다는 표시. 부모(.group)에 마우스를 올리면 살짝 나아간다. */
export default function Arrow() {
  return (
    <svg
      aria-hidden
      className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      viewBox="0 0 20 20"
    >
      <path d="M2 10h15M11 4l6 6-6 6" />
    </svg>
  );
}
