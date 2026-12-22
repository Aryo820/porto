type SparkMarkProps = {
  className?: string
}

/** Empat titik sinar: motif identitas Aryo, dipakai ulang di logo, workbench, kontak, dan kartu pendidikan. */
export function SparkMark({ className }: SparkMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 1c.9 6 4.1 9.2 10.1 10.1C16.1 12 12.9 15.2 12 21.2 11.1 15.2 7.9 12 1.9 11.1 7.9 10.2 11.1 7 12 1Z"
        fill="currentColor"
      />
    </svg>
  )
}
