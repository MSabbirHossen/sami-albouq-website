/* The letter س in one stroke. It takes the color of the text beside it. */
export function Mark({ className = 'h-[1.55em]' }: { className?: string }) {
  return (
    <svg
      className={`w-auto flex-none fill-none stroke-current stroke-[6.5] ${className}`}
      viewBox="0 8 62 49"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M58 12V30A7 7 0 0 1 44 30V18V30A7 7 0 0 1 30 30V24V40A13 13 0 0 1 4 40V34" />
    </svg>
  );
}
