export default function StatCard({ stat, index }) {
  return (
    <article className="animate-rise rounded-3xl bg-white p-6 shadow-soft transition hover:-translate-y-1 dark:bg-slate-900" style={{ animationDelay: `${index * 90}ms` }}>
      <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{stat.label}</p>
      <div className="mt-4 flex items-end justify-between gap-3">
        <p className="text-3xl font-black tracking-tight">{stat.value}</p>
        <span className="rounded-full bg-lime-100 px-3 py-1 text-xs font-bold text-lime-800">{stat.change}</span>
      </div>
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{stat.note}</p>
    </article>
  )
}
