import { NavLink, Outlet } from 'react-router-dom'
import {
  LayoutDashboard,
  ArrowLeftRight,
  PieChart,
  Target,
  Wallet,
  Moon,
  Sun,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/format'

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/transactions', label: 'Transações', icon: ArrowLeftRight },
  { to: '/reports', label: 'Relatórios', icon: PieChart },
  { to: '/goals', label: 'Metas', icon: Target },
]

export function Layout() {
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false
    return (
      localStorage.getItem('theme') === 'dark' ||
      (!('theme' in localStorage) &&
        window.matchMedia('(prefers-color-scheme: dark)').matches)
    )
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <div className="min-h-screen flex bg-bg-secondary">
      <aside className="hidden md:flex w-60 flex-col border-r border-border bg-bg-primary">
        <div className="flex items-center gap-2.5 px-5 h-16 border-b border-border">
          <div className="h-8 w-8 rounded-lg bg-accent text-accent-fg flex items-center justify-center">
            <Wallet className="h-4 w-4" />
          </div>
          <div>
            <div className="font-semibold text-sm leading-tight">FinanceFlow</div>
            <div className="text-2xs text-text-tertiary leading-tight">v1.0.0</div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-accent/10 text-accent'
                    : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary',
                )
              }
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-border p-3">
          <button
            onClick={() => setDark((v) => !v)}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-text-secondary hover:bg-bg-tertiary hover:text-text-primary"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            {dark ? 'Modo claro' : 'Modo escuro'}
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <MobileHeader dark={dark} setDark={setDark} />
        <main className="flex-1 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function MobileHeader({ dark, setDark }: { dark: boolean; setDark: (v: boolean) => void }) {
  return (
    <header className="md:hidden flex items-center justify-between border-b border-border bg-bg-primary px-4 h-14">
      <div className="flex items-center gap-2">
        <div className="h-7 w-7 rounded-md bg-accent text-accent-fg flex items-center justify-center">
          <Wallet className="h-4 w-4" />
        </div>
        <span className="font-semibold text-sm">FinanceFlow</span>
      </div>
      <button
        onClick={() => setDark(!dark)}
        className="p-2 text-text-secondary hover:text-text-primary"
        aria-label="Alternar tema"
      >
        {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>
    </header>
  )
}
