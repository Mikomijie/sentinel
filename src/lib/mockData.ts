import type { Contract, AgentState } from './types'
export const agentState: AgentState = {
  status: 'active',
  contractsScanned: 247,
  lastScanTime: '2 seconds ago',
  uptime: '3h 42m',
  threatsBlocked: 18
}

export const mockContracts: Contract[] = [
  {
    id: '1',
    name: 'UnknownToken',
    address: '0x7f3a9B2c4D1e8F6a0C5d2E9b3A7f1C8d4E2b6F9a',
    deployedAt: '2026-05-30T07:12:00Z',
    blockNumber: 4821033,
    status: 'complete',
    riskLevel: 'critical',
    bytecodeSize: 4821,
    gasUsed: 284000,
    findings: [
      {
        id: 'f1',
        type: 'Reentrancy Attack',
        description: 'External call made before state update. Attacker can re-enter and drain funds repeatedly.',
        severity: 'critical',
        line: 42
      },
      {
        id: 'f2',
        type: 'Unchecked Return Value',
        description: 'Return value of external call is not checked. Silent failures possible.',
        severity: 'high',
        line: 67
      }
    ]
  },
  {
    id: '2',
    name: 'SomniaVault',
    address: '0x3c1D8e2F9a4B7d0E6c5A1f8B2e4D9c7A3b6F0e1C',
    deployedAt: '2026-05-30T07:08:00Z',
    blockNumber: 4821018,
    status: 'complete',
    riskLevel: 'medium',
    bytecodeSize: 2340,
    gasUsed: 156000,
    findings: [
      {
        id: 'f3',
        type: 'Centralization Risk',
        description: 'Owner has unrestricted ability to pause contract and withdraw all funds.',
        severity: 'medium',
        line: 23
      }
    ]
  },
  {
    id: '3',
    name: 'SimpleTransfer',
    address: '0x9A2c4E1b7F3d0C8e5B6a2D4f1E9c3A7b0F2d8C4e',
    deployedAt: '2026-05-30T07:01:00Z',
    blockNumber: 4820997,
    status: 'complete',
    riskLevel: 'safe',
    bytecodeSize: 980,
    gasUsed: 89000,
    findings: []
  },
  {
    id: '4',
    name: 'PendingContract',
    address: '0x1B4f2C9e7A0d3F8b5E6c1A4d7F2e9B0c3D5a8E1f',
    deployedAt: '2026-05-30T07:14:00Z',
    blockNumber: 4821041,
    status: 'scanning',
    riskLevel: 'low',
    bytecodeSize: 1560,
    gasUsed: 124000,
    findings: []
  },
  {
    id: '5',
    name: 'DeFiSwap',
    address: '0x4D2e8F1c9B3a7E0d5C6f2A4b8E1d3F9c7A0b2E4f',
    deployedAt: '2026-05-30T06:55:00Z',
    blockNumber: 4820981,
    status: 'complete',
    riskLevel: 'high',
    bytecodeSize: 6240,
    gasUsed: 412000,
    findings: [
      {
        id: 'f4',
        type: 'Integer Overflow',
        description: 'Arithmetic operations not protected against overflow. Could manipulate token balances.',
        severity: 'high',
        line: 89
      },
      {
        id: 'f5',
        type: 'Flash Loan Vulnerability',
        description: 'Price oracle can be manipulated within a single transaction block.',
        severity: 'high',
        line: 134
      }
    ]
  }
]