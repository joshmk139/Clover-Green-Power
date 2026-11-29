export function Mark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect width="32" height="32" fill="#0e2f24" />
      <path
        d="M16 6.2c-4.4 6.2-6.8 9.7-6.8 13.8a6.8 6.8 0 1 0 13.6 0c0-4.1-2.4-7.6-6.8-13.8z"
        fill="#fff"
      />
    </svg>
  );
}
