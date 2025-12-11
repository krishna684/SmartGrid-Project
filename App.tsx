import React, { useState, useEffect } from 'react';
import TopologyMap from './components/TopologyMap';
import AlertFeed from './components/AlertFeed';
import MitigationPanel from './components/MitigationPanel';
import { INITIAL_NODES, INITIAL_LINKS, MOCK_ALERTS, MOCK_LOGS } from './constants';
import { NetworkNode, Alert } from './types';
import { Activity, ShieldCheck, Wifi, Lock } from 'lucide-react';

const App: React.FC = () => {
  const [nodes, setNodes] = useState<NetworkNode[]>(INITIAL_NODES);
  const [alerts, setAlerts] = useState<Alert[]>(MOCK_ALERTS);
  const [selectedAlertId, setSelectedAlertId] = useState<string | undefined>(MOCK_ALERTS[0].id);

  // Derive selected alert for detail panel
  const selectedAlert = alerts.find(a => a.id === selectedAlertId) || null;

  // Simulate network state changes based on selected alert
  useEffect(() => {
    if (selectedAlert) {
      setNodes(prevNodes => prevNodes.map(node => {
        if (node.ip === selectedAlert.attackerIp) return { ...node, status: 'compromised' };
        if (node.ip === selectedAlert.victimIp) return { ...node, status: 'mitigating' };
        return { ...node, status: 'normal' };
      }));
    } else {
       setNodes(INITIAL_NODES);
    }
  }, [selectedAlert]);

  return (
    <div className="flex flex-col min-h-screen lg:h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30 overflow-x-hidden">
      
      {/* Header - Sticky on Mobile, Static on Desktop */}
      <header className="h-14 border-b border-slate-800 bg-slate-900/80 backdrop-blur flex items-center px-4 md:px-6 justify-between flex-shrink-0 z-30 sticky top-0 lg:relative w-full">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0">
            <Activity className="text-white w-5 h-5" />
          </div>
          <div className="flex flex-col">
             <h1 className="font-bold text-base md:text-lg leading-tight tracking-tight whitespace-nowrap">
               SmartGrid<span className="text-indigo-400 font-light">Defender</span>
             </h1>
             <p className="text-[10px] text-slate-500 font-mono hidden sm:block">DISTRIBUTED SDN TESTBED CONTROL</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 md:gap-6">
            <div className="hidden md:flex items-center gap-2">
                <div className="flex flex-col items-end">
                    <span className="text-xs text-slate-400">System Status</span>
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        OPERATIONAL
                    </span>
                </div>
            </div>
            
            {/* Divider */}
            <div className="hidden md:block h-8 w-px bg-slate-800"></div>
            
            <div className="flex items-center gap-2 md:gap-3">
                 <button className="p-2 hover:bg-slate-800 rounded-full transition-colors relative" aria-label="Network Status">
                    <Wifi className="w-5 h-5 text-slate-400" />
                 </button>
                 <button className="p-2 hover:bg-slate-800 rounded-full transition-colors hidden sm:block" aria-label="Security Lock">
                    <Lock className="w-5 h-5 text-slate-400" />
                 </button>
                 <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-slate-700 to-slate-600 border border-slate-500 flex items-center justify-center text-xs font-bold shrink-0">
                    OP
                 </div>
            </div>
        </div>
      </header>

      {/* Main Content Grid 
          Mobile: Standard flex column, window scrolling.
          Desktop: Grid, fixed height, internal scrolling containers.
      */}
      <main className="flex-1 p-3 md:p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 overflow-y-auto lg:overflow-hidden">
        
        {/* Left Column: Topology & Stats */}
        <div className="lg:col-span-7 flex flex-col gap-4 lg:h-full lg:min-h-0">
           
           {/* Map Container - Fixed height on mobile, Flex on desktop */}
           <div className="h-[350px] sm:h-[400px] lg:h-auto lg:flex-1 w-full bg-slate-900 rounded-xl border border-slate-800 relative shadow-inner overflow-hidden shrink-0">
               <TopologyMap nodes={nodes} links={INITIAL_LINKS} selectedAlertId={selectedAlertId} />
           </div>
           
           {/* Quick Stats Row - Stacked on mobile, Grid on desktop */}
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 shrink-0 lg:h-32">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-row items-center justify-between sm:flex-col sm:items-start sm:justify-between shadow-sm">
                 <div className="text-slate-500 text-xs font-semibold uppercase">Mitigated Attacks</div>
                 <div className="flex items-end gap-2 sm:block">
                     <div className="text-2xl md:text-3xl font-bold text-white">24</div>
                     <div className="text-emerald-400 text-xs flex items-center gap-1 sm:mt-1">
                        <ShieldCheck className="w-3 h-3" />
                        <span>100% Success</span>
                     </div>
                 </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-row items-center justify-between sm:flex-col sm:items-start sm:justify-between shadow-sm">
                 <div className="text-slate-500 text-xs font-semibold uppercase">Total Packets (1h)</div>
                 <div className="flex items-end gap-2 sm:block">
                    <div className="text-2xl md:text-3xl font-bold text-white">1.2M</div>
                    <div className="text-indigo-400 text-xs sm:mt-1">Peak: 4500 p/s</div>
                 </div>
              </div>
              
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-row items-center justify-between sm:flex-col sm:items-start sm:justify-between shadow-sm sm:col-span-2 lg:col-span-1">
                 <div className="text-slate-500 text-xs font-semibold uppercase">Active Rules</div>
                 <div className="flex items-end gap-2 sm:block">
                    <div className="text-2xl md:text-3xl font-bold text-white">8</div>
                    <div className="text-slate-400 text-xs sm:mt-1">Updated 2m ago</div>
                 </div>
              </div>
           </div>
        </div>

        {/* Right Column: Alerts & Mitigation */}
        <div className="lg:col-span-5 flex flex-col gap-4 lg:h-full lg:min-h-0 pb-4 lg:pb-0">
           
           {/* Alert Feed: Fixed height on mobile to save space, Flex on desktop */}
           <div className="h-[350px] lg:h-auto lg:flex-1 lg:min-h-0 shrink-0">
               <AlertFeed alerts={alerts} onSelect={setSelectedAlertId} selectedId={selectedAlertId} className="h-full" />
           </div>
           
           {/* Mitigation Panel: Auto height on mobile (window scroll), Flex on desktop (inner scroll) */}
           <div className="h-auto min-h-[500px] lg:min-h-0 lg:flex-[1.4] lg:h-full">
               <MitigationPanel alert={selectedAlert} logs={MOCK_LOGS} className="h-full" />
           </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="h-auto py-3 lg:h-8 lg:py-0 bg-slate-950 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between px-6 text-[10px] text-slate-600 gap-1 shrink-0">
        <span>&copy; 2025 SmartGrid Project Team</span>
        <span className="hidden md:inline">•</span>
        <span>Mentor: Harshavardhan Chintapatla</span>
      </footer>
    </div>
  );
};

export default App;