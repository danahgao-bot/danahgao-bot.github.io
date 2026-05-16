const items = [
  { href: 'https://github.com', label: 'GITHUB' },
  { href: 'https://linkedin.com', label: 'LINKEDIN' },
  { href: '#', label: 'SOURCE' },
]

export function SiteFooter({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const isDark = variant === 'dark'

  return (
    <footer
      className={`fixed bottom-0 left-0 right-0 z-40 flex w-full flex-col items-center justify-between gap-component-gap border-t border-outline/20 px-panel-margin py-8 md:flex-row ${
        isDark ? 'bg-carbon-fiber text-white' : 'bg-surface-container text-on-surface'
      }`}
    >
      <div
        className={`font-technical-label ${isDark ? 'text-white/80' : 'text-on-surface opacity-50'}`}
      >
        © {new Date().getFullYear()} DANAH GAO. ALL RIGHTS RESERVED.
      </div>
      <div className="flex gap-gutter">
        {items.map(({ href, label }) => (
          <a
            key={label}
            href={href}
            className="font-technical-data uppercase text-secondary transition-colors duration-200 hover:text-safety-orange"
          >
            {label}
          </a>
        ))}
      </div>
    </footer>
  )
}
