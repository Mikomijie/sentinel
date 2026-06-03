import { Shield } from 'lucide-react'
import type { Page } from '../pages/types'

interface Props {
  page: Page
  navigateTo: (p: Page, id?: string) => void
}

export default function Navbar({ page, navigateTo }: Props) {
  return (
    <nav className="bg-white border-b border-gray-100 px-8 py-4 flex items-center justify-between sticky top-0 z-50 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center">
          <Shield className="w-5 h-5 text-white" />
        </div>
        <div>
          <span className="text-gray-900 font-bold text-lg tracking-tight">
            Sentinel<span className="text-indigo-600">AI</span>
          </span>
          <div className="flex items-center gap-1.5 mt-0.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 pulse-dot" />
            <span className="text-gray-400 text-xs">Somnia Testnet</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1">
        {(['dashboard', 'reports'] as Page[]).map(p => (
          <button
            key={p}
            onClick={() => navigateTo(p)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
              page === p
                ? 'bg-indigo-50 text-indigo-600'
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-full">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 pulse-dot" />
        Agent Active
      </div>
    </nav>
  )
}