import { MaterialIcon } from '../components/MaterialIcon'

function CornerScrew({
  className,
  rotation = 'rotate-45',
}: {
  className: string
  rotation?: string
}) {
  return (
    <div
      className={`fixed flex h-4 w-4 items-center justify-center rounded-full border border-outline-variant/30 bg-surface-container-highest opacity-30 ${className}`}
      aria-hidden
    >
      <div className={`h-0.5 w-3 bg-secondary/30 ${rotation}`} />
    </div>
  )
}

const channels = [
  {
    label: 'Comm-Channel: Email',
    icon: 'alternate_email',
    value: 'danah.gao@********.com',
    tag: 'SECURED',
  },
  {
    label: 'Comm-Channel: Phone',
    icon: 'call',
    value: '+86 138 **** ****',
    tag: 'ENCRYPTED',
  },
  {
    label: 'Comm-Channel: WeChat',
    icon: 'chat_bubble',
    value: 'WXID_danahgao_****',
    tag: 'VERIFIED',
  },
] as const

export function ContactPage() {
  return (
    <div className="relative min-h-screen font-body-md text-on-surface">
      <div
        className="pointer-events-none fixed inset-0 z-[1] opacity-[0.05]"
        style={{
          backgroundImage: `url('https://grainy-gradients.vercel.app/noise.svg')`,
        }}
        aria-hidden
      />
      <div
        className="fixed inset-0 z-0 opacity-[0.35]"
        style={{
          backgroundColor: '#f6f9ff',
          backgroundImage: `
            linear-gradient(rgba(180, 190, 210, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(180, 190, 210, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px',
        }}
        aria-hidden
      />

      <main className="relative z-10 flex min-h-screen items-center justify-center px-gutter pb-28 pt-32">
        <div className="flex w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-white/40 bg-panel-surface extruded-panel md:flex-row">
          <div className="flex flex-col justify-between border-outline-variant/30 bg-surface-container-high p-panel-margin md:w-1/3 md:border-r">
            <div>
              <div className="mb-gutter flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-status-green shadow-[0_0_8px_#2ed573]" />
                <span className="font-technical-label uppercase text-secondary">System Online</span>
              </div>
              <h1 className="font-headline-lg mb-unit text-headline-lg text-on-surface">
                CONTACT
                <br />
                CONSOLE
              </h1>
              <p className="font-body-md mt-gutter text-secondary">
                Establish connection with primary operator units. Priority communication protocols
                active.
              </p>
            </div>
            <div className="mt-12 hidden md:block">
              <div className="rounded-lg bg-recessed-base/30 p-inner-padding recessed-well">
                <span className="font-embossed-label mb-2 block text-outline">OPERATOR_ID</span>
                <span className="font-technical-data uppercase text-primary">DG-954-ALPHA</span>
              </div>
            </div>
          </div>

          <div className="flex-1 p-panel-margin">
            <div className="mb-12 grid grid-cols-1 gap-gutter">
              {channels.map((ch) => (
                <div key={ch.label} className="relative">
                  <label className="font-technical-label mb-1 block px-unit uppercase text-secondary">
                    {ch.label}
                  </label>
                  <div className="flex items-center justify-between rounded border border-white/20 bg-recessed-base/20 p-4 recessed-well">
                    <div className="flex items-center gap-3">
                      <MaterialIcon name={ch.icon} className="text-on-surface-variant opacity-60" />
                      <span className="font-technical-data tracking-tight text-on-surface">
                        {ch.value}
                      </span>
                    </div>
                    <span className="font-embossed-label text-secondary-fixed-dim">{ch.tag}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mb-gutter">
              <label className="font-technical-label mb-1 block px-unit uppercase text-secondary">
                Transmission_Content
              </label>
              <div className="overflow-hidden rounded border border-white/20 bg-recessed-base/10 recessed-well">
                <textarea
                  className="min-h-[120px] w-full resize-none border-none bg-transparent p-4 font-technical-data text-on-surface placeholder:text-secondary/40 focus:outline-none focus:ring-0"
                  placeholder="ENTER MESSAGE PAYLOAD..."
                  aria-label="Message"
                />
              </div>
            </div>

            <div className="mt-8 flex flex-col items-stretch justify-end gap-gutter sm:flex-row sm:items-center">
              <div className="flex flex-col items-end sm:mr-auto">
                <span className="font-embossed-label text-secondary">SIGNAL STRENGTH</span>
                <div className="mt-1 flex gap-1">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-1 w-4 bg-status-green" />
                  ))}
                  <div className="h-1 w-4 bg-status-green opacity-30" />
                </div>
              </div>
              <button
                type="button"
                className="extruded-button mechanical-ease flex items-center justify-center gap-3 rounded bg-safety-orange px-8 py-4 font-technical-label font-bold uppercase tracking-widest text-white active:scale-95"
              >
                SEND MESSAGE
                <MaterialIcon name="send" />
              </button>
            </div>
          </div>
        </div>
      </main>

      <CornerScrew className="left-4 top-20" rotation="rotate-45" />
      <CornerScrew className="right-4 top-20" rotation="-rotate-45" />
      <CornerScrew className="bottom-24 left-4" rotation="rotate-12" />
      <CornerScrew className="bottom-24 right-4" rotation="-rotate-12" />
    </div>
  )
}
