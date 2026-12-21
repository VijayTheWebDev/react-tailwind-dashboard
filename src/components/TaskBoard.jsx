const statusStyles = {
  'To Do': 'bg-amber-100 text-amber-800',
  'In Progress': 'bg-sky-100 text-sky-800',
  Done: 'bg-emerald-100 text-emerald-800'
}
const priorityStyles = {
  High: 'text-red-600',
  Medium: 'text-amber-600',
  Low: 'text-slate-500'
}

export default function TaskBoard({ tasks, query, setQuery, filter, setFilter, addTask, toggleTask, deleteTask }) {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold">Project tasks</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Search, filter, add, complete and delete tasks with React state.</p>
        </div>
        <button onClick={addTask} className="rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-limebrand transition hover:-translate-y-0.5">+ Add sample task</button>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-[1fr_auto]">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tasks, projects or owners…" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-emerald-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800" />
        <div className="flex flex-wrap gap-2">
          {['All', 'To Do', 'In Progress', 'Done'].map((item) => (
            <button key={item} onClick={() => setFilter(item)} className={`rounded-full px-4 py-3 text-sm font-bold transition ${filter === item ? 'bg-limebrand text-slate-950' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'}`}>{item}</button>
          ))}
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {tasks.map((task) => (
          <article key={task.id} className="grid gap-4 rounded-2xl border border-slate-100 p-4 transition hover:border-emerald-200 hover:bg-emerald-50/40 dark:border-slate-800 dark:hover:bg-slate-800 sm:grid-cols-[auto_1fr_auto] sm:items-center">
            <input type="checkbox" checked={task.status === 'Done'} onChange={() => toggleTask(task.id)} className="h-5 w-5 accent-emerald-600" aria-label={`Mark ${task.title} done`} />
            <div>
              <h3 className={`font-bold ${task.status === 'Done' ? 'text-slate-400 line-through' : ''}`}>{task.title}</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{task.project} · {task.owner} · Due {task.due} · <span className={`font-bold ${priorityStyles[task.priority]}`}>{task.priority} priority</span></p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusStyles[task.status]}`}>{task.status}</span>
              <button onClick={() => deleteTask(task.id)} className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-600 transition hover:bg-red-100">Delete</button>
            </div>
          </article>
        ))}
        {tasks.length === 0 && <p className="rounded-2xl bg-slate-50 p-6 text-center text-sm font-semibold text-slate-500 dark:bg-slate-800">No tasks match your search.</p>}
      </div>
    </section>
  )
}
