import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { primePageNavTransition } from '../lib/pageNavTransition'
import { MaterialIcon } from './MaterialIcon'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Me', end: false },
  { to: '/works', label: 'Works', end: false },
  { to: '/contact', label: 'Contact Me', end: false },
] as const

export function NavBar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const beforeNav = (to: string) => () => primePageNavTransition(location.pathname, to)

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    [
      'font-technical-label uppercase tracking-widest transition-all duration-300 mechanical-ease',
      'border-b-2 border-transparent pb-0.5',
      isActive
        ? 'border-safety-orange font-bold text-safety-orange opacity-100'
        : 'text-on-surface-variant opacity-70 hover:opacity-100 hover:text-safety-orange',
    ].join(' ')

  return (
    <>
      <nav className="nav-inset fixed left-0 right-0 top-0 z-50 flex h-16 max-w-full items-center justify-between border-b border-white/10 bg-surface/80 px-gutter backdrop-blur-md">
        <NavLink
          to="/"
          viewTransition
          onClick={beforeNav('/')}
          className="font-headline-sm font-extrabold tracking-tighter text-primary"
        >
          DANAH GAO
        </NavLink>

        <div className="hidden items-center gap-gutter md:flex">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              viewTransition
              onClick={beforeNav(to)}
              className={linkClass}
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-component-gap">
          <button
            type="button"
            className="rounded-md p-2 md:hidden"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <MaterialIcon name={open ? 'close' : 'menu'} className="text-primary" />
          </button>
          <span className="hidden md:inline">
            <MaterialIcon name="sensors" className="text-primary" />
          </span>
        </div>
      </nav>

      {open ? (
        <div
          className="fixed inset-0 z-[55] bg-inverse-surface/40 backdrop-blur-sm md:hidden"
          role="presentation"
          onClick={() => setOpen(false)}
        />
      ) : null}

      <div
        className={`fixed right-0 top-16 z-[60] flex w-[min(100%,280px)] flex-col gap-gutter border-l border-outline-variant/30 bg-surface/95 p-gutter shadow-[8px_8px_24px_rgba(0,0,0,0.12)] backdrop-blur-md transition-all duration-300 mechanical-ease md:hidden ${
          open ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-full opacity-0'
        }`}
      >
        {links.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            viewTransition
            onClick={() => {
              primePageNavTransition(location.pathname, to)
              setOpen(false)
            }}
            className={linkClass}
          >
            {label}
          </NavLink>
        ))}
      </div>
    </>
  )
}
