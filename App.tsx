// import React, { useState, useRef } from 'react';
// import { FlowStatus, IncidentData, LogEntry, ApiConfig, DEFAULT_TRANSCRIPT } from './types';
// import { analyzeTranscriptWithGemini, generateMockTranscript } from './services/geminiService';
// import { 
//   checkTrmRisk, 
//   tokenizeWithSkyflow, 
//   publishToSanity, 
//   captureLightpandaEvidence, 
//   triggerPostmanWebhook 
// } from './services/integrationService';
// import LogTerminal from './components/LogTerminal';
// import WorkflowVisualizer from './components/WorkflowVisualizer';
// import IncidentReport from './components/IncidentReport';
// import { Play, RefreshCw, StopCircle, Mic, ShieldCheck } from 'lucide-react';

// // Configuration initialized from Environment Variables (Backend/Build configuration)
// const APP_CONFIG: ApiConfig = {
//   trmKey: process.env.TRM_API_KEY,
//   skyflowVaultUrl: process.env.SKYFLOW_VAULT_URL,
//   skyflowBearerToken: process.env.SKYFLOW_BEARER_TOKEN,
//   sanityProjectId: process.env.SANITY_PROJECT_ID,
//   sanityDataset: process.env.SANITY_DATASET,
//   sanityToken: process.env.SANITY_TOKEN,
//   lightpandaEndpoint: process.env.LIGHTPANDA_ENDPOINT,
//   postmanWebhookUrl: process.env.POSTMAN_WEBHOOK_URL
// };

// const App: React.FC = () => {
//   const [status, setStatus] = useState<FlowStatus>(FlowStatus.IDLE);
//   const [transcript, setTranscript] = useState<string>(DEFAULT_TRANSCRIPT);
//   const [logs, setLogs] = useState<LogEntry[]>([]);
//   const [incidentData, setIncidentData] = useState<IncidentData | null>(null);
//   const processingRef = useRef<boolean>(false);

//   const addLog = (source: LogEntry['source'], message: string, type: LogEntry['status'] = 'info') => {
//     setLogs(prev => [...prev, {
//       id: Math.random().toString(36).substr(2, 9),
//       timestamp: new Date().toISOString().split('T')[1].slice(0, 8),
//       source,
//       message,
//       status: type
//     }]);
//   };

//   // Helper for "MCPTotal.ai" Governance Wrapper
//   const runWithGovernance = async (tool: string, action: () => Promise<any>) => {
//     addLog('MCPTotal.ai', `Authorizing access for tool: ${tool}...`, 'info');
//     try {
//         const result = await action();
//         addLog('MCPTotal.ai', `Access granted. Audit log sealed for ${tool}.`, 'success');
//         return result;
//     } catch (e) {
//         addLog('MCPTotal.ai', `Policy Violation or Failure in ${tool}`, 'error');
//         throw e;
//     }
//   };

//   const startPipeline = async () => {
//     setLogs([]);
//     setIncidentData(null);
//     setStatus(FlowStatus.RECORDING);
//     processingRef.current = true;

//     addLog('MCPTotal.ai', 'Initializing Autobridge Incident Protocol...', 'info');
//     addLog('System', 'Acquiring Audio Stream (getDisplayMedia)...', 'info');

//     // Step 1: Audio Capture (Simulated for browser security context in this demo)
//     setTimeout(async () => {
//       if (!processingRef.current) return;
//       setStatus(FlowStatus.PROCESSING_TRANSCRIPT);
//       addLog('System', 'Audio stream buffer captured.', 'success');
//       addLog('System', 'ASR Service: Transcribing audio stream...', 'info');

//       // Step 2: Analysis
//       setTimeout(async () => {
//          if (!processingRef.current) return;
//          setStatus(FlowStatus.ANALYZING_REDISVL);
//          addLog('RedisVL', 'Agent Memory: Vectorizing transcript for semantic context.', 'info');
         
//          try {
//              // Gemini Analysis
//              const analysis = await analyzeTranscriptWithGemini(transcript);
//              addLog('RedisVL', `Incident Identified: ${analysis.title}`, 'success');
//              addLog('RedisVL', `Root Cause: ${analysis.rootCause.slice(0, 40)}...`, 'info');

//              let enrichedData = { ...analysis };

//              // Step 3: TRM Labs Risk Check
//              setStatus(FlowStatus.CHECKING_TRM);
//              if (analysis.detectedWallets.length > 0) {
//                  addLog('MCPTotal.ai', 'Policy Alert: Blockchain entity detected. Invoking TRM Labs.', 'warning');
                 
//                  await runWithGovernance('TRM Labs', async () => {
//                      addLog('TRM Labs', `Screening ${analysis.detectedWallets.length} address(es)...`, 'info');
//                      const riskData = await checkTrmRisk(analysis.detectedWallets[0], APP_CONFIG);
//                      enrichedData.trmRiskDetails = riskData;
//                      if (riskData.riskScore > 0) {
//                          addLog('TRM Labs', `Risk Detected: Score ${riskData.riskScore}`, 'warning');
//                      } else {
//                          addLog('TRM Labs', 'Clean wallet. No sanctions found.', 'success');
//                      }
//                  });
//              }

//              // Step 4: Lightpanda Evidence
//              setStatus(FlowStatus.GATHERING_EVIDENCE);
//              await runWithGovernance('Lightpanda', async () => {
//                  addLog('Lightpanda', 'Initializing headless browser...', 'info');
//                  const screenshotUrl = await captureLightpandaEvidence('https://internal-dashboard.company.co/metrics', APP_CONFIG);
//                  enrichedData.evidenceUrl = screenshotUrl;
//                  addLog('Lightpanda', 'Dashboard snapshot captured.', 'success');
//              });

//              // Step 5: Skyflow PII Tokenization
//              setStatus(FlowStatus.TOKENIZING_SKYFLOW);
//              if (analysis.detectedPII.length > 0) {
//                  addLog('MCPTotal.ai', 'Policy Alert: PII detected. Zero-trust vault required.', 'warning');
//                  await runWithGovernance('Skyflow', async () => {
//                      addLog('Skyflow', `Tokenizing ${analysis.detectedPII.length} fields...`, 'info');
//                      const tokenResult = await tokenizeWithSkyflow(analysis.detectedPII, APP_CONFIG);
//                      enrichedData.detectedPII = tokenResult.tokens || analysis.detectedPII.map(() => '[REDACTED_TOKEN]');
//                      addLog('Skyflow', 'PII replaced with tokens. Data secured.', 'success');
//                  });
//              }

//              // Step 6: Sanity Publishing
//              setStatus(FlowStatus.PUBLISHING_SANITY);
//              await runWithGovernance('Sanity', async () => {
//                  addLog('Sanity', 'Generating content payload...', 'info');
//                  await publishToSanity(enrichedData, APP_CONFIG);
//                  addLog('Sanity', 'Incident Report published to Content Lake.', 'success');
//              });

//              // Step 7: Postman Notification
//              if (APP_CONFIG.postmanWebhookUrl) {
//                  addLog('Postman', 'Triggering Workflow Replay...', 'info');
//                  triggerPostmanWebhook(enrichedData, APP_CONFIG);
//              }

//              setIncidentData(enrichedData);
//              setStatus(FlowStatus.COMPLETED);
//              addLog('MCPTotal.ai', 'Workflow completed. Governance audit saved.', 'success');

//          } catch (e) {
//              console.error(e);
//              addLog('System', 'Critical Agent Failure. Check API Key configuration.', 'error');
//              setStatus(FlowStatus.IDLE);
//          }
//       }, 1500);
//     }, 1500);
//   };

//   const handleGenerateTranscript = async () => {
//       addLog('System', 'Generating scenario...', 'info');
//       try {
//         const text = await generateMockTranscript();
//         setTranscript(text);
//         addLog('System', 'Scenario generated.', 'success');
//       } catch (e) {
//         addLog('System', 'Generation failed. Ensure API_KEY is set.', 'error');
//       }
//   };

//   return (
//     <div className="min-h-screen flex flex-col bg-slate-950 text-slate-200 font-sans selection:bg-emerald-500/30">
      
//       {/* Navbar */}
//       <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-40">
//         <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
//           <div className="flex items-center gap-3">
//             <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
//                 <span className="font-bold text-white text-lg">A</span>
//             </div>
//             <h1 className="font-bold text-lg tracking-tight text-white">Autobridge <span className="text-slate-500 font-normal">| Incident Copilot</span></h1>
//           </div>
          
//           <div className="flex items-center gap-4">
//             <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-slate-900 border border-slate-800 rounded-full">
//                 <ShieldCheck size={14} className="text-emerald-500" />
//                 <span className="text-xs font-mono text-slate-400">MCPTotal.ai Governance Active</span>
//             </div>
//           </div>
//         </div>
//       </header>

//       <main className="flex-1 max-w-7xl w-full mx-auto p-6 flex flex-col lg:flex-row gap-6 overflow-hidden">
        
//         {/* Left Panel: Controls & Transcript */}
//         <div className="flex flex-col gap-6 lg:w-1/3 w-full h-full">
            
//             {/* Control Deck */}
//             <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
//                 <div className="flex items-center justify-between mb-4">
//                     <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Mission Control</h2>
//                     <div className="flex gap-1">
//                         <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
//                         <span className="text-[10px] text-slate-500 uppercase">Live</span>
//                     </div>
//                 </div>
//                 <div className="flex gap-3">
//                      {status === FlowStatus.IDLE || status === FlowStatus.COMPLETED ? (
//                         <button 
//                             onClick={startPipeline}
//                             className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition-all bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.3)]"
//                         >
//                             <Play size={18} fill="currentColor" />
//                             Start Auto-Bridge
//                         </button>
//                      ) : (
//                          <button disabled className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold bg-red-500/10 text-red-500 border border-red-500/50 animate-pulse cursor-wait">
//                              <StopCircle size={18} />
//                              Agent Active...
//                          </button>
//                      )}
//                 </div>
//             </div>

//             {/* Transcript Input */}
//             <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex-1 flex flex-col min-h-[300px]">
//                  <div className="flex items-center justify-between mb-2">
//                     <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Audio Transcript</h2>
//                     <button onClick={handleGenerateTranscript} className="text-xs text-emerald-500 hover:text-emerald-400 flex items-center gap-1 px-2 py-1 rounded hover:bg-slate-800 transition-colors">
//                         <RefreshCw size={12} /> New Scenario
//                     </button>
//                  </div>
//                  <textarea 
//                     value={transcript}
//                     onChange={(e) => setTranscript(e.target.value)}
//                     disabled={status !== FlowStatus.IDLE && status !== FlowStatus.COMPLETED}
//                     className="w-full flex-1 bg-slate-950 border border-slate-800 rounded-lg p-4 text-sm text-slate-300 font-mono leading-relaxed resize-none focus:border-emerald-500/50 outline-none transition-all"
//                     placeholder="Waiting for meeting audio..."
//                  />
//             </div>

//             {/* Live Logs */}
//             <div className="h-64 lg:h-auto lg:flex-1 min-h-[250px]">
//                  <LogTerminal logs={logs} />
//             </div>
//         </div>

//         {/* Right Panel: Visualization & Output */}
//         <div className="flex flex-col gap-6 lg:w-2/3 w-full">
//             {/* Status Visualizer */}
//             <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg min-h-[140px]">
//                 <WorkflowVisualizer status={status} />
//             </div>

//             {/* Main Content Area */}
//             <div className="flex-1 relative">
//                 {incidentData ? (
//                     <IncidentReport data={incidentData} redacted={true} />
//                 ) : (
//                     <div className="h-full min-h-[400px] bg-slate-900/50 border-2 border-dashed border-slate-800 rounded-xl flex flex-col items-center justify-center text-center p-8">
//                         <div className="relative">
//                             <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mb-6 z-10 relative">
//                                 <Mic size={32} className={`text-slate-500 ${status === FlowStatus.RECORDING ? 'text-red-500 animate-pulse' : ''}`} />
//                             </div>
//                             {status === FlowStatus.RECORDING && (
//                                 <div className="absolute inset-0 ring-animate"></div>
//                             )}
//                         </div>
//                         <h3 className="text-xl font-bold text-slate-300">Listening for Incidents</h3>
//                         <p className="text-slate-500 max-w-md mt-2">
//                             The RedisVL Agent is dormant. Start the pipeline to listen to the production meeting and trigger the multi-agent response.
//                         </p>
//                     </div>
//                 )}
//             </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default App;


import React, { useState, useRef } from 'react';
import { FlowStatus, IncidentData, LogEntry, ApiConfig, DEFAULT_TRANSCRIPT } from './types';
import { analyzeTranscriptWithGemini, generateMockTranscript } from './services/geminiService';
import { 
  tokenizeWithSkyflow, 
  publishToSanity, 
  captureLightpandaEvidence, 
  triggerPostmanWebhook 
} from './services/integrationService';
import LogTerminal from './components/LogTerminal';
import WorkflowVisualizer from './components/WorkflowVisualizer';
import IncidentReport from './components/IncidentReport';
import { Play, RefreshCw, StopCircle, Mic, ShieldCheck } from 'lucide-react';

// Configuration initialized from Environment Variables (Backend/Build configuration)
const APP_CONFIG: ApiConfig = {
  skyflowVaultUrl: process.env.SKYFLOW_VAULT_URL,
  skyflowBearerToken: process.env.SKYFLOW_BEARER_TOKEN,
  sanityProjectId: process.env.SANITY_PROJECT_ID,
  sanityDataset: process.env.SANITY_DATASET,
  sanityToken: process.env.SANITY_TOKEN,
  lightpandaEndpoint: process.env.LIGHTPANDA_ENDPOINT,
  postmanWebhookUrl: process.env.POSTMAN_WEBHOOK_URL
};

const App: React.FC = () => {
  const [status, setStatus] = useState<FlowStatus>(FlowStatus.IDLE);
  const [transcript, setTranscript] = useState<string>(DEFAULT_TRANSCRIPT);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [incidentData, setIncidentData] = useState<IncidentData | null>(null);
  const processingRef = useRef<boolean>(false);

  const addLog = (source: LogEntry['source'], message: string, type: LogEntry['status'] = 'info') => {
    setLogs(prev => [...prev, {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString().split('T')[1].slice(0, 8),
      source,
      message,
      status: type
    }]);
  };

  // Helper for "MCPTotal.ai" Governance Wrapper
  const runWithGovernance = async (tool: string, action: () => Promise<any>) => {
    addLog('MCPTotal.ai', `Authorizing access for tool: ${tool}...`, 'info');
    try {
        const result = await action();
        addLog('MCPTotal.ai', `Access granted. Audit log sealed for ${tool}.`, 'success');
        return result;
    } catch (e) {
        addLog('MCPTotal.ai', `Policy Violation or Failure in ${tool}`, 'error');
        throw e;
    }
  };

  const startPipeline = async () => {
    setLogs([]);
    setIncidentData(null);
    setStatus(FlowStatus.RECORDING);
    processingRef.current = true;

    addLog('MCPTotal.ai', 'Initializing Autobridge Incident Protocol...', 'info');
    addLog('System', 'Acquiring Audio Stream (getDisplayMedia)...', 'info');

    // Step 1: Audio Capture (Simulated for browser security context in this demo)
    setTimeout(async () => {
      if (!processingRef.current) return;
      setStatus(FlowStatus.PROCESSING_TRANSCRIPT);
      addLog('System', 'Audio stream buffer captured.', 'success');
      addLog('System', 'ASR Service: Transcribing audio stream...', 'info');

      // Step 2: Analysis
      setTimeout(async () => {
         if (!processingRef.current) return;
         setStatus(FlowStatus.ANALYZING_REDISVL);
         addLog('RedisVL', 'Agent Memory: Vectorizing transcript for semantic context.', 'info');
         
         try {
             // Gemini Analysis
             const analysis = await analyzeTranscriptWithGemini(transcript);
             addLog('RedisVL', `Incident Identified: ${analysis.title}`, 'success');
             addLog('RedisVL', `Root Cause: ${analysis.rootCause.slice(0, 40)}...`, 'info');

             let enrichedData = { ...analysis };

             // Step 3: Lightpanda Evidence (Was Step 4, moved up as TRM was removed)
             setStatus(FlowStatus.GATHERING_EVIDENCE);
             await runWithGovernance('Lightpanda', async () => {
                 addLog('Lightpanda', 'Initializing headless browser...', 'info');
                 const screenshotUrl = await captureLightpandaEvidence('https://internal-dashboard.company.co/metrics', APP_CONFIG);
                 enrichedData.evidenceUrl = screenshotUrl;
                 addLog('Lightpanda', 'Dashboard snapshot captured.', 'success');
             });

             // Step 4: Skyflow PII Tokenization
             setStatus(FlowStatus.TOKENIZING_SKYFLOW);
             if (analysis.detectedPII.length > 0) {
                 addLog('MCPTotal.ai', 'Policy Alert: PII detected. Zero-trust vault required.', 'warning');
                 await runWithGovernance('Skyflow', async () => {
                     addLog('Skyflow', `Tokenizing ${analysis.detectedPII.length} fields...`, 'info');
                     const tokenResult = await tokenizeWithSkyflow(analysis.detectedPII, APP_CONFIG);
                     enrichedData.detectedPII = tokenResult.tokens || analysis.detectedPII.map(() => '[REDACTED_TOKEN]');
                     addLog('Skyflow', 'PII replaced with tokens. Data secured.', 'success');
                 });
             }

             // Step 5: Sanity Publishing
             setStatus(FlowStatus.PUBLISHING_SANITY);
             await runWithGovernance('Sanity', async () => {
                 addLog('Sanity', 'Generating content payload...', 'info');
                 await publishToSanity(enrichedData, APP_CONFIG);
                 addLog('Sanity', 'Incident Report published to Content Lake.', 'success');
             });

             // Step 6: Postman Notification
             if (APP_CONFIG.postmanWebhookUrl) {
                 addLog('Postman', 'Triggering Workflow Replay...', 'info');
                 triggerPostmanWebhook(enrichedData, APP_CONFIG);
             }

             setIncidentData(enrichedData);
             setStatus(FlowStatus.COMPLETED);
             addLog('MCPTotal.ai', 'Workflow completed. Governance audit saved.', 'success');

         } catch (e) {
             console.error(e);
             addLog('System', 'Critical Agent Failure. Check API Key configuration.', 'error');
             setStatus(FlowStatus.IDLE);
         }
      }, 1500);
    }, 1500);
  };

  const handleGenerateTranscript = async () => {
      addLog('System', 'Generating scenario...', 'info');
      try {
        const text = await generateMockTranscript();
        setTranscript(text);
        addLog('System', 'Scenario generated.', 'success');
      } catch (e) {
        addLog('System', 'Generation failed. Ensure API_KEY is set.', 'error');
      }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-200 font-sans selection:bg-emerald-500/30">
      
      {/* Navbar */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <span className="font-bold text-white text-lg">A</span>
            </div>
            <h1 className="font-bold text-lg tracking-tight text-white">Autobridge <span className="text-slate-500 font-normal">| Incident Copilot</span></h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-slate-900 border border-slate-800 rounded-full">
                <ShieldCheck size={14} className="text-emerald-500" />
                <span className="text-xs font-mono text-slate-400">MCPTotal.ai Governance Active</span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-6 flex flex-col lg:flex-row gap-6 overflow-hidden">
        
        {/* Left Panel: Controls & Transcript */}
        <div className="flex flex-col gap-6 lg:w-1/3 w-full h-full">
            
            {/* Control Deck */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Mission Control</h2>
                    <div className="flex gap-1">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                        <span className="text-[10px] text-slate-500 uppercase">Live</span>
                    </div>
                </div>
                <div className="flex gap-3">
                     {status === FlowStatus.IDLE || status === FlowStatus.COMPLETED ? (
                        <button 
                            onClick={startPipeline}
                            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition-all bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                        >
                            <Play size={18} fill="currentColor" />
                            Start Auto-Bridge
                        </button>
                     ) : (
                         <button disabled className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold bg-red-500/10 text-red-500 border border-red-500/50 animate-pulse cursor-wait">
                             <StopCircle size={18} />
                             Agent Active...
                         </button>
                     )}
                </div>
            </div>

            {/* Transcript Input */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex-1 flex flex-col min-h-[300px]">
                 <div className="flex items-center justify-between mb-2">
                    <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Audio Transcript</h2>
                    <button onClick={handleGenerateTranscript} className="text-xs text-emerald-500 hover:text-emerald-400 flex items-center gap-1 px-2 py-1 rounded hover:bg-slate-800 transition-colors">
                        <RefreshCw size={12} /> New Scenario
                    </button>
                 </div>
                 <textarea 
                    value={transcript}
                    onChange={(e) => setTranscript(e.target.value)}
                    disabled={status !== FlowStatus.IDLE && status !== FlowStatus.COMPLETED}
                    className="w-full flex-1 bg-slate-950 border border-slate-800 rounded-lg p-4 text-sm text-slate-300 font-mono leading-relaxed resize-none focus:border-emerald-500/50 outline-none transition-all"
                    placeholder="Waiting for meeting audio..."
                 />
            </div>

            {/* Live Logs */}
            <div className="h-64 lg:h-auto lg:flex-1 min-h-[250px]">
                 <LogTerminal logs={logs} />
            </div>
        </div>

        {/* Right Panel: Visualization & Output */}
        <div className="flex flex-col gap-6 lg:w-2/3 w-full">
            {/* Status Visualizer */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg min-h-[140px]">
                <WorkflowVisualizer status={status} />
            </div>

            {/* Main Content Area */}
            <div className="flex-1 relative">
                {incidentData ? (
                    <IncidentReport data={incidentData} redacted={true} />
                ) : (
                    <div className="h-full min-h-[400px] bg-slate-900/50 border-2 border-dashed border-slate-800 rounded-xl flex flex-col items-center justify-center text-center p-8">
                        <div className="relative">
                            <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mb-6 z-10 relative">
                                <Mic size={32} className={`text-slate-500 ${status === FlowStatus.RECORDING ? 'text-red-500 animate-pulse' : ''}`} />
                            </div>
                            {status === FlowStatus.RECORDING && (
                                <div className="absolute inset-0 ring-animate"></div>
                            )}
                        </div>
                        <h3 className="text-xl font-bold text-slate-300">Listening for Incidents</h3>
                        <p className="text-slate-500 max-w-md mt-2">
                            The RedisVL Agent is dormant. Start the pipeline to listen to the production meeting and trigger the multi-agent response.
                        </p>
                    </div>
                )}
            </div>
        </div>
      </main>
    </div>
  );
};

export default App;
