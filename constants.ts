import { NetworkNode, NetworkLink, Alert, LogEntry, NodeType } from './types';

// Based on Fig 4: Testbed's star-mesh hybrid topology
// 3 ONOS Controllers (Mesh)
export const INITIAL_NODES: NetworkNode[] = [
  // Controllers (Triangle Mesh)
  { id: 'c1', label: 'ONOS 1', type: NodeType.CONTROLLER, ip: '172.20.0.5', x: 300, y: 100, status: 'normal' },
  { id: 'c2', label: 'ONOS 2', type: NodeType.CONTROLLER, ip: '172.20.0.6', x: 500, y: 100, status: 'normal' },
  { id: 'c3', label: 'ONOS 3', type: NodeType.CONTROLLER, ip: '172.20.0.7', x: 400, y: 250, status: 'normal' },

  // Switches (Star off controllers)
  { id: 's1', label: 'OF-SW1', type: NodeType.SWITCH, parentId: 'c1', x: 200, y: 150, status: 'normal' },
  { id: 's2', label: 'OF-SW2', type: NodeType.SWITCH, parentId: 'c2', x: 600, y: 150, status: 'normal' },
  { id: 's3', label: 'OF-SW3', type: NodeType.SWITCH, parentId: 'c3', x: 400, y: 350, status: 'normal' },

  // Outstations (Connected to Switches) - Updated to match JSON Data
  // Alert 001: Attacker 10.0.0.3 -> Victim 10.0.0.11
  { id: 'h_vic1', label: 'Victim (Stn 11)', type: NodeType.OUTSTATION, parentId: 's1', ip: '10.0.0.11', x: 120, y: 180, status: 'normal' },
  { id: 'h_att1', label: 'Attacker (Stn 3)', type: NodeType.OUTSTATION, parentId: 's3', ip: '10.0.0.3', x: 320, y: 420, status: 'normal' },
  
  // Alert 002: Attacker 10.0.0.4 -> Victim 10.0.0.12
  { id: 'h_vic2', label: 'Victim (Stn 12)', type: NodeType.OUTSTATION, parentId: 's2', ip: '10.0.0.12', x: 680, y: 180, status: 'normal' },
  { id: 'h_att2', label: 'Attacker (Stn 4)', type: NodeType.OUTSTATION, parentId: 's3', ip: '10.0.0.4', x: 480, y: 420, status: 'normal' },
  
  // SCADA Master
  { id: 'scada', label: 'SCADA Master', type: NodeType.SCADA, parentId: 's2', ip: '10.0.0.2', x: 680, y: 80, status: 'normal' },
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
  { source: 's1', target: 'h_vic1', type: 'star' },
  { source: 's3', target: 'h_att1', type: 'star' },
  { source: 's2', target: 'h_vic2', type: 'star' },
  { source: 's3', target: 'h_att2', type: 'star' },
  { source: 's2', target: 'scada', type: 'star' },
];

export const MOCK_ALERTS: Alert[] = [
  {
    id: '001',
    timestamp: '23:33:20', // Extracted from ISO
    attackerIp: '10.0.0.3',
    victimIp: '10.0.0.11',
    protocol: 'DNP3',
    functionCode: 18,
    description: 'Lateral movement attack: Outstation 3 sent Stop Application command to outstation 11.',
    packetCount: 5, // inferred from "5 unsolicited responses" context or count
    status: 'mitigated',
    mitigationType: 'LLM-Optimized',
    severity: 'critical',
    llmAnalysis: "This attack requires immediate attention due to its critical nature and potential for significant economic losses and safety risks. Blocking the attacker's IP address immediately will prevent further disruption of industrial processes, while also allowing for a thorough investigation into the attack campaign.",
    packetTrace: "Grouped DNP3 lateral movement attack.\nAttacker 10.0.0.3 (station 3) sent FC 18 (Stop Application) to victim 10.0.0.11 (station 11) on port 20011.\nVictim replied with 5 unsolicited responses (FC 130) from source ports 43026/43036.\nExplanation: Lateral movement attack: Outstation 3 sent Stop Application command to outstation 11. Victim responded with 5 unsolicited response(s). Average response time: -1 ms. Part of ongoing attack campaign (4 commands sent).",
    mitigationAction: "LLM classified the grouped lateral movement as a CRITICAL threat and recommended IMMEDIATE_BLOCK. Generated a COMPLETE_IP_BLOCK policy on switch of:0000000000000001 and deployed it via the ONOS controller at 52.90.84.6:8181 (appId=org.onosproject.llm), blocking traffic from attacker 10.0.0.3.",
    ruleBasedAction: "First-level fallback mitigation installed a temporary flow rule via ONOS (appId=org.onosproject.fallback) on of:0000000000000001 to block the observed attack path for alert #001 before LLM confirmation.",
    llmVerification: "LLM confirmed the rule-based assessment, upgraded it to a complete IP block, and removed the earlier fallback flow (flow ID 50665498356023196) once the LLM policy was deployed."
  },
  {
    id: '002',
    timestamp: '23:52:18',
    attackerIp: '10.0.0.4',
    victimIp: '10.0.0.12',
    protocol: 'DNP3',
    functionCode: 18,
    description: 'Lateral movement attack: Outstation 4 sent Stop Application command to outstation 12.',
    packetCount: 7,
    status: 'mitigated',
    mitigationType: 'LLM-Optimized',
    severity: 'critical',
    llmAnalysis: "This attack is a high-priority threat due to its potential for causing significant downtime and safety risks. The use of critical DNP3 commands, combined with the attacker's ability to execute them successfully across switches, warrants an immediate block on all suspicious traffic.",
    packetTrace: "Grouped DNP3 lateral movement attack.\nAttacker 10.0.0.4 (station 4) sent FC 18 (Stop Application) to victim 10.0.0.12 (station 12) on port 20012.\nVictim replied with 7 unsolicited responses (FC 130) from source ports 48700/48704.\nExplanation: Lateral movement attack: Outstation 4 sent Stop Application command to outstation 12. Victim responded with 7 unsolicited response(s). Average response time: -2 ms. Part of ongoing attack campaign (6 commands sent).",
    mitigationAction: "LLM classified the threat as CRITICAL and recommended IMMEDIATE_BLOCK. Generated a COMPLETE_IP_BLOCK policy on switch of:0000000000000002 and deployed it via the ONOS controller at 52.90.84.6:8181 (appId=org.onosproject.llm), blocking traffic from attacker 10.0.0.4.",
    ruleBasedAction: "First-level fallback mitigation installed a temporary flow rule via ONOS (appId=org.onosproject.fallback) on of:0000000000000002 to protect outstation 12 while waiting for LLM analysis.",
    llmVerification: "LLM confirmed the fallback decision, replaced it with the final LLM flow, and deleted the previous fallback rule (flow ID 50665496683673117) once the new policy was active."
  }
];

export const MOCK_LOGS: LogEntry[] = [
  { id: 'l1', timestamp: '23:33:20', source: 'TShark', message: 'Capture: DNP3 Src:10.0.0.3 Dst:10.0.0.11 FC:18 (Stop)' },
  { id: 'l2', timestamp: '23:33:21', source: 'ONOS', message: 'Alert received from attack_detection.py' },
  { id: 'l3', timestamp: '23:33:21', source: 'ONOS', message: 'Applying Rule-Based Policy: Temporary DROP flow on of:0001' },
  { id: 'l4', timestamp: '23:33:22', source: 'Bedrock', message: 'Analysis Complete: Threat CRITICAL. Upgrading to COMPLETE_IP_BLOCK.' },
  { id: 'l5', timestamp: '23:33:23', source: 'ONOS', message: 'Removing fallback flow 50665498356023196' },
];