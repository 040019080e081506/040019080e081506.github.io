const order = ['LinkedIn', 'ORCID', 'Google Scholar', 'GitHub', 'YouTube', 'RSS']

const icons = {
  LinkedIn: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="1" y="1" width="22" height="22" rx="3" />
      <circle cx="6.5" cy="6.8" r="1.65" fill="white" />
      <path fill="white" d="M5 10h3v9H5zm5 0h2.9v1.25c.6-1 1.65-1.55 3-1.55 3.05 0 3.6 1.95 3.6 4.55V19h-3v-4.3c0-1.25-.1-2.4-1.65-2.4S13 13.5 13 14.65V19h-3z" />
    </svg>
  ),
  ORCID: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="12" r="12" />
      <circle cx="6.8" cy="6.15" r="1.1" fill="white" />
      <path fill="white" fillRule="evenodd" d="M6 8.5h1.6V18H6zM10 6h3.65C22 6 22 18 13.65 18H10zm1.6 1.5v9h2.05c6.15 0 6.15-9 0-9z" />
    </svg>
  ),
  'Google Scholar': (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1 0 10.5 4.5 14a7.9 7.9 0 0 1 15 0l4.5-3.5Z" />
      <circle cx="12" cy="16.2" r="6.8" />
    </svg>
  ),
  GitHub: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a12 12 0 0 0-3.8 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.72-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.3c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
    </svg>
  ),
  YouTube: (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M12 4c-2.3 0-7.7.1-9.1.5A3.1 3.1 0 0 0 .7 6.7a27 27 0 0 0 0 10.6 3.1 3.1 0 0 0 2.2 2.2c1.4.4 6.8.5 9.1.5s7.7-.1 9.1-.5a3.1 3.1 0 0 0 2.2-2.2 27 27 0 0 0 0-10.6 3.1 3.1 0 0 0-2.2-2.2C19.7 4.1 14.3 4 12 4ZM10 8.5v7l6-3.5Z" />
    </svg>
  ),
  RSS: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="5" cy="19" r="2.5" />
      <path d="M2.5 10a11.5 11.5 0 0 1 11.5 11.5M2.5 3a18.5 18.5 0 0 1 18.5 18.5" fill="none" stroke="currentColor" strokeWidth="3" />
    </svg>
  ),
}

export default function ProfileIcons() {
  return (
    <div className="profile-socials">
      {order.map(name => (
        <span key={name} role="img" aria-label={name} title={name}>{icons[name]}</span>
      ))}
    </div>
  )
}
