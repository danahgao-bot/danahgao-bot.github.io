import { MaterialIcon } from '../components/MaterialIcon'
import { projects } from '../data/projects'

function BoltScrew({ className }: { className: string }) {
  return (
    <div
      className={`absolute h-2 w-2 rounded-full bg-[linear-gradient(135deg,#d1d9e6,#8e9aaf)] shadow-[1px_1px_2px_rgba(0,0,0,0.2)] ${className}`}
      aria-hidden
    >
      <span className="absolute left-1/2 top-1/2 block h-px w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-black/30" />
    </div>
  )
}

export function WorksPage() {
  return (
    <div className="relative overflow-x-hidden bg-surface text-on-surface">
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.15]"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(0,0,0,0.05) 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }}
        aria-hidden
      />

      <main className="relative z-10 mx-auto mb-16 mt-24 max-w-7xl px-panel-margin">
        <div className="mb-8 flex items-end justify-between border-l-4 border-safety-orange pl-4">
          <div>
            <p className="font-technical-label uppercase tracking-[0.2em] text-secondary">
              Archive_v2.04
            </p>
            <h1 className="font-headline-lg uppercase text-headline-lg text-on-surface">Selected Works</h1>
          </div>
          <div className="hidden items-center gap-4 md:flex">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-status-green shadow-[0_0_8px_#2ed573]" />
              <span className="font-technical-data text-secondary">SYSTEMS_ACTIVE</span>
            </div>
            <div className="h-px w-32 bg-outline-variant/30" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.id}
              className={`group relative overflow-hidden bg-panel-surface p-inner-padding transition-all duration-300 mechanical-ease hover:-translate-y-0.5 mechanical-shadow ${
                p.featured ? 'border-2 border-safety-orange' : ''
              }`}
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.03] bg-noise-texture"
                aria-hidden
              />
              {p.featured ? (
                <div className="absolute right-0 top-0 p-2">
                  <span className="block h-3 w-3 rounded-full bg-safety-orange shadow-[0_0_10px_#ff4757]" />
                </div>
              ) : null}
              <BoltScrew className="left-2 top-2" />
              <BoltScrew className="right-2 top-2" />
              <BoltScrew className="bottom-2 left-2" />
              <BoltScrew className="bottom-2 right-2" />

              <div
                className={`relative mb-component-gap flex aspect-video w-full flex-col items-center justify-center rounded-sm border recessed-well ${
                  p.featured
                    ? 'border-safety-orange/20 bg-surface-container-highest'
                    : 'border-outline-variant/10 bg-surface-container-low'
                }`}
              >
                <span
                  className={`font-technical-label text-[10px] tracking-widest ${
                    p.featured ? 'text-safety-orange' : 'text-secondary/40'
                  }`}
                >
                  {p.previewLabel}
                </span>
                <span
                  className={`font-technical-data mt-2 ${
                    p.featured ? 'text-on-surface' : 'text-secondary/60'
                  }`}
                >
                  PROJECT_{p.id}
                </span>
              </div>

              <div className="border-t border-outline-variant/20 px-2 pt-4">
                <div className="mb-2 flex items-start justify-between">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">{p.title}</h3>
                  <span className="font-technical-data text-safety-orange">{p.year}</span>
                </div>
                <p className="font-body-md mb-4 leading-relaxed text-on-surface-variant opacity-80">
                  {p.description}
                </p>
                <div className="mb-6 flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm border border-outline-variant/30 bg-surface-container px-2 py-1 font-technical-label text-[10px] text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  className={`inline-flex items-center gap-2 font-technical-label transition-colors ${
                    p.featured
                      ? 'font-bold text-safety-orange'
                      : 'text-on-surface hover:text-safety-orange'
                  }`}
                  href="#"
                >
                  <MaterialIcon name="open_in_new" className="text-[18px]" />
                  {p.linkLabel}
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="relative mt-16 flex flex-col items-center justify-between gap-4 overflow-hidden border border-white/5 bg-carbon-fiber p-gutter md:flex-row">
          <div className="pointer-events-none absolute inset-0 opacity-20 bg-noise-texture" aria-hidden />
          <div className="z-10 flex items-center gap-4">
            <button
              type="button"
              className="rounded-sm bg-surface/10 p-2 text-white transition-colors hover:bg-surface/20 active:scale-95"
              aria-label="Previous page"
            >
              <MaterialIcon name="arrow_back" />
            </button>
            <div className="font-technical-label tracking-[0.3em] text-white/40">PAGE_01_OF_04</div>
            <button
              type="button"
              className="rounded-sm bg-safety-orange p-2 text-white shadow-[0_0_15px_#ff4757] transition-colors active:scale-95"
              aria-label="Next page"
            >
              <MaterialIcon name="arrow_forward" />
            </button>
          </div>
          <div className="z-10 flex items-center gap-6">
            <div className="text-right">
              <p className="font-technical-label text-[10px] text-white/30">THROUGHPUT</p>
              <p className="font-technical-data text-status-green">98.4%_NOMINAL</p>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="text-right">
              <p className="font-technical-label text-[10px] text-white/30">BUFFER</p>
              <p className="font-technical-data text-safety-orange">QUEUE_CLEARED</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
