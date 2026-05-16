import { useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Aurora from '../components/Aurora'
import { MaterialIcon } from '../components/MaterialIcon'
import { primePageNavTransition } from '../lib/pageNavTransition'
import { canUseWebGL2 } from '../lib/webgl2'

function PortraitPlaceholder() {
  return (
    <div className="relative hidden justify-center lg:flex lg:col-span-5">
      <div className="relative w-full max-w-[360px]">
        <div className="font-technical-label mb-2 text-center uppercase tracking-[0.2em] text-on-surface-variant opacity-70">
          VISUAL_ID // PORTRAIT
        </div>
        <div
          className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border-2 border-dashed border-outline/45 bg-surface-container-low shadow-[8px_8px_20px_#b8c2d1,-8px_-8px_20px_#ffffff,inset_0_0_0_1px_rgba(255,255,255,0.35)]"
          role="img"
          aria-label="个人形象照占位"
        >
          <div className="pointer-events-none absolute inset-0 opacity-[0.06] bg-noise-texture" aria-hidden />
          <div className="flex h-full flex-col items-center justify-center gap-4 px-6 py-10 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-outline/30 bg-surface/80 shadow-[inset_2px_2px_8px_rgba(0,0,0,0.08)]">
              <MaterialIcon name="account_circle" className="text-5xl text-secondary/50" />
            </div>
            <div>
              <p className="font-technical-data text-sm tracking-wide text-on-surface">
                PORTRAIT_PLACEHOLDER
              </p>
              <p className="font-technical-label mt-2 text-secondary opacity-80">
                个人形象照占位
              </p>
              <p className="font-technical-label mt-3 text-[10px] uppercase tracking-widest text-on-surface-variant opacity-60">
                RECOMMENDED_3:4 · REPLACE_WITH_IMAGE
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function HomePage() {
  const location = useLocation()
  const showAurora = useMemo(() => canUseWebGL2(), [])

  return (
    <>
      {showAurora ? (
        <div className="pointer-events-none fixed inset-0 z-0 min-h-[100dvh] w-full">
          <Aurora
            colorStops={['#7cff67', '#B497CF', '#5227FF']}
            blend={0.5}
            amplitude={1.0}
            speed={1}
          />
        </div>
      ) : (
        <div
          className="pointer-events-none fixed inset-0 z-0 bg-background"
          aria-hidden
        />
      )}
      <div className="pointer-events-none fixed inset-0 z-[1] opacity-[0.07] bg-noise-texture" aria-hidden />
      <main
        className={`relative z-10 mt-16 flex min-h-[calc(100dvh-4rem)] flex-col pb-28 text-on-background ${showAurora ? 'bg-transparent' : 'bg-background'}`}
      >
        <section className="relative flex flex-1 items-center justify-center py-8">
          <div className="grid w-full max-w-7xl grid-cols-12 items-center gap-gutter px-panel-margin pt-2">
            <div className="col-span-12 flex h-full flex-col items-center justify-center text-center lg:col-span-7 lg:items-start lg:text-left">
              <div className="mb-gutter flex items-center justify-center gap-unit lg:justify-start">
                <div className="h-3 w-3 rounded-full bg-status-green shadow-[0_0_8px_#2ed573]" />
                <span className="font-technical-label text-status-green">ONLINE</span>
              </div>
              <h1 className="mb-2 font-headline-lg text-5xl font-extrabold leading-none tracking-tighter text-on-surface lg:text-7xl xl:text-[80px]">
                DANAH GAO
              </h1>
              <p className="font-technical-label mb-10 text-headline-sm uppercase tracking-widest text-secondary">
                STRUCTURAL DESIGNER / ARCHITECTURAL ENGINEER
              </p>
              <Link
                to="/contact"
                viewTransition
                onClick={() => primePageNavTransition(location.pathname, '/contact')}
                className="group relative overflow-hidden rounded-lg bg-safety-orange px-10 py-5 uppercase tracking-widest text-white shadow-[4px_4px_10px_#b8c2d1,-4px_-4px_10px_#ffffff] transition-all mechanical-ease hover:shadow-[2px_2px_5px_#b8c2d1,-2px_-2px_5px_#ffffff] active:scale-95 active:shadow-[inset_2px_2px_5px_rgba(0,0,0,0.2)]"
              >
                <span className="relative z-10 flex items-center gap-2 font-technical-data">
                  CONTACT ME <MaterialIcon name="arrow_forward" className="text-[20px]" />
                </span>
                <div className="pointer-events-none absolute inset-0 bg-noise-texture opacity-10" />
              </Link>
              <div className="mt-8 grid w-full grid-cols-3 gap-gutter opacity-60 lg:w-3/4">
                {[
                  ['01 PROJECT_ID', '#STRUCT-442'],
                  ['02 REGION', 'GLOBAL_OPS'],
                  ['03 STATUS', 'ACTIVE_MODE'],
                ].map(([k, v]) => (
                  <div key={k} className="border-l-2 border-outline/20 py-1 pl-4">
                    <div className="font-technical-label text-[10px] text-on-surface-variant">{k}</div>
                    <div className="font-technical-data">{v}</div>
                  </div>
                ))}
              </div>
            </div>
            <PortraitPlaceholder />
          </div>
        </section>
      </main>
    </>
  )
}
