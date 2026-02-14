import { useEffect, useRef } from 'react';
import type { AgentStep, AgentNodeType } from '@/types';

interface AgentStreamProps {
  steps: AgentStep[];
  isRunning: boolean;
}

const NODE_COLORS: Record<AgentNodeType, { text: string; bg: string; border: string }> = {
  PLANNER: { text: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/30' },
  RESEARCHER: { text: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
  ANALYST: { text: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30' },
  CRITIC: { text: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/30' },
  WRITER: { text: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' },
  SYSTEM: { text: 'text-gray-400', bg: 'bg-gray-500/10', border: 'border-gray-500/30' },
};

const NODE_ICONS: Record<AgentNodeType, string> = {
  PLANNER: '🧠',
  RESEARCHER: '🔍',
  ANALYST: '📊',
  CRITIC: '⚖️',
  WRITER: '✍️',
  SYSTEM: '⚙️',
};

export function AgentStream({ steps, isRunning }: AgentStreamProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [steps]);

  const formatTime = (ts: number) => {
    const d = new Date(ts);
    return d.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  return (
    <div className="flex flex-col h-full bg-[#0d1117] rounded-xl border border-gray-800/60 overflow-hidden">
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#161b22] border-b border-gray-800/60">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <span className="ml-2 text-xs font-mono text-gray-400">agent-workflow-stream</span>
        </div>
        <div className="flex items-center gap-2">
          {isRunning && (
            <span className="flex items-center gap-1.5 text-xs text-green-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              LIVE
            </span>
          )}
          <span className="text-xs font-mono text-gray-500">{steps.length} events</span>
        </div>
      </div>

      {/* Terminal Body */}
      <div ref={containerRef} className="flex-1 overflow-y-auto p-3 space-y-0.5 font-mono text-xs">
        {steps.length === 0 && !isRunning && (
          <div className="flex items-center justify-center h-full text-gray-600">
            <div className="text-center">
              <div className="text-2xl mb-2">🔬</div>
              <p className="text-sm">Waiting for research task...</p>
              <p className="text-xs mt-1 text-gray-700">Agent logs will stream here in real-time</p>
            </div>
          </div>
        )}
        
        {steps.map((step, _i) => {
          const colors = NODE_COLORS[step.node];
          const icon = NODE_ICONS[step.node];
          const isSystemDivider = step.node === 'SYSTEM' && step.message.includes('───');

          if (isSystemDivider) {
            return (
              <div key={step.id} className="py-1 text-gray-700 select-none">
                {step.message}
              </div>
            );
          }

          return (
            <div
              key={step.id}
              className="flex items-start gap-2 py-1 px-2 rounded hover:bg-white/[0.02] group transition-colors"
            >
              <span className="text-gray-600 shrink-0 tabular-nums">{formatTime(step.timestamp)}</span>
              <span className={`shrink-0 ${colors.text} ${colors.bg} ${colors.border} border px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wider min-w-[90px] text-center`}>
                {icon} {step.node}
              </span>
              <span className={`${step.node === 'SYSTEM' ? 'text-gray-400 font-semibold' : 'text-gray-300'} leading-relaxed break-words`}>
                {step.message}
              </span>
            </div>
          );
        })}

        {isRunning && (
          <div className="flex items-center gap-2 py-1 px-2 text-gray-500">
            <span className="tabular-nums">{formatTime(Date.now())}</span>
            <span className="animate-pulse">▊</span>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Status Bar */}
      <div className="px-4 py-2 bg-[#161b22] border-t border-gray-800/60 flex items-center justify-between text-[10px] text-gray-500 font-mono">
        <div className="flex items-center gap-3">
          <span>LangGraph v0.1</span>
          <span>•</span>
          <span>FastAPI Async</span>
          <span>•</span>
          <span>Celery Worker</span>
        </div>
        <div className="flex items-center gap-3">
          <span>FAISS dim=1536</span>
          <span>•</span>
          <span>GPT-4o</span>
        </div>
      </div>
    </div>
  );
}
