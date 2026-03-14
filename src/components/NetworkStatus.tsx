import { Globe, MessageSquare, ShieldAlert, Wifi, WifiOff } from 'lucide-react';
import { motion } from 'framer-motion';

export function NetworkStatus() {
  const channels = [
    { name: 'Discord', status: 'online', msgs: '12/min', icon: <MessageSquare className="w-4 h-4" /> },
    { name: 'Telegram', status: 'syncing', msgs: '...', icon: <Globe className="w-4 h-4" /> },
    { name: 'WhatsApp', status: 'offline', msgs: '0/min', icon: <WifiOff className="w-4 h-4" /> },
  ];

  return (
    <div className="flex flex-col gap-4 mb-6 relative z-10">
      <h2 className="font-bold text-slate-800 tracking-wide flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <Wifi className="w-5 h-5 text-primary" />
          Gateway & Channels
        </div>
        <span className="text-xs font-bold bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          Healthy
        </span>
      </h2>

      {/* Gateway Metrics Row */}
      <div className="grid grid-cols-2 gap-3 mb-2">
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 flex flex-col">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Gateway Latency</span>
          <span className="text-lg font-extrabold text-slate-800">42<span className="text-xs text-slate-500 font-medium ml-1">ms</span></span>
        </div>
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 flex flex-col">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Dropped Msgs</span>
          <div className="flex items-center gap-1.5">
            <span className="text-lg font-extrabold text-slate-800">0</span>
            <ShieldAlert className="w-3.5 h-3.5 text-emerald-500" />
          </div>
        </div>
      </div>

      {/* Channels List */}
      <div className="flex flex-col gap-2">
        {channels.map((channel, i) => (
          <motion.div 
            key={channel.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center justify-between p-2.5 bg-white border border-slate-100 rounded-lg hover:border-slate-300 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className={`p-1.5 rounded-md ${channel.status === 'online' ? 'bg-emerald-50 text-emerald-600' : channel.status === 'syncing' ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-600'}`}>
                 {channel.icon}
              </div>
              <div>
                <span className="text-sm font-bold text-slate-700 block">{channel.name}</span>
                <span className="text-[10px] font-medium text-slate-400 capitalize flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${channel.status === 'online' ? 'bg-emerald-500' : channel.status === 'syncing' ? 'bg-amber-500' : 'bg-red-500'}`}></span>
                  {channel.status}
                </span>
              </div>
            </div>
            
            <div className="text-xs font-bold text-slate-500 bg-slate-50 px-2 py-1 rounded">
              {channel.msgs}
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
}
