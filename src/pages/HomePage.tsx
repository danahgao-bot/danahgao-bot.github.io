import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import Aurora from '../components/Aurora'
import { MaterialIcon } from '../components/MaterialIcon'
import { canUseWebGL2 } from '../lib/webgl2'

function DevicePanel() {
  return (
    <div className="relative hidden justify-center lg:flex lg:col-span-5">
      <div className="relative h-[550px] w-[400px] rounded-[40px] border-4 border-white/50 bg-panel-surface p-inner-padding shadow-[8px_8px_20px_#b8c2d1,-8px_-8px_20px_#ffffff]">
        <div className="absolute left-6 top-6 flex h-4 w-4 items-center justify-center rounded-full bg-surface-container-high shadow-inner">
          <div className="h-0.5 w-full rotate-45 bg-secondary/30" />
        </div>
        <div className="absolute right-6 top-6 flex h-4 w-4 items-center justify-center rounded-full bg-surface-container-high shadow-inner">
          <div className="h-0.5 w-full -rotate-45 bg-secondary/30" />
        </div>
        <div className="flex h-full flex-col gap-gutter rounded-[30px] border border-black/40 p-6 carbon-fiber-pattern">
          <div className="relative flex flex-grow flex-col overflow-hidden rounded-xl bg-[#1a1c1e] p-gutter shadow-[inset_4px_4px_12px_rgba(0,0,0,0.8)] scanlines">
            <div className="mb-6 flex items-start justify-between">
              <div className="font-technical-label text-[10px] text-tertiary-fixed-dim">
                SYSTEM_DIAGNOSTIC
              </div>
              <div className="h-2 w-2 rounded-full bg-status-green shadow-[0_0_6px_#2ed573]" />
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between font-technical-label text-[9px] text-on-surface-variant">
                  <span>LOAD_BEARING_STRESS</span>
                  <span>88%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-black">
                  <div className="h-full w-[88%] bg-safety-orange shadow-[0_0_10px_#ff4757]" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between font-technical-label text-[9px] text-on-surface-variant">
                  <span>AERODYNAMIC_DRAG</span>
                  <span>12%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-black">
                  <div className="h-full w-[12%] bg-tertiary-fixed shadow-[0_0_10px_#7ef9ca]" />
                </div>
              </div>
              <div className="flex h-24 items-end gap-1 border-b border-white/5 px-2 pb-1">
                {[40, 60, 90, 55, 75, 30].map((h, i) => (
                  <div
                    key={i}
                    className="flex-grow rounded-t-sm bg-tertiary-fixed/40"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
            <div className="animate-pulse absolute bottom-4 left-4 font-technical-label text-[9px] text-on-surface-variant">
              SCANNING_FOR_COLLISION... [OK]
            </div>
          </div>
          <div className="grid h-32 grid-cols-3 gap-component-gap">
            {[
              { label: 'PWR_01', child: <div className="h-2 w-2 rounded-full bg-safety-orange" /> },
              { label: 'FRQ_MOD', child: <div className="h-0.5 w-4 bg-white/20" /> },
              { label: 'AUX_V', child: <div className="h-3 w-1 rounded-full bg-white/20" /> },
            ].map(({ label, child }) => (
              <div
                key={label}
                className="flex flex-col items-center justify-center rounded-lg border border-white/5 bg-surface-container-highest/10 p-2"
              >
                <div className="mb-2 flex h-6 w-6 items-center justify-center rounded-full border border-white/20">
                  {child}
                </div>
                <span className="font-technical-label text-[8px] text-white/50">{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-6 left-6 flex h-4 w-4 items-center justify-center rounded-full bg-surface-container-high shadow-inner">
          <div className="h-0.5 w-full rotate-12 bg-secondary/30" />
        </div>
        <div className="absolute bottom-6 right-6 flex h-4 w-4 items-center justify-center rounded-full bg-surface-container-high shadow-inner">
          <div className="h-0.5 w-full -rotate-12 bg-secondary/30" />
        </div>
      </div>
    </div>
  )
}

export function HomePage() {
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
              <div className="mb-gutter flex flex-col items-center lg:items-start">
                <div className="flex h-48 w-48 items-center justify-center rounded-lg border-2 border-dashed border-outline/40 bg-surface-container-low shadow-[inset_-2px_-2px_5px_rgba(255,255,255,0.7),inset_2px_2px_5px_rgba(0,0,0,0.1)]">
                  <span className="font-technical-label uppercase text-secondary opacity-50">
                    AVATAR
                  </span>
                </div>
                <div className="mt-component-gap flex items-center gap-unit">
                  <div className="h-3 w-3 rounded-full bg-status-green shadow-[0_0_8px_#2ed573]" />
                  <span className="font-technical-label text-status-green">ONLINE</span>
                </div>
              </div>
              <h1 className="mb-2 font-headline-lg text-5xl font-extrabold leading-none tracking-tighter text-on-surface lg:text-7xl xl:text-[80px]">
                DANAH GAO
              </h1>
              <p className="font-technical-label mb-10 text-headline-sm uppercase tracking-widest text-secondary">
                STRUCTURAL DESIGNER / ARCHITECTURAL ENGINEER
              </p>
              <Link
                to="/contact"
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
            <DevicePanel />
          </div>
        </section>
      </main>
    </>
  )
}
