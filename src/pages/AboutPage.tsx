import { MaterialIcon } from '../components/MaterialIcon'

function Screw({ className }: { className: string }) {
  return (
    <div
      className={`absolute h-2 w-2 rounded-full bg-[linear-gradient(135deg,#d1d9e6,#8e9aaf)] shadow-[1px_1px_2px_rgba(0,0,0,0.2)] ${className}`}
    >
      <span className="absolute left-1/2 top-1/2 block h-px w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-black/30" />
    </div>
  )
}

function VentStack() {
  return (
    <div className="flex w-12 flex-col gap-1">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="mb-1 h-0.5 bg-black/10 shadow-[0_1px_0_rgba(255,255,255,0.4)]"
        />
      ))}
    </div>
  )
}

const roles = [
  {
    period: '2021 — PRESENT',
    title: 'Lead Interface Strategist',
    org: 'Aero-Dynamic Solutions',
    badge: 'SR_LVL_04',
    body: 'Spearheading the overhaul of mission-critical control panels. Implementing skeuomorphic design systems to reduce operator cognitive load by 24%.',
  },
  {
    period: '2018 — 2021',
    title: 'Senior UX Mechanist',
    org: 'Titan Heavy Industries',
    badge: 'MID_LVL_09',
    body: 'Designed tactile mobile ecosystems for field operators. Focused on high-contrast, accessibility-first industrial software modules.',
  },
  {
    period: '2015 — 2018',
    title: 'Junior Prototype Engineer',
    org: 'Foundry Labs',
    badge: 'JR_LVL_01',
    body: 'Rapid prototyping of physical control surfaces and mapping them to low-latency digital twins.',
  },
]

export function AboutPage() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 opacity-[0.06] bg-noise-texture" aria-hidden />
      <main className="relative z-10 mx-auto mb-16 mt-24 grid max-w-7xl grid-cols-1 gap-gutter px-panel-margin md:grid-cols-12">
        <section className="relative md:col-span-5">
          <div className="relative overflow-hidden rounded-lg border border-white/40 bg-surface p-8 bg-noise-texture neumorphic-extruded">
            <Screw className="left-3 top-3" />
            <Screw className="right-3 top-3" />
            <Screw className="bottom-3 left-3" />
            <Screw className="bottom-3 right-3" />
            <div className="mb-6 flex items-center justify-between">
              <span className="font-technical-label rounded border border-outline/10 bg-secondary-container/30 px-3 py-1 uppercase tracking-widest text-primary">
                ID-001 // BIO
              </span>
              <VentStack />
            </div>
            <div className="space-y-6">
              <h1 className="font-headline-lg text-headline-lg text-on-surface">
                Systems Architect &amp; <br />
                <span className="text-primary">UI Engineer</span>
              </h1>
              <div className="rounded-lg bg-surface-container-low/50 p-6 neumorphic-recessed">
                <p className="font-body-lg mb-4 leading-relaxed text-secondary">
                  Operating at the intersection of heavy industrial design and fluid digital experiences.
                  I specialize in building robust, &quot;over-engineered&quot; interfaces that prioritize user
                  agency and tactical feedback.
                </p>
                <p className="font-body-lg leading-relaxed text-secondary">
                  My methodology treats software as a physical tool—durable, precise, and visually grounded
                  in the mechanical world.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="border-l-4 border-safety-orange bg-surface-variant/20 p-4">
                  <div className="font-technical-label mb-1 uppercase text-on-surface-variant">Status</div>
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-status-green shadow-[0_0_8px_#2ed573]" />
                    <span className="font-technical-data text-on-surface">ACTIVE_OPERATIONS</span>
                  </div>
                </div>
                <div className="border-l-4 border-primary bg-surface-variant/20 p-4">
                  <div className="font-technical-label mb-1 uppercase text-on-surface-variant">
                    Location
                  </div>
                  <span className="font-technical-data text-on-surface">SF_NODE_GRID</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-gutter md:col-span-7">
          <div className="mb-4 flex items-center gap-component-gap">
            <MaterialIcon name="history" className="text-safety-orange" />
            <h2 className="font-headline-md uppercase tracking-tight text-on-surface">
              Deployment History
            </h2>
          </div>
          {roles.map((role) => (
            <div
              key={role.period}
              className="group relative rounded-lg border border-white/40 bg-surface bg-noise-texture p-6 transition-all duration-300 mechanical-ease hover:-translate-y-1 neumorphic-extruded"
            >
              <Screw className="left-2 top-2" />
              <Screw className="right-2 top-2" />
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div>
                  <div className="font-technical-data mb-1 text-safety-orange">{role.period}</div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">{role.title}</h3>
                  <div className="font-technical-label uppercase text-secondary">{role.org}</div>
                </div>
                <div className="rounded border border-outline/10 bg-surface-container-highest px-3 py-1 font-technical-data text-primary">
                  {role.badge}
                </div>
              </div>
              <div className="mt-4 border-t border-outline/10 pt-4">
                <p className="font-body-md text-secondary">{role.body}</p>
              </div>
            </div>
          ))}
        </section>
      </main>
    </>
  )
}
