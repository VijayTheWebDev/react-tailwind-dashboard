import { useEffect, useMemo, useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import StatCard from './components/StatCard.jsx'
import RevenueChart from './components/RevenueChart.jsx'
import TaskBoard from './components/TaskBoard.jsx'
import { activity, initialTasks, stats } from './data/dashboard.js'

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [dark, setDark] = useState(false)
  const [tasks, setTasks] = useState(initialTasks)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  const visibleTasks = useMemo(() => tasks.filter((task) => {
    const matchesFilter = filter === 'All' || task.status === filter
    const text = `${task.title} ${task.project} ${task.owner}`.toLowerCase()
    return matchesFilter && text.includes(query.toLowerCase())
  }), [tasks, query, filter])

  const addTask = () => setTasks((current) => [
    { id: Date.now(), title: 'New client website review', project: 'Kottayam Client', owner: 'Vijay', priority: 'Medium', status: 'To Do', due: 'This week' },
    ...current
  ])

  const toggleTask = (id) => setTasks((current) => current.map((task) => (
    task.id === id ? { ...task, status: task.status === 'Done' ? 'To Do' : 'Done' } : task
  )))

  const deleteTask = (id) => setTasks((current) => current.filter((task) => task.id !== id))

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
      <main id="overview" className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-slate-100/85 px-4 py-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85 sm:px-8">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button onClick={() => setSidebarOpen(true)} className="rounded-xl bg-white px-3 py-2 font-bold shadow-sm dark:bg-slate-900 lg:hidden" aria-label="Open menu">☰</button>
              <div>
                <p className="text-xs font-bold uppercase tracking-[.2em] text-emerald-600">Sample Dashboard</p>
                <h1 className="text-xl font-black sm:text-2xl">Good morning, Vijay</h1>
              </div>
            </div>
            <button onClick={() => setDark(!dark)} className="rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-white transition hover:-translate-y-0.5 dark:bg-limebrand dark:text-slate-950">
              {dark ? 'Light mode' : 'Dark mode'}
            </button>
          </div>
        </header>

        <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-8 sm:py-8">
          <section className="animate-rise overflow-hidden rounded-[2rem] bg-slate-950 p-6 text-white shadow-soft sm:p-8">
            <p className="text-sm font-bold uppercase tracking-[.25em] text-limebrand">React + Tailwind CSS</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-black leading-tight sm:text-5xl">A modern dashboard built with components, hooks and utility-first styling.</h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-300">This sample demonstrates reusable React components, useState, useMemo, useEffect, responsive Tailwind layouts, dark mode, search, filters and task interactions.</p>
          </section>

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat, index) => <StatCard key={stat.label} stat={stat} index={index} />)}
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.5fr_.8fr]">
            <RevenueChart />
            <aside className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
              <h2 className="text-xl font-extrabold">Recent activity</h2>
              <div className="mt-6 space-y-4">
                {activity.map((item) => (
                  <div key={item} className="flex gap-3">
                    <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500" />
                    <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-3xl bg-lime-100 p-5 text-slate-900">
                <p className="font-extrabold">Built by VijayTheWebDev</p>
                <p className="mt-1 text-sm">Web developer in Kottayam, Kerala.</p>
                <a href="https://vijaythewebdev.github.io/portfolio/" className="mt-4 inline-block rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-limebrand">View portfolio</a>
              </div>
            </aside>
          </section>

          <TaskBoard tasks={visibleTasks} query={query} setQuery={setQuery} filter={filter} setFilter={setFilter} addTask={addTask} toggleTask={toggleTask} deleteTask={deleteTask} />

          <footer className="pb-4 text-center text-sm text-slate-500 dark:text-slate-400">
            PulseBoard sample data only · React · Vite · Tailwind CSS · Responsive design
          </footer>
        </div>
      </main>
    </div>
  )
}
