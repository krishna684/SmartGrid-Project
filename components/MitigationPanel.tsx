import React from 'react';
import { Alert, LogEntry } from '../types';
import { Terminal, Shield, FileText, CheckCircle, ArrowRight, BrainCircuit } from 'lucide-react';

interface MitigationPanelProps {
  alert: Alert | null;
  logs: LogEntry[];
}

const MitigationPanel: React.FC<MitigationPanelProps> = ({ alert, logs }) => {
  if (!alert) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-600 bg-slate-900 border border-slate-800 rounded-xl p-8 min-h-[300px]">
        <Shield className="w-12 h-12 mb-4 opacity-20" />
        <p className="text-center">Select a security event to view mitigation details.</p>
      </div>
    );
  }

  // TShark filter string with braces that needs to be rendered as raw text
  const tsharkFilter = "tcp.port in {20002..20012} && dnp3";

  return (
    <div className="h-full bg-slate-900 border border-slate-800 rounded-xl flex flex-col overflow-hidden shadow-sm">
      <div className="p-3 md:p-4 border-b border-slate-800 bg-slate-900/50 flex items-center gap-2 sticky top-0 z-10">
        <Terminal className="w-4 h-4 text-slate-400" />
        <h2 className="text-sm font-semibold text-slate-200">Event Analysis & Mitigation</h2>
      </div>

      <div className="p-3 md:p-4 overflow-y-auto space-y-6 flex-1">
        {/* Detection Details */}
        <div className="space-y-2">
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Detection Logic (TShark)</h3>
          <div className="bg-slate-950 p-3 rounded border border-slate-800 font-mono text-xs">
            <div className="grid grid-cols-[80px_1fr] md:grid-cols-[100px_1fr] gap-2 mb-1">
               <span className="text-slate-500">Filter:</span>
               <span className="text-indigo-400 break-all">{tsharkFilter}</span>
            </div>
            <div className="grid grid-cols-[80px_1fr] md:grid-cols-[100px_1fr] gap-2 mb-1">
               <span className="text-slate-500">Pattern:</span>
               <span className="text-red-400">Function Code {alert.functionCode} (STOP)</span>
            </div>
             <div className="grid grid-cols-[80px_1fr] md:grid-cols-[100px_1fr] gap-2">
               <span className="text-slate-500">Volume:</span>
               <span className="text-slate-300">{alert.packetCount} packets / 100ms</span>
            </div>
          </div>
        </div>

        {/* Workflow Visualizer */}
        <div className="space-y-2">
           <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Defense Workflow</h3>
           <div className="flex items-center justify-between bg-slate-950 p-4 rounded border border-slate-800">
              
              {/* Step 1: Detect */}
              <div className="flex flex-col items-center gap-2">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-red-900/30 border border-red-500/50 flex items-center justify-center text-red-400 shrink-0">
                      <Terminal className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  <span className="text-[10px] text-slate-400 text-center">TShark Detect</span>
              </div>

              <ArrowRight className="w-3 h-3 md:w-4 md:h-4 text-slate-600" />

              {/* Step 2: Rule Based */}
              <div className="flex flex-col items-center gap-2">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-cyan-900/30 border border-cyan-500/50 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.2)] shrink-0">
                      <Shield className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  <div className="text-center">
                    <span className="block text-[10px] text-cyan-400 font-bold">Blocked</span>
                    <span className="hidden md:block text-[9px] text-slate-500">Rule-Based</span>
                  </div>
              </div>

               <ArrowRight className="w-3 h-3 md:w-4 md:h-4 text-slate-600" />

              {/* Step 3: LLM */}
              <div className="flex flex-col items-center gap-2">
                  <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full border flex items-center justify-center transition-all shrink-0 ${
                      alert.status === 'analyzing' 
                        ? 'bg-purple-900/20 border-purple-500/50 text-purple-400 animate-pulse' 
                        : 'bg-slate-800 border-slate-700 text-slate-600'
                  }`}>
                      <BrainCircuit className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  <span className="text-[10px] text-slate-400 text-center">LLM Analysis</span>
              </div>
           </div>
        </div>

        {/* Live Logs */}
        <div className="space-y-2">
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center justify-between">
            <span>System Logs</span>
            <span className="text-[10px] normal-case bg-slate-800 px-1.5 rounded text-slate-400">Live</span>
          </h3>
          <div className="bg-black/50 p-3 rounded border border-slate-800 font-mono text-[10px] h-40 overflow-y-auto space-y-1">
            {logs.map((log) => (
                <div key={log.id} className="grid grid-cols-[50px_50px_1fr] md:grid-cols-[60px_60px_1fr] gap-2 border-b border-slate-800/50 pb-1 last:border-0">
                    <span className="text-slate-500">{log.timestamp}</span>
                    <span className={`${
                        log.source === 'TShark' ? 'text-yellow-500' :
                        log.source === 'ONOS' ? 'text-cyan-500' :
                        'text-purple-500'
                    }`}>{log.source}</span>
                    <span className="text-slate-300 break-words">{log.message}</span>
                </div>
            ))}
            {alert.status === 'analyzing' && (
                <div className="animate-pulse text-purple-400 pt-2 text-center italic">
                    Initializing Bedrock session for Llama 3.1 405B...
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MitigationPanel;