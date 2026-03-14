import { useState } from 'react';
import { Bot, Cpu, Database, Activity, Settings, Zap, DollarSign, LayoutDashboard, Key, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

import { ParticleBackground } from './components/ParticleBackground';
import { StatCard } from './components/StatCard';
import { Terminal } from './components/Terminal';
import { TokenTrendChart } from './components/TokenTrendChart';
import { NetworkStatus } from './components/NetworkStatus';

function App() {
  const [isOnline, setIsOnline] = useState(true);

  return (
    <div className="min-h-screen max-w-[100vw] text-textMain relative overflow-hidden font-sans bg-background">
      {/* Dynamic Background */}
      <ParticleBackground />

      {/* Main Content Layout */}
      <div className="relative z-10 flex flex-col h-screen p-4 md:p-8">
        
        {/* Header Section */}
        <header className="flex items-center justify-between mb-8 glass-panel px-6 py-4 rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="relative">
              {/* Soft glow for light theme */}
              <div className="absolute -inset-1 rounded-full bg-primary/20 blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
              <div className="relative bg-white p-2 rounded-full border border-primary/20 shadow-sm">
                <Bot className="w-8 h-8 text-primary" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-wider text-slate-800">OPEN<span className="text-primary tracking-normal font-extrabold">CLAW</span></h1>
              <p className="text-sm text-textMuted flex items-center gap-2 font-medium">
                <span className="relative flex h-2.5 w-2.5">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isOnline ? 'bg-secondary' : 'bg-red-500'}`}></span>
                  <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isOnline ? 'bg-secondary' : 'bg-red-500'}`}></span>
                </span>
                Agent Core Active // Localhost:8080 // Claude-3.5-Sonnet
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             {/* Plugin Badges */}
             <div className="hidden md:flex items-center gap-2 mr-4 bg-slate-100/50 px-3 py-1.5 rounded-lg border border-slate-200">
               <Layers className="w-4 h-4 text-slate-400" />
               <span className="text-xs font-medium text-slate-600">Active Plugins:</span>
               <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">WebScraper</span>
               <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">FileBrowser</span>
             </div>

            <button className="p-2 hover:bg-slate-100 rounded-lg border border-transparent hover:border-slate-200 transition-colors">
              <Settings className="w-5 h-5 text-slate-500 hover:text-slate-800" />
            </button>
            <button 
              onClick={() => setIsOnline(!isOnline)}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 shadow-sm flex items-center gap-2 ${isOnline ? 'bg-primary text-white hover:bg-blue-600 shadow-blue-500/30' : 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100'}`}
            >
              <Zap className={`w-4 h-4 ${isOnline ? 'text-blue-100' : ''}`} />
              {isOnline ? 'HIBERNATE' : 'WAKE AGENT'}
            </button>
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 overflow-hidden">
          
          {/* Main Middle Area (Stats & Memory) - 3 Columns */}
          <div className="lg:col-span-3 flex flex-col gap-6 h-full overflow-y-auto scrollbar-hide pb-4">
            
            {/* Top Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 shrink-0">
              {/* Token Usage Card with Warning */}
              <StatCard title="Token Usage" value="98.5K" icon={Activity} trend="+12.5%" trendUp={true} isTokenCard={true} tokenUsagePercent={85} />
              <StatCard title="Total Cost Est." value="$4.24" icon={DollarSign} trend="+$1.12" trendUp={false} />
              <StatCard title="Active Sessions" value="4" icon={Database} trend="-1" trendUp={false} />
              <StatCard title="Avg Latency" value="124ms" icon={Cpu} trend="-15ms" trendUp={true} />
            </div>

            {/* Middle Middle Area: Charts */}
            <div className="shrink-0 h-[280px]">
              <TokenTrendChart />
            </div>

            {/* Terminal area stretches */}
            <div className="flex-1 flex flex-col glass-panel rounded-2xl overflow-hidden min-h-[350px]">
               <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-white/50 backdrop-blur-md">
                  <h2 className="font-bold text-slate-800 tracking-wide flex items-center gap-2">
                    <LayoutDashboard className="w-5 h-5 text-primary" />
                    Execution Trace Feed
                  </h2>
                  <div className="flex gap-2 text-xs font-medium">
                     <span className="px-3 py-1.5 bg-slate-100 rounded-lg text-slate-600 border border-slate-200 hover:bg-slate-200 cursor-pointer transition-colors">Follow Tail</span>
                     <span className="px-3 py-1.5 bg-slate-100 rounded-lg text-slate-600 border border-slate-200 hover:bg-slate-200 cursor-pointer transition-colors">Clear</span>
                  </div>
               </div>
               <div className="flex-1 overflow-hidden p-2 bg-slate-50/50">
                 <Terminal />
               </div>
            </div>

          </div>

          {/* Right Sidebar (Context/Memory) - 1 Column */}
          <div className="glass-panel p-6 rounded-2xl flex flex-col h-full overflow-hidden relative">
            
            <div className="flex-1 overflow-y-auto scrollbar-hide flex flex-col pb-4 relative z-10">
              {/* Network and Channels Monitoring */}
              <NetworkStatus />

              {/* Memory Context Section */}
              <h2 className="font-bold text-slate-800 tracking-wide mb-4 relative z-10 flex items-center justify-between border-b border-slate-100 pb-4 mt-2">
                Agent Context
                <span className="text-xs font-bold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-full border border-blue-200">65% Full</span>
              </h2>
              
              <div className="flex flex-col gap-4">
               {/* Mock Memory Items */}
               {[
                 { title: "User Context", body: "Prefers concise answers. Theme preference: light mode.", icon: <Bot className="w-4 h-4 text-primary" /> },
                 { title: "Current Task", body: "Monitor market trends for specific tech stocks.", icon: <Activity className="w-4 h-4 text-secondary" /> },
                 { title: "Tool Auth", body: "GitHub API Token loaded. Rate limit remaining: 4950/hr.", icon: <Key className="w-4 h-4 text-purple-500" /> },
                 { title: "Recent Decision", body: "Switched from GPT-4o to Haiku for simple extraction task to save cost.", icon: <Cpu className="w-4 h-4 text-accent" /> },
               ].map((item, i) => (
                 <motion.div 
                   key={i}
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ delay: i * 0.1 }}
                   className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm hover:border-primary/30 transition-shadow hover:shadow-md group cursor-default"
                 >
                   <h4 className="text-sm font-bold text-slate-800 mb-2 flex items-center gap-2">
                     <span className="p-1.5 bg-slate-50 rounded-md border border-slate-100 group-hover:bg-blue-50 transition-colors">{item.icon}</span>
                     {item.title}
                   </h4>
                   <p className="text-xs text-slate-600 leading-relaxed font-medium">{item.body}</p>
                 </motion.div>
               ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default App;
