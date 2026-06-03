export type RiskLevel = 'critical' | 'high' | 'medium' | 'low' | 'safe'

export interface SecurityFinding {
  id: string
  type: string
  description: string
  severity: RiskLevel
  line?: number
}

export interface Contract {
  id: string
  address: string
  deployedAt: string
  blockNumber: number
  status: 'pending' | 'scanning' | 'complete'
  riskLevel: RiskLevel
  findings: SecurityFinding[]
  name: string
  bytecodeSize: number
  gasUsed?: number
}

export interface AgentState {
  status: 'active' | 'idle' | 'error'
  contractsScanned: number
  lastScanTime: string
  uptime: string
  threatsBlocked: number
}