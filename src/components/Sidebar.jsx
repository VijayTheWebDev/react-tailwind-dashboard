const links = ['Overview', 'Projects', 'Tasks', 'Clients', 'Analytics', 'Settings']

export default function Sidebar({ open, setOpen }) {
  return (
    <>
      <div onClick={() => setOpen(false)} className={`fixed inset-0 z-30 bg-slate-950/50 lg:hidden ${open ? 'block' : 'hidden'}`} />
      <aside className={`fixed inset-y-0 left-0 z-40 w-72 -translate-x-full bg-slate-950 p-6 text-white transition-transform duration-300 lg:translate-x-0 ${open ? 'translate-x-0' : ''}`}>
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-limebrand font-black text-slate-950">P</div>
          <div>
            <p className="text-lg font-extrabold">PulseBoard</p>
            <p className="text-xs text-slate-400">React + Tailwind</p>
          </div>
        </div>
        <nav className="mt-10 space-y-2">
          {links.map((link, index) => (
            <a key={link} href="#overview" onClick={() => setOpen(false)} className={`block rounded-xl px-4 py-3 text-sm font-semibold transition hover:bg-white/10 ${index === 0 ? 'bg-limebrand text-slate-950 hover:bg-limebrand' : 'text-slate-300'}`}>
              {link}
            </a>
          ))}
        </nav>
        <div className="mt-10 rounded-3xl bg-white/10 p-5">
          <p className="text-sm font-bold">Sample project</p>
          <p className="mt-2 text-sm leading-6 text-slate-300">Built with React components, hooks, Tailwind utility classes and responsive design.</p>
        </div>
      </aside>
    </>
  )
}
