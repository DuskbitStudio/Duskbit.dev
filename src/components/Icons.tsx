export function Arrow({ angle = 0, size = 21 }: { angle?: number; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path transform={`rotate(${angle} 12 12)`} d="M3 12h17m-7-7 7 7-7 7" stroke="currentColor" strokeWidth="1.65" />
    </svg>
  )
}

export function GitHub() {
  return (
    <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .8a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.14c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.18 1.77 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.12-3.05 0 0 .96-.31 3.16 1.18a10.97 10.97 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05a4.46 4.46 0 0 1 1.18 3.09c0 4.42-2.7 5.39-5.26 5.68.42.36.78 1.06.78 2.14v3.15c0 .31.21.67.79.55A11.5 11.5 0 0 0 12 .8Z" />
    </svg>
  )
}
