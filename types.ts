export enum NodeType {
  CONTROLLER = 'ONOS_CONTROLLER',
  SWITCH = 'OPENFLOW_SWITCH',
  OUTSTATION = 'OUTSTATION', // Victim or Attacker
  SCADA = 'SCADA_MASTER'
}

export interface NetworkNode {
  id: string;
  label: string;
  type: NodeType;
  ip?: string;
  x: number;
  y: number;
  status: 'normal' | 'compromised' | 'mitigating' | 'down';
  parentId?: string; // For simple star connecting
}

export interface NetworkLink {
  source: string;
  target: string;
  type: 'mesh' | 'star'; // Mesh between controllers, Star to switches
  active?: boolean;
}

export interface Alert {
  id: string;
  timestamp: string;
  attackerIp: string;
  victimIp: string;
  protocol: 'DNP3' | 'TCP';
  functionCode: number; // e.g., 18 for STOP
  description: string;
  packetCount: number;
  status: 'detected' | 'mitigated' | 'analyzing';
  mitigationType: 'Rule-based' | 'LLM-Optimized' | 'None';
  severity: 'critical' | 'high' | 'medium' | 'low';
  llmAnalysis?: string;
  // New detailed fields
  packetTrace?: string;
  mitigationAction?: string;
  ruleBasedAction?: string;
  llmVerification?: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  source: 'TShark' | 'ONOS' | 'Bedrock';
  message: string;
}