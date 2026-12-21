const bars = [42, 58, 50, 72, 64, 86, 78, 96, 88, 110, 102, 124]
const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export default function RevenueChart() {
  const max = Math.max(...bars)
  return (
    <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold">Revenue growth</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Monthly sample revenue in thousands</p>
        </div>
        <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-bold text-limebrand">+18.2%</span>
      </div>
      <div className="mt-8 flex h-56 items-end gap-2 sm:gap-3" aria-label="Bar chart showing monthly revenue growth">
        {bars.map((value, index) => (
          <div key={labels[index]} className="group flex flex-1 flex-col items-center gap-2">
            <span className="text-[10px] font-bold text-slate-400 opacity-0 transition group-hover:opacity-100">₹{value}k</span>
            <div className="w-full rounded-t-xl bg-gradient-to-t from-emerald-500 to-limebrand transition-all duration-700 group-hover:brightness-110" style={{ height: `${(value / max) * 170}px` }} />
            <span className="text-[10px] font-semibold text-slate-400">{labels[index]}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
