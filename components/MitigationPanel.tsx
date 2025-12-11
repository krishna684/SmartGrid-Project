import React from 'react';
import { Alert, LogEntry } from '../types';
import { Terminal, Shield, FileText, CheckCircle, BrainCircuit, Sparkles, AlertOctagon, GitMerge } from 'lucide-react';

interface MitigationPanelProps {
  alert: Alert | null;
  logs: LogEntry[];
  className?: string;
}

const MitigationPanel: React.FC<MitigationPanelProps> = ({ alert, logs, className = 'h-full' }) => {
  const containerClasses = `${className} bg-slate-900 border border-slate-800 rounded-xl flex flex-col overflow-hidden shadow-sm transition-all`;

  if (!alert) {
    return (
      <div className={`${containerClasses} items-center justify-center text-slate-600 p-8 min-h-[300px]`}>
        <Shield className="w-12 h-12 mb-4 opacity-20" />
        <p className="text-center">Select a security event to view mitigation details.</p>
      </div>
    );
  }

  // TShark filter string with braces that needs to be rendered as raw text
  const tsharkFilter = "tcp.port in {20002..20012} && dnp3";

  return (
    <div className={containerClasses}>
      <div className="p-3 md:p-4 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between sticky top-0 z-20 backdrop-blur-md">
        <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-slate-400" />
            <h2 className="text-sm font-semibold text-slate-200">Event Analysis & Mitigation</h2>
        </div>
        {alert.severity === 'critical' && (
             <span className="flex items-center gap-1 text-[10px] bg-red-950/50 text-red-400 border border-red-900 px-2 py-0.5 rounded font-bold uppercase tracking-wider animate-pulse">
                <AlertOctagon className="w-3 h-3" /> Critical Threat
             </span>
        )}
      </div>

      <div className="p-3 md:p-4 overflow-y-auto space-y-6 flex-1 scroll-smooth">
        
        {/* Detection Details */}
        <div className="space-y-2">
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Detection Logic (TShark)</h3>
          <div className="bg-slate-950 p-3 rounded border border-slate-800 font-mono text-xs">
            {alert.packetTrace ? (
                <div className="space-y-2">
                    <div className="grid grid-cols-[80px_1fr] gap-2 mb-2 pb-2 border-b border-slate-800">
                        <span className="text-slate-500">Filter:</span>
                        <span className="text-indigo-400 break-all">{tsharkFilter}</span>
                    </div>
                    <p className="text-slate-300 whitespace-pre-wrap leading-relaxed">{alert.packetTrace}</p>
                </div>
            ) : (
                <>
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
                    <span className="text-slate-300">{alert.packetCount} packets</span>
                    </div>
                </>
            )}
          </div>
        </div>

        {/* Workflow Visualizer */}
        <div className="space-y-2">
           <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Defense Workflow</h3>
           <div className="flex items-center justify-between bg-slate-950 p-4 rounded border border-slate-800 relative overflow-hidden">
              {/* Background connectors */}
              <div className="absolute top-1/2 left-0 w-full h-px bg-slate-800 -z-10 -translate-y-1/2"></div>

              {/* Step 1: Detect */}
              <div className="flex flex-col items-center gap-2 z-10 bg-slate-950 px-2">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-red-900/30 border border-red-500/50 flex items-center justify-center text-red-400 shrink-0">
                      <Terminal className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  <span className="text-[10px] text-slate-400 text-center">TShark Detect</span>
              </div>

              {/* Step 2: Rule Based */}
              <div className="flex flex-col items-center gap-2 z-10 bg-slate-950 px-2">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-cyan-900/30 border border-cyan-500/50 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.2)] shrink-0 group relative">
                      <Shield className="w-4 h-4 md:w-5 md:h-5" />
                      {alert.ruleBasedAction && (
                          <div className="absolute bottom-full mb-2 w-48 p-2 bg-cyan-950 border border-cyan-800 text-[10px] text-cyan-200 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 text-center shadow-xl">
                              Fallback: Temporary Block
                          </div>
                      )}
                  </div>
                  <div className="text-center">
                    <span className="block text-[10px] text-cyan-400 font-bold">Blocked</span>
                    <span className="hidden md:block text-[9px] text-slate-500">Rule-Based</span>
                  </div>
              </div>

              {/* Step 3: LLM */}
              <div className="flex flex-col items-center gap-2 z-10 bg-slate-950 px-2">
                  <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full border flex items-center justify-center transition-all shrink-0 ${
                      alert.status === 'analyzing' 
                        ? 'bg-purple-900/20 border-purple-500/50 text-purple-400 animate-pulse' 
                        : 'bg-purple-900/40 border-purple-400 text-purple-100 shadow-[0_0_15px_rgba(168,85,247,0.3)]'
                  }`}>
                      <BrainCircuit className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  <span className="text-[10px] text-slate-400 text-center">LLM Analysis</span>
              </div>
           </div>
        </div>
        
        {/* Verification Logic */}
        {(alert.ruleBasedAction || alert.mitigationAction) && (
            <div className="space-y-2">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                    <GitMerge className="w-3 h-3" /> Action Verification
                </h3>
                <div className="grid gap-2">
                    {alert.ruleBasedAction && (
                        <div className="p-3 rounded bg-slate-950/30 border border-cyan-900/30 flex gap-3 items-start">
                             <Shield className="w-4 h-4 text-cyan-500 mt-0.5 shrink-0" />
                             <div>
                                 <h4 className="text-[10px] font-bold text-cyan-400 uppercase mb-1">Immediate Fallback</h4>
                                 <p className="text-xs text-slate-400 leading-snug">{alert.ruleBasedAction}</p>
                             </div>
                        </div>
                    )}
                    {alert.mitigationAction && (
                        <div className="p-3 rounded bg-slate-950/30 border border-purple-900/30 flex gap-3 items-start relative overflow-hidden">
                             <div className="absolute top-0 left-0 w-1 h-full bg-purple-500"></div>
                             <BrainCircuit className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                             <div>
                                 <h4 className="text-[10px] font-bold text-purple-300 uppercase mb-1">LLM Optimized Policy</h4>
                                 <p className="text-xs text-slate-300 leading-snug">{alert.mitigationAction}</p>
                                 {alert.llmVerification && (
                                     <div className="mt-2 pt-2 border-t border-purple-500/10 text-[10px] text-purple-400/80 italic flex gap-1">
                                         <CheckCircle className="w-3 h-3" />
                                         {alert.llmVerification}
                                     </div>
                                 )}
                             </div>
                        </div>
                    )}
                </div>
            </div>
        )}

        {/* LLM Reasoning Block */}
        <div className="space-y-2">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-3 h-3 text-purple-400" />
                LLM Security Analysis
            </h3>
            {alert.llmAnalysis ? (
                <div className="bg-slate-950/50 border border-purple-500/30 rounded p-4 relative overflow-hidden group">
                     {/* Background decorative glow */}
                     <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-purple-500/20 transition-all duration-700"></div>
                     
                     <div className="relative z-10">
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-[10px] bg-purple-900/50 text-purple-200 border border-purple-700/50 px-2 py-0.5 rounded shadow-sm">
                                Llama 3.1 405B (Bedrock)
                            </span>
                            {alert.status === 'analyzing' && <span className="text-[10px] text-purple-300 animate-pulse">Generating...</span>}
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap font-sans">
                            {alert.llmAnalysis}
                        </p>
                     </div>
                </div>
            ) : (
                <div className="bg-slate-950/50 border border-slate-800 border-dashed rounded p-4 text-center">
                    <p className="text-xs text-slate-500 italic">Waiting for analysis generation...</p>
                </div>
            )}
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
                    <span className="text-slate-500">{log.timestamp.split('T')[1]?.substring(0,8) || log.timestamp}</span>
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