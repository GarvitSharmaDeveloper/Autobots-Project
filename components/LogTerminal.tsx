// import React, { useEffect, useRef } from 'react';
// import { LogEntry } from '../types';
// import { Terminal, ShieldCheck, AlertTriangle, Info } from 'lucide-react';

// interface LogTerminalProps {
//   logs: LogEntry[];
// }

// const LogTerminal: React.FC<LogTerminalProps> = ({ logs }) => {
//   const bottomRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     if (bottomRef.current) {
//       bottomRef.current.scrollIntoView({ behavior: 'smooth' });
//     }
//   }, [logs]);

//   const getIcon = (source: string) => {
//     switch(source) {
//         case 'MCPTotal.ai': return <ShieldCheck size={14} className="text-emerald-400" />;
//         case 'TRM Labs': return <AlertTriangle size={14} className="text-yellow-400" />;
//         default: return <Terminal size={14} className="text-slate-400" />;
//     }
//   };

//   const getColor = (status: string) => {
//       switch(status) {
//           case 'success': return 'text-emerald-400';
//           case 'warning': return 'text-yellow-400';
//           case 'error': return 'text-red-400';
//           default: return 'text-slate-300';
//       }
//   };

//   return (
//     <div className="flex flex-col h-full bg-slate-950 border border-slate-800 rounded-lg overflow-hidden shadow-xl">
//       <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800">
//         <div className="flex items-center gap-2">
//             <ShieldCheck className="text-emerald-500" size={16} />
//             <span className="text-xs font-bold text-emerald-500 tracking-wider">MCPTotal.ai GOVERNANCE LOG</span>
//         </div>
//         <div className="flex gap-1">
//             <div className="w-2 h-2 rounded-full bg-red-500"></div>
//             <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
//             <div className="w-2 h-2 rounded-full bg-green-500"></div>
//         </div>
//       </div>
//       <div className="flex-1 overflow-y-auto p-4 font-mono text-xs space-y-2 scrollbar-hide relative">
//         {logs.length === 0 && (
//             <div className="absolute inset-0 flex items-center justify-center text-slate-600 italic">
//                 Waiting for agent execution...
//             </div>
//         )}
//         {logs.map((log) => (
//           <div key={log.id} className="flex gap-3 opacity-90 hover:opacity-100 transition-opacity">
//             <span className="text-slate-500 whitespace-nowrap">{log.timestamp}</span>
//             <span className={`font-bold w-24 shrink-0 flex items-center gap-1 ${log.source === 'MCPTotal.ai' ? 'text-emerald-500' : 'text-blue-400'}`}>
//                 {getIcon(log.source)}
//                 {log.source}
//             </span>
//             <span className={`${getColor(log.status)} break-all`}>
//               {log.message}
//             </span>
//           </div>
//         ))}
//         <div ref={bottomRef} />
//       </div>
//     </div>
//   );
// };

// export default LogTerminal;



import React, { useEffect, useRef } from 'react';
import { LogEntry } from '../types';
import { Terminal, ShieldCheck } from 'lucide-react';

interface LogTerminalProps {
  logs: LogEntry[];
}

const LogTerminal: React.FC<LogTerminalProps> = ({ logs }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  const getIcon = (source: string) => {
    switch(source) {
        case 'MCPTotal.ai': return <ShieldCheck size={14} className="text-emerald-400" />;
        default: return <Terminal size={14} className="text-slate-400" />;
    }
  };

  const getColor = (status: string) => {
      switch(status) {
          case 'success': return 'text-emerald-400';
          case 'warning': return 'text-yellow-400';
          case 'error': return 'text-red-400';
          default: return 'text-slate-300';
      }
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 border border-slate-800 rounded-lg overflow-hidden shadow-xl">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center gap-2">
            <ShieldCheck className="text-emerald-500" size={16} />
            <span className="text-xs font-bold text-emerald-500 tracking-wider">MCPTotal.ai GOVERNANCE LOG</span>
        </div>
        <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-red-500"></div>
            <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 font-mono text-xs space-y-2 scrollbar-hide relative">
        {logs.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center text-slate-600 italic">
                Waiting for agent execution...
            </div>
        )}
        {logs.map((log) => (
          <div key={log.id} className="flex gap-3 opacity-90 hover:opacity-100 transition-opacity">
            <span className="text-slate-500 whitespace-nowrap">{log.timestamp}</span>
            <span className={`font-bold w-24 shrink-0 flex items-center gap-1 ${log.source === 'MCPTotal.ai' ? 'text-emerald-500' : 'text-blue-400'}`}>
                {getIcon(log.source)}
                {log.source}
            </span>
            <span className={`${getColor(log.status)} break-all`}>
              {log.message}
            </span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
};

export default LogTerminal;
