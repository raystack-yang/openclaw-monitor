import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  isTokenCard?: boolean;
  tokenUsagePercent?: number;
}

export function StatCard({ title, value, icon: Icon, trend, trendUp, isTokenCard, tokenUsagePercent }: StatCardProps) {
  
  const getProgressColor = (percent: number) => {
    if (percent >= 90) return 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]';
    if (percent >= 80) return 'bg-accent shadow-[0_0_10px_rgba(245,158,11,0.5)]';
    return 'bg-secondary';
  };

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="glass-panel p-6 rounded-2xl relative overflow-hidden group border border-slate-200"
    >
      {/* Background Glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-primary/5 to-secondary/5 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl -z-10" />

      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">{title}</p>
          <h3 className="text-3xl font-extrabold text-slate-800 tracking-tight">{value}</h3>
          
          {trend && !isTokenCard && (
            <p className={`text-xs mt-3 flex items-center gap-1 font-medium ${trendUp ? 'text-secondary' : 'text-red-500'}`}>
              <span className="font-bold">{trend}</span>
              <span className="text-slate-500">vs last hour</span>
            </p>
          )}

          {/* Token Progress Bar Addition */}
          {isTokenCard && tokenUsagePercent !== undefined && (
            <div className="mt-4">
              <div className="flex justify-between text-[10px] font-bold mb-1">
                <span className="text-slate-500">Context Window</span>
                <span className={tokenUsagePercent >= 80 ? 'text-accent animate-pulse' : 'text-slate-500'}>
                  {tokenUsagePercent}%
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${tokenUsagePercent}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className={`h-full rounded-full ${getProgressColor(tokenUsagePercent)}`}
                />
              </div>
            </div>
          )}

        </div>
        
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 group-hover:border-primary/30 group-hover:bg-blue-50 transition-colors ml-4 shrink-0 shadow-sm">
          <Icon className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
}
