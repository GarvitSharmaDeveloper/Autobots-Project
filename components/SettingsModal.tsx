// import React from 'react';
// import { ApiConfig } from '../types';
// import { X, Save, Shield, Database, Globe, Radio, LayoutTemplate } from 'lucide-react';

// interface SettingsModalProps {
//   config: ApiConfig;
//   onSave: (config: ApiConfig) => void;
//   onClose: () => void;
// }

// const SettingsModal: React.FC<SettingsModalProps> = ({ config, onSave, onClose }) => {
//   const [localConfig, setLocalConfig] = React.useState<ApiConfig>(config);

//   const handleChange = (key: keyof ApiConfig, value: string) => {
//     setLocalConfig(prev => ({ ...prev, [key]: value }));
//   };

//   return (
//     <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center backdrop-blur-sm p-4 animate-fade-in">
//       <div className="bg-slate-900 border border-slate-700 rounded-xl max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto flex flex-col">
        
//         <div className="p-6 border-b border-slate-800 flex items-center justify-between sticky top-0 bg-slate-900 z-10">
//           <div>
//             <h2 className="text-xl font-bold text-white">Architecture Configuration</h2>
//             <p className="text-xs text-slate-500">Configure agent tools and external integrations</p>
//           </div>
//           <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={24} /></button>
//         </div>

//         <div className="p-6 space-y-8">
          
//           {/* TRM Labs */}
//           <section className="space-y-3">
//             <div className="flex items-center gap-2 text-blue-400 font-bold text-sm uppercase tracking-wider">
//               <Shield size={16} /> TRM Labs (Blockchain Intelligence)
//             </div>
//             <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
//               <label className="block text-xs text-slate-400 mb-1">TRM API Key</label>
//               <input 
//                 type="password" 
//                 value={localConfig.trmKey || ''}
//                 onChange={(e) => handleChange('trmKey', e.target.value)}
//                 className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-blue-500 outline-none"
//                 placeholder="Enter TRM Labs API Key..."
//               />
//             </div>
//           </section>

//           {/* Skyflow */}
//           <section className="space-y-3">
//             <div className="flex items-center gap-2 text-purple-400 font-bold text-sm uppercase tracking-wider">
//               <Database size={16} /> Skyflow (PII Vault)
//             </div>
//             <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-xs text-slate-400 mb-1">Vault URL</label>
//                 <input 
//                   type="text" 
//                   value={localConfig.skyflowVaultUrl || ''}
//                   onChange={(e) => handleChange('skyflowVaultUrl', e.target.value)}
//                   className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-purple-500 outline-none"
//                   placeholder="https://sb.skyflowapis.com/..."
//                 />
//               </div>
//               <div>
//                 <label className="block text-xs text-slate-400 mb-1">Bearer Token</label>
//                 <input 
//                   type="password" 
//                   value={localConfig.skyflowBearerToken || ''}
//                   onChange={(e) => handleChange('skyflowBearerToken', e.target.value)}
//                   className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-purple-500 outline-none"
//                   placeholder="Bearer ..."
//                 />
//               </div>
//             </div>
//           </section>

//           {/* Sanity */}
//           <section className="space-y-3">
//             <div className="flex items-center gap-2 text-orange-400 font-bold text-sm uppercase tracking-wider">
//               <LayoutTemplate size={16} /> Sanity (Content Lake)
//             </div>
//             <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-3">
//               <div className="grid grid-cols-2 gap-4">
//                  <div>
//                     <label className="block text-xs text-slate-400 mb-1">Project ID</label>
//                     <input 
//                       type="text" 
//                       value={localConfig.sanityProjectId || ''}
//                       onChange={(e) => handleChange('sanityProjectId', e.target.value)}
//                       className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-orange-500 outline-none"
//                     />
//                  </div>
//                  <div>
//                     <label className="block text-xs text-slate-400 mb-1">Dataset</label>
//                     <input 
//                       type="text" 
//                       value={localConfig.sanityDataset || ''}
//                       onChange={(e) => handleChange('sanityDataset', e.target.value)}
//                       className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-orange-500 outline-none"
//                       placeholder="production"
//                     />
//                  </div>
//               </div>
//               <div>
//                 <label className="block text-xs text-slate-400 mb-1">Write Token</label>
//                 <input 
//                   type="password" 
//                   value={localConfig.sanityToken || ''}
//                   onChange={(e) => handleChange('sanityToken', e.target.value)}
//                   className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-orange-500 outline-none"
//                 />
//               </div>
//             </div>
//           </section>

//           {/* Other Tools */}
//           <section className="space-y-3">
//              <div className="flex items-center gap-2 text-slate-400 font-bold text-sm uppercase tracking-wider">
//               <Globe size={16} /> Additional Tools
//             </div>
//             <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-3">
//                <div>
//                   <label className="block text-xs text-slate-400 mb-1">Lightpanda Service Endpoint</label>
//                   <input 
//                     type="text" 
//                     value={localConfig.lightpandaEndpoint || ''}
//                     onChange={(e) => handleChange('lightpandaEndpoint', e.target.value)}
//                     className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-slate-500 outline-none"
//                     placeholder="https://api.lightpanda.io/screenshot..."
//                   />
//                </div>
//                <div>
//                   <label className="block text-xs text-slate-400 mb-1">Postman Webhook URL</label>
//                   <input 
//                     type="text" 
//                     value={localConfig.postmanWebhookUrl || ''}
//                     onChange={(e) => handleChange('postmanWebhookUrl', e.target.value)}
//                     className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-slate-500 outline-none"
//                     placeholder="https://webhooks.postman.co/..."
//                   />
//                </div>
//             </div>
//           </section>

//         </div>

//         <div className="p-6 border-t border-slate-800 bg-slate-900 sticky bottom-0 z-10">
//            <button 
//             onClick={() => onSave(localConfig)}
//             className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/20"
//           >
//              <Save size={18} /> Save Configuration
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SettingsModal;

import React from 'react';
import { ApiConfig } from '../types';
import { X, Save, Database, Globe, LayoutTemplate } from 'lucide-react';

interface SettingsModalProps {
  config: ApiConfig;
  onSave: (config: ApiConfig) => void;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ config, onSave, onClose }) => {
  const [localConfig, setLocalConfig] = React.useState<ApiConfig>(config);

  const handleChange = (key: keyof ApiConfig, value: string) => {
    setLocalConfig(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-slate-900 border border-slate-700 rounded-xl max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto flex flex-col">
        
        <div className="p-6 border-b border-slate-800 flex items-center justify-between sticky top-0 bg-slate-900 z-10">
          <div>
            <h2 className="text-xl font-bold text-white">Architecture Configuration</h2>
            <p className="text-xs text-slate-500">Configure agent tools and external integrations</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={24} /></button>
        </div>

        <div className="p-6 space-y-8">
          
          {/* Skyflow */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-purple-400 font-bold text-sm uppercase tracking-wider">
              <Database size={16} /> Skyflow (PII Vault)
            </div>
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Vault URL</label>
                <input 
                  type="text" 
                  value={localConfig.skyflowVaultUrl || ''}
                  onChange={(e) => handleChange('skyflowVaultUrl', e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-purple-500 outline-none"
                  placeholder="https://sb.skyflowapis.com/..."
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Bearer Token</label>
                <input 
                  type="password" 
                  value={localConfig.skyflowBearerToken || ''}
                  onChange={(e) => handleChange('skyflowBearerToken', e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-purple-500 outline-none"
                  placeholder="Bearer ..."
                />
              </div>
            </div>
          </section>

          {/* Sanity */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-orange-400 font-bold text-sm uppercase tracking-wider">
              <LayoutTemplate size={16} /> Sanity (Content Lake)
            </div>
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-3">
              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-xs text-slate-400 mb-1">Project ID</label>
                    <input 
                      type="text" 
                      value={localConfig.sanityProjectId || ''}
                      onChange={(e) => handleChange('sanityProjectId', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-orange-500 outline-none"
                    />
                 </div>
                 <div>
                    <label className="block text-xs text-slate-400 mb-1">Dataset</label>
                    <input 
                      type="text" 
                      value={localConfig.sanityDataset || ''}
                      onChange={(e) => handleChange('sanityDataset', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-orange-500 outline-none"
                      placeholder="production"
                    />
                 </div>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Write Token</label>
                <input 
                  type="password" 
                  value={localConfig.sanityToken || ''}
                  onChange={(e) => handleChange('sanityToken', e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-orange-500 outline-none"
                />
              </div>
            </div>
          </section>

          {/* Other Tools */}
          <section className="space-y-3">
             <div className="flex items-center gap-2 text-slate-400 font-bold text-sm uppercase tracking-wider">
              <Globe size={16} /> Additional Tools
            </div>
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-3">
               <div>
                  <label className="block text-xs text-slate-400 mb-1">Lightpanda Service Endpoint</label>
                  <input 
                    type="text" 
                    value={localConfig.lightpandaEndpoint || ''}
                    onChange={(e) => handleChange('lightpandaEndpoint', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-slate-500 outline-none"
                    placeholder="https://api.lightpanda.io/screenshot..."
                  />
               </div>
               <div>
                  <label className="block text-xs text-slate-400 mb-1">Postman Webhook URL</label>
                  <input 
                    type="text" 
                    value={localConfig.postmanWebhookUrl || ''}
                    onChange={(e) => handleChange('postmanWebhookUrl', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-slate-500 outline-none"
                    placeholder="https://webhooks.postman.co/..."
                  />
               </div>
            </div>
          </section>

        </div>

        <div className="p-6 border-t border-slate-800 bg-slate-900 sticky bottom-0 z-10">
           <button 
            onClick={() => onSave(localConfig)}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/20"
          >
             <Save size={18} /> Save Configuration
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;