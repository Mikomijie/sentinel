import { AlertTriangle, CheckCircle, Shield, ArrowLeft, Clock, Zap } from 'lucide-react'
import { mockContracts } from '../lib/mockData'
import type { RiskLevel } from '../lib/types'
import type { Page } from '../pages/types'
const riskConfig: Record<RiskLevel, { label: string; color: string; bg: string; border: string; hero: string }> = {
  critical: { label: 'Critical Risk', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', hero: 'bg-red-600' },
  high: { label: 'High Risk', color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200', hero: 'bg-orange-500' },
  medium: { label: 'Medium Risk', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200', hero: 'bg-amber-500' },
  low: { label: 'Low Risk', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200', hero: 'bg-blue-500' },
  safe: { label: 'Safe', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200', hero: 'bg-emerald-500' }
}

const severityIcon = (s: RiskLevel) => {
  if (s === 'critical' || s === 'high') return <AlertTriangle className="w-4 h-4 text-red-500" />
  if (s === 'safe') return <CheckCircle className="w-4 h-4 text-emerald-500" />
  return <Shield className="w-4 h-4 text-amber-500" />
}

interface Props {
  id: string | null
  navigateTo: (p: Page, id?: string) => void
}

export default function ContractDetail({ id, navigateTo }: Props) {
  const contract = mockContracts.find(c => c.id === id)

  if (!contract) return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <p className="text-gray-400">Contract not found.</p>
    </div>
  )

  const risk = riskConfig[contract.riskLevel]

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">

      {/* Back Button */}
      <button
        onClick={() => navigateTo('dashboard')}
        className="flex items-center gap-2 text-gray-400 hover:text-gray-900 text-sm font-medium mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </button>

      {/* Hero Banner */}
      <div className={`${risk.hero} rounded-2xl p-6 mb-6 text-white`}>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-white/80" />
              <span className="text-white/80 text-sm font-medium">Security Report</span>
            </div>
            <h1 className="text-2xl font-bold">{contract.name}</h1>
            <p className="font-mono text-white/70 text-sm mt-1">{contract.address}</p>
          </div>
          <div className="text-right">
            <p className="text-white/70 text-xs mb-1">Risk Level</p>
            <p className="text-white text-2xl font-bold">{risk.label}</p>
            <p className="text-white/70 text-xs mt-1">{contract.findings.length} findings</p>
          </div>
        </div>
      </div>

      {/* Contract Info */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-6 shadow-sm">
        <h2 className="text-gray-900 font-semibold mb-4">Contract Details</h2>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Block Number', value: `#${contract.blockNumber}`, icon: Zap },
            { label: 'Bytecode Size', value: `${contract.bytecodeSize} bytes`, icon: Shield },
            { label: 'Gas Used', value: contract.gasUsed?.toLocaleString() ?? 'N/A', icon: Zap },
            { label: 'Deployed At', value: new Date(contract.deployedAt).toLocaleString(), icon: Clock },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="bg-gray-50 rounded-xl p-4 flex items-center gap-3">
              <Icon className="w-4 h-4 text-indigo-400" />
              <div>
                <p className="text-gray-400 text-xs">{label}</p>
                <p className="text-gray-900 text-sm font-semibold font-mono mt-0.5">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Findings */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
        <h2 className="text-gray-900 font-semibold mb-4 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-500" />
          Security Findings
          <span className="bg-gray-100 text-gray-500 text-xs px-2 py-0.5 rounded-full">
            {contract.findings.length}
          </span>
        </h2>

        {contract.findings.length === 0 ? (
          <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 rounded-xl p-4">
            <CheckCircle className="w-5 h-5 text-emerald-500" />
            <div>
              <p className="text-emerald-700 font-semibold text-sm">No issues detected</p>
              <p className="text-emerald-600 text-xs mt-0.5">This contract passed all security checks</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {contract.findings.map((finding, i) => {
              const fr = riskConfig[finding.severity]
              return (
                <div
                  key={finding.id}
                  className={`border rounded-xl p-4 slide-in ${fr.bg} ${fr.border}`}
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {severityIcon(finding.severity)}
                      <p className={`font-semibold text-sm ${fr.color}`}>{finding.type}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      {finding.line && (
                        <span className="text-gray-400 font-mono text-xs">Line {finding.line}</span>
                      )}
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${fr.bg} ${fr.border} ${fr.color}`}>
                        {fr.label}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{finding.description}</p>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}