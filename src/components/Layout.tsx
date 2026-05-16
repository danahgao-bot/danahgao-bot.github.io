import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useSequentialPageNavigation } from '../hooks/useSequentialPageNavigation'
import { NavBar } from './NavBar'
import { SiteFooter } from './SiteFooter'

export function Layout() {
  const { pathname } = useLocation()
  useSequentialPageNavigation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  const isHome = pathname === '/'

  return (
    <div className={`min-h-screen ${isHome ? '' : 'bg-background'}`}>
      <NavBar />
      <div
        key={pathname}
        className={isHome ? '' : 'min-h-screen pb-28 pt-16'}
      >
        <Outlet />
      </div>
      <SiteFooter variant="dark" />
    </div>
  )
}
