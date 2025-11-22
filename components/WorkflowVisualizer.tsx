// import React from 'react';
// import { FlowStatus } from '../types';
// import { Mic, Cpu, ShieldAlert, Eye, Lock, Radio, Globe } from 'lucide-react';

// interface WorkflowVisualizerProps {
//   status: FlowStatus;
// }

// const steps = [
//   { id: FlowStatus.RECORDING, label: 'Audio Input', icon: Mic, sponsor: 'Browser API' },
//   { id: FlowStatus.PROCESSING_TRANSCRIPT, label: 'Transcript', icon: Cpu, sponsor: 'ASR Service' },
//   { id: FlowStatus.ANALYZING_REDISVL, label: 'Agent Memory', icon: Radio, sponsor: 'RedisVL Agent' },
//   { id: FlowStatus.CHECKING_TRM, label: 'Risk Check', icon: ShieldAlert, sponsor: 'TRM Labs' },
//   { id: FlowStatus.GATHERING_EVIDENCE, label: 'Evidence', icon: Eye, sponsor: 'Lightpanda' },
//   { id: FlowStatus.TOKENIZING_SKYFLOW, label: 'Privacy Vault', icon: Lock, sponsor: 'Skyflow' },
//   { id: FlowStatus.PUBLISHING_SANITY, label: 'Publishing', icon: Globe, sponsor: 'Sanity' },
// ];

// const WorkflowVisualizer: React.FC<WorkflowVisualizerProps> = ({ status }) => {
  
//   const getStepState = (stepId: FlowStatus) => {
//     const statusOrder = [
//         FlowStatus.IDLE,
//         FlowStatus.RECORDING,
//         FlowStatus.PROCESSING_TRANSCRIPT,
//         FlowStatus.ANALYZING_REDISVL,
//         FlowStatus.CHECKING_TRM,
//         FlowStatus.GATHERING_EVIDENCE,
//         FlowStatus.TOKENIZING_SKYFLOW,
//         FlowStatus.PUBLISHING_SANITY,
//         FlowStatus.COMPLETED
//     ];
    
//     const currentIndex = statusOrder.indexOf(status);
//     const stepIndex = statusOrder.indexOf(stepId);

//     if (status === FlowStatus.COMPLETED && stepIndex < currentIndex) return 'completed';
//     if (currentIndex > stepIndex) return 'completed';
//     if (currentIndex === stepIndex) return 'active';
//     return 'pending';
//   };

//   return (
//     <div className="w-full py-8 px-4">
//       <div className="relative flex items-center justify-between w-full max-w-5xl mx-auto">
//         {/* Connecting Line */}
//         <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-slate-800 -z-10" />
        
//         {/* Progress Line */}
//         <div 
//             className="absolute left-0 top-1/2 transform -translate-y-1/2 h-1 bg-emerald-500 transition-all duration-500 -z-10"
//             style={{ width: `${(steps.findIndex(s => s.id === status) / (steps.length - 1)) * 100}%` }}
//         />

//         {steps.map((step) => {
//           const state = getStepState(step.id);
//           const Icon = step.icon;
          
//           let circleClass = "bg-slate-900 border-slate-700 text-slate-500";
//           if (state === 'active') circleClass = "bg-emerald-900/50 border-emerald-500 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.5)] scale-110";
//           if (state === 'completed') circleClass = "bg-emerald-500 border-emerald-500 text-slate-950";

//           return (
//             <div key={step.id} className="flex flex-col items-center group">
//               <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 z-10 ${circleClass}`}>
//                 <Icon size={20} />
//               </div>
//               <div className="mt-3 text-center">
//                 <p className={`text-xs font-semibold uppercase tracking-wider ${state === 'pending' ? 'text-slate-500' : 'text-slate-200'}`}>
//                     {step.label}
//                 </p>
//                 <p className="text-[10px] text-slate-500 mt-1">{step.sponsor}</p>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default WorkflowVisualizer;


import React from 'react';
import { FlowStatus } from '../types';
import { Mic, Cpu, Eye, Lock, Radio, Globe } from 'lucide-react';

interface WorkflowVisualizerProps {
  status: FlowStatus;
}

const steps = [
  { id: FlowStatus.RECORDING, label: 'Audio Input', icon: Mic, sponsor: 'Browser API' },
  { id: FlowStatus.PROCESSING_TRANSCRIPT, label: 'Transcript', icon: Cpu, sponsor: 'ASR Service' },
  { id: FlowStatus.ANALYZING_REDISVL, label: 'Agent Memory', icon: Radio, sponsor: 'RedisVL Agent' },
  { id: FlowStatus.GATHERING_EVIDENCE, label: 'Evidence', icon: Eye, sponsor: 'Lightpanda' },
  { id: FlowStatus.TOKENIZING_SKYFLOW, label: 'Privacy Vault', icon: Lock, sponsor: 'Skyflow' },
  { id: FlowStatus.PUBLISHING_SANITY, label: 'Publishing', icon: Globe, sponsor: 'Sanity' },
];

const WorkflowVisualizer: React.FC<WorkflowVisualizerProps> = ({ status }) => {
  
  const getStepState = (stepId: FlowStatus) => {
    const statusOrder = [
        FlowStatus.IDLE,
        FlowStatus.RECORDING,
        FlowStatus.PROCESSING_TRANSCRIPT,
        FlowStatus.ANALYZING_REDISVL,
        FlowStatus.GATHERING_EVIDENCE,
        FlowStatus.TOKENIZING_SKYFLOW,
        FlowStatus.PUBLISHING_SANITY,
        FlowStatus.COMPLETED
    ];
    
    const currentIndex = statusOrder.indexOf(status);
    const stepIndex = statusOrder.indexOf(stepId);

    if (status === FlowStatus.COMPLETED && stepIndex < currentIndex) return 'completed';
    if (currentIndex > stepIndex) return 'completed';
    if (currentIndex === stepIndex) return 'active';
    return 'pending';
  };

  return (
    <div className="w-full py-8 px-4">
      <div className="relative flex items-center justify-between w-full max-w-5xl mx-auto">
        {/* Connecting Line */}
        <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-slate-800 -z-10" />
        
        {/* Progress Line */}
        <div 
            className="absolute left-0 top-1/2 transform -translate-y-1/2 h-1 bg-emerald-500 transition-all duration-500 -z-10"
            style={{ width: `${(steps.findIndex(s => s.id === status) / (steps.length - 1)) * 100}%` }}
        />

        {steps.map((step) => {
          const state = getStepState(step.id);
          const Icon = step.icon;
          
          let circleClass = "bg-slate-900 border-slate-700 text-slate-500";
          if (state === 'active') circleClass = "bg-emerald-900/50 border-emerald-500 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.5)] scale-110";
          if (state === 'completed') circleClass = "bg-emerald-500 border-emerald-500 text-slate-950";

          return (
            <div key={step.id} className="flex flex-col items-center group">
              <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 z-10 ${circleClass}`}>
                <Icon size={20} />
              </div>
              <div className="mt-3 text-center">
                <p className={`text-xs font-semibold uppercase tracking-wider ${state === 'pending' ? 'text-slate-500' : 'text-slate-200'}`}>
                    {step.label}
                </p>
                <p className="text-[10px] text-slate-500 mt-1">{step.sponsor}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WorkflowVisualizer;
