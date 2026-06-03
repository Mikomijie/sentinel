import { useState } from 'react'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Reports from './pages/Reports'
import ContractDetail from './pages/ContractDetail'
import type { Page } from './pages/types'

function App() {
  const [page, setPage] = useState<Page>('dashboard')
  const [selectedContractId, setSelectedContractId] = useState<string | null>(null)

  const navigateTo = (p: Page, id?: string) => {
    setPage(p)
    if (id) setSelectedContractId(id)
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar page={page} navigateTo={navigateTo} />
      {page === 'dashboard' && <Dashboard navigateTo={navigateTo} />}
      {page === 'reports' && <Reports navigateTo={navigateTo} />}
      {page === 'contract' && <ContractDetail id={selectedContractId} navigateTo={navigateTo} />}
    </div>
  )
}

export default App