export function Mark({ id }) {
  if (id === "situation") {
    return (
      <svg viewBox="0 0 40 48" aria-hidden>
        <circle cx="20" cy="13" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M14 27c1.5 5 10.5 5 12 0" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M6 40h12M22 40h12" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    )
  }
  if (id === "decision") {
    return (
      <svg viewBox="0 0 40 48" aria-hidden>
        <circle cx="20" cy="16" r="8" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M20 4v40" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    )
  }
  if (id === "work") {
    return (
      <svg viewBox="0 0 40 48" aria-hidden>
        <circle cx="12" cy="14" r="2.4" fill="currentColor" />
        <circle cx="28" cy="14" r="2.4" fill="currentColor" />
        <circle cx="12" cy="32" r="2.4" fill="currentColor" />
        <circle cx="28" cy="32" r="2.4" fill="currentColor" />
        <path d="M14.5 14h11M12 16.5v13M28 16.5v13M14.5 32h11" fill="none" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 40 48" aria-hidden>
      <path d="M18 8c6 0 10 4 10 9.5 0 3.6-1.8 6.4-4.6 8.2l1.8 14.3h-8.2l.8-8.2c-4.2-.8-7.8-4.6-7.8-9.6C10 12.4 13.6 8 18 8z" fill="currentColor" />
    </svg>
  )
}
