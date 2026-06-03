import { useState, useEffect } from 'react'
import { Shield, AlertTriangle, CheckCircle, Activity, Zap } from 'lucide-react'
import { mockContracts, agentState } from '../lib/mockData'
import type { RiskLevel } from '../lib/types'
import type { Page } from '../pages/types'
const riskConfig: Record<RiskLevel, { label: string; color: string; bg: string; border: string }> = {
  critical: { label: 'Critical', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' },
  high: { label: 'High', color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200' },
  medium: { label: 'Medium', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
  low: { label: 'Low', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
  safe: { label: 'Safe', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' }
}

interface Props {
  navigateTo: (p: Page, id?: string) => void
}

export default function Dashboard({ navigateTo }: Props) {
  const contracts = mockContracts
  const [scanCount, setScanCount] = useState(agentState.contractsScanned)

  useEffect(() => {
    const interval = setInterval(() => {
      setScanCount(prev => prev + 1)
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  const critical = contracts.filter(c => c.riskLevel === 'critical').length
  const high = contracts.filter(c => c.riskLevel === 'high').length
  const safe = contracts.filter(c => c.riskLevel === 'safe').length
  const scanning = contracts.filter(c => c.status === 'scanning').length

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Contract Monitor</h1>
          <p className="text-gray-400 text-sm mt-1">Autonomous AI security scanning on Somnia</p>
        </div>
        <button
          onClick={() => navigateTo('reports')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors flex items-center gap-2"
        >
          <Shield className="w-4 h-4" />
          View Reports
        </button>
      </div>

      {/* Agent Status Card */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-6 shadow-sm">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-gray-900 font-semibold">AI Security Agent</h2>
            <p className="text-gray-400 text-sm mt-0.5">Powered by Somnia LLM Inference Agent</p>
          </div>
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 pulse-dot" />
            Active
          </div>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Contracts Scanned', value: scanCount, icon: Activity, color: 'text-indigo-600' },
            { label: 'Threats Blocked', value: agentState.threatsBlocked, icon: Shield, color: 'text-red-500' },
            { label: 'Last Scan', value: agentState.lastScanTime, icon: Zap, color: 'text-amber-500' },
            { label: 'Uptime', value: agentState.uptime, icon: CheckCircle, color: 'text-emerald-500' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Icon className={`w-4 h-4 ${color}`} />
                <p className="text-gray-400 text-xs font-medium">{label}</p>
              </div>
              <p className="text-gray-900 text-xl font-bold">{value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Critical', value: critical, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100', sub: 'immediate action' },
          { label: 'High Risk', value: high, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-100', sub: 'review needed' },
          { label: 'Safe', value: safe, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100', sub: 'clean contracts' },
          { label: 'Scanning', value: scanning, color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-100', sub: 'in progress' },
        ].map(({ label, value, color, bg, border, sub }) => (
          <div key={label} className={`${bg} border ${border} rounded-2xl p-5`}>
            <p className="text-gray-500 text-xs font-medium mb-2">{label}</p>
            <p className={`text-2xl font-bold ${color}`}>{value}</p>
            <p className="text-gray-400 text-xs mt-1">{sub}</p>
          </div>
        ))}
      </div>

      {/* Contract Feed */}
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between">
          <h2 className="text-gray-900 font-semibold text-sm flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            Live Contract Feed
            <span className="bg-gray-100 text-gray-500 text-xs px-2 py-0.5 rounded-full">
              {contracts.length}
            </span>
          </h2>
          <span className="text-gray-400 text-xs">Auto-scanning every block</span>
        </div>

        <div className="divide-y divide-gray-50">
          {contracts.map((contract, i) => {
            const risk = riskConfig[contract.riskLevel]
            const isScanning = contract.status === 'scanning'
            return (
              <div
                key={contract.id}
                onClick={() => navigateTo('contract', contract.id)}
                className="px-6 py-4 hover:bg-gray-50 cursor-pointer transition-colors slide-in flex items-center justify-between"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${risk.bg} border ${risk.border}`}>
                    <span className={`text-sm font-bold ${risk.color}`}>{contract.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="text-gray-900 font-semibold text-sm">{contract.name}</p>
                    <p className="text-gray-400 font-mono text-xs mt-0.5">{contract.address.slice(0, 20)}...</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-xs text-gray-400">
                  <span>Block <span className="font-mono text-gray-600">#{contract.blockNumber}</span></span>
                  <span>{contract.findings.length} findings</span>
                  <span>{contract.bytecodeSize} bytes</span>
                  <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-medium ${risk.bg} ${risk.border} ${risk.color}`}>
                    {isScanning && <div className="w-1.5 h-1.5 rounded-full bg-current pulse-dot" />}
                    {isScanning ? 'Scanning...' : risk.label}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}