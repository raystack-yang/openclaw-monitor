import { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type LogLevel = 'info' | 'warn' | 'error' | 'success';

interface LogEntry {
  id: string;
  timestamp: string;
  message: string;
  level: LogLevel;
}

const formatTime = () => new Date().toISOString().split('T')[1].slice(0, 12);

const INITIAL_LOGS: LogEntry[] = [
  { id: '1', timestamp: formatTime(), message: 'System initialized. OpenClaw v1.4.2 ready.', level: 'info' },
  { id: '2', timestamp: formatTime(), message: 'Connecting to main orchestrator via ws://localhost:8080...', level: 'info' },
  { id: '3', timestamp: formatTime(), message: 'Connection established. Handshake complete.', level: 'success' },
];

const MOCK_MESSAGES = [
  { msg: "Analyzing user intent: 'Fetch latest market data'", level: 'info' },
  { msg: "Tool selected: [WebScraper] for context retrieval", level: 'info' },
  { msg: "Warning: Rate limit approaching for Tool [WebScraper]", level: 'warn' },
  { msg: "LLM Context Window 65% utilized.", level: 'info' },
  { msg: "Execution step 4/5 complete. Parsing JSON...", level: 'info' },
  { msg: "Successfully extracted 45 records.", level: 'success' },
  { msg: "Memory updated with session #94X2A.", level: 'success' },
];

export function Terminal() {
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll downwards
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  // Simulate incoming logs
  useEffect(() => {
    const minDelay = 1500;
    const maxDelay = 4500;
    let timeoutId: ReturnType<typeof setTimeout>;

    const addLog = () => {
      const mockLog = MOCK_MESSAGES[Math.floor(Math.random() * MOCK_MESSAGES.length)];
      setLogs((prev) => [
        ...prev,
        {
          id: Math.random().toString(36).substr(2, 9),
          timestamp: formatTime(),
          message: mockLog.msg,
          level: mockLog.level as LogLevel,
        },
      ].slice(-50)); // Keep only last 50
      
      const nextDelay = Math.random() * (maxDelay - minDelay) + minDelay;
      timeoutId = setTimeout(addLog, nextDelay);
    };

    timeoutId = setTimeout(addLog, 2000);

    return () => clearTimeout(timeoutId);
  }, []);

  const getLogColor = (level: LogLevel) => {
    switch(level) {
      case 'info': return 'text-slate-600';
      case 'warn': return 'text-amber-500 font-medium';
      case 'error': return 'text-red-500 font-bold';
      case 'success': return 'text-emerald-500 font-medium';
      default: return 'text-slate-600';
    }
  };

  return (
    <div className="glass-panel flex flex-col h-full overflow-hidden rounded-xl bg-white shadow-inner border border-slate-200">
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-slate-100 bg-slate-50">
        <div className="flex items-center gap-2">
          <TerminalIcon size={16} className="text-slate-400" />
          <span className="text-xs font-mono font-bold tracking-wider text-slate-500">LOCAL_STREAM / STDOUT</span>
        </div>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400/80"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80"></div>
        </div>
      </div>

      {/* Logs Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 font-mono text-sm terminal-scroll relative bg-slate-50/30">
        <AnimatePresence initial={false}>
          {logs.map((log) => (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              key={log.id}
              className="mb-1 leading-relaxed flex gap-3 hover:bg-white/60 px-2 py-1 rounded transition-colors group border border-transparent hover:border-slate-100 shadow-sm hover:shadow-none"
            >
              <span className="text-slate-400 shrink-0 select-none">[{log.timestamp}]</span>
              <span className={`${getLogColor(log.level)} break-words flex-1`}>
                {log.level === 'warn' && <ShieldAlert size={14} className="inline mr-1 -mt-0.5" />}
                {log.message}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {/* Blinking Cursor */}
        <div className="flex gap-3 px-2 py-1 items-center">
          <span className="text-primary/40 shrink-0">[{formatTime()}]</span>
          <motion.div 
            animate={{ opacity: [1, 0, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="w-2 h-3.5 bg-primary/70"
          />
        </div>
      </div>
    </div>
  );
}
