import { NetworkNode, NetworkLink, Alert, LogEntry, NodeType } from './types';

// Based on Fig 4: Testbed's star-mesh hybrid topology
// 3 ONOS Controllers (Mesh)
export const INITIAL_NODES: NetworkNode[] = [
  // Controllers (Triangle Mesh)
  { id: 'c1', label: 'ONOS 1', type: NodeType.CONTROLLER, ip: '172.20.0.5', x: 300, y: 100, status: 'normal' },
  { id: 'c2', label: 'ONOS 2', type: NodeType.CONTROLLER, ip: '172.20.0.6', x: 500, y: 100, status: 'normal' },
  { id: 'c3', label: 'ONOS 3', type: NodeType.CONTROLLER, ip: '172.20.0.7', x: 400, y: 250, status: 'normal' },

  // Switches (Star off controllers) - Simplified for visual clarity
  { id: 's1', label: 'OF-SW1', type: NodeType.SWITCH, parentId: 'c1', x: 200, y: 150, status: 'normal' },
  { id: 's2', label: 'OF-SW2', type: NodeType.SWITCH, parentId: 'c2', x: 600, y: 150, status: 'normal' },
  { id: 's3', label: 'OF-SW3', type: NodeType.SWITCH, parentId: 'c3', x: 400, y: 350, status: 'normal' },

  // Outstations (Connected to Switches)
  { id: 'h1', label: 'Victim (10.0.0.5)', type: NodeType.OUTSTATION, parentId: 's1', ip: '10.0.0.5', x: 120, y: 180, status: 'normal' },
  { id: 'h2', label: 'Attacker (10.0.0.9)', type: NodeType.OUTSTATION, parentId: 's3', ip: '10.0.0.9', x: 320, y: 420, status: 'normal' },
  { id: 'h3', label: 'SCADA Master', type: NodeType.SCADA, parentId: 's2', ip: '10.0.0.2', x: 680, y: 180, status: 'normal' },
];

export const INITIAL_LINKS: NetworkLink[] = [
  // Mesh Links (Controller <-> Controller)
  { source: 'c1', target: 'c2', type: 'mesh' },
  { source: 'c2', target: 'c3', type: 'mesh' },
  { source: 'c3', target: 'c1', type: 'mesh' },
  
  // Star Links (Controller <-> Switch)
  { source: 'c1', target: 's1', type: 'star' },
  { source: 'c2', target: 's2', type: 'star' },
  { source: 'c3', target: 's3', type: 'star' },

  // Device Links (Switch <-> Host)
  { source: 's1', target: 'h1', type: 'star' },
  { source: 's2', target: 'h3', type: 'star' },
  { source: 's3', target: 'h2', type: 'star' },
];

export const MOCK_ALERTS: Alert[] = [
  {
    id: 'evt-001',
    timestamp: '14:02:23',
    attackerIp: '10.0.0.9',
    victimIp: '10.0.0.5',
    protocol: 'DNP3',
    functionCode: 18, // Stop outstation (from PDF)
    description: 'Suspicious DNP3 traffic detected. Unauthorized STOP command.',
    packetCount: 254,
    status: 'analyzing',
    mitigationType: 'Rule-based',
    severity: 'high',
  },
  {
    id: 'evt-002',
    timestamp: '13:55:10',
    attackerIp: '10.0.0.12',
    victimIp: '10.0.0.5',
    protocol: 'TCP',
    functionCode: 0,
    description: 'High frequency TCP Syn scan detected.',
    packetCount: 1200,
    status: 'mitigated',
    mitigationType: 'Rule-based',
    severity: 'medium',
  }
];

export const MOCK_LOGS: LogEntry[] = [
  { id: 'l1', timestamp: '14:02:23', source: 'TShark', message: 'Capture: DNP3 Src:10.0.0.9 Dst:10.0.0.5 FC:18 (Stop)' },
  { id: 'l2', timestamp: '14:02:24', source: 'ONOS', message: 'Alert received from attack_detection.py' },
  { id: 'l3', timestamp: '14:02:24', source: 'ONOS', message: 'Applying Rule-Based Policy: DROP flow installed for 10.0.0.9' },
  { id: 'l4', timestamp: '14:02:25', source: 'Bedrock', message: 'Sending attack context to LLM (Llama 3.1 405B) for analysis...' },
];