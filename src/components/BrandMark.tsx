type BrandMarkProps = {
  className?: string
}

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="32" height="32" rx="10" fill="var(--color-cobalt)" />
      <path
        d="M15.4 5.6c.85 5.9 4.25 9.3 10.15 10.15-5.9.85-9.3 4.25-10.15 10.15C14.55 20.05 11.15 16.65 5.25 15.8 11.15 14.95 14.55 11.5 15.4 5.6Z"
        fill="var(--color-lime)"
      />
      <circle cx="24.4" cy="7.9" r="2.1" fill="#fff" />
    </svg>
  )
}
