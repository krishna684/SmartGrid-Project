import React from 'react';
import { Alert } from '../types';
import { AlertTriangle, ShieldCheck, Cpu, AlertOctagon } from 'lucide-react';

interface AlertFeedProps {
  alerts: Alert[];
  onSelect: (id: string) => void;
  selectedId?: string;
  className?: string;
}

const AlertFeed: React.FC<AlertFeedProps> = ({ alerts, onSelect, selectedId, className = 'h-full' }) => {
  return (
    <div className={`${className} flex flex-col bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-sm`}>
      <div className="p-3 md:p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/80 backdrop-blur sticky top-0 z-10">
        <h2 className="text-sm font-semibold text-slate-200">Security Events</h2>
        <span className="bg-red-900/30 text-red-400 text-xs px-2 py-0.5 rounded-full border border-red-900/50">
          {alerts.length} Active
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2 space-y-2 scroll-smooth">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            onClick={() => onSelect(alert.id)}
            className={`cursor-pointer p-3 rounded-lg border transition-all ${
              selectedId === alert.id
                ? 'bg-slate-800 border-indigo-500/50 shadow-[0_0_10px_rgba(99,102,241,0.1)]'
                : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                {alert.severity === 'critical' ? (
                    <AlertOctagon className="w-4 h-4 text-purple-500" />
                ) : (
                    <AlertTriangle className={`w-4 h-4 ${alert.severity === 'high' ? 'text-red-500' : 'text-amber-500'}`} />
                )}
                <span className="text-xs font-mono text-slate-400">{alert.timestamp.split('T')[1]?.substring(0,8) || alert.timestamp}</span>
              </div>
              <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${
                  alert.status === 'detected' ? 'bg-red-950 text-red-400' : 'bg-amber-950 text-amber-400'
              }`}>
                {alert.status}
              </span>
            </div>
            
            <h3 className="text-sm font-medium text-slate-200 mb-1 line-clamp-2">{alert.description}</h3>
            
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-500 mt-2">
               <div>
                  <span className="block text-[9px] uppercase tracking-wider text-slate-600">Attacker</span>
                  <span className="font-mono text-red-400">{alert.attackerIp}</span>
               </div>
               <div>
                  <span className="block text-[9px] uppercase tracking-wider text-slate-600">Victim</span>
                  <span className="font-mono text-amber-400">{alert.victimIp}</span>
               </div>
            </div>

            <div className="mt-3 flex items-center gap-2 pt-2 border-t border-slate-800/50">
               {alert.mitigationType !== 'None' && (
                   <div className="flex items-center gap-1 text-[10px] text-cyan-400">
                       <ShieldCheck className="w-3 h-3" />
                       Mitigation Active
                   </div>
               )}
                {alert.status === 'analyzing' && (
                   <div className="flex items-center gap-1 text-[10px] text-purple-400 animate-pulse">
                       <Cpu className="w-3 h-3" />
                       LLM Analysis Pending...
                   </div>
               )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertFeed;