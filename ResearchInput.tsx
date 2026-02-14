import { useState } from 'react';

interface ResearchInputProps {
  onSubmit: (query: string) => void;
  isRunning: boolean;
}

const EXAMPLE_QUERIES = [
  "What are the latest breakthroughs in quantum computing and their potential impact on cryptography?",
  "How is CRISPR gene editing technology being used in treating genetic diseases in 2024?",
  "What is the current state of artificial general intelligence research and when might AGI be achieved?",
  "How are large language models transforming scientific research and discovery?",
  "What are the most promising renewable energy technologies for achieving carbon neutrality by 2050?",
];

export function ResearchInput({ onSubmit, isRunning }: ResearchInputProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !isRunning) {
      onSubmit(query.trim());
    }
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter your research goal... (e.g., 'What are the latest breakthroughs in quantum computing?')"
            rows={4}
            disabled={isRunning}
            className="w-full px-4 py-3 bg-[#0d1117] border border-gray-700/50 rounded-xl text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all resize-none text-sm disabled:opacity-50"
          />
          <div className="absolute bottom-3 right-3">
            <button
              type="submit"
              disabled={!query.trim() || isRunning}
              className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:from-gray-700 disabled:to-gray-700 rounded-lg transition-all shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 disabled:shadow-none"
            >
              {isRunning ? (
                <>
                  <svg className="animate-spin w-3.5 h-3.5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Researching...
                </>
              ) : (
                <>
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
                  </svg>
                  Start Research
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {!isRunning && (
        <div className="space-y-2">
          <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">Example queries</p>
          <div className="flex flex-wrap gap-1.5">
            {EXAMPLE_QUERIES.map((eq, i) => (
              <button
                key={i}
                onClick={() => setQuery(eq)}
                className="text-[11px] text-gray-400 hover:text-indigo-300 bg-gray-800/50 hover:bg-indigo-500/10 border border-gray-700/30 hover:border-indigo-500/30 rounded-lg px-2.5 py-1.5 transition-all text-left leading-tight"
              >
                {eq.length > 70 ? eq.substring(0, 70) + '...' : eq}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
