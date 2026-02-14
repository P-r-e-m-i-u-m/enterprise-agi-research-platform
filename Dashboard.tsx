import { useState } from 'react';
import type { User } from '@/types';
import { useResearch } from '@/hooks/useResearch';
import { ResearchInput } from './ResearchInput';
import { AgentStream } from './AgentStream';
import { ReportView } from './ReportView';
import { ConfidenceChart } from './ConfidenceChart';
import { ProgressBar } from './ProgressBar';
import { SubQuestionTracker } from './SubQuestionTracker';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

type Tab = 'stream' | 'report' | 'chart';

export function Dashboard({ user, onLogout }: DashboardProps) {
  const { task, steps, isRunning, startResearch, resetResearch } = useResearch();
  const [activeTab, setActiveTab] = useState<Tab>('stream');

  const tabs: { id: Tab; label: string; icon: string; disabled: boolean }[] = [
    { id: 'stream', label: 'Agent Stream', icon: '⚡', disabled: false },
    { id: 'report', label: 'Report', icon: '📄', disabled: !task?.report },
    { id: 'chart', label: 'Confidence', icon: '📊', disabled: (task?.confidenceScores.length || 0) === 0 },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100 flex flex-col">
      {/* Top Nav */}
      <header className="border-b border-gray-800/60 bg-[#0d1117]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
              </svg>
            </div>
            <div>
              <h1 className="text-sm font-bold text-white tracking-tight">DeepResearch-AGI</h1>
              <p className="text-[10px] text-gray-500 -mt-0.5">Autonomous Research Platform</p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-[10px] text-gray-500">
            <StatusIndicator label="API" status="online" />
            <StatusIndicator label="Celery" status="online" />
            <StatusIndicator label="Redis" status="online" />
            <StatusIndicator label="PostgreSQL" status="online" />
            <StatusIndicator label="FAISS" status="online" />
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs text-gray-400">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-[11px] font-bold text-white">
                {user.name.charAt(0)}
              </div>
              <span>{user.name}</span>
            </div>
            <button
              onClick={onLogout}
              className="text-xs text-gray-500 hover:text-gray-300 transition-colors px-2 py-1 rounded hover:bg-gray-800"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1800px] mx-auto w-full px-4 sm:px-6 py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 h-[calc(100vh-5rem)]">
          {/* Left Panel - Input & Controls */}
          <div className="lg:col-span-3 flex flex-col gap-4 overflow-y-auto">
            {/* Research Input */}
            <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-4">
              <h2 className="text-sm font-semibold text-gray-200 mb-3 flex items-center gap-2">
                <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                </svg>
                Research Goal
              </h2>
              <ResearchInput onSubmit={startResearch} isRunning={isRunning} />
            </div>

            {/* Progress */}
            {task && (
              <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-4 space-y-4">
                <h2 className="text-sm font-semibold text-gray-200 flex items-center gap-2">
                  <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25a2.25 2.25 0 0 1-2.25-2.25v-2.25Z" />
                  </svg>
                  Workflow Progress
                </h2>
                <ProgressBar progress={task.progress} status={task.status} />
                
                {/* Stats */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-[#0a0a0f] rounded-lg p-2.5 text-center">
                    <div className="text-lg font-bold text-white tabular-nums">{task.subQuestions.length}</div>
                    <div className="text-[10px] text-gray-500">Sub-Questions</div>
                  </div>
                  <div className="bg-[#0a0a0f] rounded-lg p-2.5 text-center">
                    <div className="text-lg font-bold text-white tabular-nums">
                      {task.subQuestions.filter((sq) => sq.status === 'complete').length}
                    </div>
                    <div className="text-[10px] text-gray-500">Completed</div>
                  </div>
                  <div className="bg-[#0a0a0f] rounded-lg p-2.5 text-center">
                    <div className="text-lg font-bold text-white tabular-nums">
                      {task.subQuestions.reduce((acc, sq) => acc + sq.sources.length, 0)}
                    </div>
                    <div className="text-[10px] text-gray-500">Sources</div>
                  </div>
                  <div className="bg-[#0a0a0f] rounded-lg p-2.5 text-center">
                    <div className={`text-lg font-bold tabular-nums ${
                      task.report
                        ? task.report.overallConfidence >= 70 ? 'text-emerald-400' : 'text-amber-400'
                        : 'text-gray-500'
                    }`}>
                      {task.report ? `${task.report.overallConfidence}%` : '—'}
                    </div>
                    <div className="text-[10px] text-gray-500">Confidence</div>
                  </div>
                </div>

                <SubQuestionTracker
                  subQuestions={task.subQuestions}
                  currentIndex={task.subQuestions.findIndex((sq) => sq.status !== 'complete')}
                />

                {task.status === 'completed' && (
                  <button
                    onClick={resetResearch}
                    className="w-full py-2 text-xs font-medium text-gray-300 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg transition-colors"
                  >
                    New Research
                  </button>
                )}
              </div>
            )}

            {/* Architecture Info */}
            <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-4 space-y-3">
              <h2 className="text-sm font-semibold text-gray-200 flex items-center gap-2">
                <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 0 1-3-3m3 3a3 3 0 1 0 0 6h13.5a3 3 0 1 0 0-6m-16.5-3a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3m-19.5 0a4.5 4.5 0 0 1 .9-2.7L5.737 5.1a3.375 3.375 0 0 1 2.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 0 1 .9 2.7m0 0a3 3 0 0 1-3 3m0 3h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Zm-3 6h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Z" />
                </svg>
                Architecture
              </h2>
              <div className="space-y-1.5 text-[11px]">
                <ArchRow label="Backend" value="FastAPI + AsyncPG" />
                <ArchRow label="Orchestration" value="LangGraph StateGraph" />
                <ArchRow label="LLM" value="GPT-4o / Anthropic" />
                <ArchRow label="Search" value="Tavily + DuckDuckGo" />
                <ArchRow label="Vector DB" value="FAISS (dim=1536)" />
                <ArchRow label="Queue" value="Celery + Redis" />
                <ArchRow label="Database" value="PostgreSQL" />
                <ArchRow label="Auth" value="OAuth2 + JWT" />
              </div>
            </div>
          </div>

          {/* Right Panel - Stream / Report / Chart */}
          <div className="lg:col-span-9 flex flex-col min-h-0">
            {/* Tabs */}
            <div className="flex items-center gap-1 mb-3 bg-[#12121a] rounded-lg p-1 border border-gray-800/50 w-fit">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => !tab.disabled && setActiveTab(tab.id)}
                  disabled={tab.disabled}
                  className={`flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-md transition-all ${
                    activeTab === tab.id
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                      : tab.disabled
                        ? 'text-gray-600 cursor-not-allowed'
                        : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
                  }`}
                >
                  <span>{tab.icon}</span>
                  {tab.label}
                  {tab.id === 'report' && task?.report && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  )}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="flex-1 min-h-0">
              {activeTab === 'stream' && (
                <AgentStream steps={steps} isRunning={isRunning} />
              )}
              {activeTab === 'report' && task?.report && (
                <ReportView report={task.report} />
              )}
              {activeTab === 'chart' && (
                <div className="bg-[#0d1117] rounded-xl border border-gray-800/60 p-6 h-full flex flex-col">
                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-gray-200">Confidence Score Progression</h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Tracks quality scores across research iterations. Green dots indicate passing scores (≥70), red dots indicate rejections requiring retry.
                    </p>
                  </div>
                  <div className="flex-1 min-h-[200px]">
                    <ConfidenceChart
                      data={task?.confidenceScores || []}
                      threshold={70}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function StatusIndicator({ label, status }: { label: string; status: 'online' | 'offline' }) {
  return (
    <span className="flex items-center gap-1">
      <span className={`w-1.5 h-1.5 rounded-full ${status === 'online' ? 'bg-green-500' : 'bg-red-500'}`} />
      {label}
    </span>
  );
}

function ArchRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-gray-500">{label}</span>
      <span className="text-gray-300 font-mono text-[10px] bg-gray-800/50 px-1.5 py-0.5 rounded">{value}</span>
    </div>
  );
}
