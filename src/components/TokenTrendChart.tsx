import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const data = [
  { time: "10:00", tokens: 1200, requests: 4 },
  { time: "10:15", tokens: 2100, requests: 8 },
  { time: "10:30", tokens: 800,  requests: 3 },
  { time: "10:45", tokens: 3400, requests: 12 },
  { time: "11:00", tokens: 4100, requests: 15 },
  { time: "11:15", tokens: 1800, requests: 7 },
  { time: "11:30", tokens: 5200, requests: 22 },
];

export function TokenTrendChart() {
  return (
    <div className="glass-panel p-6 rounded-2xl flex flex-col h-full bg-white shadow-sm border border-slate-200 group">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-sm font-bold text-slate-800 tracking-wide">Usage History</h3>
          <p className="text-xs text-slate-500 mt-1 font-medium">Token consumption over the last 90 minutes</p>
        </div>
        <div className="p-2 bg-blue-50 text-primary rounded-lg font-bold text-xs border border-blue-100 group-hover:bg-blue-100 transition-colors">
          Live Sync
        </div>
      </div>
      
      <div className="flex-1 w-full min-h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorTokens" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis 
              dataKey="time" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 11, fill: '#64748B' }} 
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 11, fill: '#64748B' }}
            />
            <Tooltip 
               contentStyle={{ 
                 backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                 borderRadius: '12px',
                 border: '1px solid #e2e8f0',
                 boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                 fontSize: '12px',
                 fontWeight: 'bold',
                 color: '#0f172a'
               }}
               itemStyle={{ color: '#3B82F6', fontWeight: 'bold' }}
            />
            <Area 
              type="monotone" 
              dataKey="tokens" 
              stroke="#3B82F6" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorTokens)" 
              activeDot={{ r: 6, strokeWidth: 0, fill: '#3B82F6' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
