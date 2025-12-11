import React, { useMemo } from 'react';
import { NetworkNode, NetworkLink, NodeType } from '../types';
import { Shield, Server, Box, Activity, Zap } from 'lucide-react';

interface TopologyMapProps {
  nodes: NetworkNode[];
  links: NetworkLink[];
  selectedAlertId?: string;
}

const TopologyMap: React.FC<TopologyMapProps> = ({ nodes, links, selectedAlertId }) => {
  
  // Helper to get coordinates
  const getNodePos = (id: string) => nodes.find((n) => n.id === id) || { x: 0, y: 0 };

  const renderIcon = (type: NodeType, status: string) => {
    const colorClass = status === 'compromised' ? 'text-red-500' : status === 'mitigating' ? 'text-amber-400' : 'text-cyan-400';
    
    switch (type) {
      case NodeType.CONTROLLER:
        return <Server className={`w-6 h-6 ${colorClass}`} />;
      case NodeType.SWITCH:
        return <Box className={`w-5 h-5 ${colorClass}`} />;
      case NodeType.SCADA:
        return <Activity className={`w-5 h-5 text-green-400`} />;
      case NodeType.OUTSTATION:
        return <Zap className={`w-5 h-5 ${colorClass}`} />;
      default:
        return <div className="w-4 h-4 bg-slate-500 rounded-full" />;
    }
  };

  return (
    <div className="relative w-full h-full min-h-full bg-slate-900 rounded-xl overflow-hidden border border-slate-800 shadow-inner">
      <div className="absolute top-4 left-4 z-10 bg-slate-900/80 backdrop-blur px-3 py-1 rounded border border-slate-700">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400">Network Topology</h3>
        <p className="text-[10px] text-slate-500">Hybrid Star-Mesh (Atomix + ONOS)</p>
      </div>

      <svg className="w-full h-full pointer-events-none" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet">
        {/* Definitions for gradients/markers */}
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="20" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#475569" />
          </marker>
        </defs>

        {/* Links */}
        {links.map((link, idx) => {
          const start = getNodePos(link.source);
          const end = getNodePos(link.target);
          const isAttackPath = (link.source === 's3' && link.target === 'h2') || (link.source === 's1' && link.target === 'h1');
          
          return (
            <g key={`${link.source}-${link.target}-${idx}`}>
              <line
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                className={`stroke-2 ${link.type === 'mesh' ? 'stroke-indigo-900/50' : 'stroke-slate-700'}`}
                markerEnd="url(#arrowhead)"
              />
              {selectedAlertId && isAttackPath && (
                 <line
                 x1={start.x}
                 y1={start.y}
                 x2={end.x}
                 y2={end.y}
                 className="stroke-red-500/60 stroke-2 animate-dash"
               />
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {nodes.map((node) => (
          <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
            {/* Ping effect for active alerts */}
            {(node.status === 'compromised' || node.status === 'mitigating') && (
              <circle r="20" className="fill-red-500/20 animate-pulse-fast" />
            )}
            
            {/* Node Background */}
            <circle r="16" className="fill-slate-900 stroke-slate-700 stroke-2" />
            
            {/* Icon (HTML embedding in SVG foreignObject is tricky, focusing on circle+icon visual logic) */}
            <foreignObject x="-12" y="-12" width="24" height="24">
               <div className="flex items-center justify-center h-full w-full">
                  {renderIcon(node.type, node.status)}
               </div>
            </foreignObject>

            {/* Labels */}
            <text
              y="30"
              textAnchor="middle"
              className="fill-slate-400 text-[10px] font-mono tracking-tighter"
            >
              {node.label}
            </text>
             <text
              y="40"
              textAnchor="middle"
              className="fill-slate-600 text-[8px] font-mono"
            >
              {node.ip}
            </text>
          </g>
        ))}
      </svg>
      
      {/* Legend overlay */}
      <div className="absolute bottom-4 right-4 bg-slate-900/90 border border-slate-800 p-2 rounded text-[10px] space-y-1 backdrop-blur-sm">
          <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-cyan-400"></div><span>Normal</span></div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-500"></div><span>Attacker</span></div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-amber-400"></div><span>Victim/Mitigating</span></div>
      </div>
    </div>
  );
};

export default TopologyMap;