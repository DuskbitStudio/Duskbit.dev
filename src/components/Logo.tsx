interface LogoProps {
  className?: string
  label?: string
}

export function Logo({ className, label }: LogoProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 9.5 7"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <path className="bracket-start" fill="currentColor" d="M0 0H2.5V1H1V6H2.5V7H0Z" />
      <path className="bracket-end" fill="currentColor" d="M9.5 0H7V1H8.5V6H7V7H9.5Z" />
      <rect className="logo-bit" x="3.25" y="2" width="3" height="3" fill="#F26B3A" />
    </svg>
  )
}
